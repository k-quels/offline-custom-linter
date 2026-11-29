import { linter, Diagnostic, Action, forceLinting, setDiagnostics } from '@codemirror/lint';
import { Extension, Compartment, ChangeSet } from '@codemirror/state';
import { EditorView, ViewUpdate } from '@codemirror/view';
import { App, MarkdownView, Notice, TFile } from 'obsidian';
import type OfflineCustomLinterPlugin from '../main';
import {
	buildLineStarts,
	CancellationToken,
	ConsistencyOccurrence,
	scanText,
	scanTextAsync,
} from './scanner';
import { globalScanCache } from './scanCache';
import {
	ChangeRange,
	createInitialDocumentState,
	DocumentLintState,
	incrementalScan,
} from './incrementalScanner';
import { LintIssue } from '../rules/types';
import { t } from '../lang/helpers';
import {
	getCurrentSectionAtOffset,
	getParallelSectionAtOffset,
	getSectionRangeFromHeadings,
	headingCacheToHeadingInfo,
} from './sectionHelper';

const MAX_DOCUMENT_STATES = 5;

export class LinterExtensionManager {
	private compartment = new Compartment();
	private plugin: OfflineCustomLinterPlugin;
	private currentScanToken?: CancellationToken;
	private documentStates = new Map<string, DocumentLintState>();
	private pendingChanges = new Map<EditorView, ChangeSet>();
	private viewFileCache = new WeakMap<EditorView, TFile | null>();

	constructor(plugin: OfflineCustomLinterPlugin) {
		this.plugin = plugin;
	}

	private setDocumentState(fileKey: string, state: DocumentLintState): void {
		this.documentStates.delete(fileKey);
		this.documentStates.set(fileKey, state);
		while (this.documentStates.size > MAX_DOCUMENT_STATES) {
			const oldestKey = this.documentStates.keys().next().value;
			if (oldestKey === undefined) break;
			this.documentStates.delete(oldestKey);
		}
	}

	public invalidateFileState(fileKey: string): void {
		this.documentStates.delete(fileKey);
	}

	public clearPendingChanges(view: EditorView | undefined): void {
		if (!view) return;
		this.pendingChanges.delete(view);
	}

	/**
	 * Attempts an instantaneous incremental scan for an edit just applied to the given EditorView.
	 * Returns updated LintIssue[] if incremental state was valid and updated, or null to fall back to full scan.
	 */
	public tryIncrementalScanForEdit(
		view: EditorView | undefined,
		fileKey: string,
		newDocText: string,
		change: ChangeRange,
		rules: ReturnType<OfflineCustomLinterPlugin['ruleManager']['getCompiledRules']>,
		consistencyMatcher: ReturnType<OfflineCustomLinterPlugin['ruleManager']['getConsistencyMatcher']>,
		options: { ignoreFrontmatter: boolean; startLine: number; startOffset: number },
	): LintIssue[] | null {
		const prevState = this.documentStates.get(fileKey);
		const rulesRev = globalScanCache.getRulesRevision();
		if (!prevState || prevState.rulesRev !== rulesRev) {
			return null;
		}
		if ((prevState.startLine ?? 0) !== options.startLine) {
			return null;
		}
		const expectedNewLen =
			prevState.docText.length + (change.toB - change.fromB) - (change.toA - change.fromA);
		if (expectedNewLen !== newDocText.length) {
			return null;
		}
		if (change.fromA < Math.max(options.startOffset, prevState.startOffset ?? 0)) {
			return null;
		}

		const nextState = incrementalScan(
			prevState,
			newDocText,
			change,
			rules,
			consistencyMatcher,
			rulesRev,
			options,
		);
		this.setDocumentState(fileKey, nextState);
		if (view) {
			this.pendingChanges.delete(view);
		}
		globalScanCache.set(fileKey, newDocText, nextState.issues);
		return nextState.issues;
	}

	/**
	 * Clears cached document states (e.g. when rules are reloaded).
	 */
	clearDocumentStates(): void {
		this.documentStates.clear();
		this.pendingChanges.clear();
	}

	private lastSectionRangeMap = new WeakMap<
		EditorView,
		{ fileKey: string; from: number; to: number; scope: string }
	>();
	private lastLintCursorMap = new WeakMap<EditorView, number>();
	private lastUserCursorMap = new WeakMap<EditorView, number>();
	private lastUserInputCursorMap = new WeakMap<EditorView, number>();
	private lastSeenRulesRevMap = new WeakMap<EditorView, number>();
	private isProgrammaticMove = false;
	private programmaticSuppressUntil = 0;

	public ensureUserCursorSaved(view: EditorView | undefined): void {
		if (view && !this.lastUserCursorMap.has(view)) {
			this.lastUserCursorMap.set(view, view.state.selection.main.head);
		}
		if (view && !this.lastUserInputCursorMap.has(view)) {
			this.lastUserInputCursorMap.set(view, view.state.selection.main.head);
		}
	}

	public getLastUserCursor(view: EditorView | undefined): number | undefined {
		if (!view) return undefined;
		return this.lastUserCursorMap.get(view);
	}

	public getLastUserInputCursor(view: EditorView | undefined): number | undefined {
		if (!view) return undefined;
		return this.lastUserInputCursorMap.get(view);
	}

	public setLastUserCursor(view: EditorView | undefined, offset: number): void {
		if (!view) return;
		this.lastUserCursorMap.set(view, offset);
	}

	public getNextReturnCursorTarget(view: EditorView | undefined): {
		offset: number;
		type: 'cursor' | 'input';
	} | null {
		if (!view) return null;
		const docLen = view.state.doc.length;
		const currentHead = view.state.selection.main.head;
		const lastCursor = this.lastUserCursorMap.get(view);
		const lastInput = this.lastUserInputCursorMap.get(view);

		if (lastCursor !== undefined) {
			const clampedCursor = Math.max(0, Math.min(lastCursor, docLen));
			if (clampedCursor !== currentHead) {
				return { offset: clampedCursor, type: 'cursor' };
			}
		}

		if (lastInput !== undefined) {
			const clampedInput = Math.max(0, Math.min(lastInput, docLen));
			if (clampedInput !== currentHead) {
				return { offset: clampedInput, type: 'input' };
			}
		}

		return null;
	}

	public runProgrammaticCursorChange(view: EditorView | undefined, fn: () => void): void {
		this.ensureUserCursorSaved(view);
		this.isProgrammaticMove = true;
		try {
			fn();
		} finally {
			this.isProgrammaticMove = false;
			this.programmaticSuppressUntil = Date.now() + 100;
		}
	}

	public getFileForView(view: EditorView): TFile | null {
		let foundFile: TFile | null = null;
		this.plugin.app.workspace.iterateAllLeaves((leaf) => {
			if (
				leaf.view instanceof MarkdownView &&
				(leaf.view.editor as unknown as { cm?: EditorView })?.cm === view
			) {
				foundFile = leaf.view.file;
			}
		});
		const resolved = foundFile ?? this.plugin.app.workspace.getActiveFile();
		this.viewFileCache.set(view, resolved);
		return resolved;
	}

	private getCachedFileForView(view: EditorView): TFile | null {
		if (this.viewFileCache.has(view)) {
			return this.viewFileCache.get(view) ?? null;
		}
		return this.getFileForView(view);
	}

	public refreshViewFileCache(view: EditorView, file: TFile | null): void {
		this.viewFileCache.set(view, file);
	}

	/**
	 * Returns the Compartment extension to be registered via registerEditorExtension.
	 */
	getExtension(): Extension {
		const changeTracker = EditorView.updateListener.of((update: ViewUpdate) => {
			if (update.docChanged) {
				const existing = this.pendingChanges.get(update.view);
				this.pendingChanges.set(
					update.view,
					existing ? existing.compose(update.changes) : update.changes,
				);
				const prevSaved = this.lastUserCursorMap.get(update.view);
				if (prevSaved !== undefined) {
					this.lastUserCursorMap.set(update.view, update.changes.mapPos(prevSaved, 1));
				}
				const prevInput = this.lastUserInputCursorMap.get(update.view);
				if (prevInput !== undefined) {
					this.lastUserInputCursorMap.set(update.view, update.changes.mapPos(prevInput, 1));
				}
			}

			if (!this.isProgrammaticMove) {
				const isUserEditTx =
					update.docChanged ||
					update.transactions.some(
						(tr) =>
							tr.isUserEvent('input') ||
							tr.isUserEvent('delete') ||
							tr.isUserEvent('undo') ||
							tr.isUserEvent('redo') ||
							tr.isUserEvent('move'),
					);
				const isUserSelect =
					Date.now() >= this.programmaticSuppressUntil &&
					(update.selectionSet ||
						update.transactions.some((tr) => tr.isUserEvent('select')));

				if (isUserEditTx) {
					this.lastUserInputCursorMap.set(update.view, update.state.selection.main.head);
					this.lastUserCursorMap.set(update.view, update.state.selection.main.head);
					this.plugin.proofreadingManager?.updateReturnCursorButtonAll();
				} else if (isUserSelect) {
					this.lastUserCursorMap.set(update.view, update.state.selection.main.head);
					this.plugin.proofreadingManager?.updateReturnCursorButtonAll();
				}
			}
		});

		let pointerDownInfo: {
			x: number;
			y: number;
			time: number;
			moved: boolean;
			preCursor: number;
		} | null = null;
		let touchStartInfo: {
			x: number;
			y: number;
			time: number;
			moved: boolean;
			preCursor: number;
		} | null = null;
		let lastHandledTapTime = 0;

		const handleIssueTap = (
			clientX: number,
			clientY: number,
			view: EditorView,
			event: Event,
			preCursor?: number,
		): boolean => {
			const target = event.target;
			if (!(target instanceof Node) || !view.contentDOM.contains(target)) {
				return false;
			}

			// Use strict coordinate matching only (with slight upward offset for wavy underline)
			// so tapping empty margin/padding never falls back to the end of a line.
			const pos =
				view.posAtCoords({ x: clientX, y: clientY }) ??
				view.posAtCoords({ x: clientX, y: clientY - 3 });
			if (pos === null) return false;

			let activeView = this.plugin.app.workspace.getActiveViewOfType(MarkdownView);
			if (!activeView || (activeView.editor as unknown as { cm?: EditorView })?.cm !== view) {
				this.plugin.app.workspace.iterateAllLeaves((leaf) => {
					if (
						leaf.view instanceof MarkdownView &&
						(leaf.view.editor as unknown as { cm?: EditorView })?.cm === view
					) {
						activeView = leaf.view;
					}
				});
			}
			if (!activeView) return false;

			const bar = this.plugin.proofreadingManager?.getActiveBar(activeView);
			const issues = bar ? bar.getIssues() : this.plugin.getLastScanIssues();

			// Issues are sorted by `from` ascending; binary search for the issue containing `pos`
			let clickedIssue: LintIssue | undefined;
			let lo = 0;
			let hi = issues.length - 1;
			let startIdx = issues.length;
			while (lo <= hi) {
				const mid = (lo + hi) >> 1;
				const candidate = issues[mid];
				if (candidate && candidate.from <= pos) {
					startIdx = mid;
					lo = mid + 1;
				} else {
					hi = mid - 1;
				}
			}
			if (startIdx < issues.length) {
				for (let k = startIdx; k >= 0; k--) {
					const candidate = issues[k]!;
					if (candidate.from <= pos && pos <= candidate.to) {
						clickedIssue = candidate;
						break;
					}
					if (pos - candidate.from > 1000) break;
				}
			}
			if (!clickedIssue) return false;

			// Guard against stale issue offsets after recent edits
			const docLen = view.state.doc.length;
			if (
				clickedIssue.from < 0 ||
				clickedIssue.to > docLen ||
				clickedIssue.from > clickedIssue.to
			) {
				return false;
			}
			if (
				clickedIssue.matchedText !== undefined &&
				view.state.doc.sliceString(clickedIssue.from, clickedIssue.to) !==
				clickedIssue.matchedText
			) {
				return false;
			}

			event.preventDefault();
			event.stopPropagation();
			lastHandledTapTime = Date.now();
			if (preCursor !== undefined) {
				this.lastUserCursorMap.set(view, preCursor);
			}
			this.programmaticSuppressUntil = Date.now() + 300;
			this.plugin.proofreadingManager?.updateReturnCursorButtonAll();
			if (bar) {
				bar.selectIssueById(clickedIssue.id);
			} else {
				window.setTimeout(() => {
					this.plugin.proofreadingManager?.openBar(activeView!, clickedIssue.id);
				}, 0);
			}
			return true;
		};

		const clickHandler = EditorView.domEventHandlers({
			pointerdown: (event, view) => {
				if (event.pointerType === 'mouse') {
					if (event.button !== 0) {
						pointerDownInfo = null;
						return false;
					}
					lastHandledTapTime = 0;
				}
				pointerDownInfo = {
					x: event.clientX,
					y: event.clientY,
					time: Date.now(),
					moved: false,
					preCursor: this.lastUserCursorMap.get(view) ?? view.state.selection.main.head,
				};
				return false;
			},
			pointermove: (event) => {
				if (pointerDownInfo && !pointerDownInfo.moved) {
					const dist = Math.hypot(
						event.clientX - pointerDownInfo.x,
						event.clientY - pointerDownInfo.y,
					);
					if (dist > 10) {
						pointerDownInfo.moved = true;
					}
				}
				return false;
			},
			pointercancel: () => {
				pointerDownInfo = null;
				return false;
			},
			touchstart: (event, view) => {
				if (event.touches.length === 1) {
					const touch = event.touches[0];
					if (touch) {
						touchStartInfo = {
							x: touch.clientX,
							y: touch.clientY,
							time: Date.now(),
							moved: false,
							preCursor:
								this.lastUserCursorMap.get(view) ?? view.state.selection.main.head,
						};
					}
				} else {
					touchStartInfo = null;
				}
				return false;
			},
			touchmove: (event) => {
				if (touchStartInfo && !touchStartInfo.moved && event.touches.length === 1) {
					const touch = event.touches[0];
					if (touch) {
						const dist = Math.hypot(
							touch.clientX - touchStartInfo.x,
							touch.clientY - touchStartInfo.y,
						);
						if (dist > 10) {
							touchStartInfo.moved = true;
						}
					}
				}
				return false;
			},
			touchcancel: () => {
				touchStartInfo = null;
				return false;
			},
			touchend: (event, view) => {
				const info = touchStartInfo;
				touchStartInfo = null;
				if (!info || info.moved) return false;
				if (Date.now() - info.time > 500) return false;
				if (event.changedTouches.length !== 1) return false;
				const touch = event.changedTouches[0];
				if (!touch) return false;
				const dist = Math.hypot(touch.clientX - info.x, touch.clientY - info.y);
				if (dist > 10) return false;
				return handleIssueTap(touch.clientX, touch.clientY, view, event, info.preCursor);
			},
			click: (event, view) => {
				if (event.button !== 0) {
					return false;
				}
				if (Date.now() - lastHandledTapTime < 500) {
					event.preventDefault();
					event.stopPropagation();
					return true;
				}
				const info = pointerDownInfo;
				pointerDownInfo = null;
				if (info) {
					const dist = Math.hypot(event.clientX - info.x, event.clientY - info.y);
					if (info.moved || dist > 10 || Date.now() - info.time > 500) {
						return false;
					}
				} else if (!view.state.selection.main.empty) {
					return false;
				}
				return handleIssueTap(
					event.clientX,
					event.clientY,
					view,
					event,
					info?.preCursor,
				);
			},
		});

		return [
			changeTracker,
			clickHandler,
			this.compartment.of(this.createLinter()),
		];
	}

	/**
	 * Creates a CodeMirror 6 linter source extension.
	 */
	private createLinter(): Extension {
		const debounce = this.plugin.settings.debounceMs;
		return linter(
			async (view: EditorView) => {
				const currentChangeSet = this.pendingChanges.get(view);
				this.pendingChanges.delete(view);

				const activeFile = this.getFileForView(view);
				const fileKey = activeFile?.path ?? 'active-doc';
				const effectiveLive = this.plugin.ruleManager.getEffectiveLiveLintingForFile(activeFile);
				if (!effectiveLive.enabled) {
					this.documentStates.delete(fileKey);
					return [];
				}

				const effective = this.plugin.ruleManager.getEffectiveRulesForFile(activeFile);
				const rules = effective.rules;
				const consistencyMatcher = effective.consistencyMatcher;
				if (rules.length === 0 && consistencyMatcher.isEmpty) {
					this.documentStates.delete(fileKey);
					this.plugin.setLastScanIssues([]);
					return [];
				}

				const docText = view.state.doc.toString();
				const rulesRev = globalScanCache.getRulesRevision();
				const ignoreFrontmatter = this.plugin.settings.ignoreFrontmatter ?? true;
				const effectiveScope = this.plugin.ruleManager.getEffectiveScopeForFile(activeFile).scope;
				const startLine = this.plugin.ruleManager.getNoteStartLine(activeFile);
				const startOffset =
					startLine > 1
						? startLine <= view.state.doc.lines
							? view.state.doc.line(startLine).from
							: docText.length
						: 0;

				// Scoped linting (section or parallel-section)
				if (effectiveScope !== 'entire') {
					const cursorOffset = view.state.selection.main.head;
					const range =
						effectiveScope === 'section'
							? getCurrentSectionAtOffset(docText, cursorOffset)
							: getParallelSectionAtOffset(docText, cursorOffset);

					const sectionText = docText.slice(range.from, range.to);
					const cacheKey = `${fileKey}:${effectiveScope}:${range.from}-${range.to}`;
					const cachedSectionIssues = globalScanCache.get(cacheKey, sectionText);
					if (cachedSectionIssues !== null) {
						this.lastSectionRangeMap.set(view, {
							fileKey,
							from: range.from,
							to: range.to,
							scope: effectiveScope,
						});
						this.plugin.setLastScanIssues(cachedSectionIssues);
						return this.issuesToDiagnostics(cachedSectionIssues, view);
					}

					let sectionIssues: LintIssue[];
					if (sectionText.length < 30000) {
						sectionIssues = scanText(sectionText, rules, {
							baseOffset: range.from,
							consistencyMatcher,
							ignoreFrontmatter,
							startOffset,
						});
					} else {
						if (this.currentScanToken) {
							this.currentScanToken.cancel();
						}
						const token = new CancellationToken();
						this.currentScanToken = token;
						const res = await scanTextAsync(sectionText, rules, {
							baseOffset: range.from,
							consistencyMatcher,
							cancellationToken: token,
							ignoreFrontmatter,
							startOffset,
						});
						if (token.isCancelled) {
							return this.issuesToDiagnostics(this.plugin.getLastScanIssues(), view);
						}
						if (res === null) {
							return [];
						}
						sectionIssues = res;
					}

					// Accurately map absolute lines and columns using CodeMirror's fast O(log N) tree without scanning whole 800k doc
					for (const issue of sectionIssues) {
						const lineInfo = view.state.doc.lineAt(issue.from);
						issue.line = lineInfo.number;
						issue.col = issue.from - lineInfo.from + 1;
					}

					this.lastSectionRangeMap.set(view, {
						fileKey,
						from: range.from,
						to: range.to,
						scope: effectiveScope,
					});
					globalScanCache.set(cacheKey, sectionText, sectionIssues);
					this.plugin.setLastScanIssues(sectionIssues);
					return this.issuesToDiagnostics(sectionIssues, view);
				}

				// 1. Fast path: check scan cache (0ms if text completely unchanged)
				const cachedIssues = globalScanCache.get(fileKey, docText);
				if (cachedIssues !== null) {
					this.plugin.setLastScanIssues(cachedIssues);
					return this.issuesToDiagnostics(cachedIssues, view);
				}

				// 2. Incremental path: localized differential scan (~0.5ms)
				const prevState = this.documentStates.get(fileKey);
				if (
					prevState &&
					prevState.rulesRev === rulesRev &&
					currentChangeSet &&
					!currentChangeSet.empty &&
					prevState.docText.length === currentChangeSet.length
				) {
					let minFromA = Infinity, maxToA = -Infinity;
					let minFromB = Infinity, maxToB = -Infinity;
					currentChangeSet.iterChanges((fromA, toA, fromB, toB) => {
						minFromA = Math.min(minFromA, fromA);
						maxToA = Math.max(maxToA, toA);
						minFromB = Math.min(minFromB, fromB);
						maxToB = Math.max(maxToB, toB);
					});

					const changeSpan = Math.max(maxToA - minFromA, maxToB - minFromB);
					// If change is localized and does not affect the startLine prefix boundary, perform instantaneous incremental scan
					if (
						minFromA !== Infinity &&
						(prevState.startLine ?? 0) === startLine &&
						minFromA >= Math.max(startOffset, prevState.startOffset ?? 0) &&
						(changeSpan < 50000 || changeSpan < docText.length * 0.3)
					) {
						const change: ChangeRange = {
							fromA: minFromA,
							toA: maxToA,
							fromB: minFromB,
							toB: maxToB,
						};
						const nextState = incrementalScan(
							prevState,
							docText,
							change,
							rules,
							consistencyMatcher,
							rulesRev,
							{ ignoreFrontmatter, startLine, startOffset },
						);
						this.setDocumentState(fileKey, nextState);
						globalScanCache.set(fileKey, docText, nextState.issues);
						this.plugin.setLastScanIssues(nextState.issues);
						return this.issuesToDiagnostics(nextState.issues, view);
					}
				}

				// 3. Slow path (initial load, massive paste, or rule change): asynchronous cooperative full scan
				if (this.currentScanToken) {
					this.currentScanToken.cancel();
				}
				const token = new CancellationToken();
				this.currentScanToken = token;

				const noticeRef: { current: Notice | null } = { current: null };
				let noticeTimer: number | null = null;
				let noticeTextEl: HTMLElement | null = null;

				// For large documents (>30k characters), display scanning indicator and cancel button only if taking >1500ms
				if (docText.length >= 30000) {
					this.plugin.proofreadingManager?.setScanningAll(true, token);
					noticeTimer = window.setTimeout(() => {
						if (token.isCancelled) return;
						const frag = createFragment();
						const container = frag.createDiv({
							cls: 'offline-custom-linter-notice-scanning',
						});
						noticeTextEl = container.createSpan({ text: t('STATUS_SCANNING') });
						const cancelBtn = container.createEl('button', {
							cls: 'offline-custom-linter-notice-cancel-btn',
							text: t('BUTTON_CANCEL_SCAN'),
							type: 'button',
						});
						cancelBtn.addEventListener('click', (e) => {
							e.preventDefault();
							e.stopPropagation();
							token.cancel();
							noticeRef.current?.hide();
							noticeRef.current = null;
							new Notice(t('NOTICE_SCAN_CANCELLED'));
						});
						noticeRef.current = new Notice(frag, 0);
					}, 1500);
				}

				try {
					const collectedOccurrences: ConsistencyOccurrence[] = [];
					const lineStarts = buildLineStarts(docText);
					const issues = await scanTextAsync(docText, rules, {
						lineStarts,
						consistencyMatcher,
						cancellationToken: token,
						collectedOccurrences,
						ignoreFrontmatter,
						startLine,
						startOffset,
						onProgress: (p) => {
							if (noticeTextEl) {
								noticeTextEl.setText(
									t('STATUS_SCANNING_PERCENT', { percent: p.percent }),
								);
							}
							this.plugin.proofreadingManager?.updateScanningProgressAll(p.percent);
						},
					});

					if (noticeTimer !== null) {
						window.clearTimeout(noticeTimer);
					}
					noticeRef.current?.hide();
					noticeRef.current = null;
					this.plugin.proofreadingManager?.setScanningAll(false);

					if (token.isCancelled) {
						return this.issuesToDiagnostics(this.plugin.getLastScanIssues(), view);
					}
					if (issues === null) {
						return [];
					}

					const initialState = createInitialDocumentState(
						fileKey,
						docText,
						rulesRev,
						issues,
						consistencyMatcher,
						// Always pass collectedOccurrences (even when empty) when scanAsync populated it
						docText.length >= 30000 ? collectedOccurrences : undefined,
						{ ignoreFrontmatter, startLine, startOffset, lineStarts },
					);
					this.setDocumentState(fileKey, initialState);
					globalScanCache.set(fileKey, docText, issues);
					this.plugin.setLastScanIssues(issues);
					return this.issuesToDiagnostics(issues, view);
				} catch (error) {
					if (noticeTimer !== null) {
						window.clearTimeout(noticeTimer);
					}
					noticeRef.current?.hide();
					noticeRef.current = null;
					this.plugin.proofreadingManager?.setScanningAll(false);
					console.error('[OfflineCustomLinter] Lint error:', error);
					return [];
				}
			},
			{
				delay: debounce,
				needsRefresh: (update: ViewUpdate) => {
					const activeFile = this.getCachedFileForView(update.view);
					const fileKey = activeFile?.path ?? 'active-doc';
					const effectiveLive =
						this.plugin.ruleManager.getEffectiveLiveLintingForFile(activeFile);
					if (!effectiveLive.enabled) {
						return false;
					}

					// Trigger re-lint when rules revision changed and user returns / interacts with editor
					const currentRulesRev = globalScanCache.getRulesRevision();
					const lastRulesRev = this.lastSeenRulesRevMap.get(update.view);
					if (lastRulesRev !== undefined && lastRulesRev !== currentRulesRev) {
						this.lastSeenRulesRevMap.set(update.view, currentRulesRev);
						return true;
					}
					this.lastSeenRulesRevMap.set(update.view, currentRulesRev);

					if (!update.selectionSet && !update.viewportChanged && !update.focusChanged) {
						return false;
					}
					const effectiveScope =
						this.plugin.ruleManager.getEffectiveScopeForFile(activeFile).scope;
					if (effectiveScope !== 'entire') {
						if (!update.selectionSet) {
							return false;
						}
						const head = update.state.selection.main.head;
						const fileCache = activeFile
							? this.plugin.app.metadataCache.getFileCache(activeFile)
							: null;
						const mode = effectiveScope === 'section' ? 'current' : 'parallel';
						const range = fileCache
							? getSectionRangeFromHeadings(
								headingCacheToHeadingInfo(fileCache.headings ?? []),
								update.state.doc.length,
								head,
								mode,
							)
							: mode === 'current'
								? getCurrentSectionAtOffset(update.state.doc.toString(), head)
								: getParallelSectionAtOffset(update.state.doc.toString(), head);
						const prev = this.lastSectionRangeMap.get(update.view);
						return (
							!prev ||
							prev.fileKey !== fileKey ||
							prev.from !== range.from ||
							prev.to !== range.to ||
							prev.scope !== effectiveScope
						);
					} else {
						const lastHead = this.lastLintCursorMap.get(update.view);
						if (lastHead === undefined) {
							return update.selectionSet;
						}
						if (update.selectionSet) {
							const currentHead = update.state.selection.main.head;
							if (Math.abs(currentHead - lastHead) > 20000) {
								const lastIssues = this.plugin.getLastScanIssues();
								if (lastIssues.length > 2000) {
									return true;
								}
							}
						}
						return false;
					}
				},
				tooltipFilter: () => {
					return null as unknown as Diagnostic[];
				},
			},
		);
	}

	public issuesToDiagnostics(issues: LintIssue[], view?: EditorView): Diagnostic[] {
		if (view) {
			this.lastLintCursorMap.set(view, view.state.selection.main.head);
			this.ensureUserCursorSaved(view);
		}

		if (issues.length === 0) return [];

		// Limit diagnostics sent to CodeMirror to prevent decoration tree exhaustion on massive files (> 2000 issues)
		let targetIssues = issues;
		if (issues.length > 2000 && view) {
			const cursorHead = view.state.selection.main.head;
			let minOffset = Math.max(0, cursorHead - 50000);
			let maxOffset = Math.min(view.state.doc.length, cursorHead + 50000);

			for (const range of view.visibleRanges) {
				minOffset = Math.min(minOffset, Math.max(0, range.from - 20000));
				maxOffset = Math.max(maxOffset, Math.min(view.state.doc.length, range.to + 20000));
			}

			const filtered = issues.filter((i) => i.to >= minOffset && i.from <= maxOffset);
			targetIssues = filtered.length > 2000 ? filtered.slice(0, 2000) : filtered;
		} else if (issues.length > 3000) {
			targetIssues = issues.slice(0, 2000);
		}

		const diagnostics: Diagnostic[] = [];
		for (const issue of targetIssues) {
			const actions: Action[] = [];

			if (issue.expected !== undefined) {
				const expected = issue.expected;
				actions.push({
					name: t('BUTTON_QUICK_FIX'),
					apply: (v: EditorView, from: number, to: number) => {
						this.runProgrammaticCursorChange(v, () => {
							v.dispatch({
								changes: { from, to, insert: expected },
							});
						});
					},
				});
			}

			diagnostics.push({
				from: issue.from,
				to: issue.to,
				severity: issue.severity,
				message: issue.message,
				actions,
			});
		}

		return diagnostics;
	}

	/**
	 * Immediately sets diagnostics (wavy underlines) on a specific EditorView.
	 */
	public setViewDiagnostics(view: EditorView, issues: LintIssue[]): void {
		const diagnostics = this.issuesToDiagnostics(issues, view);
		view.dispatch(setDiagnostics(view.state, diagnostics));
	}

	/**
	 * Immediately sets diagnostics on open Markdown editor views matching the active file
	 * (or all views when clearing with empty issues).
	 */
	public setAllViewDiagnostics(issues?: LintIssue[]): void {
		const targetIssues = issues ?? this.plugin.getLastScanIssues();
		const activeFile = this.plugin.app.workspace.getActiveFile();
		this.plugin.app.workspace.iterateAllLeaves((leaf) => {
			if (leaf.view instanceof MarkdownView && leaf.view.editor) {
				if (targetIssues.length > 0 && activeFile && leaf.view.file?.path !== activeFile.path) {
					return;
				}
				const editor = leaf.view.editor as unknown as { cm?: EditorView };
				if (editor.cm) {
					this.setViewDiagnostics(editor.cm, targetIssues);
				}
			}
		});
	}

	/**
	 * Reconfigures live linting in a specific EditorView.
	 */
	reconfigure(view: EditorView, _enabled?: boolean): void {
		view.dispatch({
			effects: this.compartment.reconfigure(this.createLinter()),
		});
		const activeFile = this.getFileForView(view);
		const fileKey = activeFile?.path ?? 'active-doc';
		const docText = view.state.doc.toString();
		const cached = globalScanCache.get(fileKey, docText);
		if (cached !== null) {
			this.setViewDiagnostics(view, cached);
		} else {
			forceLinting(view);
		}
	}

	/**
	 * Reconfigures live linting across all open Markdown editor views in the workspace.
	 */
	reconfigureAll(app: App, _enabled?: boolean): void {
		app.workspace.iterateAllLeaves((leaf) => {
			if (leaf.view instanceof MarkdownView && leaf.view.editor) {
				// Access the underlying CodeMirror 6 EditorView on Obsidian Editor
				const editor = leaf.view.editor as unknown as { cm?: EditorView };
				if (editor.cm) {
					this.reconfigure(editor.cm);
				}
			}
		});
	}
}
