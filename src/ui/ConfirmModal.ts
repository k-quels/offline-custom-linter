import { App, Modal, Setting } from 'obsidian';
import { t } from '../lang/helpers';

export class ConfirmModal extends Modal {
	private message: string;
	private confirmLabel: string;
	private onConfirm: () => void;

	constructor(
		app: App,
		message: string,
		onConfirm: () => void,
		confirmLabel?: string,
	) {
		super(app);
		this.message = message;
		this.onConfirm = onConfirm;
		this.confirmLabel = confirmLabel ?? t('BUTTON_CONFIRM');
	}

	onOpen(): void {
		this.modalEl.addClass('offline-custom-linter-dialog-modal');
		this.contentEl.empty();
		this.contentEl.createEl('p', { text: this.message });

		new Setting(this.contentEl)
			.addButton((btn) =>
				btn
					.setButtonText(this.confirmLabel)
					.setWarning()
					.onClick(() => {
						this.close();
						this.onConfirm();
					}),
			)
			.addButton((btn) =>
				btn.setButtonText(t('BUTTON_CANCEL')).onClick(() => {
					this.close();
				}),
			);
	}

	onClose(): void {
		this.contentEl.empty();
	}
}

