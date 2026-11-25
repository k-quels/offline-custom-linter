import { AbstractInputSuggest, App, TFolder } from 'obsidian';

export class FolderSuggest extends AbstractInputSuggest<TFolder> {
	private inputEl: HTMLInputElement;
	private onSelectCallback?: (folderPath: string) => void;

	constructor(
		app: App,
		textInputEl: HTMLInputElement,
		onSelectCallback?: (folderPath: string) => void,
	) {
		super(app, textInputEl);
		this.inputEl = textInputEl;
		this.onSelectCallback = onSelectCallback;
	}

	protected getSuggestions(query: string): TFolder[] {
		const lowerQuery = query.trim().toLowerCase();
		const files = this.app.vault.getAllLoadedFiles();
		const folders: TFolder[] = [];

		for (const file of files) {
			if (file instanceof TFolder && file.path && file.path !== '/') {
				if (!lowerQuery || file.path.toLowerCase().includes(lowerQuery)) {
					folders.push(file);
				}
			}
		}

		return folders.sort((a, b) => a.path.localeCompare(b.path));
	}

	renderSuggestion(folder: TFolder, el: HTMLElement): void {
		el.setText(folder.path);
	}

	selectSuggestion(folder: TFolder): void {
		this.setValue(folder.path);
		this.inputEl.dispatchEvent(new Event('input', { bubbles: true }));
		this.inputEl.dispatchEvent(new Event('change', { bubbles: true }));
		this.onSelectCallback?.(folder.path);
		this.close();
	}
}
