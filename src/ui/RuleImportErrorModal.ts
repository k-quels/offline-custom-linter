import { App, Modal, Setting } from 'obsidian';
import { ParseError } from '../rules/csvSerializer';
import { t } from '../lang/helpers';

export class RuleImportErrorModal extends Modal {
	private errors: ParseError[];

	constructor(app: App, errors: ParseError[]) {
		super(app);
		this.errors = errors;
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
			text: t('RULE_IMPORT_ERROR_TITLE'),
		});

		contentEl.createEl('p', {
			text: t('RULE_IMPORT_ERROR_DESC'),
		});

		const errorListEl = contentEl.createDiv({
			cls: 'offline-custom-linter-import-error-list',
		});

		for (const err of this.errors) {
			const itemEl = errorListEl.createDiv({
				cls: 'offline-custom-linter-import-error-item',
			});
			itemEl.createSpan({
				cls: 'offline-custom-linter-import-error-line',
				text: t('RULE_IMPORT_ERROR_LINE_PREFIX', { line: err.line }),
			});
			itemEl.createSpan({
				cls: 'offline-custom-linter-import-error-msg',
				text: err.message,
			});
		}

		new Setting(contentEl).addButton((btn) =>
			btn
				.setButtonText(t('BUTTON_CONFIRM_OK'))
				.setCta()
				.onClick(() => {
					this.close();
				}),
		);
	}

	onClose(): void {
		this.contentEl.empty();
	}
}
