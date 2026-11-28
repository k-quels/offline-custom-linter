import {
	App,
	ButtonComponent,
	DropdownComponent,
	Modal,
	Notice,
	SearchComponent,
	Setting,
	TFile,
	ToggleComponent,
} from 'obsidian';
import { Rule, RuleFile, RuleSeverity, RuleType } from '../rules/types';
import { RuleManager } from '../rules/ruleManager';
import { RuleEditModal } from './RuleEditModal';
import { RuleExportModal } from './RuleExportModal';
import { SelectRuleDataFileModal } from './SelectRuleDataFileModal';
import { RuleImportModal } from './RuleImportModal';
import { RuleImportErrorModal } from './RuleImportErrorModal';
import { parseRulesFromCsv } from '../rules/csvSerializer';
import { t } from '../lang/helpers';

export type RuleSortOrder = 'id' | 'initial' | 'length' | 'status';
export type RuleSortDirection = 'asc' | 'desc';

export interface RuleEntry {
	rule: Rule;
	originalIndex: number;
	candidates: string[];
	sortedCandidateLengths: number[];
	sortedCandidatesByLength: string[];
	searchTarget: string;
}

export function getRuleTypeLabel(type: RuleType): string {
	switch (type) {
		case 'consistency':
			return t('RULE_TYPE_CONSISTENCY');
		case 'regex':
			return t('RULE_TYPE_REGEX');
		case 'text':
			return t('RULE_TYPE_TEXT');
		default:
			return type;
	}
}

export function getSeverityLabel(severity: RuleSeverity): string {
	switch (severity) {
		case 'info':
			return t('SEVERITY_INFO');
		case 'warning':
			return t('SEVERITY_WARNING');
		case 'error':
			return t('SEVERITY_ERROR');
		default:
			return severity;
	}
}

export function buildRuleEntries(rules: Rule[], collator: Intl.Collator): RuleEntry[] {
	const entries: RuleEntry[] = [];
	for (let i = 0; i < rules.length; i++) {
		const rule = rules[i];
		if (!rule) continue;

		let candidates: string[];
		let patternText: string;
		if (rule.type === 'consistency') {
			candidates = rule.group.length > 0 ? [...rule.group] : [''];
			patternText = rule.group.join(' ');
		} else {
			candidates =
				rule.expected !== undefined && rule.expected.length > 0
					? [rule.pattern, rule.expected]
					: [rule.pattern];
			patternText = rule.pattern;
		}

		const candidatePairs = candidates
			.map((text) => ({
				text,
				len: Array.from(text).length,
			}))
			.sort((a, b) => a.len - b.len || collator.compare(a.text, b.text));

		const typeLabel = getRuleTypeLabel(rule.type);
		const severityLabel = getSeverityLabel(rule.severity);

		const searchTarget = [
			rule.id,
			patternText,
			rule.expected ?? '',
			rule.message,
			rule.type,
			rule.severity,
			typeLabel,
			severityLabel,
		]
			.join(' ')
			.toLowerCase();

		entries.push({
			rule,
			originalIndex: i,
			candidates,
			sortedCandidateLengths: candidatePairs.map((p) => p.len),
			sortedCandidatesByLength: candidatePairs.map((p) => p.text),
			searchTarget,
		});
	}
	return entries;
}

export function filterRuleEntries(entries: RuleEntry[], query: string): RuleEntry[] {
	const trimmedQuery = query.trim().toLowerCase();
	const terms = trimmedQuery ? trimmedQuery.split(/[\s\u3000]+/).filter(Boolean) : [];
	if (terms.length === 0) {
		return entries;
	}
	return entries.filter((entry) => terms.every((term) => entry.searchTarget.includes(term)));
}

export function sortRuleEntries(
	entries: RuleEntry[],
	sortBy: RuleSortOrder,
	collator: Intl.Collator,
	noteDisabledIds?: Set<string> | null,
	sortDirection: RuleSortDirection = 'asc',
): RuleEntry[] {
	const dir = sortDirection === 'asc' ? 1 : -1;
	const getStatusRank = (rule: Rule): number => {
		if (rule.disabled) {
			return 2;
		}
		if (noteDisabledIds && noteDisabledIds.has(rule.id)) {
			return 1;
		}
		return 0;
	};

	const sorted = [...entries];
	sorted.sort((a, b) => {
		if (sortBy === 'status') {
			const statusDiff = (getStatusRank(a.rule) - getStatusRank(b.rule)) * dir;
			if (statusDiff !== 0) return statusDiff;
			return collator.compare(a.rule.id, b.rule.id) || a.originalIndex - b.originalIndex;
		}

		if (sortBy === 'initial') {
			const minLen = Math.min(a.candidates.length, b.candidates.length);
			for (let i = 0; i < minLen; i++) {
				const cmp = collator.compare(a.candidates[i] ?? '', b.candidates[i] ?? '');
				if (cmp !== 0) return cmp * dir;
			}
			if (a.candidates.length !== b.candidates.length) {
				return (a.candidates.length - b.candidates.length) * dir;
			}
			return (collator.compare(a.rule.id, b.rule.id) || a.originalIndex - b.originalIndex) * dir;
		}

		if (sortBy === 'length') {
			const aLens = a.sortedCandidateLengths;
			const bLens = b.sortedCandidateLengths;
			const minLen = Math.min(aLens.length, bLens.length);
			for (let i = 0; i < minLen; i++) {
				const diff = (aLens[i] ?? 0) - (bLens[i] ?? 0);
				if (diff !== 0) return diff * dir;
			}
			if (aLens.length !== bLens.length) {
				return (aLens.length - bLens.length) * dir;
			}
			for (let i = 0; i < minLen; i++) {
				const cmp = collator.compare(
					a.sortedCandidatesByLength[i] ?? '',
					b.sortedCandidatesByLength[i] ?? '',
				);
				if (cmp !== 0) return cmp * dir;
			}
			return (collator.compare(a.rule.id, b.rule.id) || a.originalIndex - b.originalIndex) * dir;
		}

		// Default: 'id'
		return (collator.compare(a.rule.id, b.rule.id) || a.originalIndex - b.originalIndex) * dir;
	});
	return sorted;
}

export class RuleFileModal extends Modal {
	private file: TFile;
	private ruleFile: RuleFile;
	private ruleManager: RuleManager;
	private onRulesChanged?: () => void;
	private noteFile?: TFile;

	private searchQuery = '';
	private sortBy: RuleSortOrder = 'id';
	private sortDirection: RuleSortDirection = 'asc';
	private listContainer!: HTMLElement;
	private filteredEntries: RuleEntry[] = [];
	private renderedCount = 0;
	private readonly batchSize = 100;
	private loadMoreEl: HTMLElement | null = null;
	private noteDisabledIds: Set<string> | null = null;

	constructor(
		app: App,
		file: TFile,
		ruleFile: RuleFile,
		ruleManager: RuleManager,
		onRulesChanged?: () => void,
		noteFile?: TFile,
	) {
		super(app);
		this.file = file;
		this.ruleFile = ruleFile;
		this.ruleManager = ruleManager;
		this.onRulesChanged = onRulesChanged;
		this.noteFile = noteFile;
	}

	onOpen(): void {
		this.containerEl.addClass('offline-custom-linter-rule-file-modal-container');
		this.modalEl.addClass(
			'offline-custom-linter-dialog-modal',
			'offline-custom-linter-rule-file-dialog-modal',
		);
		this.contentEl.addEventListener('scroll', () => {
			if (this.renderedCount >= this.filteredEntries.length) return;
			const { scrollTop, clientHeight, scrollHeight } = this.contentEl;
			if (scrollTop + clientHeight >= scrollHeight - 200) {
				this.renderNextBatch();
			}
		});
		this.render();
	}

	private render(): void {
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass('offline-custom-linter-modal');
		contentEl.addClass('offline-custom-linter-rule-file-modal');

		contentEl.createEl('h2', {
			text: `${this.ruleFile.name} (${this.file.name})`,
		});

		const toolbar = contentEl.createDiv({
			cls: 'offline-custom-linter-rule-toolbar',
		});

		const filterRow = toolbar.createDiv({
			cls: 'offline-custom-linter-rule-toolbar-filter-row',
		});

		const searchWrapper = filterRow.createDiv({
			cls: 'offline-custom-linter-rule-search',
		});
		const searchComponent = new SearchComponent(searchWrapper);
		searchComponent
			.setPlaceholder(t('RULE_FILE_SEARCH_PLACEHOLDER'))
			.setValue(this.searchQuery)
			.onChange((value) => {
				this.searchQuery = value;
				this.renderRulesList(false);
			});

		const sortWrapper = filterRow.createDiv({
			cls: 'offline-custom-linter-rule-toolbar-sort',
		});

		const sortDropdown = new DropdownComponent(sortWrapper);
		sortDropdown.selectEl.setAttribute('aria-label', t('RULE_FILE_SORT_LABEL'));
		sortDropdown.selectEl.title = t('RULE_FILE_SORT_LABEL');
		sortDropdown
			.addOption('id', t('RULE_FILE_SORT_ID'))
			.addOption('initial', t('RULE_FILE_SORT_INITIAL'))
			.addOption('length', t('RULE_FILE_SORT_LENGTH'))
			.addOption('status', t('RULE_FILE_SORT_STATUS'))
			.setValue(this.sortBy)
			.onChange((value) => {
				this.sortBy = value as RuleSortOrder;
				this.renderRulesList(false);
			});

		const sortDirBtn = new ButtonComponent(sortWrapper);
		sortDirBtn.buttonEl.addClass(
			'offline-custom-linter-icon-btn',
			'offline-custom-linter-sort-dir-btn',
		);
		const updateSortDirBtn = (): void => {
			const isAsc = this.sortDirection === 'asc';
			sortDirBtn.setIcon(isAsc ? 'arrow-up-narrow-wide' : 'arrow-down-wide-narrow');
			if (!sortDirBtn.buttonEl.querySelector('svg')) {
				sortDirBtn.setIcon(isAsc ? 'arrow-up' : 'arrow-down');
			}
			const tooltip = isAsc ? t('RULE_FILE_SORT_DIR_ASC') : t('RULE_FILE_SORT_DIR_DESC');
			sortDirBtn.setTooltip(tooltip);
			sortDirBtn.buttonEl.setAttribute('aria-label', tooltip);
		};
		updateSortDirBtn();
		sortDirBtn.onClick(() => {
			this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
			updateSortDirBtn();
			this.renderRulesList(false);
		});

		const actionRow = toolbar.createDiv({
			cls: 'offline-custom-linter-rule-toolbar-action-row',
		});

		const addRuleBtn = new ButtonComponent(actionRow)
			.setButtonText(t('RULE_FILE_BUTTON_ADD_RULE'))
			.setCta()
			.onClick(() => {
				new RuleEditModal(
					this.app,
					null,
					async (newRule: Rule) => {
						this.ruleFile.rules.push(newRule);
						await this.save();
						new Notice(t('NOTICE_RULE_SAVED'));
						this.renderRulesList(true);
					},
					this.ruleManager,
					this.noteFile,
					this.ruleFile,
					this.file,
					() => {
						// Already in RuleFileModal; closing RuleEditModal reveals this modal.
					},
				).open();
			});
		addRuleBtn.buttonEl.addClass('offline-custom-linter-rule-add-btn');

		new ButtonComponent(actionRow)
			.setButtonText(t('RULE_FILE_BUTTON_EXPORT'))
			.onClick(() => {
				new RuleExportModal(this.app, this.file, this.ruleFile, this.ruleManager).open();
			});

		new ButtonComponent(actionRow)
			.setButtonText(t('RULE_FILE_BUTTON_IMPORT'))
			.onClick(() => {
				this.openImportModal();
			});

		this.listContainer = contentEl.createDiv({
			cls: 'offline-custom-linter-rules-list',
		});

		this.renderRulesList(false);
	}

	private renderRulesList(preserveScroll: boolean): void {
		const prevScrollTop = preserveScroll ? this.contentEl.scrollTop : 0;
		const minTargetCount = preserveScroll
			? Math.max(this.batchSize, this.renderedCount)
			: this.batchSize;

		this.listContainer.empty();
		this.loadMoreEl = null;
		this.renderedCount = 0;

		if (this.ruleFile.rules.length === 0) {
			this.filteredEntries = [];
			this.listContainer.createDiv({
				text: t('RULE_FILE_EMPTY_LIST'),
				cls: 'setting-item-description offline-custom-linter-empty-rules',
			});
			return;
		}

		this.noteDisabledIds = this.noteFile
			? this.ruleManager.getNoteDisabledRuleIds(this.noteFile)
			: null;

		const collator = new Intl.Collator(this.ruleFile.lang || undefined, {
			numeric: true,
			sensitivity: 'base',
		});

		const allEntries = buildRuleEntries(this.ruleFile.rules, collator);
		const matchedEntries = filterRuleEntries(allEntries, this.searchQuery);

		this.filteredEntries = sortRuleEntries(
			matchedEntries,
			this.sortBy,
			collator,
			this.noteDisabledIds,
			this.sortDirection,
		);

		if (this.filteredEntries.length === 0) {
			this.listContainer.createDiv({
				text: t('RULE_FILE_SEARCH_NO_RESULTS'),
				cls: 'setting-item-description offline-custom-linter-empty-rules',
			});
			return;
		}

		this.renderNextBatch(minTargetCount);

		if (preserveScroll) {
			this.contentEl.scrollTop = prevScrollTop;
		} else {
			this.contentEl.scrollTop = 0;
		}
	}

	private renderNextBatch(customTargetCount?: number): void {
		if (this.loadMoreEl) {
			this.loadMoreEl.remove();
			this.loadMoreEl = null;
		}

		const targetCount = customTargetCount ?? this.renderedCount + this.batchSize;
		const endIndex = Math.min(this.filteredEntries.length, targetCount);

		for (let idx = this.renderedCount; idx < endIndex; idx++) {
			const entry = this.filteredEntries[idx];
			if (!entry) continue;
			this.renderRuleRow(entry);
		}

		this.renderedCount = endIndex;

		const remaining = this.filteredEntries.length - this.renderedCount;
		if (remaining > 0) {
			const loadMoreWrapper = this.listContainer.createDiv({
				cls: 'offline-custom-linter-rules-load-more',
			});
			const loadMoreBtn = loadMoreWrapper.createEl('button', {
				cls: 'offline-custom-linter-btn-secondary',
				text: t('RULE_FILE_LOAD_MORE', { remaining }),
				type: 'button',
			});
			loadMoreBtn.addEventListener('click', () => {
				this.renderNextBatch();
			});
			this.loadMoreEl = loadMoreWrapper;
		}
	}

	private renderRuleRow(entry: RuleEntry): void {
		const { rule, originalIndex } = entry;

		const typeLabel = getRuleTypeLabel(rule.type);
		const severityLabel = getSeverityLabel(rule.severity);

		let desc: string;
		if (rule.type === 'consistency') {
			const excludeSuffix =
				rule.excludePhrases && rule.excludePhrases.length > 0
					? t('RULE_DESC_EXCLUDE_PHRASES', { phrases: rule.excludePhrases.join(', ') })
					: '';
			desc = `[${typeLabel} / ${severityLabel}] (${rule.group.join(', ')})${excludeSuffix} → ${rule.message}`;
		} else {
			desc = `[${typeLabel} / ${severityLabel}] "${rule.pattern}" → ${rule.message}`;
		}

		let isNoteDisabled = this.noteDisabledIds ? this.noteDisabledIds.has(rule.id) : false;

		const setting = new Setting(this.listContainer)
			.setName(rule.id)
			.setDesc(desc);
		setting.settingEl.addClass('mod-toggle', 'offline-custom-linter-rule-row', `mod-${rule.severity}`);

		if (rule.disabled || isNoteDisabled) {
			setting.settingEl.addClass('is-disabled');
		}

		if (this.noteFile) {
			const noteFile = this.noteFile;
			this.addLabeledToggle(
				setting.controlEl,
				t('RULE_FILE_TOGGLE_NOTE'),
				t('RULE_FILE_TOGGLE_NOTE_TOOLTIP'),
				!isNoteDisabled,
				async (enabled) => {
					isNoteDisabled = !enabled;
					await this.ruleManager.setNoteRuleDisabled(noteFile, rule.id, !enabled);
					this.onRulesChanged?.();
					if (this.noteDisabledIds) {
						if (isNoteDisabled) {
							this.noteDisabledIds.add(rule.id);
						} else {
							this.noteDisabledIds.delete(rule.id);
						}
					}
					setting.settingEl.toggleClass(
						'is-disabled',
						Boolean(rule.disabled || isNoteDisabled),
					);
				},
			);

			this.addLabeledToggle(
				setting.controlEl,
				t('RULE_FILE_TOGGLE_GLOBAL'),
				t('RULE_FILE_TOGGLE_GLOBAL_TOOLTIP'),
				!rule.disabled,
				async (enabled) => {
					rule.disabled = !enabled ? true : undefined;
					await this.save();
					setting.settingEl.toggleClass(
						'is-disabled',
						Boolean(rule.disabled || isNoteDisabled),
					);
				},
			);
		} else {
			setting.addToggle((toggle) =>
				toggle
					.setValue(!rule.disabled)
					.setTooltip(t('RULE_FILE_TOGGLE_GLOBAL_TOOLTIP'))
					.onChange(async (enabled) => {
						rule.disabled = !enabled ? true : undefined;
						await this.save();
						setting.settingEl.toggleClass('is-disabled', Boolean(rule.disabled));
					}),
			);
		}

		setting.addButton((btn) => {
			btn
				.setIcon('pencil')
				.setTooltip(t('BUTTON_EDIT'))
				.onClick(() => {
					new RuleEditModal(
						this.app,
						rule,
						async (updated: Rule) => {
							this.ruleFile.rules[originalIndex] = updated;
							await this.save();
							new Notice(t('NOTICE_RULE_SAVED'));
							this.renderRulesList(true);
						},
						this.ruleManager,
						this.noteFile,
						this.ruleFile,
						this.file,
						() => {
							// Already in RuleFileModal; closing RuleEditModal reveals this modal.
						},
					).open();
				});
			btn.buttonEl.addClass('offline-custom-linter-icon-btn');
		});

		setting.addButton((btn) => {
			btn
				.setIcon('trash-2')
				.setTooltip(t('RULE_FILE_BUTTON_DELETE'))
				.setWarning()
				.onClick(async () => {
					this.ruleFile.rules.splice(originalIndex, 1);
					await this.save();
					new Notice(t('RULE_FILE_NOTICE_DELETED'));
					this.renderRulesList(true);
				});
			btn.buttonEl.addClass('offline-custom-linter-icon-btn');
		});
	}

	private addLabeledToggle(
		containerEl: HTMLElement,
		label: string,
		tooltip: string,
		value: boolean,
		onChange: (value: boolean) => Promise<void>,
	): void {
		const wrapper = containerEl.createDiv({
			cls: 'offline-custom-linter-labeled-toggle',
		});
		wrapper.title = tooltip;
		const labelEl = wrapper.createSpan({
			cls: 'offline-custom-linter-toggle-label',
			text: label,
		});
		const toggle = new ToggleComponent(wrapper);
		toggle.setValue(value);
		toggle.setTooltip(tooltip);
		toggle.onChange(onChange);

		labelEl.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();
			toggle.onClick();
		});
	}

	private openImportModal(): void {
		const modal = new SelectRuleDataFileModal(this.app, (selectedFile) => {
			void (async () => {
				try {
					const content = await this.app.vault.read(selectedFile);
					const parseResult = parseRulesFromCsv(content);

					if (parseResult.errors.length > 0) {
						new RuleImportErrorModal(this.app, parseResult.errors).open();
						return;
					}

					new RuleImportModal(
						this.app,
						this.file,
						this.ruleFile,
						parseResult.rules,
						async () => {
							await this.save();
							this.renderRulesList(true);
						},
					).open();
				} catch (err: unknown) {
					const errMsg = err instanceof Error ? err.message : String(err);
					new Notice(t('NOTICE_READ_FILE_FAILED', { error: errMsg }));
				}
			})();
		});

		const items = modal.getItems();
		if (items.length === 0) {
			new Notice(t('NOTICE_NO_CSV_TSV_FOUND'));
			return;
		}

		modal.open();
	}

	private async save(): Promise<void> {
		await this.ruleManager.saveRuleFile(this.file.name, this.ruleFile);
		this.onRulesChanged?.();
	}

	onClose(): void {
		const { contentEl } = this;
		contentEl.empty();
	}
}
