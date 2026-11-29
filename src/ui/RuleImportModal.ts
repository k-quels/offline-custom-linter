import { App, ButtonComponent, Modal, Notice, Setting, TFile } from 'obsidian';
import { Rule, RuleFile } from '../rules/types';
import { diffRuleFiles, ModifiedRuleDiff, RuleFileDiffResult } from '../rules/ruleDiff';
import { t } from '../lang/helpers';
import { normalizeSeverity } from '../utils/security';

export class RuleImportModal extends Modal {
	private file: TFile;
	private ruleFile: RuleFile;
	private importedRules: Rule[];
	private diffResult: RuleFileDiffResult;
	private onApply: () => Promise<void>;

	constructor(
		app: App,
		file: TFile,
		ruleFile: RuleFile,
		importedRules: Rule[],
		onApply: () => Promise<void>,
	) {
		super(app);
		this.file = file;
		this.ruleFile = ruleFile;
		this.importedRules = importedRules;
		this.onApply = onApply;

		const targetRuleFile: RuleFile = {
			name: ruleFile.name,
			version: ruleFile.version,
			description: ruleFile.description,
			markdownDescription: ruleFile.markdownDescription,
			rules: importedRules,
		};
		this.diffResult = diffRuleFiles(ruleFile, targetRuleFile);
	}

	onOpen(): void {
		this.modalEl.addClass('offline-custom-linter-dialog-modal');
		this.modalEl.addClass('offline-custom-linter-update-modal');
		this.render();
	}

	private render(): void {
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass('offline-custom-linter-modal');

		const titleEl = contentEl.createEl('h2', {
			cls: 'offline-custom-linter-diff-modal-title',
		});
		titleEl.createSpan({
			text: `${t('RULE_IMPORT_MODAL_TITLE')} - ${this.ruleFile.name || this.file.name}`,
		});

		// Summary text
		const summaryEl = contentEl.createDiv({
			cls: 'setting-item-description offline-custom-linter-import-summary',
		});
		summaryEl.setText(
			t('RULE_IMPORT_SUMMARY', {
				added: this.diffResult.added.length,
				modified: this.diffResult.modified.length,
				deleted: this.diffResult.localOnly.length,
				unchanged: this.diffResult.unchanged.length,
			}),
		);

		if (this.diffResult.totalDiffCount === 0) {
			contentEl.createEl('p', {
				cls: 'setting-item-description',
				text: t('RULE_IMPORT_NO_CHANGES'),
			});

			new Setting(contentEl).addButton((btn) =>
				btn
					.setButtonText(t('BUTTON_CONFIRM_OK'))
					.setCta()
					.onClick(() => {
						this.close();
					}),
			);
			return;
		}

		// Scrollable container for diff sections
		const scrollEl = contentEl.createDiv({
			cls: 'offline-custom-linter-diff-scroll',
		});

		// 1. Added rules
		if (this.diffResult.added.length > 0) {
			const sectionEl = scrollEl.createDiv({ cls: 'offline-custom-linter-diff-section' });
			sectionEl.createEl('h3', {
				cls: 'offline-custom-linter-diff-section-heading',
				text: `${t('RULE_IMPORT_SECTION_ADDED')} (${this.diffResult.added.length})`,
			});

			const listEl = sectionEl.createDiv({ cls: 'offline-custom-linter-diff-list' });
			for (const addedDiff of this.diffResult.added) {
				this.renderRuleRow(listEl, addedDiff.rule);
			}
		}

		// 2. Modified rules
		if (this.diffResult.modified.length > 0) {
			const sectionEl = scrollEl.createDiv({ cls: 'offline-custom-linter-diff-section' });
			sectionEl.createEl('h3', {
				cls: 'offline-custom-linter-diff-section-heading',
				text: `${t('RULE_IMPORT_SECTION_MODIFIED')} (${this.diffResult.modified.length})`,
			});

			const listEl = sectionEl.createDiv({ cls: 'offline-custom-linter-diff-list' });
			for (const modDiff of this.diffResult.modified) {
				this.renderModifiedRow(listEl, modDiff);
			}
		}

		// 3. Deleted rules
		if (this.diffResult.localOnly.length > 0) {
			const sectionEl = scrollEl.createDiv({ cls: 'offline-custom-linter-diff-section' });
			sectionEl.createEl('h3', {
				cls: 'offline-custom-linter-diff-section-heading',
				text: `${t('RULE_IMPORT_SECTION_DELETED')} (${this.diffResult.localOnly.length})`,
			});

			const listEl = sectionEl.createDiv({ cls: 'offline-custom-linter-diff-list' });
			for (const localDiff of this.diffResult.localOnly) {
				this.renderRuleRow(listEl, localDiff.rule);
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
				text: t('RULE_IMPORT_SECTION_UNCHANGED', { count: this.diffResult.unchanged.length }),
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

		const importBtn = new ButtonComponent(footerEl);
		importBtn
			.setButtonText(t('RULE_IMPORT_BUTTON_IMPORT'))
			.setCta()
			.onClick(() => {
				importBtn.setDisabled(true);
				void this.executeImport(() => {
					importBtn.setDisabled(false);
				});
			});

		new ButtonComponent(footerEl)
			.setButtonText(t('BUTTON_CANCEL'))
			.onClick(() => {
				this.close();
			});
	}

	onClose(): void {
		this.contentEl.empty();
	}

	private renderRuleRow(containerEl: HTMLElement, rule: Rule): void {
		const rowEl = containerEl.createDiv({
			cls: `offline-custom-linter-diff-row mod-severity-${normalizeSeverity(rule.severity)}`,
		});

		const infoEl = rowEl.createDiv({ cls: 'offline-custom-linter-diff-row-info' });

		infoEl.createDiv({
			cls: 'offline-custom-linter-diff-row-id',
			text: rule.id,
		});

		infoEl.createDiv({
			cls: 'offline-custom-linter-diff-row-msg',
			text: rule.message,
		});

		infoEl.createDiv({
			cls: 'offline-custom-linter-diff-row-pattern',
			text: this.formatRulePattern(rule),
		});
	}

	private renderModifiedRow(containerEl: HTMLElement, modDiff: ModifiedRuleDiff): void {
		const rowEl = containerEl.createDiv({
			cls: `offline-custom-linter-diff-row mod-severity-${normalizeSeverity(modDiff.remoteRule.severity)}`,
		});

		const infoEl = rowEl.createDiv({ cls: 'offline-custom-linter-diff-row-info' });

		infoEl.createDiv({
			cls: 'offline-custom-linter-diff-row-id',
			text: modDiff.remoteRule.id,
		});

		infoEl.createDiv({
			cls: 'offline-custom-linter-diff-row-msg',
			text: modDiff.remoteRule.message,
		});

		const hasPatternOrGroupChange = modDiff.changes.some(
			(c) => c.property === 'group' || c.property === 'pattern',
		);
		if (!hasPatternOrGroupChange) {
			infoEl.createDiv({
				cls: 'offline-custom-linter-diff-row-pattern',
				text: this.formatRulePattern(modDiff.remoteRule),
			});
		}

		const changesEl = infoEl.createDiv({ cls: 'offline-custom-linter-diff-changes-container' });
		for (const ch of modDiff.changes) {
			const chEl = changesEl.createDiv({ cls: 'offline-custom-linter-diff-change-line' });
			chEl.createSpan({
				cls: 'offline-custom-linter-diff-prop-name',
				text: `${ch.property}: `,
			});
			chEl.createSpan({
				cls: 'offline-custom-linter-diff-old',
				text: ch.oldVal || t('RULE_DIFF_EMPTY_VALUE'),
			});
			chEl.createSpan({
				cls: 'offline-custom-linter-diff-arrow',
				text: ' → ',
			});
			chEl.createSpan({
				cls: 'offline-custom-linter-diff-new',
				text: ch.newVal || t('RULE_DIFF_EMPTY_VALUE'),
			});
		}
	}

	private formatRulePattern(rule: Rule): string {
		if (rule.type === 'consistency') {
			return rule.group.join(', ');
		}
		return rule.expected ? `${rule.pattern} → ${rule.expected}` : rule.pattern;
	}

	private async executeImport(onError?: () => void): Promise<void> {
		try {
			this.ruleFile.rules = this.importedRules;
			await this.onApply();
			new Notice(t('NOTICE_IMPORT_SUCCESS', { count: this.importedRules.length }));
			this.close();
		} catch (err: unknown) {
			const errMsg = err instanceof Error ? err.message : String(err);
			new Notice(t('NOTICE_IMPORT_FAILED', { error: errMsg }));
			onError?.();
		}
	}
}
