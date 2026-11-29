import type { OfflineCustomLinterSettings } from '../settings';

interface SeverityStyleTarget {
	settingKey: 'severityColorError' | 'severityColorWarning' | 'severityColorInfo';
	severity: 'error' | 'warning' | 'info';
	colorVar: string;
	defaultCssVar: string;
	themeFallbackCssVar: string;
	waveVar: string;
	activeClass: string;
}

const SEVERITY_TARGETS: SeverityStyleTarget[] = [
	{
		settingKey: 'severityColorError',
		severity: 'error',
		colorVar: '--ocl-severity-error-color',
		defaultCssVar: '--ocl-default-severity-error-color',
		themeFallbackCssVar: '--text-error',
		waveVar: '--ocl-severity-error-wave',
		activeClass: 'ocl-custom-severity-error',
	},
	{
		settingKey: 'severityColorWarning',
		severity: 'warning',
		colorVar: '--ocl-severity-warning-color',
		defaultCssVar: '--ocl-default-severity-warning-color',
		themeFallbackCssVar: '--text-warning',
		waveVar: '--ocl-severity-warning-wave',
		activeClass: 'ocl-custom-severity-warning',
	},
	{
		settingKey: 'severityColorInfo',
		severity: 'info',
		colorVar: '--ocl-severity-info-color',
		defaultCssVar: '--ocl-default-severity-info-color',
		themeFallbackCssVar: '--text-muted',
		waveVar: '--ocl-severity-info-wave',
		activeClass: 'ocl-custom-severity-info',
	},
];

function createLintWaveUrl(color: string): string {
	const safeColor = color.replace(/["'<>]/g, '');
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="6" height="3"><path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${safeColor}" fill="none" stroke-width=".7"/></svg>`;
	return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/**
 * Resolves a CSS color variable (including nested `var(...)` references) to a computed color string.
 */
export function resolveThemeCssVarColor(
	doc: Document,
	cssVar: string,
	fallbackCssVar?: string,
): string {
	const body = doc.body;
	if (!body) return '';
	const probe = body.createSpan({ cls: 'offline-custom-linter-setting-hidden' });
	const expr = fallbackCssVar ? `var(${cssVar}, var(${fallbackCssVar}))` : `var(${cssVar})`;
	probe.style.setProperty('color', expr);
	const computed = doc.defaultView?.getComputedStyle(probe).color ?? getComputedStyle(probe).color;
	probe.remove();
	return computed?.trim() ?? '';
}

/**
 * Applies severity color CSS variables and CodeMirror lint wave variables to the target document.
 * When a custom color is unset, the wave color falls back to the theme's severity/accent color
 * so editor underlines match the proofreading list indicators.
 */
export function applySeverityStyles(
	settings: Pick<
		OfflineCustomLinterSettings,
		'severityColorError' | 'severityColorWarning' | 'severityColorInfo'
	>,
	targetDoc: Document = activeDocument,
): void {
	const body = targetDoc.body;
	if (!body) return;

	// Batch DOM writes and probe elements to avoid multiple synchronous reflows
	const probes: Array<{ target: SeverityStyleTarget; el: HTMLSpanElement }> = [];
	const customColors = new Map<SeverityStyleTarget, string>();

	for (const target of SEVERITY_TARGETS) {
		const customColor = settings[target.settingKey]?.trim() ?? '';
		customColors.set(target, customColor);
		if (customColor) {
			body.style.setProperty(target.colorVar, customColor);
			body.classList.add(target.activeClass);
		} else {
			body.style.removeProperty(target.colorVar);
			body.classList.remove(target.activeClass);
			const probe = body.createSpan({ cls: 'offline-custom-linter-setting-hidden' });
			probe.style.setProperty(
				'color',
				`var(${target.defaultCssVar}, var(${target.themeFallbackCssVar}))`,
			);
			probes.push({ target, el: probe });
		}
	}

	const resolvedThemeColors = new Map<SeverityStyleTarget, string>();
	const view = targetDoc.defaultView;
	for (const { target, el } of probes) {
		const computed = view ? view.getComputedStyle(el).color : getComputedStyle(el).color;
		resolvedThemeColors.set(target, computed?.trim() ?? '');
	}
	for (const { el } of probes) {
		el.remove();
	}

	for (const target of SEVERITY_TARGETS) {
		const resolvedWaveColor = customColors.get(target) || resolvedThemeColors.get(target) || '';
		if (resolvedWaveColor) {
			const waveUrl = createLintWaveUrl(resolvedWaveColor);
			body.style.setProperty(target.waveVar, waveUrl);
		} else {
			body.style.removeProperty(target.waveVar);
		}
	}
}

/**
 * Removes all custom severity color CSS variables, classes, and wave CSS variables from the target document.
 */
export function clearSeverityStyles(targetDoc: Document = activeDocument): void {
	const body = targetDoc.body;
	if (body) {
		for (const target of SEVERITY_TARGETS) {
			body.style.removeProperty(target.colorVar);
			body.style.removeProperty(target.waveVar);
			body.classList.remove(target.activeClass);
		}
	}
}
