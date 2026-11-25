import { MarkdownView, Plugin } from 'obsidian';
import type { EditorView } from '@codemirror/view';
import {
	DEFAULT_SETTINGS,
	OfflineCustomLinterSettings,
	OfflineCustomLinterSettingTab,
} from './settings';
import { RuleManager } from './rules/ruleManager';
import { LinterExtensionManager } from './linter/cm6Linter';
import { CatalogManager } from './catalog/catalogManager';
import { ProofreadingManager } from './ui/ProofreadingBar';
import { registerCommands } from './commands';
import { LintIssue } from './rules/types';
import { applySeverityStyles, clearSeverityStyles } from './utils/severityStyles';

export default class OfflineCustomLinterPlugin extends Plugin {
	settings!: OfflineCustomLinterSettings;
	ruleManager!: RuleManager;
	linterManager!: LinterExtensionManager;
	catalogManager!: CatalogManager;
	proofreadingManager!: ProofreadingManager;
	private lastScanIssues: LintIssue[] = [];

	async onload(): Promise<void> {
		await this.loadSettings();
		applySeverityStyles(this.settings);

		this.ruleManager = new RuleManager(
			this.app,
			() => this.settings,
			() => this.saveSettings(),
		);
		await this.ruleManager.init();

		this.catalogManager = new CatalogManager(this.ruleManager, () => this.settings);
		this.proofreadingManager = new ProofreadingManager(this);

		this.linterManager = new LinterExtensionManager(this);
		this.registerEditorExtension(this.linterManager.getExtension());

		// Reconfigure live linter when rules change
		this.ruleManager.onRulesUpdated(() => {
			this.linterManager.clearDocumentStates();
			this.linterManager.reconfigureAll(this.app);
			this.proofreadingManager.refreshAll();
		});

		// Trigger lint check when opening, switching files, or returning to a leaf
		this.registerEvent(
			this.app.workspace.on('file-open', () => {
				const activeView = this.app.workspace.getActiveViewOfType(MarkdownView);
				if (activeView?.editor) {
					const editor = activeView.editor as unknown as { cm?: EditorView };
					if (editor.cm) {
						this.linterManager.reconfigure(editor.cm);
					}
				}
			}),
		);
		this.registerEvent(
			this.app.workspace.on('active-leaf-change', (leaf) => {
				if (leaf?.view instanceof MarkdownView && leaf.view.editor) {
					const editor = leaf.view.editor as unknown as { cm?: EditorView };
					if (editor.cm) {
						this.linterManager.reconfigure(editor.cm);
					}
				}
			}),
		);
		this.registerEvent(
			this.app.workspace.on('css-change', () => {
				this.applyAppearanceSettings();
			}),
		);

		registerCommands(this);
		this.addSettingTab(new OfflineCustomLinterSettingTab(this.app, this));

		// Ensure rules are loaded once the vault file index is fully ready
		this.app.workspace.onLayoutReady(async () => {
			await this.ruleManager.loadRules();
		});
	}

	onunload(): void {
		clearSeverityStyles();
		this.proofreadingManager.destroy();
		this.ruleManager.destroy();
	}

	applyAppearanceSettings(): void {
		applySeverityStyles(this.settings);
		this.proofreadingManager?.updateDrawerStyleAll();
	}

	toggleLiveLint(enabled: boolean): void {
		this.linterManager.reconfigureAll(this.app, enabled);
	}

	getLastScanIssues(): LintIssue[] {
		return this.lastScanIssues;
	}

	setLastScanIssues(issues: LintIssue[]): void {
		this.lastScanIssues = issues;
		this.proofreadingManager?.updateActiveBarIssues(issues);
	}

	async loadSettings(): Promise<void> {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<OfflineCustomLinterSettings>,
		);
		if ((this.settings.proofreadingBarPosition as string) === 'none') {
			this.settings.proofreadingBarPosition = 'top';
		}
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}
}
