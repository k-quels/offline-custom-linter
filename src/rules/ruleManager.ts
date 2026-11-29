import { App, normalizePath, TAbstractFile, TFile, EventRef } from 'obsidian';
import {
	CompiledRule,
	ConsistencyRule,
	FrontmatterLinterRules,
	LiveLintScope,
	RuleActivationSource,
	RuleFile,
	RuleFileActiveState,
} from './types';
import { compileRules, ConsistencyMatcher } from '../linter/scanner';
import { FolderRuleSetting, OfflineCustomLinterSettings } from '../settings';
import { globalScanCache } from '../linter/scanCache';
import { CatalogValidationError, validateSafeRuleFileName } from '../utils/security';
import { t } from '../lang/helpers';

export interface RuleFileIdentifiable {
	path: string;
	name: string;
	basename?: string;
}

export interface InstalledRuleFileInfo {
	file: TFile;
	ruleFile: RuleFile | null;
	enabled: boolean;
	parseError?: string;
}

export interface LoadedRuleFileData {
	fileInfo: InstalledRuleFileInfo;
	compiledRules: CompiledRule[];
	consistencyRules: Array<{ rule: ConsistencyRule; sourceFileName?: string }>;
}

/**
 * Checks whether a rule target string matches a given file by path, name, or basename.
 */
export function matchesRuleFileName(targetName: string, file: RuleFileIdentifiable): boolean {
	const cleanTarget = targetName.trim().toLowerCase();
	const filePath = file.path.toLowerCase();
	const fileName = file.name.toLowerCase();
	const basename = (file.basename ?? file.name.replace(/\.[^/.]+$/, '')).toLowerCase();
	return (
		cleanTarget === filePath ||
		cleanTarget === fileName ||
		cleanTarget === basename ||
		filePath.endsWith(`/${cleanTarget}`) ||
		cleanTarget === `${basename}.md` ||
		cleanTarget === `${basename}.json`
	);
}

/**
 * Extracts the last top-level fenced `json` code block and its starting line index from Markdown content
 * following CommonMark fence length rules so nested/description fences cannot spoof rules.
 */
function extractTopLevelJsonCodeBlock(
	content: string,
): { jsonText: string; fenceStartLine: number } | null {
	const lines = content.split(/\r?\n/);
	let inFence = false;
	let fenceChar = '';
	let fenceLen = 0;
	let isJsonBlock = false;
	let currentStartLine = 0;
	let currentLines: string[] = [];
	let lastResult: { jsonText: string; fenceStartLine: number } | null = null;

	for (let idx = 0; idx < lines.length; idx++) {
		const line = lines[idx] ?? '';
		if (!inFence) {
			const openMatch = line.match(/^ {0,3}(`{3,}|~{3,})([^\r\n]*)$/);
			if (openMatch && openMatch[1]) {
				const marker = openMatch[1];
				const info = (openMatch[2] ?? '').trim();
				const ch = marker[0] ?? '';
				if (ch === '`' && info.includes('`')) {
					continue;
				}
				inFence = true;
				fenceChar = ch;
				fenceLen = marker.length;
				currentStartLine = idx;
				const lang = (info.split(/\s+/)[0] ?? '').toLowerCase();
				isJsonBlock = lang === 'json';
				currentLines = [];
			}
		} else {
			const closeMatch = line.match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/);
			if (
				closeMatch &&
				closeMatch[1] &&
				closeMatch[1][0] === fenceChar &&
				closeMatch[1].length >= fenceLen
			) {
				if (isJsonBlock) {
					lastResult = {
						jsonText: currentLines.join('\n').trim(),
						fenceStartLine: currentStartLine,
					};
				}
				inFence = false;
				fenceChar = '';
				fenceLen = 0;
				isJsonBlock = false;
				currentLines = [];
			} else if (isJsonBlock) {
				currentLines.push(line);
			}
		}
	}

	return lastResult;
}

/**
 * Extracts the pre-JSON explanation text located between the `# Title` heading
 * and the top-level ```json block in a Markdown rule file.
 * If the text was wrapped in a ```text code fence by serializeRuleFile, unwraps the outer fence.
 */
function extractMarkdownPreamble(content: string, fenceStartLine: number): string | undefined {
	const lines = content.split(/\r?\n/).slice(0, fenceStartLine);
	let start = 0;
	while (start < lines.length && !(lines[start] ?? '').trim()) {
		start++;
	}
	// Skip leading Markdown heading (# Title)
	if (start < lines.length && /^ {0,3}#\s+/.test(lines[start] ?? '')) {
		start++;
	}
	while (start < lines.length && !(lines[start] ?? '').trim()) {
		start++;
	}
	let end = lines.length;
	while (end > start && !(lines[end - 1] ?? '').trim()) {
		end--;
	}
	if (start >= end) {
		return undefined;
	}

	const preLines = lines.slice(start, end);
	// Check if the entire preamble is enclosed in a single ```text fence
	const firstLine = preLines[0] ?? '';
	const lastLine = preLines[preLines.length - 1] ?? '';
	const openMatch = firstLine.match(/^ {0,3}(`{3,}|~{3,})\s*text[ \t]*$/i);
	if (openMatch && openMatch[1] && preLines.length >= 2) {
		const marker = openMatch[1];
		const ch = marker[0] ?? '';
		const closeMatch = lastLine.match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/);
		if (
			closeMatch &&
			closeMatch[1] &&
			closeMatch[1][0] === ch &&
			closeMatch[1].length >= marker.length
		) {
			return preLines.slice(1, preLines.length - 1).join('\n');
		}
	}

	return preLines.join('\n');
}

/**
 * Returns a backtick fence string longer than any consecutive backtick run in the given text.
 */
function getSafeBacktickFence(text: string): string {
	let maxRun = 0;
	const matches = text.match(/`+/g);
	if (matches) {
		for (const m of matches) {
			if (m.length > maxRun) {
				maxRun = m.length;
			}
		}
	}
	return '`'.repeat(Math.max(3, maxRun + 1));
}

/**
 * Sanitizes a heading string to a single line without control characters.
 */
function sanitizeSingleLineHeading(text: string): string {
	let out = '';
	for (let i = 0; i < text.length; i++) {
		const code = text.charCodeAt(i);
		if (code < 0x20 || code === 0x7f) {
			out += ' ';
		} else {
			out += text[i];
		}
	}
	return out.replace(/\s+/g, ' ').trim();
}

/**
 * Parses raw file content as RuleFile, supporting both raw JSON and Markdown ```json code blocks.
 */
export function parseRuleFileContent(content: string, isMarkdown: boolean): RuleFile {
	let jsonText = content.trim();
	let markdownDescription: string | undefined;

	if (isMarkdown) {
		const extracted = extractTopLevelJsonCodeBlock(content);
		if (extracted !== null) {
			jsonText = extracted.jsonText;
			markdownDescription = extractMarkdownPreamble(content, extracted.fenceStartLine);
		}
	}

	const parsed = JSON.parse(jsonText) as RuleFile;
	if (!parsed || !Array.isArray(parsed.rules)) {
		throw new Error(t('RULE_FILE_ERR_INVALID_FORMAT'));
	}
	if (markdownDescription !== undefined) {
		parsed.markdownDescription = markdownDescription;
	}
	return parsed;
}

/**
 * Serializes a RuleFile into a human-readable, compact single-line-per-rule format.
 * If asMarkdown is true, wraps it in a Markdown document with a ```json code block
 * and encloses description in a safe ```text fence to prevent Markdown/code-block injection.
 */
export function serializeRuleFile(ruleFile: RuleFile, asMarkdown = false): string {
	const rulesLines = ruleFile.rules.map((r) => '    ' + JSON.stringify(r)).join(',\n');
	const headerParts: string[] = [
		`  "name": ${JSON.stringify(ruleFile.name)}`,
		`  "version": ${JSON.stringify(ruleFile.version || '1.0.0')}`,
	];
	if (ruleFile.lang) {
		headerParts.push(`  "lang": ${JSON.stringify(ruleFile.lang)}`);
	}
	if (ruleFile.description) {
		headerParts.push(`  "description": ${JSON.stringify(ruleFile.description)}`);
	}

	const jsonText = `{\n${headerParts.join(',\n')},\n  "rules": [\n${rulesLines}\n  ]\n}\n`;

	if (asMarkdown) {
		const title = sanitizeSingleLineHeading(ruleFile.name || 'Custom Rules') || 'Custom Rules';
		let desc = '';
		const preJsonText = ruleFile.markdownDescription ?? ruleFile.description;
		if (preJsonText) {
			const descFence = getSafeBacktickFence(preJsonText);
			desc = `\n${descFence}text\n${preJsonText}\n${descFence}\n`;
		}
		const jsonFence = getSafeBacktickFence(jsonText);
		return `# ${title}\n${desc}\n${jsonFence}json\n${jsonText}${jsonFence}\n`;
	}

	return jsonText;
}

export class RuleManager {
	private app: App;
	private getSettings: () => OfflineCustomLinterSettings;
	private saveSettings: () => Promise<void>;
	private cachedCompiledRules: CompiledRule[] = [];
	private cachedConsistencyMatcher: ConsistencyMatcher = new ConsistencyMatcher([]);
	private installedFiles: Map<string, InstalledRuleFileInfo> = new Map();
	private loadedRuleFiles: Map<string, LoadedRuleFileData> = new Map();
	private listeners: Set<(rules: CompiledRule[]) => void> = new Set();
	private vaultEventRefs: EventRef[] = [];
	private metadataEventRefs: EventRef[] = [];
	private noteFrontmatterOverrides: Map<
		string,
		{
			rules?: FrontmatterLinterRules | string[];
			scope?: LiveLintScope;
			liveLint?: boolean;
			disabledRules?: string[];
			startLine?: number;
		}
	> = new Map();
	private lastKnownFrontmatterSnapshots: Map<string, string> = new Map();
	private effectiveRulesCache: Map<
		string,
		{ rulesRev: number; fmKey: string; rules: CompiledRule[]; consistencyMatcher: ConsistencyMatcher }
	> = new Map();
	private loadRulesPromise: Promise<CompiledRule[]> | null = null;
	private pendingReload = false;
	private reloadDebounceTimer: number | null = null;

	constructor(
		app: App,
		getSettings: () => OfflineCustomLinterSettings,
		saveSettings: () => Promise<void>,
	) {
		this.app = app;
		this.getSettings = getSettings;
		this.saveSettings = saveSettings;
	}

	/**
	 * Returns current plugin settings.
	 */
	getPluginSettings(): OfflineCustomLinterSettings {
		return this.getSettings();
	}

	/**
	 * Initializes the rule manager and registers vault watchers for automatic reloading.
	 */
	async init(options?: { deferLoad?: boolean }): Promise<void> {
		this.registerVaultWatchers();
		if (!options?.deferLoad) {
			await this.ensureRulesFolder();
			await this.loadRules();
		}
	}

	/**
	 * Cleans up vault event watchers when plugin unloads.
	 */
	destroy(): void {
		if (this.reloadDebounceTimer !== null) {
			window.clearTimeout(this.reloadDebounceTimer);
			this.reloadDebounceTimer = null;
		}
		for (const ref of this.vaultEventRefs) {
			this.app.vault.offref(ref);
		}
		for (const ref of this.metadataEventRefs) {
			this.app.metadataCache.offref(ref);
		}
		this.vaultEventRefs = [];
		this.metadataEventRefs = [];
		this.listeners.clear();
		this.noteFrontmatterOverrides.clear();
		this.lastKnownFrontmatterSnapshots.clear();
		this.effectiveRulesCache.clear();
	}

	/**
	 * Parses a frontmatter startLine value into a positive integer or undefined.
	 */
	private parseStartLine(value: unknown): number | undefined {
		if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
			return Math.floor(value);
		}
		if (typeof value === 'string') {
			const parsed = Number(value.trim());
			if (Number.isFinite(parsed) && parsed > 0) {
				return Math.floor(parsed);
			}
		}
		return undefined;
	}

	/**
	 * Gets cached or current frontmatter linter settings for a note file.
	 */
	getNoteFrontmatter(file: TFile): {
		rules?: FrontmatterLinterRules | string[];
		scope?: LiveLintScope;
		liveLint?: boolean;
		disabledRules?: string[];
		startLine?: number;
	} {
		const override = this.noteFrontmatterOverrides.get(file.path);
		if (override !== undefined) {
			return override;
		}
		const cache = this.app.metadataCache.getFileCache(file);
		const fmRules = cache?.frontmatter?.['linter-rules'] as
			| FrontmatterLinterRules
			| string[]
			| undefined;
		const fmScopeDirect = cache?.frontmatter?.['linter-scope'] as
			| LiveLintScope
			| undefined;
		const explicitScope =
			fmScopeDirect ??
			(fmRules && typeof fmRules === 'object' && !Array.isArray(fmRules)
				? fmRules.scope
				: undefined);

		const fmLiveDirect = (cache?.frontmatter?.['linter-live'] ??
			cache?.frontmatter?.['linter-live-lint']) as boolean | undefined;
		let explicitLive: boolean | undefined = undefined;
		if (typeof fmLiveDirect === 'boolean') {
			explicitLive = fmLiveDirect;
		} else if (fmRules && typeof fmRules === 'object' && !Array.isArray(fmRules)) {
			if (typeof fmRules.liveLint === 'boolean') {
				explicitLive = fmRules.liveLint;
			} else if (typeof (fmRules as { live?: boolean }).live === 'boolean') {
				explicitLive = (fmRules as { live?: boolean }).live;
			}
		}

		const fmDisabledRulesDirect = cache?.frontmatter?.['linter-disabled-rules'] as
			| unknown[]
			| undefined;
		let explicitDisabledRules: string[] | undefined = undefined;
		if (Array.isArray(fmDisabledRulesDirect)) {
			explicitDisabledRules = fmDisabledRulesDirect.filter(
				(r): r is string => typeof r === 'string',
			);
		} else if (
			fmRules &&
			typeof fmRules === 'object' &&
			!Array.isArray(fmRules) &&
			Array.isArray(fmRules.disabledRules)
		) {
			explicitDisabledRules = fmRules.disabledRules.filter(
				(r): r is string => typeof r === 'string',
			);
		}

		const explicitStartLine =
			this.parseStartLine(cache?.frontmatter?.['linter-start-line']) ??
			(fmRules && typeof fmRules === 'object' && !Array.isArray(fmRules)
				? this.parseStartLine(fmRules.startLine)
				: undefined);

		return {
			rules: fmRules,
			scope: explicitScope,
			liveLint: explicitLive,
			disabledRules: explicitDisabledRules,
			startLine: explicitStartLine,
		};
	}

	/**
	 * Ensures the configured rules folder exists in the vault.
	 */
	async ensureRulesFolder(): Promise<void> {
		const folderPath = normalizePath(this.getSettings().rulesFolderPath);
		if (!folderPath || folderPath === '.' || folderPath === '/') {
			return;
		}

		const folder = this.app.vault.getAbstractFileByPath(folderPath);
		if (!folder) {
			try {
				await this.app.vault.createFolder(folderPath);
			} catch (error) {
				// Ignore if folder was created concurrently
				console.warn(`[OfflineCustomLinter] Could not create folder "${folderPath}":`, error);
			}
		}
	}

	/**
	 * Scans the rules folder and compiles all active rules.
	 * Coalesces concurrent reloads without dropping changes that arrive mid-flight.
	 */
	async loadRules(): Promise<CompiledRule[]> {
		if (this.reloadDebounceTimer !== null) {
			window.clearTimeout(this.reloadDebounceTimer);
			this.reloadDebounceTimer = null;
		}
		if (this.loadRulesPromise) {
			this.pendingReload = true;
			return this.loadRulesPromise;
		}
		const run = async (): Promise<CompiledRule[]> => {
			let result = await this.internalLoadRules();
			while (this.pendingReload) {
				this.pendingReload = false;
				result = await this.internalLoadRules();
			}
			return result;
		};
		this.loadRulesPromise = run().finally(() => {
			this.loadRulesPromise = null;
		});
		return this.loadRulesPromise;
	}

	private scheduleReload(): void {
		if (this.reloadDebounceTimer !== null) {
			window.clearTimeout(this.reloadDebounceTimer);
		}
		this.reloadDebounceTimer = window.setTimeout(() => {
			this.reloadDebounceTimer = null;
			void this.loadRules();
		}, 50);
	}

	private collectRuleFilesInFolder(folderPath: string): TFile[] {
		const isRuleExt = (name: string): boolean => name.endsWith('.json') || name.endsWith('.md');
		const isRoot = !folderPath || folderPath === '.' || folderPath === '/';
		if (!isRoot && typeof this.app.vault.getAbstractFileByPath === 'function') {
			const folder = this.app.vault.getAbstractFileByPath(folderPath);
			if (folder && 'children' in folder && Array.isArray((folder as { children?: unknown[] }).children)) {
				const collected: TFile[] = [];
				const stack: TAbstractFile[] = [...(folder as { children: TAbstractFile[] }).children];
				while (stack.length > 0) {
					const item = stack.pop();
					if (!item) continue;
					if (item instanceof TFile) {
						if (isRuleExt(item.name)) {
							collected.push(item);
						}
					} else if ('children' in item && Array.isArray((item as { children?: unknown[] }).children)) {
						for (const child of (item as { children: TAbstractFile[] }).children) {
							stack.push(child);
						}
					}
				}
				return collected;
			}
		}

		const prefix = isRoot ? '' : `${folderPath}/`;
		return this.app.vault.getFiles().filter((file) => file.path.startsWith(prefix) && isRuleExt(file.name));
	}

	private async internalLoadRules(): Promise<CompiledRule[]> {
		const settings = this.getSettings();
		const folderPath = normalizePath(settings.rulesFolderPath);
		const disabledSet = new Set(settings.disabledRuleFiles);

		this.installedFiles.clear();
		this.loadedRuleFiles.clear();
		this.effectiveRulesCache.clear();

		const compiled: CompiledRule[] = [];
		const consistencyRules: Array<{ rule: ConsistencyRule; sourceFileName?: string }> = [];

		const ruleFiles = this.collectRuleFilesInFolder(folderPath).sort(
			(a, b) =>
				a.name.localeCompare(b.name, undefined, {
					numeric: true,
					sensitivity: 'base',
				}) ||
				a.path.localeCompare(b.path, undefined, {
					numeric: true,
					sensitivity: 'base',
				}),
		);

		const readResults = await Promise.all(
			ruleFiles.map(async (file) => {
				try {
					const content = await this.app.vault.read(file);
					return { file, content, error: null as unknown };
				} catch (error) {
					return { file, content: null, error };
				}
			}),
		);

		for (const { file, content, error: readError } of readResults) {
			const isMd = file.name.endsWith('.md');
			const isEnabled = !disabledSet.has(file.path) && !disabledSet.has(file.name);

			try {
				if (readError !== null || content === null) {
					throw readError instanceof Error
						? readError
						: new Error(typeof readError === 'string' ? readError : t('RULE_FILE_ERR_READ_FAILED'));
				}
				const parsed = parseRuleFileContent(content, isMd);

				const fileInfo: InstalledRuleFileInfo = {
					file,
					ruleFile: parsed,
					enabled: isEnabled,
				};
				this.installedFiles.set(file.path, fileInfo);

				const fileConsistencyRules: Array<{ rule: ConsistencyRule; sourceFileName?: string }> = [];
				for (const rule of parsed.rules) {
					if (rule.type === 'consistency') {
						fileConsistencyRules.push({
							rule,
							sourceFileName: file.name,
						});
					}
				}
				const fileCompiledRules = compileRules(parsed.rules, file.name);

				this.loadedRuleFiles.set(file.path, {
					fileInfo,
					compiledRules: fileCompiledRules,
					consistencyRules: fileConsistencyRules,
				});

				if (isEnabled) {
					consistencyRules.push(...fileConsistencyRules);
					compiled.push(...fileCompiledRules);
				}
			} catch (error) {
				const errMsg = error instanceof Error ? error.message : String(error);
				this.installedFiles.set(file.path, {
					file,
					ruleFile: null,
					enabled: isEnabled,
					parseError: t('RULE_FILE_PARSE_ERROR', { error: errMsg }),
				});
			}
		}

		this.cachedCompiledRules = compiled;
		this.cachedConsistencyMatcher = new ConsistencyMatcher(consistencyRules, {
			bracketMode: settings.consistencyBracketMode,
			bracketPairs: settings.bracketPairs,
			kanjiBoundaryGuard: settings.consistencyKanjiBoundary,
		});
		globalScanCache.bumpRulesRevision();
		this.notifyListeners();
		return this.cachedCompiledRules;
	}

	/**
	 * Rebuilds cached global compiled rules and consistency matcher from in-memory loaded files.
	 */
	private rebuildGlobalCaches(): void {
		const settings = this.getSettings();
		const compiled: CompiledRule[] = [];
		const consistencyRules: Array<{ rule: ConsistencyRule; sourceFileName?: string }> = [];
		for (const data of this.loadedRuleFiles.values()) {
			if (data.fileInfo.enabled) {
				compiled.push(...data.compiledRules);
				consistencyRules.push(...data.consistencyRules);
			}
		}
		this.cachedCompiledRules = compiled;
		this.cachedConsistencyMatcher = new ConsistencyMatcher(consistencyRules, {
			bracketMode: settings.consistencyBracketMode,
			bracketPairs: settings.bracketPairs,
			kanjiBoundaryGuard: settings.consistencyKanjiBoundary,
		});
		this.effectiveRulesCache.clear();
		globalScanCache.bumpRulesRevision();
		this.notifyListeners();
	}

	/**
	 * Rebuilds the cached consistency matcher with current bracket settings without re-reading rule files from disk.
	 */
	refreshConsistencyMatcher(): void {
		const settings = this.getSettings();
		const consistencyRules: Array<{ rule: ConsistencyRule; sourceFileName?: string }> = [];
		for (const data of this.loadedRuleFiles.values()) {
			if (data.fileInfo.enabled) {
				consistencyRules.push(...data.consistencyRules);
			}
		}
		this.cachedConsistencyMatcher = new ConsistencyMatcher(consistencyRules, {
			bracketMode: settings.consistencyBracketMode,
			bracketPairs: settings.bracketPairs,
			kanjiBoundaryGuard: settings.consistencyKanjiBoundary,
		});
		this.effectiveRulesCache.clear();
		globalScanCache.bumpRulesRevision();
		this.notifyListeners();
	}

	/**
	 * Returns the currently cached compiled rules (global default).
	 */
	getCompiledRules(): CompiledRule[] {
		return this.cachedCompiledRules;
	}

	/**
	 * Returns the currently cached consistency matcher (global default).
	 */
	getConsistencyMatcher(): ConsistencyMatcher {
		return this.cachedConsistencyMatcher;
	}

	/**
	 * Determines whether a specific rule file is active for the given note file,
	 * resolving cascading priority: Note Frontmatter > Folder Settings (with inheritance) > Global Settings.
	 */
	isRuleFileActiveForFile(
		fileInfo: InstalledRuleFileInfo,
		noteFile: TFile | null,
	): RuleFileActiveState {
		if (fileInfo.parseError) {
			return { enabled: false, source: 'global' };
		}

		const settings = this.getSettings();

		// 1. Note Frontmatter resolution
		if (noteFile) {
			const { rules: fmRules } = this.getNoteFrontmatter(noteFile);
			if (fmRules) {
				if (Array.isArray(fmRules)) {
					const isExplicit = fmRules.some(
						(r) => typeof r === 'string' && matchesRuleFileName(r, fileInfo.file),
					);
					if (isExplicit) {
						return { enabled: true, source: 'frontmatter' };
					}
				} else if (typeof fmRules === 'object') {
					const disabledList = Array.isArray(fmRules.disabled) ? fmRules.disabled : [];
					const enabledList = Array.isArray(fmRules.enabled) ? fmRules.enabled : [];

					const isExplicitlyDisabled = disabledList.some(
						(r) => typeof r === 'string' && matchesRuleFileName(r, fileInfo.file),
					);
					if (isExplicitlyDisabled) {
						return { enabled: false, source: 'frontmatter' };
					}

					const isExplicitlyEnabled = enabledList.some(
						(r) => typeof r === 'string' && matchesRuleFileName(r, fileInfo.file),
					);
					if (isExplicitlyEnabled) {
						return { enabled: true, source: 'frontmatter' };
					}
				}
			}
		}

		// 2. Folder Settings resolution (with inheritance from parent folders)
		if (noteFile && settings.folderRuleSettings && settings.folderRuleSettings.length > 0) {
			const noteParentPath = noteFile.parent ? normalizePath(noteFile.parent.path) : '';
			if (noteParentPath && noteParentPath !== '.' && noteParentPath !== '/') {
				const segments = noteParentPath.split('/');
				let cumulative = '';
				let folderState: RuleFileActiveState | null = null;
				for (const segment of segments) {
					cumulative = cumulative ? `${cumulative}/${segment}` : segment;
					const normFolder = normalizePath(cumulative);
					const folderSetting = settings.folderRuleSettings.find(
						(f) => normalizePath(f.folderPath) === normFolder,
					);
					if (folderSetting) {
						const fDisabled = folderSetting.disabledRuleFiles ?? [];
						const fEnabled = folderSetting.enabledRuleFiles ?? [];
						if (fDisabled.some((r) => matchesRuleFileName(r, fileInfo.file))) {
							folderState = { enabled: false, source: 'folder', sourceDetail: normFolder };
						} else if (fEnabled.some((r) => matchesRuleFileName(r, fileInfo.file))) {
							folderState = { enabled: true, source: 'folder', sourceDetail: normFolder };
						}
					}
				}
				if (folderState) {
					return folderState;
				}
			}
		}

		// 3. Global Settings resolution
		const disabledSet = new Set(settings.disabledRuleFiles);
		const isGlobalDisabled =
			disabledSet.has(fileInfo.file.path) ||
			disabledSet.has(fileInfo.file.name) ||
			Array.from(disabledSet).some((d) => matchesRuleFileName(d, fileInfo.file));

		return {
			enabled: !isGlobalDisabled,
			source: 'global',
		};
	}

	/**
	 * Computes compiled rules and consistency matcher active for the given note file.
	 * Uses the global cached matcher with zero allocation when no note/folder overrides apply,
	 * and caches per-file matchers by rules revision otherwise.
	 */
	getEffectiveRulesForFile(noteFile: TFile | null): {
		rules: CompiledRule[];
		consistencyMatcher: ConsistencyMatcher;
	} {
		const settings = this.getSettings();
		const hasFolderOverrides =
			noteFile !== null &&
			Array.isArray(settings.folderRuleSettings) &&
			settings.folderRuleSettings.length > 0;

		if (!noteFile) {
			return {
				rules: this.cachedCompiledRules,
				consistencyMatcher: this.cachedConsistencyMatcher,
			};
		}

		const fm = this.getNoteFrontmatter(noteFile);
		const hasNoteOverrides =
			fm.rules !== undefined || (fm.disabledRules !== undefined && fm.disabledRules.length > 0);

		if (!hasNoteOverrides && !hasFolderOverrides) {
			return {
				rules: this.cachedCompiledRules,
				consistencyMatcher: this.cachedConsistencyMatcher,
			};
		}

		const currentRev = globalScanCache.getRulesRevision();
		const fmKey = hasNoteOverrides ? JSON.stringify([fm.rules ?? null, fm.disabledRules ?? null]) : '';
		const cached = this.effectiveRulesCache.get(noteFile.path);
		if (cached && cached.rulesRev === currentRev && cached.fmKey === fmKey) {
			return {
				rules: cached.rules,
				consistencyMatcher: cached.consistencyMatcher,
			};
		}

		const compiled: CompiledRule[] = [];
		const consistencyRules: Array<{ rule: ConsistencyRule; sourceFileName?: string }> = [];
		const disabledRuleIds = fm.disabledRules && fm.disabledRules.length > 0
			? new Set(fm.disabledRules)
			: null;

		let matchesGlobal = !disabledRuleIds || disabledRuleIds.size === 0;
		for (const data of this.loadedRuleFiles.values()) {
			const activeState = this.isRuleFileActiveForFile(data.fileInfo, noteFile);
			if (activeState.enabled !== data.fileInfo.enabled) {
				matchesGlobal = false;
			}
			if (activeState.enabled) {
				if (disabledRuleIds && disabledRuleIds.size > 0) {
					for (const cr of data.compiledRules) {
						if (!disabledRuleIds.has(cr.rule.id)) {
							compiled.push(cr);
						}
					}
					for (const conRule of data.consistencyRules) {
						if (!disabledRuleIds.has(conRule.rule.id)) {
							consistencyRules.push(conRule);
						}
					}
				} else {
					compiled.push(...data.compiledRules);
					consistencyRules.push(...data.consistencyRules);
				}
			}
		}

		const result = matchesGlobal
			? {
				rules: this.cachedCompiledRules,
				consistencyMatcher: this.cachedConsistencyMatcher,
			}
			: {
				rules: compiled,
				consistencyMatcher: new ConsistencyMatcher(consistencyRules, {
					bracketMode: settings.consistencyBracketMode,
					bracketPairs: settings.bracketPairs,
					kanjiBoundaryGuard: settings.consistencyKanjiBoundary,
				}),
			};

		this.effectiveRulesCache.delete(noteFile.path);
		this.effectiveRulesCache.set(noteFile.path, {
			rulesRev: currentRev,
			fmKey,
			rules: result.rules,
			consistencyMatcher: result.consistencyMatcher,
		});
		while (this.effectiveRulesCache.size > 10) {
			const oldestKey = this.effectiveRulesCache.keys().next().value;
			if (oldestKey === undefined) break;
			this.effectiveRulesCache.delete(oldestKey);
		}

		return result;
	}

	/**
	 * Gets the set of individual rule IDs disabled in the note's frontmatter.
	 */
	getNoteDisabledRuleIds(file: TFile): Set<string> {
		const { disabledRules } = this.getNoteFrontmatter(file);
		return new Set(disabledRules ?? []);
	}

	/**
	 * Checks whether a specific rule ID is disabled in the note's frontmatter.
	 */
	isRuleDisabledForNote(file: TFile, ruleId: string): boolean {
		return this.getNoteDisabledRuleIds(file).has(ruleId);
	}

	/**
	 * Updates the note's frontmatter ("linter-rules.disabledRules") to enable or disable a specific rule ID for the note.
	 */
	async setNoteRuleDisabled(
		file: TFile,
		ruleId: string,
		disabled: boolean,
	): Promise<void> {
		await this.app.fileManager.processFrontMatter(
			file,
			(frontmatter: Record<string, unknown>) => {
				const current = frontmatter['linter-rules'] as
					| FrontmatterLinterRules
					| string[]
					| undefined;

				let enabledFiles: string[] = [];
				let disabledFiles: string[] = [];
				let disabledRules: string[] = [];

				if (Array.isArray(current)) {
					enabledFiles = [...current];
				} else if (current && typeof current === 'object') {
					enabledFiles = Array.isArray(current.enabled) ? [...current.enabled] : [];
					disabledFiles = Array.isArray(current.disabled) ? [...current.disabled] : [];
					disabledRules = Array.isArray(current.disabledRules)
						? current.disabledRules.filter((r): r is string => typeof r === 'string')
						: [];
				}

				if (Array.isArray(frontmatter['linter-disabled-rules'])) {
					for (const r of frontmatter['linter-disabled-rules'] as unknown[]) {
						if (typeof r === 'string' && !disabledRules.includes(r)) {
							disabledRules.push(r);
						}
					}
					delete frontmatter['linter-disabled-rules'];
				}

				disabledRules = disabledRules.filter((r) => r !== ruleId);
				if (disabled) {
					disabledRules.push(ruleId);
				}

				const existingScope =
					current && typeof current === 'object' && !Array.isArray(current)
						? current.scope
						: undefined;
				const existingLiveLint =
					current && typeof current === 'object' && !Array.isArray(current)
						? current.liveLint
						: undefined;
				const existingStartLine =
					this.parseStartLine(frontmatter['linter-start-line']) ??
					(current && typeof current === 'object' && !Array.isArray(current)
						? this.parseStartLine(current.startLine)
						: undefined);

				if (
					enabledFiles.length > 0 ||
					disabledFiles.length > 0 ||
					disabledRules.length > 0 ||
					existingScope !== undefined ||
					existingLiveLint !== undefined ||
					existingStartLine !== undefined
				) {
					const updatedFm: FrontmatterLinterRules = {};
					if (enabledFiles.length > 0) updatedFm.enabled = enabledFiles;
					if (disabledFiles.length > 0) updatedFm.disabled = disabledFiles;
					if (disabledRules.length > 0) updatedFm.disabledRules = disabledRules;
					if (existingScope !== undefined) updatedFm.scope = existingScope;
					if (existingLiveLint !== undefined) updatedFm.liveLint = existingLiveLint;
					if (existingStartLine !== undefined) updatedFm.startLine = existingStartLine;
					frontmatter['linter-rules'] = updatedFm;
					this.noteFrontmatterOverrides.set(file.path, {
						rules: updatedFm,
						scope: existingScope,
						liveLint: existingLiveLint,
						disabledRules: disabledRules.length > 0 ? disabledRules : undefined,
						startLine: existingStartLine,
					});
				} else {
					delete frontmatter['linter-rules'];
					this.noteFrontmatterOverrides.set(file.path, {
						rules: undefined,
						scope: existingScope,
						liveLint: existingLiveLint,
						disabledRules: undefined,
						startLine: existingStartLine,
					});
				}
			},
		);

		globalScanCache.bumpRulesRevision();
		this.notifyListeners();
	}

	/**
	 * Gets the explicit frontmatter configuration state for a rule file in a note.
	 */
	getNoteRuleFileState(
		file: TFile,
		ruleFileName: string,
	): 'inherited' | 'enabled' | 'disabled' {
		const { rules: fmRules } = this.getNoteFrontmatter(file);
		if (!fmRules) return 'inherited';

		const dummyFile: RuleFileIdentifiable = {
			name: ruleFileName,
			path: ruleFileName,
			basename: ruleFileName.replace(/\.(json|md)$/i, ''),
		};

		if (Array.isArray(fmRules)) {
			return fmRules.some((r) => typeof r === 'string' && matchesRuleFileName(r, dummyFile))
				? 'enabled'
				: 'inherited';
		}

		const disabledList = Array.isArray(fmRules.disabled) ? fmRules.disabled : [];
		const enabledList = Array.isArray(fmRules.enabled) ? fmRules.enabled : [];

		if (disabledList.some((r) => typeof r === 'string' && matchesRuleFileName(r, dummyFile))) {
			return 'disabled';
		}
		if (enabledList.some((r) => typeof r === 'string' && matchesRuleFileName(r, dummyFile))) {
			return 'enabled';
		}
		return 'inherited';
	}

	/**
	 * Updates the note's frontmatter ("linter-rules") to set the state of a rule file.
	 */
	async setNoteRuleFileState(
		file: TFile,
		ruleFileName: string,
		state: 'inherited' | 'enabled' | 'disabled',
	): Promise<void> {
		const dummyFile: RuleFileIdentifiable = {
			name: ruleFileName,
			path: ruleFileName,
			basename: ruleFileName.replace(/\.(json|md)$/i, ''),
		};

		await this.app.fileManager.processFrontMatter(
			file,
			(frontmatter: Record<string, unknown>) => {
				const current = frontmatter['linter-rules'] as
					| FrontmatterLinterRules
					| string[]
					| undefined;

				let enabled: string[] = [];
				let disabled: string[] = [];
				let disabledRules: string[] = [];

				if (Array.isArray(current)) {
					enabled = [...current];
				} else if (current && typeof current === 'object') {
					enabled = Array.isArray(current.enabled) ? [...current.enabled] : [];
					disabled = Array.isArray(current.disabled) ? [...current.disabled] : [];
					disabledRules = Array.isArray(current.disabledRules)
						? [...current.disabledRules]
						: [];
				}

				// Clean existing entries matching ruleFileName
				enabled = enabled.filter((r) => !matchesRuleFileName(r, dummyFile));
				disabled = disabled.filter((r) => !matchesRuleFileName(r, dummyFile));

				if (state === 'enabled') {
					enabled.push(ruleFileName);
				} else if (state === 'disabled') {
					disabled.push(ruleFileName);
				}

				const existingScope =
					current && typeof current === 'object' && !Array.isArray(current)
						? current.scope
						: undefined;
				const existingLiveLint =
					current && typeof current === 'object' && !Array.isArray(current)
						? current.liveLint
						: undefined;
				const existingStartLine =
					this.parseStartLine(frontmatter['linter-start-line']) ??
					(current && typeof current === 'object' && !Array.isArray(current)
						? this.parseStartLine(current.startLine)
						: undefined);

				if (
					enabled.length > 0 ||
					disabled.length > 0 ||
					disabledRules.length > 0 ||
					existingScope !== undefined ||
					existingLiveLint !== undefined ||
					existingStartLine !== undefined
				) {
					const updatedFm: FrontmatterLinterRules = {};
					if (enabled.length > 0) updatedFm.enabled = enabled;
					if (disabled.length > 0) updatedFm.disabled = disabled;
					if (disabledRules.length > 0) updatedFm.disabledRules = disabledRules;
					if (existingScope !== undefined) updatedFm.scope = existingScope;
					if (existingLiveLint !== undefined) updatedFm.liveLint = existingLiveLint;
					if (existingStartLine !== undefined) updatedFm.startLine = existingStartLine;
					frontmatter['linter-rules'] = updatedFm;
					this.noteFrontmatterOverrides.set(file.path, {
						rules: updatedFm,
						scope: existingScope,
						liveLint: existingLiveLint,
						disabledRules: disabledRules.length > 0 ? disabledRules : undefined,
						startLine: existingStartLine,
					});
				} else {
					delete frontmatter['linter-rules'];
					this.noteFrontmatterOverrides.set(file.path, {
						rules: undefined,
						scope: existingScope,
						liveLint: existingLiveLint,
						disabledRules: undefined,
						startLine: existingStartLine,
					});
				}
			},
		);

		globalScanCache.bumpRulesRevision();
		this.notifyListeners();
	}

	/**
	 * Gets the folder rule setting for a given folder path, if configured.
	 */
	getFolderRuleSetting(folderPath: string): FolderRuleSetting | undefined {
		const settings = this.getSettings();
		const normFolder = normalizePath(folderPath);
		return settings.folderRuleSettings?.find(
			(f) => normalizePath(f.folderPath) === normFolder,
		);
	}

	/**
	 * Sets the rule state for a specific folder path in settings.
	 */
	async setFolderRuleSetting(
		folderPath: string,
		ruleFileName: string,
		state: 'inherited' | 'enabled' | 'disabled',
	): Promise<void> {
		const settings = this.getSettings();
		const normFolder = normalizePath(folderPath);
		const folderSettings = settings.folderRuleSettings ? [...settings.folderRuleSettings] : [];

		let existing = folderSettings.find((f) => normalizePath(f.folderPath) === normFolder);
		if (!existing) {
			existing = { folderPath: normFolder, enabledRuleFiles: [], disabledRuleFiles: [] };
			folderSettings.push(existing);
		}

		let enabled = existing.enabledRuleFiles ? [...existing.enabledRuleFiles] : [];
		let disabled = existing.disabledRuleFiles ? [...existing.disabledRuleFiles] : [];

		const dummyFile: RuleFileIdentifiable = {
			name: ruleFileName,
			path: ruleFileName,
			basename: ruleFileName.replace(/\.(json|md)$/i, ''),
		};

		enabled = enabled.filter((r) => !matchesRuleFileName(r, dummyFile));
		disabled = disabled.filter((r) => !matchesRuleFileName(r, dummyFile));

		if (state === 'enabled') {
			enabled.push(ruleFileName);
		} else if (state === 'disabled') {
			disabled.push(ruleFileName);
		}

		existing.enabledRuleFiles = enabled.length > 0 ? enabled : undefined;
		existing.disabledRuleFiles = disabled.length > 0 ? disabled : undefined;

		// Clean up empty folder settings (preserve if liveLintScope or liveLintEnabled is specified)
		settings.folderRuleSettings = folderSettings.filter(
			(f) =>
				(f.enabledRuleFiles && f.enabledRuleFiles.length > 0) ||
				(f.disabledRuleFiles && f.disabledRuleFiles.length > 0) ||
				f.liveLintScope !== undefined ||
				f.liveLintEnabled !== undefined,
		);

		await this.saveSettings();
		globalScanCache.bumpRulesRevision();
		this.notifyListeners();
	}

	/**
	 * Sets the live lint scope for a specific folder path.
	 */
	async setFolderScopeSetting(
		folderPath: string,
		scope: LiveLintScope | 'inherited',
	): Promise<void> {
		const settings = this.getSettings();
		const normFolder = normalizePath(folderPath);
		const folderSettings = settings.folderRuleSettings ? [...settings.folderRuleSettings] : [];

		let existing = folderSettings.find((f) => normalizePath(f.folderPath) === normFolder);
		if (!existing) {
			if (scope === 'inherited') return;
			existing = {
				folderPath: normFolder,
				enabledRuleFiles: [],
				disabledRuleFiles: [],
				liveLintScope: scope,
			};
			folderSettings.push(existing);
		} else {
			if (scope === 'inherited') {
				delete existing.liveLintScope;
			} else {
				existing.liveLintScope = scope;
			}
		}

		// Clean up empty folder settings
		settings.folderRuleSettings = folderSettings.filter(
			(f) =>
				(f.enabledRuleFiles && f.enabledRuleFiles.length > 0) ||
				(f.disabledRuleFiles && f.disabledRuleFiles.length > 0) ||
				f.liveLintScope !== undefined ||
				f.liveLintEnabled !== undefined,
		);

		await this.saveSettings();
		globalScanCache.bumpRulesRevision();
		this.notifyListeners();
	}

	/**
	 * Sets the live lint enabled state for a specific folder path.
	 */
	async setFolderLiveLintSetting(
		folderPath: string,
		state: boolean | 'inherited',
	): Promise<void> {
		const settings = this.getSettings();
		const normFolder = normalizePath(folderPath);
		const folderSettings = settings.folderRuleSettings ? [...settings.folderRuleSettings] : [];

		let existing = folderSettings.find((f) => normalizePath(f.folderPath) === normFolder);
		if (!existing) {
			if (state === 'inherited') return;
			existing = {
				folderPath: normFolder,
				enabledRuleFiles: [],
				disabledRuleFiles: [],
				liveLintEnabled: state,
			};
			folderSettings.push(existing);
		} else {
			if (state === 'inherited') {
				delete existing.liveLintEnabled;
			} else {
				existing.liveLintEnabled = state;
			}
		}

		// Clean up empty folder settings
		settings.folderRuleSettings = folderSettings.filter(
			(f) =>
				(f.enabledRuleFiles && f.enabledRuleFiles.length > 0) ||
				(f.disabledRuleFiles && f.disabledRuleFiles.length > 0) ||
				f.liveLintScope !== undefined ||
				f.liveLintEnabled !== undefined,
		);

		await this.saveSettings();
		globalScanCache.bumpRulesRevision();
		this.notifyListeners();
	}

	/**
	 * Resolves the effective live lint scope for a note file,
	 * cascading: Note Frontmatter > Folder Settings (with inheritance) > Global Settings.
	 */
	getEffectiveScopeForFile(noteFile: TFile | null): {
		scope: LiveLintScope;
		source: RuleActivationSource;
		sourceDetail?: string;
	} {
		const settings = this.getSettings();

		// 1. Note Frontmatter resolution
		if (noteFile) {
			const { scope: explicitFmScope } = this.getNoteFrontmatter(noteFile);
			if (
				explicitFmScope === 'entire' ||
				explicitFmScope === 'section' ||
				explicitFmScope === 'parallel-section'
			) {
				return { scope: explicitFmScope, source: 'frontmatter' };
			}
		}

		// 2. Folder Settings resolution
		if (noteFile && settings.folderRuleSettings && settings.folderRuleSettings.length > 0) {
			const noteParentPath = noteFile.parent ? normalizePath(noteFile.parent.path) : '';
			if (noteParentPath && noteParentPath !== '.' && noteParentPath !== '/') {
				const segments = noteParentPath.split('/');
				let cumulative = '';
				let folderScope: { scope: LiveLintScope; sourceDetail: string } | null = null;
				for (const segment of segments) {
					cumulative = cumulative ? `${cumulative}/${segment}` : segment;
					const normFolder = normalizePath(cumulative);
					const folderSetting = settings.folderRuleSettings.find(
						(f) => normalizePath(f.folderPath) === normFolder,
					);
					if (folderSetting && folderSetting.liveLintScope) {
						folderScope = {
							scope: folderSetting.liveLintScope,
							sourceDetail: normFolder,
						};
					}
				}
				if (folderScope) {
					return {
						scope: folderScope.scope,
						source: 'folder',
						sourceDetail: folderScope.sourceDetail,
					};
				}
			}
		}

		// 3. Global Settings resolution
		return {
			scope: settings.liveLintScope ?? 'entire',
			source: 'global',
		};
	}

	/**
	 * Resolves the effective live linting state for a note file,
	 * cascading: Note Frontmatter > Folder Settings (with inheritance) > Global Settings.
	 */
	getEffectiveLiveLintingForFile(noteFile: TFile | null): {
		enabled: boolean;
		source: RuleActivationSource;
		sourceDetail?: string;
	} {
		const settings = this.getSettings();

		// 1. Note Frontmatter resolution
		if (noteFile) {
			const { liveLint: explicitFmLive } = this.getNoteFrontmatter(noteFile);
			if (typeof explicitFmLive === 'boolean') {
				return { enabled: explicitFmLive, source: 'frontmatter' };
			}
		}

		// 2. Folder Settings resolution
		if (noteFile && settings.folderRuleSettings && settings.folderRuleSettings.length > 0) {
			const noteParentPath = noteFile.parent ? normalizePath(noteFile.parent.path) : '';
			if (noteParentPath && noteParentPath !== '.' && noteParentPath !== '/') {
				const segments = noteParentPath.split('/');
				let cumulative = '';
				let folderLive: { enabled: boolean; sourceDetail: string } | null = null;
				for (const segment of segments) {
					cumulative = cumulative ? `${cumulative}/${segment}` : segment;
					const normFolder = normalizePath(cumulative);
					const folderSetting = settings.folderRuleSettings.find(
						(f) => normalizePath(f.folderPath) === normFolder,
					);
					if (folderSetting && typeof folderSetting.liveLintEnabled === 'boolean') {
						folderLive = {
							enabled: folderSetting.liveLintEnabled,
							sourceDetail: normFolder,
						};
					}
				}
				if (folderLive) {
					return {
						enabled: folderLive.enabled,
						source: 'folder',
						sourceDetail: folderLive.sourceDetail,
					};
				}
			}
		}

		// 3. Global Settings resolution
		return {
			enabled: settings.liveLintEnabled ?? true,
			source: 'global',
		};
	}

	/**
	 * Gets explicit note frontmatter live lint scope state.
	 */
	getNoteScopeState(file: TFile): {
		scope: LiveLintScope | 'inherited';
	} {
		const { scope: explicit } = this.getNoteFrontmatter(file);
		if (explicit === 'entire' || explicit === 'section' || explicit === 'parallel-section') {
			return { scope: explicit };
		}
		return { scope: 'inherited' };
	}

	/**
	 * Gets explicit note frontmatter live lint state.
	 */
	getNoteLiveLintState(file: TFile): {
		liveLint: boolean | 'inherited';
	} {
		const { liveLint: explicit } = this.getNoteFrontmatter(file);
		if (typeof explicit === 'boolean') {
			return { liveLint: explicit };
		}
		return { liveLint: 'inherited' };
	}

	/**
	 * Updates the note's frontmatter ("linter-rules" or "linter-scope") live lint scope.
	 */
	async setNoteScopeState(
		file: TFile,
		scope: LiveLintScope | 'inherited',
	): Promise<void> {
		await this.app.fileManager.processFrontMatter(
			file,
			(frontmatter: Record<string, unknown>) => {
				const current = frontmatter['linter-rules'] as
					| FrontmatterLinterRules
					| string[]
					| undefined;

				const existingLiveLint =
					current && typeof current === 'object' && !Array.isArray(current)
						? current.liveLint
						: undefined;
				const existingDisabledRules =
					current &&
						typeof current === 'object' &&
						!Array.isArray(current) &&
						Array.isArray(current.disabledRules)
						? current.disabledRules
						: undefined;
				const existingStartLine =
					this.parseStartLine(frontmatter['linter-start-line']) ??
					(current && typeof current === 'object' && !Array.isArray(current)
						? this.parseStartLine(current.startLine)
						: undefined);

				if (scope === 'inherited') {
					if (frontmatter['linter-scope'] !== undefined) {
						delete frontmatter['linter-scope'];
					}
					if (current && typeof current === 'object' && !Array.isArray(current)) {
						delete current.scope;
						if (
							(!current.enabled || current.enabled.length === 0) &&
							(!current.disabled || current.disabled.length === 0) &&
							(!current.disabledRules || current.disabledRules.length === 0) &&
							current.liveLint === undefined &&
							this.parseStartLine(current.startLine) === undefined
						) {
							delete frontmatter['linter-rules'];
						}
					}
					this.noteFrontmatterOverrides.set(file.path, {
						rules: frontmatter['linter-rules'] as FrontmatterLinterRules | string[] | undefined,
						scope: undefined,
						liveLint: existingLiveLint,
						disabledRules: existingDisabledRules,
						startLine: existingStartLine,
					});
				} else {
					if (frontmatter['linter-scope'] !== undefined) {
						delete frontmatter['linter-scope'];
					}
					if (Array.isArray(current)) {
						frontmatter['linter-rules'] = {
							enabled: [...current],
							scope: scope,
						};
					} else if (current && typeof current === 'object') {
						current.scope = scope;
					} else {
						frontmatter['linter-rules'] = { scope };
					}
					this.noteFrontmatterOverrides.set(file.path, {
						rules: frontmatter['linter-rules'] as FrontmatterLinterRules | string[] | undefined,
						scope: scope,
						liveLint: existingLiveLint,
						disabledRules: existingDisabledRules,
						startLine: existingStartLine,
					});
				}
			},
		);

		globalScanCache.bumpRulesRevision();
		this.notifyListeners();
	}

	/**
	 * Updates the note's frontmatter ("linter-rules.liveLint" or "linter-live") live lint state.
	 */
	async setNoteLiveLintState(
		file: TFile,
		state: boolean | 'inherited',
	): Promise<void> {
		await this.app.fileManager.processFrontMatter(
			file,
			(frontmatter: Record<string, unknown>) => {
				const current = frontmatter['linter-rules'] as
					| FrontmatterLinterRules
					| string[]
					| undefined;

				const existingScope =
					current && typeof current === 'object' && !Array.isArray(current)
						? current.scope
						: undefined;
				const existingDisabledRules =
					current &&
						typeof current === 'object' &&
						!Array.isArray(current) &&
						Array.isArray(current.disabledRules)
						? current.disabledRules
						: undefined;
				const existingStartLine =
					this.parseStartLine(frontmatter['linter-start-line']) ??
					(current && typeof current === 'object' && !Array.isArray(current)
						? this.parseStartLine(current.startLine)
						: undefined);

				if (state === 'inherited') {
					if (frontmatter['linter-live'] !== undefined) {
						delete frontmatter['linter-live'];
					}
					if (frontmatter['linter-live-lint'] !== undefined) {
						delete frontmatter['linter-live-lint'];
					}
					if (current && typeof current === 'object' && !Array.isArray(current)) {
						delete current.liveLint;
						delete (current as { live?: boolean }).live;
						if (
							(!current.enabled || current.enabled.length === 0) &&
							(!current.disabled || current.disabled.length === 0) &&
							(!current.disabledRules || current.disabledRules.length === 0) &&
							current.scope === undefined &&
							this.parseStartLine(current.startLine) === undefined
						) {
							delete frontmatter['linter-rules'];
						}
					}
					this.noteFrontmatterOverrides.set(file.path, {
						rules: frontmatter['linter-rules'] as FrontmatterLinterRules | string[] | undefined,
						scope: existingScope,
						liveLint: undefined,
						disabledRules: existingDisabledRules,
						startLine: existingStartLine,
					});
				} else {
					if (frontmatter['linter-live'] !== undefined) {
						delete frontmatter['linter-live'];
					}
					if (frontmatter['linter-live-lint'] !== undefined) {
						delete frontmatter['linter-live-lint'];
					}
					if (Array.isArray(current)) {
						frontmatter['linter-rules'] = {
							enabled: [...current],
							liveLint: state,
						};
					} else if (current && typeof current === 'object') {
						current.liveLint = state;
					} else {
						frontmatter['linter-rules'] = { liveLint: state };
					}
					this.noteFrontmatterOverrides.set(file.path, {
						rules: frontmatter['linter-rules'] as FrontmatterLinterRules | string[] | undefined,
						scope: existingScope,
						liveLint: state,
						disabledRules: existingDisabledRules,
						startLine: existingStartLine,
					});
				}
			},
		);

		globalScanCache.bumpRulesRevision();
		this.notifyListeners();
	}

	/**
	 * Gets the configured 1-based start line for linting a note (0 means no restriction).
	 */
	getNoteStartLine(file: TFile | null): number {
		if (!file) return 0;
		const { startLine } = this.getNoteFrontmatter(file);
		return startLine ?? 0;
	}

	/**
	 * Updates the note's frontmatter ("linter-rules.startLine") to set the starting line for linting.
	 * Passing 0 or <= 0 removes the restriction (default).
	 */
	async setNoteStartLine(file: TFile, startLine: number): Promise<void> {
		const normalized = this.parseStartLine(startLine);

		await this.app.fileManager.processFrontMatter(
			file,
			(frontmatter: Record<string, unknown>) => {
				const current = frontmatter['linter-rules'] as
					| FrontmatterLinterRules
					| string[]
					| undefined;

				const existingScope =
					current && typeof current === 'object' && !Array.isArray(current)
						? current.scope
						: undefined;
				const existingLiveLint =
					current && typeof current === 'object' && !Array.isArray(current)
						? current.liveLint
						: undefined;
				const existingDisabledRules =
					current &&
						typeof current === 'object' &&
						!Array.isArray(current) &&
						Array.isArray(current.disabledRules)
						? current.disabledRules
						: undefined;

				if (normalized === undefined) {
					if (frontmatter['linter-start-line'] !== undefined) {
						delete frontmatter['linter-start-line'];
					}
					if (current && typeof current === 'object' && !Array.isArray(current)) {
						delete current.startLine;
						if (
							(!current.enabled || current.enabled.length === 0) &&
							(!current.disabled || current.disabled.length === 0) &&
							(!current.disabledRules || current.disabledRules.length === 0) &&
							current.scope === undefined &&
							current.liveLint === undefined
						) {
							delete frontmatter['linter-rules'];
						}
					}
					this.noteFrontmatterOverrides.set(file.path, {
						rules: frontmatter['linter-rules'] as FrontmatterLinterRules | string[] | undefined,
						scope: existingScope,
						liveLint: existingLiveLint,
						disabledRules: existingDisabledRules,
						startLine: undefined,
					});
				} else {
					if (frontmatter['linter-start-line'] !== undefined) {
						delete frontmatter['linter-start-line'];
					}
					if (Array.isArray(current)) {
						frontmatter['linter-rules'] = {
							enabled: [...current],
							startLine: normalized,
						};
					} else if (current && typeof current === 'object') {
						current.startLine = normalized;
					} else {
						frontmatter['linter-rules'] = { startLine: normalized };
					}
					this.noteFrontmatterOverrides.set(file.path, {
						rules: frontmatter['linter-rules'] as FrontmatterLinterRules | string[] | undefined,
						scope: existingScope,
						liveLint: existingLiveLint,
						disabledRules: existingDisabledRules,
						startLine: normalized,
					});
				}
			},
		);

		globalScanCache.bumpRulesRevision();
		this.notifyListeners();
	}

	/**
	 * Removes all rule customizations for a folder.
	 */
	async removeFolderRuleSetting(folderPath: string): Promise<void> {
		const settings = this.getSettings();
		const normFolder = normalizePath(folderPath);
		if (settings.folderRuleSettings) {
			settings.folderRuleSettings = settings.folderRuleSettings.filter(
				(f) => normalizePath(f.folderPath) !== normFolder,
			);
			await this.saveSettings();
			globalScanCache.bumpRulesRevision();
			this.notifyListeners();
		}
	}

	/**
	 * Returns metadata about all installed rule files in the vault, already sorted by file name.
	 */
	getInstalledRuleFiles(): InstalledRuleFileInfo[] {
		return Array.from(this.installedFiles.values());
	}

	/**
	 * Checks if a rule ID already exists across installed rule files.
	 * If excludeRuleId is provided, that ID is ignored (useful when editing an existing rule).
	 */
	hasRuleId(id: string, excludeRuleId?: string): boolean {
		const targetId = id.trim();
		if (!targetId) return false;
		for (const fileInfo of this.installedFiles.values()) {
			if (!fileInfo.ruleFile || !Array.isArray(fileInfo.ruleFile.rules)) {
				continue;
			}
			for (const r of fileInfo.ruleFile.rules) {
				if (excludeRuleId && r.id === excludeRuleId) {
					continue;
				}
				if (r.id === targetId) {
					return true;
				}
			}
		}
		return false;
	}

	/**
	 * Enables or disables a rule file and updates settings without re-reading files from disk.
	 */
	async toggleRuleFile(filePath: string, enabled: boolean): Promise<void> {
		const settings = this.getSettings();
		const disabledSet = new Set(settings.disabledRuleFiles);

		if (enabled) {
			disabledSet.delete(filePath);
		} else {
			disabledSet.add(filePath);
		}

		settings.disabledRuleFiles = Array.from(disabledSet);
		await this.saveSettings();

		const fileInfo = this.installedFiles.get(filePath);
		if (fileInfo) {
			fileInfo.enabled = enabled;
			this.rebuildGlobalCaches();
		} else {
			await this.loadRules();
		}
	}

	/**
	 * Saves or updates a rule file in the rules folder.
	 * Formats in compact single-line-per-rule JSON, and wraps in Markdown if file is .md.
	 */
	async saveRuleFile(fileName: string, ruleFile: RuleFile): Promise<TFile> {
		await this.ensureRulesFolder();
		const folderPath = normalizePath(this.getSettings().rulesFolderPath);

		let cleanName = validateSafeRuleFileName(fileName);
		const isExplicitJson = cleanName.endsWith('.json');
		const isExplicitMd = cleanName.endsWith('.md');

		if (!isExplicitJson && !isExplicitMd) {
			// Default to .md so user can edit directly in Obsidian editor!
			cleanName = `${cleanName}.md`;
		}

		const isMarkdown = cleanName.endsWith('.md');
		const isRoot = !folderPath || folderPath === '.' || folderPath === '/';
		const fullPath = normalizePath(isRoot ? cleanName : `${folderPath}/${cleanName}`);
		if (!isRoot && (!fullPath.startsWith(`${folderPath}/`) || fullPath.slice(folderPath.length + 1) !== cleanName)) {
			throw new CatalogValidationError(
				'INVALID_FILENAME',
				`Resolved rule file path escapes rules folder: "${fileName}"`,
				'CATALOG_ERR_INVALID_FILENAME',
			);
		}
		const content = serializeRuleFile(ruleFile, isMarkdown);

		const existing = this.app.vault.getAbstractFileByPath(fullPath);
		if (existing instanceof TFile) {
			await this.app.vault.modify(existing, content);
			await this.loadRules();
			return existing;
		}

		const created = await this.app.vault.create(fullPath, content);
		await this.loadRules();
		return created;
	}

	/**
	 * Deletes a rule file from the vault.
	 */
	async deleteRuleFile(file: TFile): Promise<void> {
		await this.app.fileManager.trashFile(file);
		await this.loadRules();
	}

	/**
	 * Subscribes to rule update events.
	 */
	onRulesUpdated(callback: (rules: CompiledRule[]) => void): () => void {
		this.listeners.add(callback);
		return () => {
			this.listeners.delete(callback);
		};
	}

	private notifyListeners(): void {
		for (const listener of this.listeners) {
			try {
				listener(this.cachedCompiledRules);
			} catch (err) {
				console.error('[OfflineCustomLinter] Error in rule update listener:', err);
			}
		}
	}

	private serializeLinterFrontmatter(file: TFile): string {
		const cache = this.app.metadataCache.getFileCache(file);
		const fm: Record<string, unknown> | undefined = cache?.frontmatter;
		if (!fm) return '';
		const relevant = {
			rules: fm['linter-rules'],
			scope: fm['linter-scope'],
			live: fm['linter-live'],
			liveLint: fm['linter-live-lint'],
			disabledRules: fm['linter-disabled-rules'],
			startLine: fm['linter-start-line'],
		};
		if (
			relevant.rules === undefined &&
			relevant.scope === undefined &&
			relevant.live === undefined &&
			relevant.liveLint === undefined &&
			relevant.disabledRules === undefined &&
			relevant.startLine === undefined
		) {
			return '';
		}
		return JSON.stringify(relevant);
	}

	private registerVaultWatchers(): void {
		const isInRulesFolder = (path: string): boolean => {
			const folderPath = normalizePath(this.getSettings().rulesFolderPath);
			if (!folderPath || folderPath === '.' || folderPath === '/') {
				return true;
			}
			return path.startsWith(`${folderPath}/`);
		};

		const isRelevantFile = (file: TAbstractFile): boolean => {
			if (!(file instanceof TFile) || (!file.name.endsWith('.json') && !file.name.endsWith('.md'))) {
				return false;
			}
			return isInRulesFolder(file.path);
		};

		this.vaultEventRefs.push(
			this.app.vault.on('create', (file) => {
				if (isRelevantFile(file)) {
					this.scheduleReload();
				}
			}),
		);

		this.vaultEventRefs.push(
			this.app.vault.on('modify', (file) => {
				if (isRelevantFile(file)) {
					this.scheduleReload();
				}
			}),
		);

		this.vaultEventRefs.push(
			this.app.vault.on('delete', (file) => {
				this.noteFrontmatterOverrides.delete(file.path);
				this.lastKnownFrontmatterSnapshots.delete(file.path);
				this.effectiveRulesCache.delete(file.path);
				if (isRelevantFile(file)) {
					this.scheduleReload();
				}
			}),
		);

		this.vaultEventRefs.push(
			this.app.vault.on('rename', (file, oldPath) => {
				this.noteFrontmatterOverrides.delete(oldPath);
				this.lastKnownFrontmatterSnapshots.delete(oldPath);
				this.effectiveRulesCache.delete(oldPath);
				if (isRelevantFile(file) || isInRulesFolder(oldPath)) {
					this.scheduleReload();
				}
			}),
		);

		this.metadataEventRefs.push(
			this.app.metadataCache.on('changed', (file) => {
				if (!file.name.endsWith('.md')) return;
				const nextSnapshot = this.serializeLinterFrontmatter(file);
				const prevSnapshot = this.lastKnownFrontmatterSnapshots.get(file.path);
				this.noteFrontmatterOverrides.delete(file.path);

				if (prevSnapshot === undefined) {
					this.lastKnownFrontmatterSnapshots.set(file.path, nextSnapshot);
					if (nextSnapshot === '') {
						// Routine edit on a note without linter frontmatter: keep incremental scan state intact
						return;
					}
				} else if (prevSnapshot === nextSnapshot) {
					// Metadata changed (e.g. headings/links/tags) but linter frontmatter is unchanged
					return;
				} else {
					this.lastKnownFrontmatterSnapshots.set(file.path, nextSnapshot);
				}

				this.effectiveRulesCache.delete(file.path);
				globalScanCache.bumpRulesRevision();
				this.notifyListeners();
			}),
		);
	}
}
