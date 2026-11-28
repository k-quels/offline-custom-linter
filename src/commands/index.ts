import { Editor, MarkdownFileInfo, MarkdownView, Notice } from 'obsidian';
import type { EditorView } from '@codemirror/view';
import type OfflineCustomLinterPlugin from '../main';
import { CancellationToken, getLineStartOffset, scanText, scanTextAsync } from '../linter/scanner';
import { globalScanCache } from '../linter/scanCache';
import {
	getCurrentSectionAtOffset,
	getParallelSectionAtOffset,
	getSectionAtOffset,
} from '../linter/sectionHelper';
import { t } from '../lang/helpers';
import { LintIssue } from '../rules/types';

/**
 * Registers all plugin commands.
 */
export function registerCommands(plugin: OfflineCustomLinterPlugin): void {
	// 1. Check entire note (explicitly forces entire note scan)
	plugin.addCommand({
		id: 'check-entire-note',
		name: t('COMMAND_CHECK_ENTIRE_NOTE'),
		editorCallback: async (editor: Editor, ctx: MarkdownView | MarkdownFileInfo) => {
			const issues = await getOrScanIssues(editor, plugin, true);

			if (issues.length === 0) {
				new Notice(t('COMMAND_NOTICE_NO_ISSUES'));
			} else {
				new Notice(t('COMMAND_NOTICE_ISSUES_COUNT', { count: issues.length }));
				if (ctx instanceof MarkdownView && plugin.proofreadingManager) {
					plugin.proofreadingManager.openBar(ctx);
				}
			}
		},
	});

	// 2. Check current section
	plugin.addCommand({
		id: 'check-current-section',
		name: t('COMMAND_CHECK_CURRENT_SECTION'),
		editorCallback: async (editor: Editor, ctx: MarkdownView | MarkdownFileInfo) => {
			const text = editor.getValue();
			const cursor = editor.getCursor();
			const cursorOffset = editor.posToOffset(cursor);
			const section = getSectionAtOffset(text, cursorOffset);
			const sectionText = text.slice(section.from, section.to);

			const scanCtx = resolveScanContext(plugin, text);
			const issues = await runScanWithProgress(sectionText, scanCtx.effective.rules, {
				baseOffset: section.from,
				consistencyMatcher: scanCtx.effective.consistencyMatcher,
				ignoreFrontmatter: scanCtx.ignoreFrontmatter,
				startOffset: scanCtx.startOffset,
			});
			if (issues === null) return;

			applySectionLineOffsets(editor, section.from, issues);
			plugin.setLastScanIssues(issues);

			if (issues.length === 0) {
				new Notice(t('COMMAND_NOTICE_NO_ISSUES'));
			} else {
				new Notice(t('COMMAND_NOTICE_ISSUES_COUNT', { count: issues.length }));
				if (ctx instanceof MarkdownView && plugin.proofreadingManager) {
					plugin.proofreadingManager.openBar(ctx);
				}
			}
		},
	});

	// 3. Open proofreading issue list (toggle)
	plugin.addCommand({
		id: 'open-issue-list',
		name: t('COMMAND_OPEN_ISSUE_LIST'),
		editorCallback: async (editor: Editor, ctx: MarkdownView | MarkdownFileInfo) => {
			if (ctx instanceof MarkdownView && plugin.proofreadingManager) {
				await getOrScanIssues(editor, plugin, false);
				plugin.proofreadingManager.toggleDrawerForView(ctx);
			}
		},
	});

	// 4. Toggle proofreading bar
	plugin.addCommand({
		id: 'toggle-proofreading-bar',
		name: t('COMMAND_TOGGLE_PROOFREADING_BAR'),
		editorCallback: async (editor: Editor, ctx: MarkdownView | MarkdownFileInfo) => {
			if (ctx instanceof MarkdownView) {
				if (!plugin.proofreadingManager.isBarActive(ctx)) {
					await getOrScanIssues(editor, plugin, false);
				}
				plugin.proofreadingManager.toggleBar(ctx);
			}
		},
	});

	// 5. Toggle live linting
	plugin.addCommand({
		id: 'toggle-live-linting',
		name: t('COMMAND_TOGGLE_LIVE_LINT'),
		callback: async () => {
			const newState = !plugin.settings.liveLintEnabled;
			plugin.settings.liveLintEnabled = newState;
			await plugin.saveSettings();
			plugin.toggleLiveLint(newState);

			new Notice(
				newState
					? t('COMMAND_NOTICE_LIVE_LINT_ENABLED')
					: t('COMMAND_NOTICE_LIVE_LINT_DISABLED'),
			);
		},
	});

	// 6. Jump to next issue (respects configured liveLintScope)
	plugin.addCommand({
		id: 'jump-next-issue',
		name: t('COMMAND_NEXT_ISSUE'),
		editorCallback: async (editor: Editor, ctx: MarkdownView | MarkdownFileInfo) => {
			await jumpToIssue(editor, plugin, 'next', ctx);
		},
	});

	// 7. Jump to previous issue (respects configured liveLintScope)
	plugin.addCommand({
		id: 'jump-prev-issue',
		name: t('COMMAND_PREV_ISSUE'),
		editorCallback: async (editor: Editor, ctx: MarkdownView | MarkdownFileInfo) => {
			await jumpToIssue(editor, plugin, 'prev', ctx);
		},
	});
}

function getEffectiveRulesSafe(
	plugin: OfflineCustomLinterPlugin,
	activeFile: ReturnType<OfflineCustomLinterPlugin['app']['workspace']['getActiveFile']>,
) {
	if (typeof plugin.ruleManager.getEffectiveRulesForFile === 'function') {
		return plugin.ruleManager.getEffectiveRulesForFile(activeFile);
	}
	return {
		rules: plugin.ruleManager.getCompiledRules(),
		consistencyMatcher: plugin.ruleManager.getConsistencyMatcher(),
	};
}

function getEffectiveScopeSafe(
	plugin: OfflineCustomLinterPlugin,
	activeFile: ReturnType<OfflineCustomLinterPlugin['app']['workspace']['getActiveFile']>,
) {
	if (typeof plugin.ruleManager.getEffectiveScopeForFile === 'function') {
		return plugin.ruleManager.getEffectiveScopeForFile(activeFile).scope;
	}
	return plugin.settings.liveLintScope ?? 'entire';
}

function getNoteStartLineSafe(
	plugin: OfflineCustomLinterPlugin,
	activeFile: ReturnType<OfflineCustomLinterPlugin['app']['workspace']['getActiveFile']>,
): number {
	if (activeFile && typeof plugin.ruleManager.getNoteStartLine === 'function') {
		return plugin.ruleManager.getNoteStartLine(activeFile);
	}
	return 0;
}

function resolveScanContext(plugin: OfflineCustomLinterPlugin, text: string) {
	const activeFile = plugin.app?.workspace?.getActiveFile?.() ?? null;
	const fileKey = activeFile?.path ?? 'active-doc';
	const ignoreFrontmatter = plugin.settings.ignoreFrontmatter ?? true;
	const startLine = getNoteStartLineSafe(plugin, activeFile);
	const startOffset = startLine > 1 ? getLineStartOffset(text, startLine) : 0;
	const effective = getEffectiveRulesSafe(plugin, activeFile);
	return { activeFile, fileKey, ignoreFrontmatter, startLine, startOffset, effective };
}

function applySectionLineOffsets(editor: Editor, sectionFrom: number, issues: LintIssue[]): void {
	if (issues.length === 0) return;
	const basePos = editor.offsetToPos(sectionFrom);
	for (const issue of issues) {
		const relLine = issue.line;
		issue.line = basePos.line + relLine;
		issue.col = relLine === 1 && basePos.ch > 0 ? basePos.ch + issue.col + 1 : issue.col + 1;
	}
}

async function runScanWithProgress(
	text: string,
	rules: ReturnType<OfflineCustomLinterPlugin['ruleManager']['getCompiledRules']>,
	options: Parameters<typeof scanTextAsync>[2],
): Promise<LintIssue[] | null> {
	if (text.length < 30000) {
		return scanText(text, rules, options);
	}

	const token = new CancellationToken();
	const noticeRef: { current: Notice | null } = { current: null };
	const noticeTimer = window.setTimeout(() => {
		if (token.isCancelled) return;
		const frag = createFragment();
		const container = frag.createDiv({ cls: 'offline-custom-linter-notice-scanning' });
		container.createSpan({ text: t('STATUS_SCANNING') });
		const cancelBtn = container.createEl('button', {
			cls: 'offline-custom-linter-notice-cancel-btn',
			text: t('BUTTON_CANCEL_SCAN'),
			type: 'button',
		});
		cancelBtn.addEventListener('click', (ev) => {
			ev.preventDefault();
			ev.stopPropagation();
			token.cancel();
			noticeRef.current?.hide();
			noticeRef.current = null;
			new Notice(t('NOTICE_SCAN_CANCELLED'));
		});
		noticeRef.current = new Notice(frag, 0);
	}, 1000);

	try {
		return await scanTextAsync(text, rules, {
			...options,
			cancellationToken: token,
		});
	} catch (e) {
		console.error('[OfflineCustomLinter] Scan error:', e);
		return [];
	} finally {
		window.clearTimeout(noticeTimer);
		noticeRef.current?.hide();
		noticeRef.current = null;
	}
}

/**
 * Retrieves cached issues if the document is unchanged, or scans and caches them respecting scope.
 */
async function getOrScanIssues(
	editor: Editor,
	plugin: OfflineCustomLinterPlugin,
	forceEntire = false,
): Promise<LintIssue[]> {
	const text = editor.getValue();
	const activeFile = plugin.app?.workspace?.getActiveFile?.() ?? null;
	const fileKey = activeFile?.path ?? 'active-doc';
	const effectiveScope = forceEntire
		? 'entire'
		: getEffectiveScopeSafe(plugin, activeFile);

	const ignoreFrontmatter = plugin.settings.ignoreFrontmatter ?? true;
	const startLine = getNoteStartLineSafe(plugin, activeFile);
	const startOffset = startLine > 1 ? getLineStartOffset(text, startLine) : 0;

	// 1. Scoped scanning (section or parallel-section)
	if (effectiveScope !== 'entire') {
		const cursorOffset = editor.posToOffset(editor.getCursor());
		const range =
			effectiveScope === 'section'
				? getCurrentSectionAtOffset(text, cursorOffset)
				: getParallelSectionAtOffset(text, cursorOffset);
		const sectionText = text.slice(range.from, range.to);
		const cacheKey = `${fileKey}:${effectiveScope}:${range.from}-${range.to}`;

		const cached = globalScanCache.get(cacheKey, sectionText);
		if (cached !== null) {
			plugin.setLastScanIssues(cached);
			return cached;
		}

		const effective = getEffectiveRulesSafe(plugin, activeFile);
		const issues = await runScanWithProgress(sectionText, effective.rules, {
			baseOffset: range.from,
			consistencyMatcher: effective.consistencyMatcher,
			ignoreFrontmatter,
			startOffset,
		});
		if (issues === null) {
			return [];
		}

		applySectionLineOffsets(editor, range.from, issues);
		globalScanCache.set(cacheKey, sectionText, issues);
		plugin.setLastScanIssues(issues);
		return issues;
	}

	// 2. Entire document scanning
	const cached = globalScanCache.get(fileKey, text);
	if (cached !== null) {
		plugin.setLastScanIssues(cached);
		return cached;
	}

	const effective = getEffectiveRulesSafe(plugin, activeFile);
	const issues = await runScanWithProgress(text, effective.rules, {
		consistencyMatcher: effective.consistencyMatcher,
		ignoreFrontmatter,
		startLine,
		startOffset,
	});
	if (issues !== null) {
		globalScanCache.set(fileKey, text, issues);
		plugin.setLastScanIssues(issues);
		return issues;
	}
	return [];
}

async function jumpToIssue(
	editor: Editor,
	plugin: OfflineCustomLinterPlugin,
	direction: 'next' | 'prev',
	ctx?: MarkdownView | MarkdownFileInfo,
): Promise<void> {
	const issues = await getOrScanIssues(editor, plugin, false);

	if (issues.length === 0) {
		new Notice(t('COMMAND_NOTICE_NO_ISSUES'));
		return;
	}

	const cursor = editor.getCursor();
	const cursorOffset = editor.posToOffset(cursor);

	let target: LintIssue | undefined;
	if (direction === 'next') {
		target = issues.find((issue) => issue.from > cursorOffset);
	} else {
		for (let i = issues.length - 1; i >= 0; i--) {
			const candidate = issues[i];
			if (candidate && candidate.to < cursorOffset) {
				target = candidate;
				break;
			}
		}
	}

	if (!target) {
		new Notice(
			direction === 'next'
				? t('COMMAND_NOTICE_NO_NEXT_ISSUE')
				: t('COMMAND_NOTICE_NO_PREV_ISSUE'),
		);
		return;
	}

	const fromPos = editor.offsetToPos(target.from);
	const toPos = editor.offsetToPos(target.to);
	const cmView = (editor as unknown as { cm?: EditorView }).cm;
	if (plugin.linterManager) {
		plugin.linterManager.runProgrammaticCursorChange(cmView, () => {
			editor.setSelection(fromPos, toPos);
			editor.scrollIntoView({ from: fromPos, to: toPos }, true);
		});
	} else {
		editor.setSelection(fromPos, toPos);
		editor.scrollIntoView({ from: fromPos, to: toPos }, true);
	}

	if (ctx instanceof MarkdownView) {
		const bar = plugin.proofreadingManager?.openBar(ctx, target.id);
		if (bar) {
			bar.selectIssueById(target.id);
		}
	}

	new Notice(target.message);
}
