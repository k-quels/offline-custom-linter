import { App, Modal, Setting } from 'obsidian';
import { RuleManager } from '../rules/ruleManager';
import { LiveLintScope } from '../rules/types';
import { t } from '../lang/helpers';

export class FolderRulesModal extends Modal {
	private folderPath: string;
	private ruleManager: RuleManager;
	private onRulesChanged?: () => void;

	constructor(
		app: App,
		folderPath: string,
		ruleManager: RuleManager,
		onRulesChanged?: () => void,
	) {
		super(app);
		this.folderPath = folderPath;
		this.ruleManager = ruleManager;
		this.onRulesChanged = onRulesChanged;
	}

	onOpen(): void {
		this.modalEl.addClass('offline-custom-linter-dialog-modal');
		this.render();
	}

	private render(): void {
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass('offline-custom-linter-modal');
		contentEl.addClass('offline-custom-linter-folder-rules-modal');

		contentEl.createEl('h2', {
			text: t('FOLDER_RULES_TITLE', { path: this.folderPath }),
		});

		contentEl.createEl('p', {
			cls: 'setting-item-description',
			text: t('FOLDER_RULES_DESC'),
		});

		const folderSetting = this.ruleManager.getFolderRuleSetting(this.folderPath);
		const currentLiveLint =
			folderSetting?.liveLintEnabled === true
				? 'enabled'
				: folderSetting?.liveLintEnabled === false
					? 'disabled'
					: 'inherited';
		const currentScope = folderSetting?.liveLintScope ?? 'inherited';

		// Live Lint & Scope configuration for folder
		const scopeContainer = contentEl.createDiv({
			cls: 'offline-custom-linter-scope-container',
		});

		new Setting(scopeContainer)
			.setName(t('SETTINGS_LIVE_LINT'))
			.setDesc(t('SETTINGS_LIVE_LINT_DESC'))
			.addDropdown((dropdown) => {
				dropdown
					.addOption('inherited', t('OPTION_RULE_INHERITED'))
					.addOption('enabled', t('OPTION_LIVE_LINT_ENABLED'))
					.addOption('disabled', t('OPTION_LIVE_LINT_DISABLED'))
					.setValue(currentLiveLint)
					.onChange(async (val) => {
						const state =
							val === 'enabled' ? true : val === 'disabled' ? false : 'inherited';
						await this.ruleManager.setFolderLiveLintSetting(this.folderPath, state);
						this.onRulesChanged?.();
					});
			});

		new Setting(scopeContainer)
			.setName(t('SETTINGS_LIVE_LINT_SCOPE'))
			.setDesc(t('SETTINGS_LIVE_LINT_SCOPE_DESC'))
			.addDropdown((dropdown) => {
				dropdown
					.addOption('inherited', t('OPTION_RULE_INHERITED'))
					.addOption('entire', t('OPTION_SCOPE_ENTIRE'))
					.addOption('section', t('OPTION_SCOPE_SECTION'))
					.addOption('parallel-section', t('OPTION_SCOPE_PARALLEL_SECTION'))
					.setValue(currentScope)
					.onChange(async (val) => {
						await this.ruleManager.setFolderScopeSetting(
							this.folderPath,
							val as LiveLintScope | 'inherited',
						);
						this.onRulesChanged?.();
					});
			});

		contentEl.createEl('h3', {
			text: t('SETTINGS_HEADING_RULES'),
		});

		const listContainer = contentEl.createDiv({
			cls: 'offline-custom-linter-rules-list',
		});

		const installed = this.ruleManager.getInstalledRuleFiles();
		if (installed.length === 0) {
			listContainer.createDiv({
				text: t('SETTINGS_NO_RULES_FOUND'),
				cls: 'setting-item-description offline-custom-linter-empty-rules',
			});
			return;
		}

		const disabledList = folderSetting?.disabledRuleFiles ?? [];
		const enabledList = folderSetting?.enabledRuleFiles ?? [];

		for (const info of installed) {
			const ruleName = info.ruleFile?.name ?? info.file.name;
			const ruleCount = info.ruleFile?.rules.length ?? 0;

			let currentState: 'inherited' | 'enabled' | 'disabled' = 'inherited';
			if (disabledList.includes(info.file.name) || disabledList.includes(info.file.path)) {
				currentState = 'disabled';
			} else if (enabledList.includes(info.file.name) || enabledList.includes(info.file.path)) {
				currentState = 'enabled';
			}

			const desc = info.parseError
				? info.parseError
				: t('RULE_FILE_DESC', { name: info.file.name, count: ruleCount });

			const setting = new Setting(listContainer)
				.setName(ruleName)
				.setDesc(desc);

			if (info.parseError) {
				setting.descEl.addClass('mod-warning');
				continue;
			}

			setting.addDropdown((dropdown) => {
				dropdown
					.addOption('inherited', t('OPTION_RULE_INHERITED'))
					.addOption('enabled', t('FOLDER_RULES_OPTION_RULE_ENABLED'))
					.addOption('disabled', t('FOLDER_RULES_OPTION_RULE_DISABLED'))
					.setValue(currentState)
					.onChange(async (val) => {
						const newState = val as 'inherited' | 'enabled' | 'disabled';
						await this.ruleManager.setFolderRuleSetting(
							this.folderPath,
							info.file.name,
							newState,
						);
						this.onRulesChanged?.();
						this.render();
					});
			});
		}
	}

	onClose(): void {
		const { contentEl } = this;
		contentEl.empty();
	}
}
