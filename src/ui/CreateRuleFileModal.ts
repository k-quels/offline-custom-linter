import { App, Modal, Notice, Setting } from 'obsidian';
import { RuleFile } from '../rules/types';
import { RuleManager } from '../rules/ruleManager';
import { t } from '../lang/helpers';

export class CreateRuleFileModal extends Modal {
	private ruleManager: RuleManager;
	private onCreated: () => void;
	private fileName = '';
	private displayName = '';

	constructor(app: App, ruleManager: RuleManager, onCreated: () => void) {
		super(app);
		this.ruleManager = ruleManager;
		this.onCreated = onCreated;
	}

	onOpen(): void {
		this.modalEl.addClass('offline-custom-linter-dialog-modal');
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass('offline-custom-linter-modal');

		contentEl.createEl('h2', {
			text: t('CREATE_RULE_FILE_TITLE'),
		});

		new Setting(contentEl)
			.setName(t('CREATE_RULE_FILE_NAME'))
			.setDesc(t('CREATE_RULE_FILE_NAME_DESC'))
			.addText((text) =>
				text
					.setPlaceholder(t('CREATE_RULE_FILE_NAME_PLACEHOLDER'))
					.setValue(this.fileName)
					.onChange((val) => {
						this.fileName = val.trim();
					}),
			);

		new Setting(contentEl)
			.setName(t('CREATE_RULE_FILE_DISPLAY_NAME'))
			.setDesc(t('CREATE_RULE_FILE_DISPLAY_NAME_DESC'))
			.addText((text) =>
				text
					.setPlaceholder(t('CREATE_RULE_FILE_DISPLAY_NAME_PLACEHOLDER'))
					.setValue(this.displayName)
					.onChange((val) => {
						this.displayName = val.trim();
					}),
			);

		new Setting(contentEl)
			.addButton((btn) =>
				btn
					.setButtonText(t('BUTTON_SAVE'))
					.setCta()
					.onClick(async () => {
						if (!this.fileName) {
							new Notice(t('CREATE_RULE_FILE_ERROR_EMPTY_NAME'));
							return;
						}

						const cleanBase = this.fileName.replace(/\.(json|md)$/i, '');
						const newRuleFile: RuleFile = {
							name: this.displayName || cleanBase,
							version: '1.0.0',
							rules: [],
						};

						await this.ruleManager.saveRuleFile(
							`${cleanBase}.md`,
							newRuleFile,
						);
						new Notice(t('CREATE_RULE_FILE_NOTICE_CREATED'));
						this.onCreated();
						this.close();
					}),
			)
			.addButton((btn) =>
				btn.setButtonText(t('BUTTON_CANCEL')).onClick(() => {
					this.close();
				}),
			);
	}

	onClose(): void {
		const { contentEl } = this;
		contentEl.empty();
	}
}
