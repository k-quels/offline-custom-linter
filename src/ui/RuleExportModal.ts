import { App, Modal, Notice, Setting, TFile, normalizePath } from 'obsidian';
import { RuleFile } from '../rules/types';
import { RuleManager } from '../rules/ruleManager';
import { DelimiterType, serializeRulesToCsv } from '../rules/csvSerializer';
import { ConfirmModal } from './ConfirmModal';
import { t } from '../lang/helpers';

export const LARGE_RULE_COUNT_THRESHOLD = 500;

export class RuleExportModal extends Modal {
	private file: TFile;
	private ruleFile: RuleFile;
	private ruleManager: RuleManager;

	constructor(app: App, file: TFile, ruleFile: RuleFile, ruleManager: RuleManager) {
		super(app);
		this.file = file;
		this.ruleFile = ruleFile;
		this.ruleManager = ruleManager;
	}

	onOpen(): void {
		this.modalEl.addClass('offline-custom-linter-dialog-modal');
		this.render();
	}

	private render(): void {
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass('offline-custom-linter-modal');

		contentEl.createEl('h2', {
			text: `${t('RULE_EXPORT_MODAL_TITLE')} - ${this.ruleFile.name || this.file.name}`,
		});

		// CSV File Export
		new Setting(contentEl)
			.setName(t('RULE_EXPORT_FORMAT_CSV'))
			.setDesc(t('RULE_EXPORT_DESC'))
			.addButton((btn) =>
				btn
					.setButtonText(t('RULE_FILE_BUTTON_EXPORT'))
					.setCta()
					.onClick(() => {
						void this.exportToFile('csv', ',');
					}),
			);

		// TSV File Export
		new Setting(contentEl)
			.setName(t('RULE_EXPORT_FORMAT_TSV'))
			.setDesc(t('RULE_EXPORT_DESC'))
			.addButton((btn) =>
				btn
					.setButtonText(t('RULE_FILE_BUTTON_EXPORT'))
					.setCta()
					.onClick(() => {
						void this.exportToFile('tsv', '\t');
					}),
			);

		// TSV Copy to Clipboard
		new Setting(contentEl)
			.setName(t('RULE_EXPORT_COPY_TSV'))
			.setDesc(t('RULE_EXPORT_COPY_TSV_DESC'))
			.addButton((btn) =>
				btn
					.setButtonText(t('BUTTON_COPY'))
					.onClick(() => {
						void this.copyToClipboard('\t');
					}),
			);

		// Cancel button
		new Setting(contentEl).addButton((btn) =>
			btn.setButtonText(t('BUTTON_CANCEL')).onClick(() => {
				this.close();
			}),
		);
	}

	onClose(): void {
		this.contentEl.empty();
	}

	private getExportFolderPath(): string {
		const settings = this.ruleManager.getPluginSettings();
		const configuredFolder = settings.exportFolderPath?.trim();
		if (configuredFolder) {
			return normalizePath(configuredFolder);
		}
		// Default to the same directory as the rule file
		return this.file.parent ? normalizePath(this.file.parent.path) : '';
	}

	private async exportToFile(ext: 'csv' | 'tsv', delimiter: DelimiterType): Promise<void> {
		const folderPath = this.getExportFolderPath();
		const baseName = this.file.basename;
		const targetPath = folderPath ? normalizePath(`${folderPath}/${baseName}.${ext}`) : `${baseName}.${ext}`;

		const content = '\uFEFF' + serializeRulesToCsv(this.ruleFile.rules, delimiter);

		const saveFile = async () => {
			try {
				if (folderPath && !(await this.app.vault.adapter.exists(folderPath))) {
					await this.app.vault.createFolder(folderPath);
				}
				const existing = this.app.vault.getAbstractFileByPath(targetPath);
				if (existing && existing instanceof TFile) {
					await this.app.vault.modify(existing, content);
				} else {
					await this.app.vault.create(targetPath, content);
				}
				new Notice(t('NOTICE_EXPORT_SUCCESS', { path: targetPath }));
				this.close();
			} catch (err: unknown) {
				const errMsg = err instanceof Error ? err.message : String(err);
				new Notice(t('NOTICE_EXPORT_FAILED', { error: errMsg }));
			}
		};

		const existingFile = this.app.vault.getAbstractFileByPath(targetPath);
		if (existingFile) {
			new ConfirmModal(
				this.app,
				t('RULE_EXPORT_CONFIRM_OVERWRITE', { path: targetPath }),
				() => {
					void saveFile();
				},
				t('BUTTON_SAVE'),
			).open();
		} else {
			await saveFile();
		}
	}

	private async copyToClipboard(delimiter: DelimiterType): Promise<void> {
		const ruleCount = this.ruleFile.rules.length;

		const performCopy = async () => {
			try {
				const content = serializeRulesToCsv(this.ruleFile.rules, delimiter);
				await navigator.clipboard.writeText(content);
				new Notice(t('NOTICE_EXPORT_COPIED'));
				this.close();
			} catch (err: unknown) {
				const errMsg = err instanceof Error ? err.message : String(err);
				new Notice(t('NOTICE_COPY_FAILED', { error: errMsg }));
			}
		};

		if (ruleCount >= LARGE_RULE_COUNT_THRESHOLD) {
			new ConfirmModal(
				this.app,
				t('RULE_EXPORT_WARN_LARGE_COPY', { count: ruleCount }),
				() => {
					void performCopy();
				},
				t('BUTTON_COPY'),
			).open();
		} else {
			await performCopy();
		}
	}
}
