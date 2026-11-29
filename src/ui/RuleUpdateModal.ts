import { App, ButtonComponent, DropdownComponent, Modal, Notice, TFile } from 'obsidian';
import { Rule, RuleCatalogItem, RuleFile } from '../rules/types';
import { RuleManager } from '../rules/ruleManager';
import { FileMetadataDiff, mergeRuleFiles, RuleFileDiffResult } from '../rules/ruleDiff';
import { ConfirmModal } from './ConfirmModal';
import { t } from '../lang/helpers';
import { normalizeSeverity } from '../utils/security';

export class RuleUpdateModal extends Modal {
	private item: RuleCatalogItem;
	private file: TFile;
	private localFile: RuleFile;
	private remoteFile: RuleFile;
	private diffResult: RuleFileDiffResult;
	private ruleManager: RuleManager;
	private onUpdated?: () => void;
	private onCloseCallback?: () => void;
	private isApplied = false;

	constructor(
		app: App,
		item: RuleCatalogItem,
		file: TFile,
		localFile: RuleFile,
		remoteFile: RuleFile,
		diffResult: RuleFileDiffResult,
		ruleManager: RuleManager,
		onUpdated?: () => void,
		onCloseCallback?: () => void,
	) {
		super(app);
		this.item = item;
		this.file = file;
		this.localFile = localFile;
		this.remoteFile = remoteFile;
		this.diffResult = diffResult;
		this.ruleManager = ruleManager;
		this.onUpdated = onUpdated;
		this.onCloseCallback = onCloseCallback;
	}

	onOpen(): void {
		this.modalEl.addClass('offline-custom-linter-dialog-modal');
		this.modalEl.addClass('offline-custom-linter-update-modal');
		this.render();
	}

	onClose(): void {
		if (!this.isApplied) {
			this.onCloseCallback?.();
		}
	}

	private render(): void {
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass('offline-custom-linter-modal');

		// Dialog Title with version tag
		const titleEl = contentEl.createEl('h2', {
			cls: 'offline-custom-linter-diff-modal-title',
		});
		titleEl.createSpan({
			text: t('RULE_UPDATE_MODAL_TITLE', { name: this.localFile.name || this.item.name }),
		});
		const oldVer = this.localFile.version || '0.0.0';
		const newVer = this.remoteFile.version;
		titleEl.createSpan({
			cls: 'offline-custom-linter-diff-version-tag',
			text: `v${oldVer} → v${newVer}`,
		});

		// Scrollable container for diff sections
		const scrollEl = contentEl.createDiv({
			cls: 'offline-custom-linter-diff-scroll',
		});

		// 0. File description diff
		if (this.diffResult.descriptionDiff) {
			const descDiff = this.diffResult.descriptionDiff;
			const sectionEl = scrollEl.createDiv({ cls: 'offline-custom-linter-diff-section' });
			sectionEl.createEl('h3', {
				cls: 'offline-custom-linter-diff-section-heading',
				text: t('RULE_UPDATE_SECTION_DESCRIPTION'),
			});

			const listEl = sectionEl.createDiv({ cls: 'offline-custom-linter-diff-list' });
			this.renderDescriptionDiffRow(listEl, descDiff);
		}

		// 1. Added rules (remote-only)
		if (this.diffResult.added.length > 0) {
			const sectionEl = scrollEl.createDiv({ cls: 'offline-custom-linter-diff-section' });
			sectionEl.createEl('h3', {
				cls: 'offline-custom-linter-diff-section-heading',
				text: `${t('RULE_UPDATE_SECTION_ADDED')} (${this.diffResult.added.length})`,
			});

			const listEl = sectionEl.createDiv({ cls: 'offline-custom-linter-diff-list' });
			for (const addedDiff of this.diffResult.added) {
				this.renderDiffRow(listEl, addedDiff.rule, addedDiff.choice, false, (val) => {
					addedDiff.choice = val;
				});
			}
		}

		// 2. Modified rules
		if (this.diffResult.modified.length > 0) {
			const sectionEl = scrollEl.createDiv({ cls: 'offline-custom-linter-diff-section' });
			sectionEl.createEl('h3', {
				cls: 'offline-custom-linter-diff-section-heading',
				text: `${t('RULE_UPDATE_SECTION_MODIFIED')} (${this.diffResult.modified.length})`,
			});

			const listEl = sectionEl.createDiv({ cls: 'offline-custom-linter-diff-list' });
			for (const modDiff of this.diffResult.modified) {
				this.renderModifiedDiffRow(listEl, modDiff);
			}
		}

		// 3. Local-only rules
		if (this.diffResult.localOnly.length > 0) {
			const sectionEl = scrollEl.createDiv({ cls: 'offline-custom-linter-diff-section' });
			sectionEl.createEl('h3', {
				cls: 'offline-custom-linter-diff-section-heading',
				text: `${t('RULE_UPDATE_SECTION_LOCAL_ONLY')} (${this.diffResult.localOnly.length})`,
			});

			const listEl = sectionEl.createDiv({ cls: 'offline-custom-linter-diff-list' });
			for (const localDiff of this.diffResult.localOnly) {
				this.renderDiffRow(listEl, localDiff.rule, localDiff.choice, true, (val) => {
					localDiff.choice = val;
				});
			}
		}

		// 4. Unchanged rules (Collapsible)
		if (this.diffResult.unchanged.length > 0) {
			const detailsEl = scrollEl.createEl('details', {
				cls: 'offline-custom-linter-diff-details',
			});
			const summaryDetails = detailsEl.createEl('summary', {
				cls: 'offline-custom-linter-diff-details-summary',
			});
			summaryDetails.createSpan({
				text: t('RULE_UPDATE_SECTION_UNCHANGED', { count: this.diffResult.unchanged.length }),
			});

			const listEl = detailsEl.createEl('ul', {
				cls: 'offline-custom-linter-diff-unchanged-list',
			});
			for (const u of this.diffResult.unchanged) {
				const isOff = u.localRule.disabled ? t('RULE_DIFF_DISABLED_BADGE') : '';
				listEl.createEl('li', {
					text: `${u.localRule.id}: ${u.localRule.message}${isOff}`,
				});
			}
		}

		// Footer Buttons
		const footerEl = contentEl.createDiv({
			cls: 'offline-custom-linter-modal-footer',
		});

		const applyBtn = new ButtonComponent(footerEl);
		applyBtn
			.setButtonText(t('RULE_UPDATE_BUTTON_APPLY'))
			.setCta()
			.onClick(() => {
				applyBtn.setDisabled(true);
				void this.applyUpdate().catch(() => {
					applyBtn.setDisabled(false);
				});
			});

		const overwriteBtn = new ButtonComponent(footerEl);
		overwriteBtn
			.setButtonText(t('RULE_UPDATE_BUTTON_OVERWRITE'))
			.setWarning()
			.onClick(() => {
				new ConfirmModal(
					this.app,
					t('RULE_UPDATE_CONFIRM_OVERWRITE'),
					() => {
						overwriteBtn.setDisabled(true);
						void this.overwriteCompletely().catch(() => {
							overwriteBtn.setDisabled(false);
						});
					},
					t('RULE_UPDATE_BUTTON_OVERWRITE'),
				).open();
			});

		new ButtonComponent(footerEl)
			.setButtonText(t('BUTTON_CANCEL'))
			.onClick(() => {
				this.close();
			});
	}

	private renderDescriptionDiffRow(
		containerEl: HTMLElement,
		descDiff: FileMetadataDiff,
	): void {
		const rowEl = containerEl.createDiv({
			cls: 'offline-custom-linter-diff-row mod-severity-info',
		});

		const infoEl = rowEl.createDiv({ cls: 'offline-custom-linter-diff-row-info' });
		const diffDetailsEl = infoEl.createDiv({
			cls: 'offline-custom-linter-diff-changes-container',
		});
		const lineEl = diffDetailsEl.createDiv({
			cls: 'offline-custom-linter-diff-change-line',
		});
		lineEl.createSpan({
			cls: 'offline-custom-linter-diff-old',
			text: descDiff.localVal || t('RULE_DIFF_EMPTY_VALUE'),
		});
		lineEl.createSpan({
			cls: 'offline-custom-linter-diff-arrow',
			text: ' → ',
		});
		lineEl.createSpan({
			cls: 'offline-custom-linter-diff-new',
			text: descDiff.remoteVal || t('RULE_DIFF_EMPTY_VALUE'),
		});

		const actionEl = rowEl.createDiv({ cls: 'offline-custom-linter-diff-row-action' });
		new DropdownComponent(actionEl)
			.addOption('remote', t('RULE_UPDATE_CHOICE_REMOTE_UPDATE'))
			.addOption('local', t('RULE_UPDATE_CHOICE_LOCAL'))
			.setValue(descDiff.choice)
			.onChange((val) => {
				descDiff.choice = val as 'remote' | 'local';
			});
	}

	private renderDiffRow(
		containerEl: HTMLElement,
		rule: Rule,
		currentChoice: 'remote' | 'local',
		isLocalOnly: boolean,
		onChange: (val: 'remote' | 'local') => void,
	): void {
		const rowEl = containerEl.createDiv({
			cls: `offline-custom-linter-diff-row mod-severity-${normalizeSeverity(rule.severity)}`,
		});

		// Left info
		const infoEl = rowEl.createDiv({ cls: 'offline-custom-linter-diff-row-info' });

		// 1. Rule ID (Main)
		infoEl.createDiv({
			cls: 'offline-custom-linter-diff-row-id',
			text: rule.id,
		});

		// 2. Message (Before content)
		infoEl.createDiv({
			cls: 'offline-custom-linter-diff-row-msg',
			text: rule.message,
		});

		// 3. Pattern / Content (Small, secondary line)
		infoEl.createDiv({
			cls: 'offline-custom-linter-diff-row-pattern',
			text: this.formatRulePattern(rule),
		});

		// Right action dropdown
		const actionEl = rowEl.createDiv({ cls: 'offline-custom-linter-diff-row-action' });
		const dropdown = new DropdownComponent(actionEl);

		if (isLocalOnly) {
			dropdown
				.addOption('local', t('RULE_UPDATE_CHOICE_LOCAL'))
				.addOption('remote', t('RULE_UPDATE_CHOICE_REMOTE_DELETE'))
				.setValue(currentChoice)
				.onChange((val) => {
					onChange(val as 'remote' | 'local');
				});
		} else {
			dropdown
				.addOption('remote', t('RULE_UPDATE_CHOICE_REMOTE_ADD'))
				.addOption('local', t('RULE_UPDATE_CHOICE_LOCAL'))
				.setValue(currentChoice)
				.onChange((val) => {
					onChange(val as 'remote' | 'local');
				});
		}
	}

	private renderModifiedDiffRow(
		containerEl: HTMLElement,
		modDiff: {
			localRule: Rule;
			remoteRule: Rule;
			choice: 'remote' | 'local';
			changes: Array<{ property: string; oldVal: string; newVal: string }>;
		},
	): void {
		const rowEl = containerEl.createDiv({
			cls: `offline-custom-linter-diff-row mod-severity-${normalizeSeverity(modDiff.remoteRule.severity)}`,
		});

		// Left info
		const infoEl = rowEl.createDiv({ cls: 'offline-custom-linter-diff-row-info' });

		// 1. Rule ID (Main)
		infoEl.createDiv({
			cls: 'offline-custom-linter-diff-row-id',
			text: modDiff.remoteRule.id,
		});

		// 2. Message line
		const messageChange = modDiff.changes.find((c) => c.property === 'message');
		if (messageChange) {
			const msgEl = infoEl.createDiv({ cls: 'offline-custom-linter-diff-row-msg' });
			msgEl.createSpan({ cls: 'offline-custom-linter-diff-old', text: messageChange.oldVal });
			msgEl.createSpan({ cls: 'offline-custom-linter-diff-arrow', text: ' → ' });
			msgEl.createSpan({ cls: 'offline-custom-linter-diff-new', text: messageChange.newVal });
		} else {
			infoEl.createDiv({
				cls: 'offline-custom-linter-diff-row-msg',
				text: modDiff.remoteRule.message,
			});
		}

		// 3. Other changes or pattern line
		const otherChanges = modDiff.changes.filter((c) => c.property !== 'message');
		if (otherChanges.length > 0) {
			const hasPatternOrGroupChange = otherChanges.some(
				(c) => c.property === 'group' || c.property === 'pattern',
			);
			if (!hasPatternOrGroupChange) {
				infoEl.createDiv({
					cls: 'offline-custom-linter-diff-row-pattern',
					text: this.formatRulePattern(modDiff.remoteRule),
				});
			}
		} else {
			infoEl.createDiv({
				cls: 'offline-custom-linter-diff-row-pattern',
				text: this.formatRulePattern(modDiff.remoteRule),
			});
		}

		// Right action dropdown
		const actionEl = rowEl.createDiv({ cls: 'offline-custom-linter-diff-row-action' });
		new DropdownComponent(actionEl)
			.addOption('remote', t('RULE_UPDATE_CHOICE_REMOTE_UPDATE'))
			.addOption('local', t('RULE_UPDATE_CHOICE_LOCAL'))
			.setValue(modDiff.choice)
			.onChange((val) => {
				modDiff.choice = val as 'remote' | 'local';
			});

		// 4. Full-width property diff box below ID/message and dropdown
		if (otherChanges.length > 0) {
			const diffDetailsEl = rowEl.createDiv({
				cls: 'offline-custom-linter-diff-changes-container',
			});
			for (const change of otherChanges) {
				const lineEl = diffDetailsEl.createDiv({
					cls: 'offline-custom-linter-diff-change-line',
				});
				lineEl.createSpan({
					cls: 'offline-custom-linter-diff-prop-name',
					text: `${change.property}: `,
				});
				lineEl.createSpan({
					cls: 'offline-custom-linter-diff-old',
					text: `"${change.oldVal}"`,
				});
				lineEl.createSpan({
					cls: 'offline-custom-linter-diff-arrow',
					text: ' → ',
				});
				lineEl.createSpan({
					cls: 'offline-custom-linter-diff-new',
					text: `"${change.newVal}"`,
				});
			}
		}
	}

	private formatRulePattern(rule: Rule): string {
		if (rule.type === 'consistency') {
			return `[${rule.group.join(', ')}]`;
		} else if (rule.expected) {
			return `"${rule.pattern}" → "${rule.expected}"`;
		}
		return `"${rule.pattern}"`;
	}

	private async applyUpdate(): Promise<void> {
		this.isApplied = true;
		try {
			const merged = mergeRuleFiles(this.localFile, this.remoteFile, this.diffResult);
			await this.ruleManager.saveRuleFile(this.file.name, merged);
			new Notice(
				t('RULE_UPDATE_SUCCESS', {
					name: this.localFile.name || this.item.name,
				}),
			);
			this.close();
			this.onUpdated?.();
		} catch (error) {
			this.isApplied = false;
			console.error('[OfflineCustomLinter] Failed to apply rule update:', error);
			new Notice(t('NOTICE_RULE_DOWNLOAD_ERROR', { name: this.item.name }));
		}
	}

	private async overwriteCompletely(): Promise<void> {
		this.isApplied = true;
		try {
			await this.ruleManager.saveRuleFile(this.file.name, this.remoteFile);
			new Notice(
				t('RULE_UPDATE_SUCCESS', {
					name: this.localFile.name || this.item.name,
				}),
			);
			this.close();
			this.onUpdated?.();
		} catch (error) {
			this.isApplied = false;
			console.error('[OfflineCustomLinter] Failed to overwrite rule file:', error);
			new Notice(t('NOTICE_RULE_DOWNLOAD_ERROR', { name: this.item.name }));
		}
	}
}
