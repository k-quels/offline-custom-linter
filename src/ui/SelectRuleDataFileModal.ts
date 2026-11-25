import { App, FuzzySuggestModal, TFile } from 'obsidian';
import { t } from '../lang/helpers';

export class SelectRuleDataFileModal extends FuzzySuggestModal<TFile> {
	private onSelect: (file: TFile) => void;

	constructor(app: App, onSelect: (file: TFile) => void) {
		super(app);
		this.onSelect = onSelect;
		this.setPlaceholder(t('SELECT_RULE_DATA_FILE_PLACEHOLDER'));
	}

	getItems(): TFile[] {
		const files = this.app.vault.getFiles();
		return files
			.filter((file) => file.extension === 'csv' || file.extension === 'tsv')
			.sort((a, b) => a.path.localeCompare(b.path));
	}

	getItemText(item: TFile): string {
		return item.path;
	}

	onChooseItem(item: TFile): void {
		this.onSelect(item);
	}
}
