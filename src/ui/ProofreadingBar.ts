import { MarkdownView, Menu, Notice, setIcon } from 'obsidian';
import type { EditorView } from '@codemirror/view';
import type OfflineCustomLinterPlugin from '../main';
import { LintIssue, Rule } from '../rules/types';
import { t } from '../lang/helpers';
import { applySeverityStyles } from '../utils/severityStyles';
import { RuleEditModal } from './RuleEditModal';
import { RuleFileModal } from './RuleFileModal';
import { NoteRulesModal } from './NoteRulesModal';
import {
	CancellationToken,
	getConsistencyBucketKey,
	getLineStartOffset,
	scanText,
	scanTextAsync,
} from '../linter/scanner';
import { globalScanCache } from '../linter/scanCache';
import { InstalledRuleFileInfo } from '../rules/ruleManager';
import {
	findHeadings,
	getCurrentSectionAtOffset,
	getParallelSectionAtOffset,
	getSectionHeadingFromHeadings,
	headingCacheToHeadingInfo,
	HeadingInfo,
} from '../linter/sectionHelper';

export type SeverityFilterType = 'all' | 'error' | 'warning' | 'info';

interface RefreshScanOptions {
	autoJump?: boolean;
	ruleId?: string;
	inBracket?: boolean;
	matchedText?: string;
	replacement?: string;
	replacedFrom?: number;
	originalTo?: number;
	replacedTo?: number;
}

export class ProofreadingBar {
	private plugin: OfflineCustomLinterPlugin;
	private view: MarkdownView;
	private containerEl: HTMLElement;
	private barEl!: HTMLElement;
	private drawerEl!: HTMLElement;
	private drawerListEl!: HTMLElement;
	private drawerTopSpacerEl!: HTMLElement;
	private drawerItemsContainerEl!: HTMLElement;
	private drawerBottomSpacerEl!: HTMLElement;
	private drawerToggleBtn!: HTMLButtonElement;
	private counterSpan!: HTMLElement;
	private severityBtn!: HTMLButtonElement;
	private severityIconEl!: HTMLElement;
	private severityTextEl!: HTMLElement;
	private messageSpan!: HTMLElement;
	private variantsContainer!: HTMLElement;
	private ruleEditBtn!: HTMLButtonElement;
	private settingsBtn!: HTMLButtonElement;
	private prevBtn!: HTMLButtonElement;
	private nextBtn!: HTMLButtonElement;
	private returnCursorBtn!: HTMLButtonElement;
	private dragHandleEl!: HTMLElement;
	private drawerToggleIconEl!: HTMLElement;

	private severityFilter: SeverityFilterType = 'all';

	// Dragging state
	private isDragging = false;
	private dragStartY = 0;
	private initialOffsetY = 0;
	private cachedDragBaseOffset: number | null = null;
	private pointerDownHandler: ((e: PointerEvent) => void) | null = null;
	private activeDragCleanup: (() => void) | null = null;

	// Drawer resizing state
	private drawerResizeHandleEl!: HTMLElement;
	private isResizingDrawer = false;
	private drawerDragStartY = 0;
	private drawerStartHeight = 0;
	private drawerResizePointerDownHandler: ((e: PointerEvent) => void) | null = null;
	private activeResizeCleanup: (() => void) | null = null;
	private lastRenderedSectionKey: string | null = null;
	private cachedHeadings: HeadingInfo[] | null = null;
	private isClosed = false;
	private tooltipRetryRafId: number | null = null;
	private jumpRafId: number | null = null;
	private currentRefreshToken?: CancellationToken;
	private refreshGeneration = 0;
	private bucketVariants: Map<string, Map<string, number>> = new Map();

	// Scanning progress and cancellation
	private scanningContainerEl!: HTMLElement;
	private scanningTextEl!: HTMLElement;
	private cancelScanBtn!: HTMLButtonElement;
	private scanToken?: CancellationToken;
	private isScanning = false;
	private isScanningVisible = false;
	private scanningTimer: number | null = null;
	private minDisplayTimer: number | null = null;
	private scanningShownAt = 0;
	private lastProgressPercent?: number;

	// Virtual drawer
	private drawerRenderedStart = 0;
	private drawerRenderedEnd = 0;
	private isDrawerDirty = true;
	private lastToggleTime = 0;
	private isProgrammaticScrolling = false;
	private drawerScrollRafId: number | null = null;
	private drawerScrollHandler: (() => void) | null = null;

	private issues: LintIssue[] = [];
	private filteredIssues: LintIssue[] = [];
	private currentIndex = -1;
	private hasInitializedIssues = false;
	private isDrawerOpen = false;
	private wasOpenedByDrawerCommand = false;
	private filterSameRule = false;
	private ruleCounts = new Map<string, number>();
	private variantCounts = new Map<string, number>();
	private currentRuleId?: string;
	private currentInBracket?: boolean;
	private selectedVariants = new Set<string>();
	private floatingTooltipEl?: HTMLElement;
	private floatingTooltipIssue?: LintIssue;
	private tooltipScrollRafId: number | null = null;
	private tooltipDismissHandler?: () => void;
	private activeSeverityMenu?: Menu;

	// Layout management and listeners
	private viewportHandler: (() => void) | null = null;
	private searchObserver: MutationObserver | null = null;
	private searchResizeObserver: ResizeObserver | null = null;
	private observedSearchEl: HTMLElement | null = null;
	private rafId: number | null = null;
	private layoutTimeoutId: number | null = null;
	private focusHandler: (() => void) | null = null;

	constructor(plugin: OfflineCustomLinterPlugin, view: MarkdownView) {
		this.plugin = plugin;
		this.view = view;
		this.containerEl = createDiv({
			cls: 'offline-custom-linter-proofreading-container',
		});
		this.buildUI();
		this.mount();
	}

	private buildUI(): void {
		// Prevent bar and drawer elements from stealing focus from the editor (which hides virtual keyboard on iPadOS/iOS)
		const preventFocusLoss = (e: Event) => {
			e.preventDefault();
		};

		// Main bar
		this.barEl = this.containerEl.createDiv({
			cls: 'offline-custom-linter-proofreading-bar',
		});
		this.barEl.addEventListener('pointerdown', preventFocusLoss);
		this.barEl.addEventListener('mousedown', preventFocusLoss);

		// Main toolbar row
		const mainRowEl = this.barEl.createDiv({
			cls: 'offline-custom-linter-bar-main',
		});

		// Left section: Drag handle, Navigation & Counter
		const leftEl = mainRowEl.createDiv({
			cls: 'offline-custom-linter-bar-left',
		});

		// Drag handle
		this.dragHandleEl = leftEl.createDiv({
			cls: 'offline-custom-linter-bar-drag-handle',
		});
		setIcon(this.dragHandleEl, 'grip-vertical');
		this.dragHandleEl.title = t('PROOFREADING_DRAG_HANDLE_TOOLTIP');

		this.bindDragEvents();

		this.prevBtn = leftEl.createEl('button', {
			cls: 'offline-custom-linter-bar-nav-btn',
			text: '◀',
			type: 'button',
		});
		this.prevBtn.title = t('PROOFREADING_TOOLTIP_PREV');
		this.prevBtn.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();
			this.navigate(-1);
		});

		this.counterSpan = leftEl.createSpan({
			cls: 'offline-custom-linter-bar-counter',
			text: '0 / 0',
		});

		this.nextBtn = leftEl.createEl('button', {
			cls: 'offline-custom-linter-bar-nav-btn',
			text: '▶',
			type: 'button',
		});
		this.nextBtn.title = t('PROOFREADING_TOOLTIP_NEXT');
		this.nextBtn.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();
			this.navigate(1);
		});

		this.returnCursorBtn = leftEl.createEl('button', {
			cls: 'offline-custom-linter-bar-btn mod-return-cursor',
			type: 'button',
		});
		const returnCursorIconEl = this.returnCursorBtn.createSpan({
			cls: 'offline-custom-linter-bar-btn-icon',
		});
		setIcon(returnCursorIconEl, 'arrow-left-to-line');
		this.returnCursorBtn.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();
			this.returnToLastUserCursor();
		});
		this.updateReturnCursorButton();

		// Center section: Issue detail & fix
		const centerEl = mainRowEl.createDiv({
			cls: 'offline-custom-linter-bar-center',
		});

		this.severityBtn = centerEl.createEl('button', {
			cls: 'offline-custom-linter-bar-btn offline-custom-linter-bar-severity mod-severity-info',
			type: 'button',
		});
		this.severityBtn.title = t('PROOFREADING_SEVERITY_FILTER_TOOLTIP');
		this.severityIconEl = this.severityBtn.createSpan({
			cls: 'offline-custom-linter-bar-severity-icon',
		});
		setIcon(this.severityIconEl, 'info');
		this.severityTextEl = this.severityBtn.createSpan({
			cls: 'offline-custom-linter-bar-severity-text',
			text: t('SEVERITY_INFO'),
		});
		this.severityBtn.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();
			this.openSeverityFilterMenu(e);
		});

		this.messageSpan = centerEl.createSpan({
			cls: 'offline-custom-linter-bar-message',
		});
		this.messageSpan.addEventListener('click', (e) => {
			if (!this.messageSpan.getText()) return;
			e.preventDefault();
			e.stopPropagation();
			this.messageSpan.toggleClass(
				'is-expanded',
				!this.messageSpan.hasClass('is-expanded'),
			);
			this.scheduleUpdateLayout();
		});

		// Scanning progress overlay in center section
		this.scanningContainerEl = centerEl.createDiv({
			cls: 'offline-custom-linter-bar-scanning is-hidden',
		});
		this.scanningTextEl = this.scanningContainerEl.createSpan({
			cls: 'offline-custom-linter-bar-scanning-text',
			text: t('STATUS_SCANNING'),
		});
		this.cancelScanBtn = this.scanningContainerEl.createEl('button', {
			cls: 'offline-custom-linter-bar-btn mod-cancel-scan',
			text: t('BUTTON_CANCEL_SCAN'),
			type: 'button',
		});
		this.cancelScanBtn.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();
			this.cancelCurrentScan();
		});

		// Right section: Drawer toggle, rule edit, close
		const rightEl = mainRowEl.createDiv({
			cls: 'offline-custom-linter-bar-right',
		});

		this.drawerToggleBtn = rightEl.createEl('button', {
			cls: 'offline-custom-linter-bar-btn mod-drawer',
			type: 'button',
		});
		this.drawerToggleBtn.title = t('PROOFREADING_DRAWER_TOOLTIP');
		this.drawerToggleIconEl = this.drawerToggleBtn.createSpan({
			cls: 'offline-custom-linter-bar-btn-icon',
		});
		setIcon(this.drawerToggleIconEl, 'list');
		this.updateDrawerButtonText();
		this.updateReturnCursorButton();
		this.drawerToggleBtn.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();
			this.wasOpenedByDrawerCommand = false;
			this.toggleDrawer();
		});

		// Rule Edit Button (Pencil icon) for editing current issue's rule
		this.ruleEditBtn = rightEl.createEl('button', {
			cls: 'offline-custom-linter-bar-btn mod-rule-edit',
			type: 'button',
		});
		this.ruleEditBtn.title = t('PROOFREADING_TITLE_RULE_EDIT');
		const editIconEl = this.ruleEditBtn.createSpan({
			cls: 'offline-custom-linter-bar-btn-icon',
		});
		setIcon(editIconEl, 'pencil');
		this.ruleEditBtn.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();
			this.openRuleEditModal();
		});

		// Settings Button (Gear icon) for note rule files configuration
		this.settingsBtn = rightEl.createEl('button', {
			cls: 'offline-custom-linter-bar-btn mod-settings',
			type: 'button',
		});
		this.settingsBtn.title = t('PROOFREADING_SETTINGS_TOOLTIP');
		const settingsIconEl = this.settingsBtn.createSpan({
			cls: 'offline-custom-linter-bar-btn-icon',
		});
		setIcon(settingsIconEl, 'settings');
		this.settingsBtn.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();
			this.openNoteRulesModal();
		});

		const closeBtn = rightEl.createEl('button', {
			cls: 'offline-custom-linter-bar-btn mod-close',
			text: '✕',
			type: 'button',
		});
		closeBtn.title = t('PROOFREADING_CLOSE');
		closeBtn.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();
			this.close();
		});

		// Variants row (below main toolbar, visible only when consistency variants or fix actions exist)
		this.variantsContainer = this.barEl.createDiv({
			cls: 'offline-custom-linter-bar-variants is-hidden',
		});

		// Drawer section (expandable list)
		this.drawerEl = this.containerEl.createDiv({
			cls: 'offline-custom-linter-proofreading-drawer is-collapsed',
		});
		// Prevent mouse clicks on drawer items from stealing editor focus while allowing touch scrolling
		this.drawerEl.addEventListener('mousedown', preventFocusLoss);

		this.drawerListEl = this.drawerEl.createDiv({
			cls: 'offline-custom-linter-drawer-list',
		});
		this.drawerTopSpacerEl = this.drawerListEl.createDiv({
			cls: 'offline-custom-linter-drawer-spacer',
		});
		this.drawerItemsContainerEl = this.drawerListEl.createDiv({
			cls: 'offline-custom-linter-drawer-items',
		});
		this.drawerBottomSpacerEl = this.drawerListEl.createDiv({
			cls: 'offline-custom-linter-drawer-spacer',
		});

		// Drawer resize handle bar (outside drawerEl, attached directly to containerEl)
		this.drawerResizeHandleEl = this.containerEl.createDiv({
			cls: 'offline-custom-linter-drawer-resize-handle is-collapsed',
		});
		this.drawerResizeHandleEl.title = t('PROOFREADING_DRAWER_RESIZE_HANDLE_TOOLTIP');
		this.drawerResizeHandleEl.createDiv({
			cls: 'offline-custom-linter-drawer-resize-bar',
		});
		this.bindDrawerResizeEvents();
		this.applyDrawerHeight();

		this.drawerScrollHandler = () => {
			if (this.isProgrammaticScrolling) return;
			if (this.drawerScrollRafId !== null) return;
			this.drawerScrollRafId = window.requestAnimationFrame(() => {
				this.drawerScrollRafId = null;
				if (!this.isProgrammaticScrolling) {
					this.updateVirtualWindow(false);
				}
			});
		};
		this.drawerEl.addEventListener('scroll', this.drawerScrollHandler, { passive: true });
	}

	private updateDrawerButtonText(): void {
		if (this.isDrawerOpen) {
			const closeIcon =
				this.plugin.settings.proofreadingBarPosition === 'bottom'
					? 'chevron-down'
					: 'chevron-up';
			setIcon(this.drawerToggleIconEl, closeIcon);
			this.drawerToggleBtn.title = t('PROOFREADING_DRAWER_HIDE');
		} else {
			setIcon(this.drawerToggleIconEl, 'list');
			this.drawerToggleBtn.title = t('PROOFREADING_DRAWER_TOOLTIP');
		}
	}

	private toggleDrawer(force: boolean = false): void {
		const now = Date.now();
		if (!force && now - this.lastToggleTime < 250) {
			return; // Guard against rapid accidental double taps on touch devices
		}
		this.lastToggleTime = now;

		this.isDrawerOpen = !this.isDrawerOpen;
		if (this.isDrawerOpen) {
			this.drawerEl.removeClass('is-collapsed');
			this.drawerResizeHandleEl.removeClass('is-collapsed');
			this.drawerToggleBtn.addClass('is-active');
			this.applyDrawerHeight();
			if (this.isDrawerDirty || this.drawerRenderedEnd === 0) {
				this.renderDrawerList(true);
				this.isDrawerDirty = false;
			}
			if (this.currentIndex >= 0 && this.currentIndex < this.filteredIssues.length) {
				this.scrollToIndex(this.currentIndex);
			} else {
				this.highlightDrawerItem();
			}
		} else {
			this.drawerEl.addClass('is-collapsed');
			this.drawerResizeHandleEl.addClass('is-collapsed');
			this.drawerToggleBtn.removeClass('is-active');
		}
		this.updateDrawerButtonText();
		this.updateReturnCursorButton();
		this.scheduleUpdateLayout();
	}

	public isDrawerExpanded(): boolean {
		return this.isDrawerOpen;
	}

	public openDrawer(): void {
		if (!this.isDrawerOpen) {
			this.toggleDrawer(true);
		}
	}

	public closeDrawer(): void {
		if (this.isDrawerOpen) {
			this.toggleDrawer(true);
		}
	}

	public getOpenedByDrawerCommand(): boolean {
		return this.wasOpenedByDrawerCommand;
	}

	public setOpenedByDrawerCommand(val: boolean): void {
		this.wasOpenedByDrawerCommand = val;
	}

	private isBracketMatching(issueInBracket?: boolean, targetInBracket?: boolean): boolean {
		const bracketMode = this.plugin.settings.consistencyBracketMode ?? 'ignore';
		if (bracketMode !== 'separate') {
			return true;
		}
		return Boolean(issueInBracket) === Boolean(targetInBracket);
	}

	private formatCount(count: number): string {
		return t('PROOFREADING_DRAWER_ITEM_COUNT', { count });
	}

	private openSeverityFilterMenu(e: MouseEvent): void {
		if (this.activeSeverityMenu) {
			const prevMenu = this.activeSeverityMenu;
			this.activeSeverityMenu = undefined;
			prevMenu.hide();
			return;
		}

		const menu = new Menu();
		this.activeSeverityMenu = menu;
		menu.onHide(() => {
			if (this.activeSeverityMenu === menu) {
				this.activeSeverityMenu = undefined;
			}
		});

		let errorCount = 0;
		let warningCount = 0;
		let infoCount = 0;
		for (let i = 0; i < this.issues.length; i++) {
			const issue = this.issues[i];
			if (!issue) continue;
			if (issue.severity === 'error') {
				errorCount++;
			} else if (issue.severity === 'warning') {
				warningCount++;
			} else if (issue.severity === 'info') {
				infoCount++;
			}
		}
		const totalCount = this.issues.length;
		const warningOrAboveCount = errorCount + warningCount;

		menu.addItem((item) => {
			item.setTitle(t('FILTER_SEVERITY_ALL', { count: totalCount }))
				.setIcon('list')
				.setChecked(this.severityFilter === 'all')
				.onClick(() => {
					this.setSeverityFilter('all');
				});
		});

		menu.addItem((item) => {
			item.setTitle(t('FILTER_SEVERITY_ERROR', { count: errorCount }))
				.setIcon('octagon-x')
				.setChecked(this.severityFilter === 'error')
				.onClick(() => {
					this.setSeverityFilter('error');
				});
		});

		menu.addItem((item) => {
			item.setTitle(t('FILTER_SEVERITY_WARNING_OR_ABOVE', { count: warningOrAboveCount }))
				.setIcon('alert-triangle')
				.setChecked(this.severityFilter === 'warning')
				.onClick(() => {
					this.setSeverityFilter('warning');
				});
		});

		menu.addItem((item) => {
			item.setTitle(t('FILTER_SEVERITY_INFO', { count: infoCount }))
				.setIcon('info')
				.setChecked(this.severityFilter === 'info')
				.onClick(() => {
					this.setSeverityFilter('info');
				});
		});

		menu.showAtMouseEvent(e);
	}

	private setSeverityFilter(filter: SeverityFilterType): void {
		if (this.severityFilter === filter) return;
		this.severityFilter = filter;

		const current = this.getCurrentIssue();
		const targetIssueId = current ? current.id : undefined;

		this.applyFilter();
		this.syncCurrentIndexAfterFilter(targetIssueId);
		this.isDrawerDirty = true;
		this.updateUI(true);
		if (this.isDrawerOpen) {
			this.renderDrawerList(true);
			this.isDrawerDirty = false;
		}
	}

	private clearFilter(): void {
		this.filterSameRule = false;
		this.currentRuleId = undefined;
		this.currentInBracket = undefined;
		this.selectedVariants.clear();
		this.isDrawerDirty = true;
	}

	private toggleSameRuleFilter(): void {
		const current = this.getCurrentIssue();
		if (!current) return;
		const targetIssueId = current.id;

		const isCurrentlyFiltered =
			this.filterSameRule &&
			this.currentRuleId === current.ruleId &&
			this.isBracketMatching(this.currentInBracket, current.inBracket);

		if (isCurrentlyFiltered) {
			this.clearFilter();
		} else {
			this.filterSameRule = true;
			this.currentRuleId = current.ruleId;
			this.currentInBracket = current.inBracket;
			this.selectedVariants.clear();

			const variantMap = this.getBucketVariantMap(current.ruleId, current.inBracket);
			if (variantMap) {
				for (const variant of variantMap.keys()) {
					this.selectedVariants.add(variant);
				}
			}
		}

		this.isDrawerDirty = true;
		this.applyFilter();
		this.syncCurrentIndexAfterFilter(targetIssueId);
		this.updateUI(true);
		if (this.isDrawerOpen) {
			this.renderDrawerList(true);
			this.isDrawerDirty = false;
		}
	}

	private toggleVariantFilter(variant: string): void {
		const current = this.getCurrentIssue();
		if (!current) return;
		const targetIssueId = current.id;

		const isCurrentlyFiltered =
			this.filterSameRule &&
			this.currentRuleId === current.ruleId &&
			this.isBracketMatching(this.currentInBracket, current.inBracket);

		if (!isCurrentlyFiltered) {
			this.filterSameRule = true;
			this.currentRuleId = current.ruleId;
			this.currentInBracket = current.inBracket;
			this.selectedVariants.clear();
			this.selectedVariants.add(variant);
		} else {
			if (this.selectedVariants.has(variant)) {
				this.selectedVariants.delete(variant);
				if (this.selectedVariants.size === 0) {
					this.clearFilter();
				}
			} else {
				this.selectedVariants.add(variant);
			}
		}

		this.isDrawerDirty = true;
		this.applyFilter();
		this.syncCurrentIndexAfterFilter(
			targetIssueId,
			this.selectedVariants.has(variant) ? variant : undefined,
		);
		this.updateUI(true);
		if (this.isDrawerOpen) {
			this.renderDrawerList(true);
			this.isDrawerDirty = false;
		}
	}

	private syncCurrentIndexAfterFilter(
		targetIssueId?: string,
		preferredVariant?: string,
	): void {
		if (preferredVariant) {
			const idx = this.filteredIssues.findIndex(
				(i) => i.matchedText === preferredVariant,
			);
			if (idx !== -1) {
				this.currentIndex = idx;
				this.jumpToCurrent(true);
				return;
			}
		}

		if (targetIssueId) {
			const idx = this.filteredIssues.findIndex((i) => i.id === targetIssueId);
			if (idx !== -1) {
				this.currentIndex = idx;
				return;
			}
		}

		this.currentIndex = this.filteredIssues.length > 0 ? 0 : -1;
		if (this.currentIndex !== -1) {
			this.jumpToCurrent(true);
		}
	}

	private applyFilter(): void {
		let list = this.issues;
		if (this.severityFilter !== 'all') {
			if (this.severityFilter === 'error') {
				list = list.filter((i) => i.severity === 'error');
			} else if (this.severityFilter === 'warning') {
				list = list.filter((i) => i.severity === 'error' || i.severity === 'warning');
			} else if (this.severityFilter === 'info') {
				list = list.filter((i) => i.severity === 'info');
			}
		}
		if (this.filterSameRule && this.currentRuleId) {
			list = list.filter((i) => {
				if (
					i.ruleId !== this.currentRuleId ||
					!this.isBracketMatching(i.inBracket, this.currentInBracket)
				) {
					return false;
				}
				if (this.selectedVariants.size > 0 && i.matchedText) {
					return this.selectedVariants.has(i.matchedText);
				}
				return true;
			});
		}
		this.filteredIssues = list;
		if (this.currentIndex >= this.filteredIssues.length) {
			this.currentIndex =
				this.filteredIssues.length > 0 ? this.filteredIssues.length - 1 : -1;
		}
	}

	private updateIssueCounts(): void {
		this.ruleCounts.clear();
		this.variantCounts.clear();
		this.bucketVariants.clear();
		for (const issue of this.issues) {
			const ruleKey = getConsistencyBucketKey(issue.ruleId, issue.inBracket);
			this.ruleCounts.set(ruleKey, (this.ruleCounts.get(ruleKey) || 0) + 1);
			if (issue.matchedText) {
				const variantKey = `${ruleKey}\0${issue.matchedText}`;
				this.variantCounts.set(variantKey, (this.variantCounts.get(variantKey) || 0) + 1);
				let bucketMap = this.bucketVariants.get(ruleKey);
				if (!bucketMap) {
					bucketMap = new Map<string, number>();
					this.bucketVariants.set(ruleKey, bucketMap);
				}
				bucketMap.set(issue.matchedText, (bucketMap.get(issue.matchedText) || 0) + 1);
			}
		}
	}

	private getBucketVariantMap(ruleId: string, inBracket?: boolean): Map<string, number> | undefined {
		return this.bucketVariants.get(getConsistencyBucketKey(ruleId, inBracket));
	}

	public setIssues(issues: LintIssue[], selectIssueId?: string, jumpToSelected = false): void {
		this.setScanning(false);
		this.cachedHeadings = null;

		const wasInitialized = this.hasInitializedIssues;
		this.hasInitializedIssues = true;
		const prevIssue = this.getCurrentIssue();
		const prevTooltipKey =
			this.floatingTooltipEl && prevIssue
				? `${prevIssue.ruleId}:${String(prevIssue.inBracket)}:${prevIssue.from}:${prevIssue.to}:${prevIssue.matchedText}`
				: null;
		const activeRuleId = prevIssue?.ruleId ?? this.currentRuleId;
		const activeInBracket = prevIssue ? prevIssue.inBracket : this.currentInBracket;

		this.issues = issues;
		this.updateIssueCounts();

		if (selectIssueId) {
			if (this.filterSameRule) {
				const target = this.issues.find((i) => i.id === selectIssueId);
				if (target) {
					this.currentRuleId = target.ruleId;
					this.currentInBracket = target.inBracket;
				}
			}
			this.applyFilter();
			if (this.filteredIssues.length === 0 && this.issues.length > 0) {
				this.clearFilter();
				this.applyFilter();
			}
			const idx = this.filteredIssues.findIndex((i) => i.id === selectIssueId);
			if (idx !== -1) {
				this.currentIndex = idx;
			}
		} else if (!wasInitialized) {
			this.applyFilter();
			this.currentIndex = this.filteredIssues.length > 0 ? 0 : -1;
		} else if (!prevIssue && !this.filterSameRule) {
			this.applyFilter();
			this.currentIndex = -1;
		} else if (activeRuleId !== undefined) {
			const hasMatchingRule = this.issues.some(
				(i) =>
					i.ruleId === activeRuleId &&
					this.isBracketMatching(i.inBracket, activeInBracket),
			);
			if (!hasMatchingRule) {
				// The rule being proofread now has 0 issues: clear filter and leave rule area blank
				this.clearFilter();
				this.applyFilter();
				this.currentIndex = -1;
			} else {
				if (this.selectedVariants.size > 0) {
					const existingVariants = new Set(
						this.issues
							.filter(
								(i) =>
									i.ruleId === activeRuleId &&
									this.isBracketMatching(i.inBracket, activeInBracket),
							)
							.map((i) => i.matchedText),
					);
					for (const v of Array.from(this.selectedVariants)) {
						if (!existingVariants.has(v)) {
							this.selectedVariants.delete(v);
						}
					}
					if (this.selectedVariants.size === 0) {
						// All user-selected variants are resolved. Clear filter cleanly.
						this.clearFilter();
					}
				}
				this.applyFilter();
				if (prevIssue) {
					let idx = this.filteredIssues.findIndex(
						(i) =>
							i.ruleId === activeRuleId &&
							this.isBracketMatching(i.inBracket, activeInBracket) &&
							i.matchedText === prevIssue.matchedText &&
							i.from >= prevIssue.from,
					);
					if (idx === -1) {
						idx = this.filteredIssues.findIndex(
							(i) =>
								i.ruleId === activeRuleId &&
								this.isBracketMatching(i.inBracket, activeInBracket) &&
								i.matchedText === prevIssue.matchedText,
						);
					}
					if (idx === -1) {
						idx = this.filteredIssues.findIndex(
							(i) =>
								i.ruleId === activeRuleId &&
								this.isBracketMatching(i.inBracket, activeInBracket) &&
								i.from >= prevIssue.from,
						);
					}
					if (idx === -1) {
						idx = this.filteredIssues.findIndex(
							(i) =>
								i.ruleId === activeRuleId &&
								this.isBracketMatching(i.inBracket, activeInBracket),
						);
					}
					this.currentIndex = idx;
				}
			}
		} else {
			this.applyFilter();
		}

		const nextIssue = this.getCurrentIssue();
		const nextTooltipKey = nextIssue
			? `${nextIssue.ruleId}:${String(nextIssue.inBracket)}:${nextIssue.from}:${nextIssue.to}:${nextIssue.matchedText}`
			: null;
		if (!prevTooltipKey || prevTooltipKey !== nextTooltipKey || selectIssueId !== undefined) {
			this.hideFloatingTooltip();
		}

		this.isDrawerDirty = true;
		this.updateUI(true);
		if (jumpToSelected && selectIssueId && this.currentIndex !== -1) {
			this.jumpToCurrent(true);
		}
		if (this.isDrawerOpen) {
			this.renderDrawerList(true);
			this.isDrawerDirty = false;
		}
	}

	public getIssues(): LintIssue[] {
		return this.issues;
	}

	public setScanning(scanning: boolean, token?: CancellationToken, percent?: number): void {
		this.isScanning = scanning;
		this.scanToken = token;
		this.lastProgressPercent = percent;

		if (scanning) {
			// If indicator is already visible, update the progress immediately
			if (this.isScanningVisible) {
				this.updateScanningProgressText(percent);
				return;
			}

			// Delay displaying scanning indicator by 1000ms to avoid flickering on fast scans
			if (this.scanningTimer === null) {
				this.scanningTimer = window.setTimeout(() => {
					this.scanningTimer = null;
					if (!this.isScanning) return;
					this.isScanningVisible = true;
					this.scanningShownAt = Date.now();
					this.scanningContainerEl.removeClass('is-hidden');
					this.updateScanningProgressText(this.lastProgressPercent);
					this.severityBtn.addClass('is-hidden');
					this.messageSpan.addClass('is-hidden');
					this.variantsContainer.addClass('is-hidden');
				}, 1000);
			}
		} else {
			if (this.scanningTimer !== null) {
				window.clearTimeout(this.scanningTimer);
				this.scanningTimer = null;
			}
			if (this.isScanningVisible) {
				if (this.minDisplayTimer !== null) {
					window.clearTimeout(this.minDisplayTimer);
					this.minDisplayTimer = null;
				}
				// Guarantee a minimum visible duration of 500ms so it never flashes unreadably
				const elapsed = Date.now() - this.scanningShownAt;
				const remainingMinDisplay = Math.max(0, 500 - elapsed);
				if (remainingMinDisplay > 0) {
					this.minDisplayTimer = window.setTimeout(() => {
						this.minDisplayTimer = null;
						if (!this.isScanning) {
							this.hideScanningIndicator();
						}
					}, remainingMinDisplay);
				} else {
					this.hideScanningIndicator();
				}
			}
		}
	}

	private hideScanningIndicator(): void {
		this.isScanningVisible = false;
		this.scanningContainerEl.addClass('is-hidden');
		this.updateUI();
	}

	public updateScanningProgress(percent?: number): void {
		if (!this.isScanning) return;
		this.lastProgressPercent = percent;
		if (this.isScanningVisible) {
			this.updateScanningProgressText(percent);
		}
	}

	private updateScanningProgressText(percent?: number): void {
		if (typeof percent === 'number' && percent >= 0) {
			this.scanningTextEl.setText(t('STATUS_SCANNING_PERCENT', { percent }));
		} else {
			this.scanningTextEl.setText(t('STATUS_SCANNING'));
		}
	}

	private cancelCurrentScan(): void {
		if (this.scanToken) {
			this.scanToken.cancel();
			new Notice(t('NOTICE_SCAN_CANCELLED'));
		}
		this.setScanning(false);
	}

	public selectIssueById(issueId: string): void {
		const targetIssue = this.issues.find((i) => i.id === issueId);
		if (!targetIssue) return;

		if (this.filterSameRule) {
			const isSameRule =
				targetIssue.ruleId === this.currentRuleId &&
				this.isBracketMatching(targetIssue.inBracket, this.currentInBracket);
			if (
				!isSameRule ||
				(this.selectedVariants.size > 0 &&
					!this.selectedVariants.has(targetIssue.matchedText))
			) {
				this.currentRuleId = targetIssue.ruleId;
				this.currentInBracket = targetIssue.inBracket;
				this.selectedVariants.clear();
				const variantMap = this.getBucketVariantMap(targetIssue.ruleId, targetIssue.inBracket);
				if (variantMap) {
					for (const variant of variantMap.keys()) {
						this.selectedVariants.add(variant);
					}
				}
			}
		}

		this.applyFilter();

		const idx = this.filteredIssues.findIndex((i) => i.id === issueId);
		if (idx !== -1) {
			this.currentIndex = idx;
			this.updateUI();
			this.jumpToCurrent(true);
			if (this.isDrawerOpen) {
				this.renderDrawerList(true);
			}
		}
	}

	private getCurrentIssue(): LintIssue | undefined {
		if (this.currentIndex < 0 || this.currentIndex >= this.filteredIssues.length) {
			return undefined;
		}
		return this.filteredIssues[this.currentIndex];
	}

	private navigate(delta: number): void {
		if (this.filteredIssues.length === 0) return;
		const total = this.filteredIssues.length;
		if (this.currentIndex < 0) {
			const cursorOffset = this.view.editor.posToOffset(this.view.editor.getCursor());
			if (delta > 0) {
				const nextIdx = this.filteredIssues.findIndex((i) => i.from >= cursorOffset);
				this.currentIndex = nextIdx !== -1 ? nextIdx : 0;
			} else {
				let prevIdx = -1;
				for (let i = total - 1; i >= 0; i--) {
					if (this.filteredIssues[i]!.from < cursorOffset) {
						prevIdx = i;
						break;
					}
				}
				this.currentIndex = prevIdx !== -1 ? prevIdx : total - 1;
			}
		} else {
			this.currentIndex = (this.currentIndex + delta + total) % total;
		}
		this.updateUI();
		this.jumpToCurrent(true);
	}

	private getReplacementCandidates(issue: LintIssue): string[] {
		if (issue.expected !== undefined) {
			return [issue.expected];
		}
		const bucketMap = this.getBucketVariantMap(issue.ruleId, issue.inBracket);
		if (!bucketMap) return [];
		const candidates: Array<[string, number]> = [];
		for (const [text, count] of bucketMap.entries()) {
			if (text !== issue.matchedText) {
				candidates.push([text, count]);
			}
		}
		return candidates
			.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
			.map(([text]) => text);
	}

	private showFloatingTooltip(issue: LintIssue, retryCount = 0): void {
		this.hideFloatingTooltip();
		if (this.isClosed) return;

		const candidates = this.getReplacementCandidates(issue);
		if (candidates.length === 0) return;

		const editorWithCm = this.view.editor as unknown as { cm?: EditorView };
		const cmView = editorWithCm.cm;
		if (!cmView) return;

		const startCoords = cmView.coordsAtPos(issue.from);
		if (!startCoords) {
			// Retry up to 3 frames if CM6 hasn't finished measuring coordinates after scrolling
			if (retryCount < 3) {
				this.tooltipRetryRafId = window.requestAnimationFrame(() => {
					this.tooltipRetryRafId = null;
					if (!this.isClosed && this.getCurrentIssue()?.id === issue.id) {
						this.showFloatingTooltip(issue, retryCount + 1);
					}
				});
			}
			return;
		}

		const doc = this.view.containerEl.ownerDocument;
		const tooltipEl = doc.body.createDiv({
			cls: 'offline-custom-linter-selection-tooltip',
		});

		// Prevent tooltip buttons from stealing focus from the editor (which hides virtual keyboard on iPadOS/iOS)
		const preventTooltipFocusLoss = (e: Event) => {
			e.preventDefault();
		};
		tooltipEl.addEventListener('pointerdown', preventTooltipFocusLoss);
		tooltipEl.addEventListener('mousedown', preventTooltipFocusLoss);

		tooltipEl.createSpan({
			cls: 'offline-custom-linter-selection-tooltip-label',
			text: t('PROOFREADING_REPLACE_LABEL'),
		});

		for (let i = 0; i < candidates.length; i++) {
			const cand = candidates[i];
			if (!cand) continue;
			const btn = tooltipEl.createEl('button', {
				cls:
					i === 0
						? 'offline-custom-linter-selection-tooltip-btn mod-cta'
						: 'offline-custom-linter-selection-tooltip-btn',
				text: cand,
				type: 'button',
			});
			btn.title = t('PROOFREADING_FIX_BTN', { text: cand });
			btn.addEventListener('click', (e) => {
				e.preventDefault();
				e.stopPropagation();
				this.applyReplacement(issue, cand);
			});
		}

		this.floatingTooltipEl = tooltipEl;
		this.floatingTooltipIssue = issue;

		this.updateFloatingTooltipPosition();
		this.setupTooltipDismissListeners();
	}

	private updateFloatingTooltipPosition(): void {
		const tooltipEl = this.floatingTooltipEl;
		const issue = this.floatingTooltipIssue;
		if (!tooltipEl || !issue || this.isClosed) return;

		const editorWithCm = this.view.editor as unknown as { cm?: EditorView };
		const cmView = editorWithCm.cm;
		if (!cmView) return;

		const docLen = cmView.state.doc.length;
		if (issue.from < 0 || issue.to > docLen || issue.from > issue.to) {
			this.hideFloatingTooltip();
			return;
		}

		const startCoords = cmView.coordsAtPos(issue.from);
		const endCoords = cmView.coordsAtPos(issue.to);
		const doc = this.view.containerEl.ownerDocument;
		const cmScroller = this.view.containerEl.querySelector<HTMLElement>('.cm-scroller');
		const scrollerRect = cmScroller?.getBoundingClientRect();
		const barRect = this.containerEl.getBoundingClientRect();
		const pos = this.plugin.settings.proofreadingBarPosition;

		const viewportHeight = doc.documentElement.clientHeight;
		let visibleTop = scrollerRect && scrollerRect.height > 0 ? scrollerRect.top : 0;
		let visibleBottom =
			scrollerRect && scrollerRect.height > 0 ? scrollerRect.bottom : viewportHeight;

		if (barRect.height > 0) {
			if (pos === 'top') {
				visibleTop = Math.max(visibleTop, barRect.bottom);
			} else {
				visibleBottom = Math.min(visibleBottom, barRect.top);
			}
		}

		if (!startCoords) {
			tooltipEl.addClass('is-out-of-view');
			return;
		}

		const targetTop = startCoords.top;
		const targetBottom = endCoords?.bottom ?? startCoords.bottom;
		if (visibleBottom > visibleTop && (targetBottom <= visibleTop || targetTop >= visibleBottom)) {
			tooltipEl.addClass('is-out-of-view');
			return;
		}

		tooltipEl.removeClass('is-out-of-view');

		const rect = tooltipEl.getBoundingClientRect();
		const minTop = Math.max(10, visibleTop + 6);
		const maxBottom = Math.min(viewportHeight - 10, visibleBottom - 4);

		let left = startCoords.left;
		let top = startCoords.top - rect.height - 6;

		// If placing above is cut off at the top or overlaps top bar
		if (top < minTop) {
			top = targetBottom + 6;
		}

		// If placing below overlaps bottom bar, drawer, or bottom edge
		if (maxBottom > minTop && top + rect.height > maxBottom) {
			const aboveTop = startCoords.top - rect.height - 6;
			if (aboveTop >= minTop) {
				top = aboveTop;
			} else {
				top = Math.max(minTop, maxBottom - rect.height);
			}
		}

		const maxLeft = doc.documentElement.clientWidth - rect.width - 10;
		if (left > maxLeft) left = maxLeft;
		if (left < 10) left = 10;

		tooltipEl.style.left = `${left}px`;
		tooltipEl.style.top = `${top}px`;
	}

	private hideFloatingTooltip(): void {
		if (this.tooltipRetryRafId !== null) {
			window.cancelAnimationFrame(this.tooltipRetryRafId);
			this.tooltipRetryRafId = null;
		}
		if (this.tooltipScrollRafId !== null) {
			window.cancelAnimationFrame(this.tooltipScrollRafId);
			this.tooltipScrollRafId = null;
		}
		if (this.floatingTooltipEl) {
			this.floatingTooltipEl.remove();
			this.floatingTooltipEl = undefined;
		}
		this.floatingTooltipIssue = undefined;
		this.cleanupTooltipDismissListeners();
	}

	private setupTooltipDismissListeners(): void {
		this.cleanupTooltipDismissListeners();
		const doc = this.view.containerEl.ownerDocument;
		const cmScroller = this.view.containerEl.querySelector<HTMLElement>('.cm-scroller');
		let pointerDownState: { id: number; x: number; y: number; moved: boolean } | null = null;

		const isInsideTooltip = (e: PointerEvent): boolean => {
			if (!this.floatingTooltipEl) return false;
			const target = e.targetNode ?? e.target;
			return target instanceof Node && this.floatingTooltipEl.contains(target);
		};

		const isScrollbarInteraction = (e: PointerEvent): boolean => {
			if (!cmScroller || e.target !== cmScroller) return false;
			const rect = cmScroller.getBoundingClientRect();
			const onVerticalScrollbar =
				cmScroller.offsetWidth > cmScroller.clientWidth &&
				e.clientX >= rect.left + cmScroller.clientWidth;
			const onHorizontalScrollbar =
				cmScroller.offsetHeight > cmScroller.clientHeight &&
				e.clientY >= rect.top + cmScroller.clientHeight;
			return onVerticalScrollbar || onHorizontalScrollbar;
		};

		const onPointerDown = (e: PointerEvent) => {
			if (typeof e.button === 'number' && e.button !== 0) {
				pointerDownState = null;
				this.hideFloatingTooltip();
				return;
			}
			if (isInsideTooltip(e) || isScrollbarInteraction(e)) {
				pointerDownState = null;
				return;
			}
			pointerDownState = {
				id: e.pointerId,
				x: e.clientX,
				y: e.clientY,
				moved: false,
			};
		};

		const onContextMenu = () => {
			pointerDownState = null;
			this.hideFloatingTooltip();
		};

		const onPointerMove = (e: PointerEvent) => {
			if (!pointerDownState || pointerDownState.id !== e.pointerId || pointerDownState.moved) {
				return;
			}
			if (Math.hypot(e.clientX - pointerDownState.x, e.clientY - pointerDownState.y) > 10) {
				pointerDownState.moved = true;
			}
		};

		const onPointerCancel = (e: PointerEvent) => {
			if (pointerDownState && pointerDownState.id === e.pointerId) {
				pointerDownState = null;
			}
		};

		const onPointerUp = (e: PointerEvent) => {
			const state = pointerDownState;
			pointerDownState = null;
			if (!state || state.id !== e.pointerId || state.moved) {
				return;
			}
			if (Math.hypot(e.clientX - state.x, e.clientY - state.y) > 10) {
				return;
			}
			if (isInsideTooltip(e) || isScrollbarInteraction(e)) {
				return;
			}
			this.hideFloatingTooltip();
		};

		const onScrollOrResize = () => {
			if (this.tooltipScrollRafId !== null) return;
			this.tooltipScrollRafId = window.requestAnimationFrame(() => {
				this.tooltipScrollRafId = null;
				this.updateFloatingTooltipPosition();
			});
		};

		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				this.hideFloatingTooltip();
			}
		};

		this.tooltipDismissHandler = () => {
			doc.removeEventListener('pointerdown', onPointerDown, true);
			doc.removeEventListener('pointermove', onPointerMove, true);
			doc.removeEventListener('pointerup', onPointerUp, true);
			doc.removeEventListener('pointercancel', onPointerCancel, true);
			doc.removeEventListener('contextmenu', onContextMenu, true);
			doc.removeEventListener('keydown', onKeyDown, true);
			cmScroller?.removeEventListener('scroll', onScrollOrResize);
			window.removeEventListener('resize', onScrollOrResize);
		};

		doc.addEventListener('pointerdown', onPointerDown, true);
		doc.addEventListener('pointermove', onPointerMove, true);
		doc.addEventListener('pointerup', onPointerUp, true);
		doc.addEventListener('pointercancel', onPointerCancel, true);
		doc.addEventListener('contextmenu', onContextMenu, true);
		doc.addEventListener('keydown', onKeyDown, true);
		cmScroller?.addEventListener('scroll', onScrollOrResize, { passive: true });
		window.addEventListener('resize', onScrollOrResize, { passive: true });
	}

	private cleanupTooltipDismissListeners(): void {
		if (this.tooltipDismissHandler) {
			this.tooltipDismissHandler();
			this.tooltipDismissHandler = undefined;
		}
	}

	private applyReplacement(issue: LintIssue, replacement: string): void {
		this.hideFloatingTooltip();
		const editor = this.view.editor;
		const cmView = (editor as unknown as { cm?: EditorView }).cm;
		const fromPos = editor.offsetToPos(issue.from);
		const toPos = editor.offsetToPos(issue.to);
		if (this.plugin.linterManager) {
			this.plugin.linterManager.runProgrammaticCursorChange(cmView, () => {
				editor.replaceRange(replacement, fromPos, toPos);
			});
		} else {
			editor.replaceRange(replacement, fromPos, toPos);
		}
		new Notice(t('PROOFREADING_NOTICE_ISSUE_FIXED', { expected: replacement }));
		const replacedFrom = issue.from;
		const originalTo = issue.to;
		const replacedTo = issue.from + replacement.length;
		void this.refreshScan({
			autoJump: true,
			ruleId: issue.ruleId,
			inBracket: issue.inBracket,
			matchedText: issue.matchedText,
			replacement,
			replacedFrom,
			originalTo,
			replacedTo,
		});
	}

	private jumpToCurrent(focusEditor: boolean, showTooltip = true): void {
		const issue = this.getCurrentIssue();
		if (!issue) return;

		this.hideFloatingTooltip();

		const editor = this.view.editor;
		const cmView = (editor as unknown as { cm?: EditorView }).cm;
		const fromPos = editor.offsetToPos(issue.from);
		const toPos = editor.offsetToPos(issue.to);

		const performJump = () => {
			if (focusEditor) {
				editor.focus();
			}
			editor.setSelection(fromPos, toPos);
			editor.scrollIntoView({ from: fromPos, to: toPos }, true);
			this.scrollToIssueSafely(issue);
		};

		if (this.plugin.linterManager) {
			this.plugin.linterManager.runProgrammaticCursorChange(cmView, performJump);
		} else {
			performJump();
		}

		if (this.isDrawerOpen) {
			this.highlightDrawerItem();
		}

		if (this.jumpRafId !== null) {
			window.cancelAnimationFrame(this.jumpRafId);
			this.jumpRafId = null;
		}
		// Ensure bar layout and scroller padding are synchronized before measuring coordinates
		this.updateLayout();

		this.jumpRafId = window.requestAnimationFrame(() => {
			this.jumpRafId = null;
			if (this.isClosed || this.getCurrentIssue()?.id !== issue.id) return;
			this.updateLayout();
			cmView?.requestMeasure();
			const aligned = this.scrollToIssueSafely(issue);
			if (!aligned) {
				// If target line is not yet rendered by CM6 during long-distance jump, retry next frame
				this.jumpRafId = window.requestAnimationFrame(() => {
					this.jumpRafId = null;
					if (this.isClosed || this.getCurrentIssue()?.id !== issue.id) return;
					cmView?.requestMeasure();
					this.scrollToIssueSafely(issue);
					if (showTooltip) {
						this.showFloatingTooltip(issue);
					}
				});
			} else if (showTooltip) {
				this.jumpRafId = window.requestAnimationFrame(() => {
					this.jumpRafId = null;
					if (this.isClosed || this.getCurrentIssue()?.id !== issue.id) return;
					cmView?.requestMeasure();
					this.showFloatingTooltip(issue);
				});
			}
		});
	}

	private scrollToIssueSafely(issue: LintIssue): boolean {
		const editor = this.view.editor;
		const cmView = (editor as unknown as { cm?: EditorView }).cm;
		const cmScroller = this.view.containerEl.querySelector<HTMLElement>('.cm-scroller');
		if (!cmView || !cmScroller) return false;

		const scrollerRect = cmScroller.getBoundingClientRect();
		const barRect = this.containerEl.getBoundingClientRect();
		const pos = this.plugin.settings.proofreadingBarPosition;

		let visibleTop = scrollerRect.top;
		let visibleBottom = scrollerRect.bottom;
		const buffer = 36;

		if (pos === 'bottom') {
			visibleBottom = Math.min(visibleBottom, barRect.top - buffer);
		} else {
			visibleTop = Math.max(visibleTop, barRect.bottom + buffer);
		}

		const coords = cmView.coordsAtPos(issue.from);
		if (!coords) return false;

		const visibleHeight = Math.max(60, visibleBottom - visibleTop);
		const targetY = visibleTop + visibleHeight * 0.3;

		if (coords.top < visibleTop || coords.bottom > visibleBottom || Math.abs(coords.top - targetY) > 40) {
			const delta = coords.top - targetY;
			cmScroller.scrollTop += delta;
		}
		return true;
	}

	private returnToLastUserCursor(): void {
		const editor = this.view.editor;
		const cmView = (editor as unknown as { cm?: EditorView }).cm;
		const nextTarget = this.plugin.linterManager?.getNextReturnCursorTarget(cmView);
		if (!nextTarget) return;

		this.hideFloatingTooltip();

		const docLen = cmView ? cmView.state.doc.length : editor.getValue().length;
		const clampedOffset = Math.max(0, Math.min(nextTarget.offset, docLen));
		const pos = editor.offsetToPos(clampedOffset);

		const performReturn = () => {
			editor.focus();
			editor.setCursor(pos);
			editor.scrollIntoView({ from: pos, to: pos }, true);
		};

		if (this.plugin.linterManager) {
			this.plugin.linterManager.runProgrammaticCursorChange(cmView, performReturn);
			if (nextTarget.type === 'input') {
				this.plugin.linterManager.setLastUserCursor(cmView, clampedOffset);
			}
		} else {
			performReturn();
		}

		if (this.filterSameRule) {
			this.clearFilter();
			this.applyFilter();
		}

		this.currentIndex = -1;
		this.isDrawerDirty = true;
		this.updateUI(true);
		if (this.isDrawerOpen) {
			this.renderDrawerList(true);
			this.isDrawerDirty = false;
		}
	}

	public updateReturnCursorButton(): void {
		if (!this.returnCursorBtn) return;
		const editor = this.view.editor;
		const cmView = (editor as unknown as { cm?: EditorView }).cm;
		const nextTarget = this.plugin.linterManager?.getNextReturnCursorTarget(cmView);

		if (!nextTarget) {
			this.returnCursorBtn.disabled = true;
			this.returnCursorBtn.title = t('PROOFREADING_RETURN_NO_MORE_TOOLTIP');
		} else if (nextTarget.type === 'input') {
			this.returnCursorBtn.disabled = false;
			this.returnCursorBtn.title = t('PROOFREADING_RETURN_EDIT_CURSOR_TOOLTIP');
		} else {
			this.returnCursorBtn.disabled = false;
			this.returnCursorBtn.title = t('PROOFREADING_RETURN_CURSOR_TOOLTIP');
		}
	}

	public async refreshScan(options?: RefreshScanOptions): Promise<void> {
		if (this.isClosed) return;
		this.currentRefreshToken?.cancel();
		const gen = ++this.refreshGeneration;

		const editor = this.view.editor;
		const text = editor.getValue();
		const file = this.view.file;
		const fileKey = file?.path ?? 'active-doc';
		const effective = this.plugin.ruleManager.getEffectiveRulesForFile(file);
		const compiledRules = effective.rules;
		const consistencyMatcher = effective.consistencyMatcher;
		const effectiveScope = this.plugin.ruleManager.getEffectiveScopeForFile(file).scope;

		let newIssues: LintIssue[] | null = null;
		const ignoreFrontmatter = this.plugin.settings.ignoreFrontmatter ?? true;
		const startLine = this.plugin.ruleManager.getNoteStartLine?.(file) ?? 0;
		const startOffset = startLine > 1 ? getLineStartOffset(text, startLine) : 0;
		const cmView = (editor as unknown as { cm?: EditorView }).cm;

		if (effectiveScope !== 'entire') {
			const cursorOffset = options?.replacedTo ?? editor.posToOffset(editor.getCursor());
			const range =
				effectiveScope === 'section'
					? getCurrentSectionAtOffset(text, cursorOffset)
					: getParallelSectionAtOffset(text, cursorOffset);
			const sectionText = text.slice(range.from, range.to);
			const cacheKey = `${fileKey}:${effectiveScope}:${range.from}-${range.to}`;

			if (sectionText.length < 30000) {
				newIssues = scanText(sectionText, compiledRules, {
					baseOffset: range.from,
					consistencyMatcher,
					ignoreFrontmatter,
					startOffset,
				});
			} else {
				const token = new CancellationToken();
				this.currentRefreshToken = token;
				this.setScanning(true, token);
				newIssues = await scanTextAsync(sectionText, compiledRules, {
					baseOffset: range.from,
					consistencyMatcher,
					cancellationToken: token,
					ignoreFrontmatter,
					startOffset,
					onProgress: (p) => this.updateScanningProgress(p.percent),
				});
				if (gen !== this.refreshGeneration || token.isCancelled || this.isClosed) {
					return;
				}
				this.setScanning(false);
			}

			if (newIssues !== null) {
				for (const issue of newIssues) {
					const pos = editor.offsetToPos(issue.from);
					issue.line = pos.line + 1;
					issue.col = pos.ch + 1;
				}
				globalScanCache.set(cacheKey, sectionText, newIssues);
				this.plugin.linterManager?.clearPendingChanges(cmView);
				this.plugin.setLastScanIssues(newIssues);
				if (cmView) {
					this.plugin.linterManager?.setViewDiagnostics(cmView, newIssues);
				}
			}
		} else {
			// Fast-path: attempt instantaneous incremental scan right after an in-bar replacement
			if (
				options?.replacedFrom !== undefined &&
				options?.originalTo !== undefined &&
				options?.replacedTo !== undefined &&
				this.plugin.linterManager
			) {
				newIssues = this.plugin.linterManager.tryIncrementalScanForEdit(
					cmView,
					fileKey,
					text,
					{
						fromA: options.replacedFrom,
						toA: options.originalTo,
						fromB: options.replacedFrom,
						toB: options.replacedTo,
					},
					compiledRules,
					consistencyMatcher,
					{ ignoreFrontmatter, startLine, startOffset },
				);
			}

			if (newIssues !== null) {
				this.plugin.setLastScanIssues(newIssues);
				if (cmView) {
					this.plugin.linterManager?.setViewDiagnostics(cmView, newIssues);
				}
			} else {
				const token = new CancellationToken();
				this.currentRefreshToken = token;
				this.setScanning(true, token);

				try {
					newIssues = await scanTextAsync(text, compiledRules, {
						consistencyMatcher,
						cancellationToken: token,
						ignoreFrontmatter,
						startLine,
						startOffset,
						onProgress: (p) => this.updateScanningProgress(p.percent),
					});

					if (gen !== this.refreshGeneration || token.isCancelled || this.isClosed) {
						return;
					}
					this.setScanning(false);
					if (newIssues !== null) {
						globalScanCache.set(fileKey, text, newIssues);
						// Keep CM6 incremental state in sync so subsequent edits never apply stale deltas
						this.plugin.linterManager?.invalidateFileState(fileKey);
						this.plugin.linterManager?.clearPendingChanges(cmView);
						this.plugin.setLastScanIssues(newIssues);
						if (cmView) {
							this.plugin.linterManager?.setViewDiagnostics(cmView, newIssues);
						}
					}
				} catch (err) {
					if (gen === this.refreshGeneration) {
						this.setScanning(false);
					}
					console.error('[OfflineCustomLinter] refreshScan error:', err);
					return;
				}
			}
		}
		if (options?.autoJump) {
			let targetIdx = -1;
			const replacedTo = options.replacedTo ?? 0;

			if (options.ruleId) {
				// 1. If replacing in a consistency rule or specific variant,
				// look for the SAME variant of the SAME rule forward from the replacement point
				if (options.matchedText) {
					targetIdx = this.filteredIssues.findIndex(
						(i) =>
							i.ruleId === options.ruleId &&
							this.isBracketMatching(i.inBracket, options.inBracket) &&
							i.matchedText === options.matchedText &&
							i.from >= replacedTo,
					);

					// Wrap around if not found forward
					if (targetIdx === -1) {
						targetIdx = this.filteredIssues.findIndex(
							(i) =>
								i.ruleId === options.ruleId &&
								this.isBracketMatching(i.inBracket, options.inBracket) &&
								i.matchedText === options.matchedText,
						);
					}
				}

				// 2. Look for any remaining issue of the SAME rule (forward, then wrap around)
				if (targetIdx === -1) {
					targetIdx = this.filteredIssues.findIndex(
						(i) =>
							i.ruleId === options.ruleId &&
							this.isBracketMatching(i.inBracket, options.inBracket) &&
							i.from >= replacedTo,
					);
					if (targetIdx === -1) {
						targetIdx = this.filteredIssues.findIndex(
							(i) =>
								i.ruleId === options.ruleId &&
								this.isBracketMatching(i.inBracket, options.inBracket),
						);
					}
				}

				// 3. Fallback: If not found forward, wrap around in filteredIssues if issues remain
				if (targetIdx === -1 && this.filteredIssues.length > 0) {
					targetIdx = 0;
				}
			}

			if (targetIdx !== -1) {
				this.currentIndex = targetIdx;
				this.updateUI();
				this.jumpToCurrent(true, true);
			} else {
				// Truly no more issues for this rule in the entire document: clear filter
				const hasRuleAnywhere = options.ruleId
					? this.issues.some((i) => i.ruleId === options.ruleId)
					: false;
				if (!hasRuleAnywhere && this.filterSameRule) {
					this.clearFilter();
					this.applyFilter();
				}
				this.isDrawerDirty = true;
				this.currentIndex = this.filteredIssues.length > 0 ? 0 : -1;
				this.updateUI(true);
				if (this.isDrawerOpen) {
					this.renderDrawerList(true);
					this.isDrawerDirty = false;
				}
			}
		}
	}

	private openRuleEditModal(): void {
		const current = this.getCurrentIssue();
		if (!current) return;

		const files = this.plugin.ruleManager.getInstalledRuleFiles();
		let targetRule: Rule | null = null;
		let targetFile: InstalledRuleFileInfo | null = null;
		for (const info of files) {
			if (info.ruleFile) {
				const found = info.ruleFile.rules.find((r) => r.id === current.ruleId);
				if (found) {
					targetRule = found;
					targetFile = info;
					break;
				}
			}
		}

		if (targetRule && targetFile && targetFile.ruleFile) {
			const ruleFile = targetFile.ruleFile;
			const fileName = targetFile.file.name;
			const ruleId = targetRule.id;
			new RuleEditModal(
				this.plugin.app,
				targetRule,
				async (updatedRule) => {
					const idx = ruleFile.rules.findIndex((r) => r.id === ruleId);
					if (idx !== -1) {
						ruleFile.rules[idx] = updatedRule;
						await this.plugin.ruleManager.saveRuleFile(fileName, ruleFile);
						new Notice(t('NOTICE_RULE_SAVED'));
						await this.refreshScan();
					}
				},
				this.plugin.ruleManager,
				this.view.file,
				ruleFile,
				targetFile.file,
				() => {
					new RuleFileModal(
						this.plugin.app,
						targetFile.file,
						ruleFile,
						this.plugin.ruleManager,
						() => {
							void this.refreshScan();
						},
						this.view.file ?? undefined,
					).open();
				},
			).open();
		} else {
			new Notice(t('PROOFREADING_ERROR_RULE_NOT_FOUND', { id: current.ruleId }));
		}
	}

	private openNoteRulesModal(): void {
		const file = this.view.file;
		if (!file) return;

		new NoteRulesModal(
			this.plugin.app,
			file,
			this.plugin.ruleManager,
			() => {
				void this.refreshScan();
			},
		).open();
	}

	private getDocHeadings(): HeadingInfo[] {
		if (this.cachedHeadings !== null) {
			return this.cachedHeadings;
		}
		const file = this.view.file;
		if (file) {
			const cache = this.plugin.app.metadataCache.getFileCache(file);
			if (cache) {
				// Trust Obsidian metadataCache even when headings is empty/undefined to avoid 1MB editor.getValue()
				this.cachedHeadings = headingCacheToHeadingInfo(cache.headings ?? []);
				return this.cachedHeadings;
			}
		}

		try {
			const text = this.view.editor?.getValue();
			if (text) {
				this.cachedHeadings = findHeadings(text);
				return this.cachedHeadings;
			}
		} catch {
			// Ignore editor access failure
		}
		this.cachedHeadings = [];
		return this.cachedHeadings;
	}

	private updateSeverityButton(current?: LintIssue): void {
		if (this.isScanning) {
			this.severityBtn.addClass('is-hidden');
			return;
		}

		this.severityBtn.removeClass('is-hidden');
		this.severityBtn.removeClass(
			'mod-severity-info',
			'mod-severity-warning',
			'mod-severity-error',
			'is-filtered',
		);

		if (this.severityFilter !== 'all') {
			this.severityBtn.addClass('is-filtered');
			if (this.severityFilter === 'error') {
				this.severityBtn.addClass('mod-severity-error');
				setIcon(this.severityIconEl, 'octagon-x');
				this.severityTextEl.setText(t('SEVERITY_ERROR'));
				this.severityBtn.title = `${t('PROOFREADING_SEVERITY_FILTER_TOOLTIP')}: ${t('SEVERITY_ERROR')}`;
			} else if (this.severityFilter === 'warning') {
				this.severityBtn.addClass('mod-severity-warning');
				setIcon(this.severityIconEl, 'alert-triangle');
				this.severityTextEl.setText(t('SEVERITY_WARNING'));
				this.severityBtn.title = `${t('PROOFREADING_SEVERITY_FILTER_TOOLTIP')}: ${t('FILTER_LABEL_WARNING_OR_ABOVE')}`;
			} else if (this.severityFilter === 'info') {
				this.severityBtn.addClass('mod-severity-info');
				setIcon(this.severityIconEl, 'info');
				this.severityTextEl.setText(t('SEVERITY_INFO'));
				this.severityBtn.title = `${t('PROOFREADING_SEVERITY_FILTER_TOOLTIP')}: ${t('SEVERITY_INFO')}`;
			}
		} else {
			if (current) {
				this.severityBtn.addClass(`mod-severity-${current.severity}`);
				const iconName =
					current.severity === 'error'
						? 'octagon-x'
						: current.severity === 'warning'
							? 'alert-triangle'
							: 'info';
				setIcon(this.severityIconEl, iconName);
				const severityLabel =
					current.severity === 'error'
						? t('SEVERITY_ERROR')
						: current.severity === 'warning'
							? t('SEVERITY_WARNING')
							: t('SEVERITY_INFO');
				this.severityTextEl.setText(severityLabel);
				this.severityBtn.title = `${t('PROOFREADING_SEVERITY_FILTER_TOOLTIP')}: ${severityLabel}`;
			} else {
				this.severityBtn.addClass('mod-severity-info');
				setIcon(this.severityIconEl, 'info');
				this.severityTextEl.setText(t('FILTER_LABEL_ALL'));
				this.severityBtn.title = t('PROOFREADING_SEVERITY_FILTER_TOOLTIP');
			}
		}
	}

	private updateUI(skipDrawerHighlight = false): void {
		const total = this.filteredIssues.length;
		const current = this.getCurrentIssue();

		this.updateDrawerButtonText();
		this.updateReturnCursorButton();

		if (!current || total === 0) {
			this.counterSpan.setText(`0 / ${total}`);
			this.updateSeverityButton(undefined);
			this.messageSpan.removeClass('is-expanded');
			this.messageSpan.setText('');
			this.variantsContainer.empty();
			this.variantsContainer.addClass('is-hidden');
			this.ruleEditBtn.addClass('is-hidden');
			this.prevBtn.disabled = total === 0;
			this.nextBtn.disabled = total === 0;
			if (this.isDrawerOpen && !skipDrawerHighlight) {
				this.renderDrawerList(true);
			}
			this.scheduleUpdateLayout();
			return;
		}

		this.prevBtn.disabled = false;
		this.nextBtn.disabled = false;
		this.counterSpan.setText(`${this.currentIndex + 1} / ${total}`);

		if (!this.isScanning) {
			// Severity button
			this.updateSeverityButton(current);

			// Message
			const prevMessage = this.messageSpan.getText();
			if (prevMessage !== current.message) {
				this.messageSpan.removeClass('is-expanded');
			}
			this.messageSpan.removeClass('is-hidden');
			this.messageSpan.setText(current.message);

			// 2nd row: Variant badges and fix action button
			this.variantsContainer.empty();
			let hasSecondRowContent = false;

			// 1. Replacement buttons (explicit expected or consistency replacement candidates)
			const candidates = this.getReplacementCandidates(current);
			if (candidates.length > 0) {
				hasSecondRowContent = true;
				this.variantsContainer.createSpan({
					cls: 'offline-custom-linter-bar-fix-label',
					text: t('PROOFREADING_REPLACE_LABEL'),
				});
				for (let i = 0; i < candidates.length; i++) {
					const cand = candidates[i];
					if (!cand) continue;
					const fixBtn = this.variantsContainer.createEl('button', {
						cls: 'offline-custom-linter-bar-fix-btn mod-cta',
						type: 'button',
					});
					fixBtn.setText(cand);
					fixBtn.title = t('PROOFREADING_FIX_BTN', { text: cand });
					fixBtn.addEventListener('click', (e) => {
						e.preventDefault();
						e.stopPropagation();
						this.applyReplacement(current, cand);
					});
				}
			}

			// 2. Filter group (All in one unified group) - O(1) lookup from precomputed bucketVariants/ruleCounts
			const currentBucketKey = getConsistencyBucketKey(current.ruleId, current.inBracket);
			const variantCounts = this.bucketVariants.get(currentBucketKey) ?? new Map<string, number>();
			const sameRuleCount = this.ruleCounts.get(currentBucketKey) ?? 0;

			const isFilterActiveForThisRule =
				this.filterSameRule &&
				this.currentRuleId === current.ruleId &&
				this.isBracketMatching(this.currentInBracket, current.inBracket);

			if (variantCounts.size >= 2) {
				// Multi-variant rule (e.g. consistency rule)
				hasSecondRowContent = true;
				if (candidates.length > 0) {
					this.variantsContainer.createDiv({
						cls: 'offline-custom-linter-bar-variants-divider',
					});
				}

				const filterGroup = this.variantsContainer.createDiv({
					cls: 'offline-custom-linter-bar-filter-group',
				});
				if (isFilterActiveForThisRule) {
					filterGroup.addClass('is-active');
				}

				const filterIconBtn = filterGroup.createEl('button', {
					cls: 'offline-custom-linter-bar-filter-icon-btn offline-custom-linter-bar-variants-filter-icon',
					type: 'button',
				});
				if (isFilterActiveForThisRule) {
					filterIconBtn.addClass('is-active');
					filterIconBtn.title = t('PROOFREADING_FILTER_CLEAR_TOOLTIP');
				} else {
					filterIconBtn.title = t('PROOFREADING_FILTER_ALL_VARIANTS_TOOLTIP');
				}
				const iconSpan = filterIconBtn.createSpan();
				setIcon(iconSpan, 'filter');
				filterIconBtn.addEventListener('click', (e) => {
					e.preventDefault();
					e.stopPropagation();
					this.toggleSameRuleFilter();
				});

				const sortedVariants = Array.from(variantCounts.entries()).sort(
					(a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
				);

				for (const [variant, count] of sortedVariants) {
					const isVariantActive =
						isFilterActiveForThisRule && this.selectedVariants.has(variant);
					const badge = filterGroup.createEl('button', {
						cls: 'offline-custom-linter-bar-variant-badge',
						type: 'button',
					});
					if (isVariantActive) {
						badge.addClass('is-active');
						badge.title = t('PROOFREADING_FILTER_EXCLUDE_VARIANT_TOOLTIP', {
							text: variant,
						});
					} else if (isFilterActiveForThisRule) {
						badge.title = t('PROOFREADING_FILTER_INCLUDE_VARIANT_TOOLTIP', {
							text: variant,
						});
					} else {
						badge.title = t('PROOFREADING_VARIANT_FILTER_TOOLTIP', {
							text: variant,
						});
					}

					badge.createSpan({
						cls: 'offline-custom-linter-variant-text',
						text: variant,
					});
					badge.createSpan({
						cls: 'offline-custom-linter-variant-count',
						text: this.formatCount(count),
					});
					badge.addEventListener('click', (e) => {
						e.preventDefault();
						e.stopPropagation();
						this.toggleVariantFilter(variant);
					});
				}
			} else if (
				sameRuleCount > 1 ||
				this.issues.length > sameRuleCount
			) {
				// Single-variant or standard rule: show unified rule filter button
				hasSecondRowContent = true;
				if (candidates.length > 0) {
					this.variantsContainer.createDiv({
						cls: 'offline-custom-linter-bar-variants-divider',
					});
				}

				const filterGroup = this.variantsContainer.createDiv({
					cls: 'offline-custom-linter-bar-filter-group offline-custom-linter-bar-variants-filter-icon',
				});
				if (isFilterActiveForThisRule) {
					filterGroup.addClass('is-active');
				}

				const ruleFilterBtn = filterGroup.createEl('button', {
					cls: 'offline-custom-linter-bar-rule-filter-btn',
					type: 'button',
				});
				if (isFilterActiveForThisRule) {
					ruleFilterBtn.addClass('is-active');
					ruleFilterBtn.title = t('PROOFREADING_FILTER_CLEAR_TOOLTIP');
				} else {
					ruleFilterBtn.title = t(
						'PROOFREADING_FILTER_RULE_BUTTON_TOOLTIP',
						{
							count: String(sameRuleCount),
						},
					);
				}

				const iconSpan = ruleFilterBtn.createSpan({
					cls: 'offline-custom-linter-bar-filter-btn-icon',
				});
				setIcon(iconSpan, 'filter');
				ruleFilterBtn.createSpan({
					cls: 'offline-custom-linter-bar-filter-btn-text',
					text: t('PROOFREADING_FILTER_RULE_BUTTON', {
						count: String(sameRuleCount),
					}),
				});

				ruleFilterBtn.addEventListener('click', (e) => {
					e.preventDefault();
					e.stopPropagation();
					this.toggleSameRuleFilter();
				});
			}

			if (hasSecondRowContent) {
				this.variantsContainer.removeClass('is-hidden');
			} else {
				this.variantsContainer.addClass('is-hidden');
			}
		}

		this.ruleEditBtn.removeClass('is-hidden');

		if (this.isDrawerOpen && !skipDrawerHighlight) {
			this.highlightDrawerItem();
		}

		this.scheduleUpdateLayout();
	}

	private createDrawerItemEl(
		index: number,
		issue: LintIssue,
		headings: HeadingInfo[],
		showSection: boolean,
		maxLevel: number,
		targetEl: HTMLElement | DocumentFragment,
	): void {
		let heading: HeadingInfo | null = null;
		if (showSection && headings.length > 0) {
			try {
				heading = getSectionHeadingFromHeadings(headings, issue.from, maxLevel);
				const sectionKey = heading
					? `${heading.level}:${heading.lineStartOffset}:${heading.headingText}`
					: '__none__';

				if (sectionKey !== this.lastRenderedSectionKey) {
					const headerEl = targetEl.createDiv({
						cls: 'offline-custom-linter-drawer-section-header',
					});
					if (heading) {
						headerEl.createSpan({
							cls: 'offline-custom-linter-drawer-section-tag',
							text: `H${heading.level}`,
						});
						headerEl.createSpan({
							cls: 'offline-custom-linter-drawer-section-title',
							text: heading.headingText || t('PROOFREADING_DRAWER_NO_SECTION'),
						});
						headerEl.title = `H${heading.level}: ${heading.headingText}`;
						const targetOffset = heading.lineStartOffset;
						headerEl.addEventListener('click', (e) => {
							e.stopPropagation();
							if (this.view.editor) {
								const pos = this.view.editor.offsetToPos(targetOffset);
								this.view.editor.focus();
								this.view.editor.setCursor(pos);
								this.view.editor.scrollIntoView({ from: pos, to: pos }, true);
							}
						});
					} else {
						headerEl.createSpan({
							cls: 'offline-custom-linter-drawer-section-title mod-none',
							text: t('PROOFREADING_DRAWER_NO_SECTION'),
						});
						headerEl.title = t('PROOFREADING_DRAWER_NO_SECTION');
					}
					this.lastRenderedSectionKey = sectionKey;
				}
			} catch (secErr) {
				console.error('[OfflineCustomLinter] section heading error:', secErr);
			}
		}

		const itemEl = targetEl.createDiv({
			cls: `offline-custom-linter-drawer-item mod-${issue.severity}`,
		});
		itemEl.dataset.index = String(index);
		if (index === this.currentIndex) {
			itemEl.addClass('is-active');
		}

		const lineCol = itemEl.createSpan({
			cls: 'offline-custom-linter-drawer-item-loc',
			text: `${issue.line}:${issue.col}`,
		});
		const locLabel = t('PROOFREADING_LINE_COL_TOOLTIP', {
			line: issue.line,
			col: issue.col,
		});
		if (showSection && heading) {
			lineCol.title = `[H${heading.level}: ${heading.headingText}] ${locLabel}`;
		} else {
			lineCol.title = locLabel;
		}

		this.renderIssueContext(itemEl, issue);

		const ruleKey = getConsistencyBucketKey(issue.ruleId, issue.inBracket);
		const isConsistency = Boolean(issue.ruleGroup && issue.ruleGroup.length > 0);
		let displayMsg = issue.message;
		let count = 1;

		if (isConsistency && issue.matchedText) {
			const variantKey = `${ruleKey}\0${issue.matchedText}`;
			count = this.variantCounts.get(variantKey) ?? 1;
			displayMsg = t('PROOFREADING_DRAWER_ITEM_CONSISTENCY_MSG', {
				message: issue.message,
				matched: issue.matchedText,
			});
		} else {
			count = this.ruleCounts.get(ruleKey) ?? 1;
		}

		const msgEl = itemEl.createSpan({
			cls: 'offline-custom-linter-drawer-item-msg',
		});
		msgEl.createSpan({
			text: displayMsg,
		});
		msgEl.createSpan({
			cls: 'offline-custom-linter-drawer-item-count',
			text: this.formatCount(count),
		});

		const isInsideBracket = Boolean(issue.inBracket);
		if (isInsideBracket) {
			itemEl.createSpan({
				cls: 'offline-custom-linter-drawer-item-bracket',
				text: t('PROOFREADING_DRAWER_ITEM_IN_BRACKET_LABEL'),
				title: t('PROOFREADING_DRAWER_ITEM_IN_BRACKET_TOOLTIP'),
			});
		}

		itemEl.addEventListener('click', () => {
			this.currentIndex = index;
			this.updateUI();
			this.jumpToCurrent(true);
		});
	}

	private getDrawerItemHeight(): number {
		const win = this.containerEl.ownerDocument.defaultView ?? window;
		const baseHeight = win.innerWidth <= 600 ? 25 : 27;
		const fontSize = Math.min(20, Math.max(10, this.plugin.settings.drawerMessageFontSize ?? 13));
		return Math.max(baseHeight, fontSize + 12);
	}

	public scrollToIndex(targetIndex: number): void {
		const total = this.filteredIssues.length;
		if (targetIndex < 0 || targetIndex >= total) return;
		const itemHeight = this.getDrawerItemHeight();
		const clientHeight =
			this.drawerEl.clientHeight > 0
				? this.drawerEl.clientHeight
				: (this.plugin.settings.drawerHeight ?? 220);
		const targetScrollTop = Math.max(
			0,
			targetIndex * itemHeight - clientHeight / 2 + itemHeight / 2,
		);
		this.isProgrammaticScrolling = true;
		this.drawerEl.scrollTop = targetScrollTop;
		this.updateVirtualWindow(true);
		window.requestAnimationFrame(() => {
			this.isProgrammaticScrolling = false;
		});
	}

	private updateActiveItemClass(): void {
		const prev = this.drawerItemsContainerEl.querySelector(
			'.offline-custom-linter-drawer-item.is-active',
		);
		if (prev) {
			prev.removeClass('is-active');
		}
		const currentEl = this.drawerItemsContainerEl.querySelector(
			`.offline-custom-linter-drawer-item[data-index="${this.currentIndex}"]`,
		);
		if (currentEl?.instanceOf(HTMLElement)) {
			currentEl.addClass('is-active');
		}
	}

	private updateVirtualWindow(force = false): void {
		const total = this.filteredIssues.length;
		if (total === 0) {
			this.drawerTopSpacerEl.style.removeProperty('height');
			this.drawerBottomSpacerEl.style.removeProperty('height');
			this.drawerItemsContainerEl.empty();
			this.drawerItemsContainerEl.createDiv({
				cls: 'offline-custom-linter-drawer-empty',
				text: t('PROOFREADING_NO_ISSUES'),
			});
			this.drawerRenderedStart = 0;
			this.drawerRenderedEnd = 0;
			return;
		}

		const itemHeight = this.getDrawerItemHeight();
		const scrollTop = this.drawerEl.scrollTop;
		const clientHeight =
			this.drawerEl.clientHeight > 0
				? this.drawerEl.clientHeight
				: (this.plugin.settings.drawerHeight ?? 220);
		const visibleCount = Math.ceil(clientHeight / itemHeight);
		const overscan = 15;
		const rawStart = Math.floor(scrollTop / itemHeight);
		const startIdx = Math.max(0, rawStart - overscan);
		const endIdx = Math.min(total, rawStart + visibleCount + overscan);

		const threshold = 6;
		if (
			!force &&
			this.drawerRenderedEnd > 0 &&
			Math.abs(startIdx - this.drawerRenderedStart) < threshold &&
			(endIdx === total || Math.abs(endIdx - this.drawerRenderedEnd) < threshold)
		) {
			return;
		}

		this.drawerRenderedStart = startIdx;
		this.drawerRenderedEnd = endIdx;

		this.drawerTopSpacerEl.style.height = `${startIdx * itemHeight}px`;
		this.drawerBottomSpacerEl.style.height = `${(total - endIdx) * itemHeight}px`;

		const showSection = this.plugin.settings.drawerShowSection ?? true;
		const maxLevel = this.plugin.settings.drawerSectionMaxLevel ?? 1;
		const headings = showSection ? this.getDocHeadings() : [];

		this.lastRenderedSectionKey = null;
		this.drawerItemsContainerEl.empty();
		const fragment = createFragment();

		for (let i = startIdx; i < endIdx; i++) {
			const issue = this.filteredIssues[i];
			if (issue) {
				this.createDrawerItemEl(i, issue, headings, showSection, maxLevel, fragment);
			}
		}

		this.drawerItemsContainerEl.appendChild(fragment);
		this.updateActiveItemClass();
	}

	private renderDrawerList(reset = true): void {
		try {
			if (reset) {
				this.drawerRenderedStart = 0;
				this.drawerRenderedEnd = 0;
				this.lastRenderedSectionKey = null;

				// Calculate maximum length needed for line:col column in O(1)
				let maxLocLen = 3;
				if (this.filteredIssues.length > 0) {
					const lastIssue = this.filteredIssues[this.filteredIssues.length - 1];
					if (lastIssue) {
						const estLineDigits = Math.floor(Math.log10(Math.max(1, lastIssue.line))) + 1;
						const estColDigits = 3;
						maxLocLen = Math.max(maxLocLen, estLineDigits + estColDigits + 1);
					}
				}
				this.drawerListEl.style.setProperty('--drawer-loc-width', `${maxLocLen}ch`);
			}

			if (this.currentIndex >= 0 && this.currentIndex < this.filteredIssues.length) {
				this.scrollToIndex(this.currentIndex);
			} else {
				this.updateVirtualWindow(true);
			}
		} catch (err) {
			console.error('[OfflineCustomLinter] renderDrawerList error:', err);
		}
	}

	private renderIssueContext(parentEl: HTMLElement, issue: LintIssue): void {
		const contextEl = parentEl.createSpan({
			cls: 'offline-custom-linter-drawer-item-context',
		});

		const contextChars = Math.max(0, this.plugin.settings.drawerContextChars ?? 2);
		if (contextChars === 0) {
			contextEl.createSpan({
				cls: 'offline-custom-linter-context-matched',
				text: `「${issue.matchedText}」`,
			});
			contextEl.title = `「${issue.matchedText}」`;
			return;
		}

		let prefix = '';
		let suffix = '';
		try {
			const editorWithCm = this.view.editor as unknown as { cm?: EditorView };
			const cmView = editorWithCm.cm;
			if (cmView) {
				const doc = cmView.state.doc;
				const docLen = doc.length;
				const isAligned =
					issue.from >= 0 &&
					issue.to <= docLen &&
					issue.from <= issue.to &&
					doc.sliceString(issue.from, issue.to) === issue.matchedText;
				if (isAligned) {
					const start = Math.max(0, issue.from - contextChars);
					const end = Math.min(docLen, issue.to + contextChars);
					const rawPrefix = doc.sliceString(start, issue.from);
					const rawSuffix = doc.sliceString(issue.to, end);

					// Clip context at newlines so surrounding context does not cross lines
					const lastNewlineIndex = Math.max(rawPrefix.lastIndexOf('\n'), rawPrefix.lastIndexOf('\r'));
					prefix = (lastNewlineIndex !== -1 ? rawPrefix.slice(lastNewlineIndex + 1) : rawPrefix).replace(/\t/g, ' ');

					const firstNewlineIndex = rawSuffix.search(/[\r\n]/);
					suffix = (firstNewlineIndex !== -1 ? rawSuffix.slice(0, firstNewlineIndex) : rawSuffix).replace(/\t/g, ' ');
				}
			}
		} catch {
			// Fallback: no prefix or suffix on access failure
		}

		if (prefix) {
			contextEl.createSpan({
				cls: 'offline-custom-linter-context-dim',
				text: prefix,
			});
		}

		contextEl.createSpan({
			cls: 'offline-custom-linter-context-matched',
			text: `【${issue.matchedText}】`,
		});

		if (suffix) {
			contextEl.createSpan({
				cls: 'offline-custom-linter-context-dim',
				text: suffix,
			});
		}

		contextEl.title = `${prefix}【${issue.matchedText}】${suffix}`;
	}

	public refreshDrawer(): void {
		this.isDrawerDirty = true;
		if (this.isDrawerOpen) {
			this.renderDrawerList(true);
			this.isDrawerDirty = false;
		}
	}

	private highlightDrawerItem(): void {
		if (this.currentIndex < 0 || this.filteredIssues.length === 0) return;

		const itemHeight = this.getDrawerItemHeight();
		const scrollTop = this.drawerEl.scrollTop;
		const clientHeight =
			this.drawerEl.clientHeight > 0
				? this.drawerEl.clientHeight
				: (this.plugin.settings.drawerHeight ?? 220);

		// Current visible index range in drawer viewport (with 1 item margin for comfortable visibility)
		const visibleStart = Math.ceil(scrollTop / itemHeight);
		const visibleEnd = Math.floor((scrollTop + clientHeight) / itemHeight) - 1;

		// If current item is outside visible viewport or near edges, scroll it to center
		if (this.currentIndex <= visibleStart || this.currentIndex >= visibleEnd) {
			this.scrollToIndex(this.currentIndex);
			return;
		}

		// Otherwise, current item is already comfortably visible, just update the active class
		this.updateActiveItemClass();
	}

	private scheduleUpdateLayout(): void {
		if (this.rafId !== null) return;
		this.rafId = window.requestAnimationFrame(() => {
			this.rafId = null;
			this.updateLayout();
		});
	}

	private scheduleTransitionUpdates(): void {
		this.scheduleUpdateLayout();
		if (this.layoutTimeoutId !== null) {
			window.clearTimeout(this.layoutTimeoutId);
		}
		this.layoutTimeoutId = window.setTimeout(() => {
			this.layoutTimeoutId = null;
			this.scheduleUpdateLayout();
		}, 200);
	}

	private setupLayoutListeners(): void {
		this.cleanupLayoutListeners();

		// Mobile visualViewport tracker (for virtual keyboard)
		if (window.visualViewport) {
			this.viewportHandler = () => {
				this.scheduleTransitionUpdates();
			};
			window.visualViewport.addEventListener('resize', this.viewportHandler, { passive: true });
			window.visualViewport.addEventListener('scroll', this.viewportHandler, { passive: true });
		}

		// MutationObserver for in-document search container (.document-search-container)
		if (typeof MutationObserver !== 'undefined') {
			this.searchObserver = new MutationObserver((mutations) => {
				const cmScroller = this.view.containerEl.querySelector('.cm-scroller');
				let relevant = false;
				for (const m of mutations) {
					// Fast-path: ignore high-frequency CodeMirror editor mutations (typing/scrolling/decorations)
					// and mutations originating inside ProofreadingBar itself
					if (
						this.containerEl.contains(m.target) ||
						(cmScroller && cmScroller.contains(m.target))
					) {
						continue;
					}
					for (let i = 0; i < m.addedNodes.length; i++) {
						const n = m.addedNodes[i];
						if (n === this.containerEl || (n?.instanceOf(HTMLElement) && this.containerEl.contains(n))) {
							continue;
						}
						if (
							n?.instanceOf(HTMLElement) &&
							(n.classList.contains('document-search-container') ||
								n.classList.contains('document-search') ||
								n.querySelector('.document-search-container, .document-search'))
						) {
							relevant = true;
							break;
						}
					}
					if (relevant) break;
					for (let i = 0; i < m.removedNodes.length; i++) {
						const n = m.removedNodes[i];
						if (n === this.containerEl || (n?.instanceOf(HTMLElement) && this.containerEl.contains(n))) {
							continue;
						}
						if (
							n?.instanceOf(HTMLElement) &&
							(n.classList.contains('document-search-container') ||
								n.classList.contains('document-search') ||
								n.querySelector('.document-search-container, .document-search'))
						) {
							relevant = true;
							break;
						}
					}
					if (relevant) break;
				}
				if (relevant) {
					this.syncSearchResizeObserver();
					this.scheduleUpdateLayout();
				}
			});

			this.searchObserver.observe(this.view.containerEl, {
				childList: true,
				subtree: true,
			});
		}
		this.syncSearchResizeObserver();
		// Focus listener on containerEl to detect keyboard transitions immediately
		this.focusHandler = () => {
			this.scheduleTransitionUpdates();
		};
		this.view.containerEl.addEventListener('focusin', this.focusHandler);
		this.view.containerEl.addEventListener('focusout', this.focusHandler);
	}

	private syncSearchResizeObserver(): void {
		if (typeof ResizeObserver === 'undefined') return;
		const searchEl = this.view.containerEl.querySelector<HTMLElement>(
			'.document-search-container, .document-search',
		);
		if (searchEl === this.observedSearchEl) return;

		if (this.searchResizeObserver) {
			this.searchResizeObserver.disconnect();
		}
		this.observedSearchEl = searchEl;
		if (searchEl) {
			if (!this.searchResizeObserver) {
				this.searchResizeObserver = new ResizeObserver(() => {
					this.scheduleUpdateLayout();
				});
			}
			this.searchResizeObserver.observe(searchEl);
		}
	}

	private cleanupLayoutListeners(): void {
		if (this.rafId !== null) {
			window.cancelAnimationFrame(this.rafId);
			this.rafId = null;
		}
		if (this.layoutTimeoutId !== null) {
			window.clearTimeout(this.layoutTimeoutId);
			this.layoutTimeoutId = null;
		}
		if (this.viewportHandler && window.visualViewport) {
			window.visualViewport.removeEventListener('resize', this.viewportHandler);
			window.visualViewport.removeEventListener('scroll', this.viewportHandler);
			this.viewportHandler = null;
		}
		if (this.focusHandler) {
			this.view.containerEl.removeEventListener('focusin', this.focusHandler);
			this.view.containerEl.removeEventListener('focusout', this.focusHandler);
			this.focusHandler = null;
		}
		if (this.searchObserver) {
			this.searchObserver.disconnect();
			this.searchObserver = null;
		}
		if (this.searchResizeObserver) {
			this.searchResizeObserver.disconnect();
			this.searchResizeObserver = null;
		}
		this.observedSearchEl = null;
	}

	private isKeyboardActive(): boolean {
		if (window.visualViewport) {
			const vv = window.visualViewport;
			if (vv.height < window.innerHeight * 0.85) {
				return true;
			}
			const diff = window.innerHeight - (vv.height + vv.offsetTop);
			if (diff > 100) {
				return true;
			}
		}
		const doc = typeof activeDocument !== 'undefined' ? activeDocument : document;
		const active = doc?.activeElement;
		if (
			active &&
			(active.classList.contains('cm-content') ||
				active.tagName === 'TEXTAREA' ||
				active.tagName === 'INPUT')
		) {
			if (doc?.body?.classList?.contains('is-mobile') || window.innerWidth <= 768) {
				return true;
			}
		}
		return false;
	}

	private bindDragEvents(): void {
		this.pointerDownHandler = (e: PointerEvent) => {
			const target = e.target as HTMLElement | null;
			if (
				target &&
				(target.closest('button') || target.closest('.offline-custom-linter-proofreading-drawer'))
			) {
				return;
			}
			if (e.pointerType === 'mouse' && e.button !== 0) return;

			this.isDragging = false;
			this.dragStartY = e.clientY;
			const isKeyboard = this.isKeyboardActive();
			const startPos = this.plugin.settings.proofreadingBarPosition;
			this.cachedDragBaseOffset =
				startPos === 'bottom' ? this.getBaseBottomOffset() : this.getBaseTopOffset();
			this.initialOffsetY =
				startPos === 'bottom' && isKeyboard
					? (this.plugin.settings.proofreadingBarKeyboardOffsetY ?? 0)
					: (this.plugin.settings.proofreadingBarOffsetY ?? 0);

			const onPointerMove = (moveEvt: PointerEvent) => {
				const dy = moveEvt.clientY - this.dragStartY;
				if (!this.isDragging && Math.abs(dy) > 3) {
					this.isDragging = true;
					this.containerEl.addClass('is-dragging');
				}

				if (this.isDragging) {
					moveEvt.preventDefault();
					const pos = this.plugin.settings.proofreadingBarPosition;
					let newOffset = this.initialOffsetY;
					if (pos === 'bottom') {
						newOffset = Math.max(0, this.initialOffsetY - dy);
					} else {
						newOffset = Math.max(0, this.initialOffsetY + dy);
					}

					if (pos === 'bottom' && isKeyboard) {
						this.plugin.settings.proofreadingBarKeyboardOffsetY = Math.round(newOffset);
					} else {
						this.plugin.settings.proofreadingBarOffsetY = Math.round(newOffset);
					}
					this.updatePositionOnly(isKeyboard);
				}
			};

			const cleanupDrag = () => {
				window.removeEventListener('pointermove', onPointerMove);
				window.removeEventListener('pointerup', onPointerUp);
				window.removeEventListener('pointercancel', onPointerUp);
				this.activeDragCleanup = null;
				this.cachedDragBaseOffset = null;
			};

			const onPointerUp = () => {
				cleanupDrag();

				if (this.isDragging) {
					this.containerEl.removeClass('is-dragging');
					void this.plugin.saveSettings();
					this.isDragging = false;
					this.updateLayout();
				}
			};

			this.activeDragCleanup = cleanupDrag;
			window.addEventListener('pointermove', onPointerMove, { passive: false });
			window.addEventListener('pointerup', onPointerUp);
			window.addEventListener('pointercancel', onPointerUp);
		};

		this.barEl.addEventListener('pointerdown', this.pointerDownHandler);
	}

	public applyDrawerHeight(height?: number): void {
		const h = height ?? this.plugin.settings.drawerHeight ?? 220;
		this.drawerEl.style.setProperty('--drawer-height', `${h}px`);
		this.drawerEl.style.maxHeight = `${h}px`;
	}

	public applyDrawerStyle(): void {
		const fontSize = Math.min(20, Math.max(10, this.plugin.settings.drawerMessageFontSize ?? 13));
		this.containerEl.style.setProperty('--drawer-msg-font-size', `${fontSize}px`);
		this.containerEl.style.setProperty('--drawer-item-height', `${this.getDrawerItemHeight()}px`);

		applySeverityStyles(this.plugin.settings, this.containerEl.ownerDocument);

		if (this.isDrawerOpen) {
			this.refreshDrawer();
		} else {
			this.isDrawerDirty = true;
		}
	}

	private bindDrawerResizeEvents(): void {
		this.drawerResizePointerDownHandler = (e: PointerEvent) => {
			if (e.pointerType === 'mouse' && e.button !== 0) return;
			e.preventDefault();
			e.stopPropagation();

			this.isResizingDrawer = true;
			this.drawerDragStartY = e.clientY;
			this.drawerStartHeight = this.drawerEl.offsetHeight || (this.plugin.settings.drawerHeight ?? 220);
			this.drawerEl.addClass('is-resizing');
			this.drawerResizeHandleEl.addClass('is-active');

			let currentTargetHeight = this.drawerStartHeight;

			const onPointerMove = (moveEvt: PointerEvent) => {
				if (!this.isResizingDrawer) return;
				moveEvt.preventDefault();

				const dy = moveEvt.clientY - this.drawerDragStartY;
				const pos = this.plugin.settings.proofreadingBarPosition;
				let newHeight = this.drawerStartHeight;
				if (pos === 'bottom') {
					newHeight = this.drawerStartHeight - dy;
				} else {
					newHeight = this.drawerStartHeight + dy;
				}

				const maxHeightLimit = Math.max(120, window.innerHeight * 0.7);
				newHeight = Math.max(70, Math.min(newHeight, maxHeightLimit));
				currentTargetHeight = newHeight;
				this.applyDrawerHeight(newHeight);
				this.scheduleUpdateLayout();
			};

			const cleanupResize = () => {
				window.removeEventListener('pointermove', onPointerMove);
				window.removeEventListener('pointerup', onPointerUp);
				window.removeEventListener('pointercancel', onPointerUp);
				this.activeResizeCleanup = null;
			};

			const onPointerUp = () => {
				cleanupResize();

				if (this.isResizingDrawer) {
					this.drawerEl.removeClass('is-resizing');
					this.drawerResizeHandleEl.removeClass('is-active');
					this.isResizingDrawer = false;

					const finalHeight = Math.round(currentTargetHeight);
					this.plugin.settings.drawerHeight = finalHeight;
					void this.plugin.saveSettings();
					this.updateLayout();
				}
			};

			this.activeResizeCleanup = cleanupResize;
			window.addEventListener('pointermove', onPointerMove, { passive: false });
			window.addEventListener('pointerup', onPointerUp);
			window.addEventListener('pointercancel', onPointerUp);
		};

		this.drawerResizeHandleEl.addEventListener('pointerdown', this.drawerResizePointerDownHandler);
	}

	private updatePositionOnly(isKeyboardOverride?: boolean): void {
		const isKeyboard = isKeyboardOverride ?? this.isKeyboardActive();
		const userOffsetY =
			this.plugin.settings.proofreadingBarPosition === 'bottom' && isKeyboard
				? (this.plugin.settings.proofreadingBarKeyboardOffsetY ?? 0)
				: (this.plugin.settings.proofreadingBarOffsetY ?? 0);

		if (this.plugin.settings.proofreadingBarPosition === 'bottom') {
			const baseBottom = this.cachedDragBaseOffset ?? this.getBaseBottomOffset();
			this.containerEl.style.bottom = `${baseBottom + userOffsetY}px`;
		} else {
			const baseTop = this.cachedDragBaseOffset ?? this.getBaseTopOffset();
			// Avoid stacking userOffsetY on top of search UI height (which already includes mobile header padding)
			this.containerEl.style.top = `${Math.max(baseTop, userOffsetY)}px`;
		}
	}

	private mount(): void {
		const pos = this.plugin.settings.proofreadingBarPosition;

		this.containerEl.removeClass('mod-top', 'mod-bottom');

		if (pos === 'bottom') {
			this.containerEl.addClass('mod-bottom');
		} else {
			this.containerEl.addClass('mod-top');
		}

		// Attach directly to view.containerEl (covers full workspace leaf including mobile headers)
		this.view.containerEl.appendChild(this.containerEl);

		this.applyDrawerHeight();
		this.applyDrawerStyle();
		this.setupLayoutListeners();
		this.updateLayout();
		this.updateDrawerButtonText();
		this.updateReturnCursorButton();
	}

	private getBaseBottomOffset(): number {
		let maxOverlap = 0;
		const containerRect = this.view.containerEl.getBoundingClientRect();

		// 1. Mobile Toolbar (Obsidian quick action bar above keyboard or at bottom)
		const mobileToolbar = activeDocument.body.querySelector('.mobile-toolbar');
		if (mobileToolbar?.instanceOf(HTMLElement)) {
			const rect = mobileToolbar.getBoundingClientRect();
			const style = window.getComputedStyle(mobileToolbar);
			if (
				rect.height > 0 &&
				rect.top < window.innerHeight &&
				style.display !== 'none' &&
				style.visibility !== 'hidden'
			) {
				// The top of mobile toolbar is the obstacle ceiling; add 2px margin
				const overlap = containerRect.bottom - rect.top + 2;
				if (overlap > maxOverlap) {
					maxOverlap = overlap;
				}
			}
		}

		// 2. Mobile Navbar (Obsidian bottom navigation bar)
		const mobileNavbar = activeDocument.body.querySelector('.mobile-navbar');
		if (mobileNavbar?.instanceOf(HTMLElement)) {
			const rect = mobileNavbar.getBoundingClientRect();
			const style = window.getComputedStyle(mobileNavbar);
			if (
				rect.height > 0 &&
				rect.top < window.innerHeight &&
				style.display !== 'none' &&
				style.visibility !== 'hidden'
			) {
				const overlap = containerRect.bottom - rect.top + 2;
				if (overlap > maxOverlap) {
					maxOverlap = overlap;
				}
			}
		}

		// 3. Visual Viewport (Virtual Keyboard fallback when no mobile-toolbar)
		if (window.visualViewport) {
			const vv = window.visualViewport;
			const keyboardTop = vv.height + vv.offsetTop;
			if (keyboardTop < window.innerHeight) {
				const overlap = containerRect.bottom - keyboardTop + 2;
				if (overlap > maxOverlap) {
					maxOverlap = overlap;
				}
			}
		}

		// 4. Desktop Status Bar
		const statusBar = activeDocument.body.querySelector('.status-bar');
		if (statusBar?.instanceOf(HTMLElement)) {
			const rect = statusBar.getBoundingClientRect();
			const style = window.getComputedStyle(statusBar);
			if (
				rect.height > 0 &&
				rect.top < window.innerHeight &&
				style.display !== 'none' &&
				style.visibility !== 'hidden'
			) {
				const overlap = containerRect.bottom - rect.top;
				if (overlap > maxOverlap) {
					maxOverlap = overlap;
				}
			}
		}

		return Math.max(0, Math.ceil(maxOverlap));
	}

	private getBaseTopOffset(): number {
		let maxOverlap = 0;
		const containerRect = this.view.containerEl.getBoundingClientRect();

		// In-document search container (.document-search-container or .document-search)
		const searchEl = this.view.containerEl.querySelector<HTMLElement>(
			'.document-search-container, .document-search',
		);
		if (searchEl && searchEl.offsetParent !== null) {
			const searchRect = searchEl.getBoundingClientRect();
			const isTopPositioned =
				containerRect.height <= 0 ||
				searchRect.top < containerRect.top + containerRect.height * 0.5;
			if (searchRect.height > 0 && isTopPositioned) {
				const overlap = searchRect.bottom - containerRect.top;
				if (overlap > maxOverlap) {
					maxOverlap = overlap;
				}
			}
		}

		return Math.max(0, Math.ceil(maxOverlap));
	}

	public updateLayout(): void {
		if (!this.containerEl.parentElement) return;

		// Batch all DOM reads before any DOM writes to avoid forced synchronous reflows
		const isKeyboard = this.isKeyboardActive();
		const pos = this.plugin.settings.proofreadingBarPosition;
		const userOffsetY =
			pos === 'bottom' && isKeyboard
				? (this.plugin.settings.proofreadingBarKeyboardOffsetY ?? 0)
				: (this.plugin.settings.proofreadingBarOffsetY ?? 0);

		const cmScroller = this.view.containerEl.querySelector<HTMLElement>('.cm-scroller');
		const containerRect = cmScroller ? this.view.containerEl.getBoundingClientRect() : null;
		const scrollerRect = cmScroller ? cmScroller.getBoundingClientRect() : null;
		const barHeight = cmScroller ? this.barEl.offsetHeight : 0;

		if (pos === 'bottom') {
			const baseBottom = this.getBaseBottomOffset();
			const finalBottom = baseBottom + userOffsetY;

			// DOM writes
			this.containerEl.style.bottom = `${finalBottom}px`;
			this.containerEl.style.removeProperty('top');

			if (cmScroller && containerRect && scrollerRect) {
				const barTop = containerRect.bottom - baseBottom - barHeight;
				const overlapHeight =
					scrollerRect.height > 0
						? Math.max(0, Math.ceil(scrollerRect.bottom - barTop))
						: barHeight + baseBottom;
				const newPad = `${overlapHeight}px`;
				if (cmScroller.style.paddingBottom !== newPad) {
					cmScroller.style.paddingBottom = newPad;
					cmScroller.style.removeProperty('padding-top');
				}
			}
		} else {
			const baseTop = this.getBaseTopOffset();
			const finalTop = Math.max(baseTop, userOffsetY);

			// DOM writes
			this.containerEl.style.top = `${finalTop}px`;
			this.containerEl.style.removeProperty('bottom');

			if (cmScroller && containerRect && scrollerRect) {
				const barBottom = containerRect.top + finalTop + barHeight;
				const overlapHeight =
					scrollerRect.height > 0
						? Math.max(0, Math.ceil(barBottom - scrollerRect.top))
						: barHeight + finalTop;
				const newPad = `${overlapHeight}px`;
				if (cmScroller.style.paddingTop !== newPad) {
					cmScroller.style.paddingTop = newPad;
					cmScroller.style.removeProperty('padding-bottom');
				}
			}
		}

		if (this.floatingTooltipEl) {
			this.updateFloatingTooltipPosition();
		}
	}

	public updatePosition(_pos?: 'top' | 'bottom'): void {
		this.containerEl.detach();
		this.mount();
	}

	public close(): void {
		if (this.isClosed) return;
		this.isClosed = true;
		this.currentRefreshToken?.cancel();

		if (this.scanningTimer !== null) {
			window.clearTimeout(this.scanningTimer);
			this.scanningTimer = null;
		}
		if (this.minDisplayTimer !== null) {
			window.clearTimeout(this.minDisplayTimer);
			this.minDisplayTimer = null;
		}
		if (this.tooltipRetryRafId !== null) {
			window.cancelAnimationFrame(this.tooltipRetryRafId);
			this.tooltipRetryRafId = null;
		}
		if (this.jumpRafId !== null) {
			window.cancelAnimationFrame(this.jumpRafId);
			this.jumpRafId = null;
		}
		this.activeDragCleanup?.();
		this.activeResizeCleanup?.();

		if (this.activeSeverityMenu) {
			const menu = this.activeSeverityMenu;
			this.activeSeverityMenu = undefined;
			menu.hide();
		}
		this.hideFloatingTooltip();
		this.cleanupLayoutListeners();

		if (this.pointerDownHandler) {
			this.barEl.removeEventListener('pointerdown', this.pointerDownHandler);
			this.pointerDownHandler = null;
		}

		if (this.drawerResizePointerDownHandler) {
			this.drawerResizeHandleEl.removeEventListener('pointerdown', this.drawerResizePointerDownHandler);
			this.drawerResizePointerDownHandler = null;
		}

		if (this.drawerScrollHandler) {
			this.drawerEl.removeEventListener('scroll', this.drawerScrollHandler);
			this.drawerScrollHandler = null;
		}

		if (this.drawerScrollRafId !== null) {
			window.cancelAnimationFrame(this.drawerScrollRafId);
			this.drawerScrollRafId = null;
		}

		const cmScroller = this.view.containerEl.querySelector<HTMLElement>('.cm-scroller');
		if (cmScroller) {
			cmScroller.style.removeProperty('padding-bottom');
			cmScroller.style.removeProperty('padding-top');
		}

		this.cachedHeadings = null;
		this.containerEl.detach();
		this.plugin.proofreadingManager?.onBarClosed(this.view);
	}

	public destroy(): void {
		this.close();
	}
}

export class ProofreadingManager {
	private plugin: OfflineCustomLinterPlugin;
	private activeBars: Map<MarkdownView, ProofreadingBar> = new Map();

	constructor(plugin: OfflineCustomLinterPlugin) {
		this.plugin = plugin;
		this.plugin.registerEvent(
			this.plugin.app.workspace.on('resize', () => {
				for (const bar of this.activeBars.values()) {
					bar.updateLayout();
				}
			}),
		);
		// Prune ProofreadingBar instances whose MarkdownView leaf was closed to prevent leaks
		this.plugin.registerEvent(
			this.plugin.app.workspace.on('layout-change', () => {
				for (const [view, bar] of Array.from(this.activeBars.entries())) {
					if (!view.containerEl.isConnected) {
						bar.close();
						this.activeBars.delete(view);
					}
				}
			}),
		);
	}

	public isBarActive(view: MarkdownView): boolean {
		return this.activeBars.has(view);
	}

	public openBar(view: MarkdownView, selectIssueId?: string): ProofreadingBar | null {
		const cmView = (view.editor as unknown as { cm?: EditorView })?.cm;
		this.plugin.linterManager?.ensureUserCursorSaved(cmView);

		let bar = this.activeBars.get(view);
		const isNew = !bar;
		if (!bar) {
			bar = new ProofreadingBar(this.plugin, view);
			this.activeBars.set(view, bar);
		}

		if (!isNew) {
			bar.updateLayout();
		}
		const issues = this.plugin.getLastScanIssues();
		bar.setIssues(issues, selectIssueId, Boolean(selectIssueId));
		return bar;
	}

	public toggleDrawerForView(view: MarkdownView): void {
		const bar = this.activeBars.get(view);

		if (!bar) {
			// Bar was not active, open bar and expand drawer
			const newBar = this.openBar(view);
			if (newBar) {
				newBar.setOpenedByDrawerCommand(true);
				newBar.openDrawer();
			}
			return;
		}

		if (bar.isDrawerExpanded()) {
			if (bar.getOpenedByDrawerCommand()) {
				// Originally opened by drawer command when bar was hidden -> close entire bar
				bar.close();
			} else {
				// Bar was already open before -> collapse drawer only
				bar.closeDrawer();
			}
		} else {
			// Bar was open, but drawer was closed -> expand drawer
			bar.setOpenedByDrawerCommand(false);
			bar.openDrawer();
		}
	}

	public toggleBar(view: MarkdownView): void {
		const existing = this.activeBars.get(view);
		if (existing) {
			existing.close();
		} else {
			this.openBar(view);
		}
	}

	public updateActiveBarIssues(issues: LintIssue[]): void {
		for (const bar of this.activeBars.values()) {
			bar.setIssues(issues);
		}
	}

	public updateReturnCursorButtonAll(): void {
		for (const bar of this.activeBars.values()) {
			bar.updateReturnCursorButton();
		}
	}

	public updateLayoutAll(): void {
		for (const bar of this.activeBars.values()) {
			bar.updateLayout();
		}
	}

	public updateDrawerHeightAll(): void {
		for (const bar of this.activeBars.values()) {
			bar.applyDrawerHeight();
			bar.updateLayout();
		}
	}

	public updateDrawerStyleAll(): void {
		for (const bar of this.activeBars.values()) {
			bar.applyDrawerStyle();
			bar.updateLayout();
		}
	}

	public getActiveBar(view: MarkdownView): ProofreadingBar | undefined {
		return this.activeBars.get(view);
	}

	public setScanningAll(scanning: boolean, token?: CancellationToken, percent?: number): void {
		for (const bar of this.activeBars.values()) {
			bar.setScanning(scanning, token, percent);
		}
	}

	public updateScanningProgressAll(percent?: number): void {
		for (const bar of this.activeBars.values()) {
			bar.updateScanningProgress(percent);
		}
	}

	public updatePosition(pos: 'top' | 'bottom'): void {
		for (const bar of this.activeBars.values()) {
			bar.updatePosition(pos);
		}
	}

	public refreshAll(): void {
		for (const bar of this.activeBars.values()) {
			void bar.refreshScan();
		}
	}

	public refreshDrawerAll(): void {
		for (const bar of this.activeBars.values()) {
			bar.refreshDrawer();
		}
	}

	public onBarClosed(view: MarkdownView): void {
		this.activeBars.delete(view);
	}

	public destroy(): void {
		for (const bar of this.activeBars.values()) {
			bar.destroy();
		}
		this.activeBars.clear();
	}
}
