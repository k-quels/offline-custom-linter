import { App, FuzzySuggestModal, TFolder, normalizePath } from 'obsidian';
import { t } from '../lang/helpers';

export class SelectFolderModal extends FuzzySuggestModal<TFolder> {
	private onSelect: (folderPath: string) => void;

	constructor(app: App, onSelect: (folderPath: string) => void) {
		super(app);
		this.onSelect = onSelect;
		this.setPlaceholder(t('SELECT_FOLDER_PLACEHOLDER'));
	}

	getItems(): TFolder[] {
		const folders: TFolder[] = [];
		const allFiles = this.app.vault.getAllLoadedFiles();
		for (const file of allFiles) {
			if (file instanceof TFolder && file.path && file.path !== '/') {
				folders.push(file);
			}
		}
		return folders.sort((a, b) => a.path.localeCompare(b.path));
	}

	getItemText(item: TFolder): string {
		return item.path;
	}

	onChooseItem(item: TFolder): void {
		this.onSelect(normalizePath(item.path));
	}
}
