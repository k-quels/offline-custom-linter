import { App, PluginSettingTab, Setting, Notice } from 'obsidian';
import type OfflineCustomLinterPlugin from './main';
import { t } from './lang/helpers';
import { RuleFileModal } from './ui/RuleFileModal';
import { CreateRuleFileModal } from './ui/CreateRuleFileModal';
import { FolderRulesModal } from './ui/FolderRulesModal';
import { SelectFolderModal } from './ui/SelectFolderModal';
import { FolderSuggest } from './ui/FolderSuggest';
import { RuleUpdateModal } from './ui/RuleUpdateModal';
import { ConfirmModal } from './ui/ConfirmModal';
import { diffRuleFiles, mergeRuleFiles } from './rules/ruleDiff';
import { RuleCatalogItem, LiveLintScope, ConsistencyBracketMode } from './rules/types';
import type { InstalledRuleFileInfo } from './rules/ruleManager';
import { DEFAULT_BRACKET_PAIRS, MAX_BRACKET_PAIRS_INPUT_LENGTH } from './linter/scanner';
import { globalScanCache } from './linter/scanCache';
import { DEFAULT_CATALOG_URL } from './catalog/catalogManager';
import { resolveThemeCssVarColor } from './utils/severityStyles';
import { CatalogValidationError } from './utils/security';

export type ProofreadingBarPosition = 'top' | 'bottom';

export interface FolderRuleSetting {
	folderPath: string;
	disabledRuleFiles?: string[];
	enabledRuleFiles?: string[];
	liveLintScope?: LiveLintScope;
	liveLintEnabled?: boolean;
}

export interface OfflineCustomLinterSettings {
	// 1. General
	rulesFolderPath: string;
	exportFolderPath?: string;
	liveLintScope: LiveLintScope;
	ignoreFrontmatter: boolean;
	liveLintEnabled: boolean;
	debounceMs: number;
	// 2. Proofreading Bar
	proofreadingBarPosition: ProofreadingBarPosition;
	proofreadingBarOffsetY: number;
	proofreadingBarKeyboardOffsetY: number;
	drawerContextChars: number;
	drawerHeight: number;
	drawerShowSection: boolean;
	drawerSectionMaxLevel: number;
	drawerMessageFontSize: number;
	severityColorError: string;
	severityColorWarning: string;
	severityColorInfo: string;
	// 3. Consistency Check
	consistencyBracketMode: ConsistencyBracketMode;
	bracketPairs: string;
	consistencyKanjiBoundary?: boolean;
	// 4. Installed Rule Files
	disabledRuleFiles: string[];
	// 5. Community Rules Catalog
	catalogUrl?: string;
	// 6. Folder-Specific Defaults
	folderRuleSettings?: FolderRuleSetting[];
}

export const DEFAULT_SETTINGS: OfflineCustomLinterSettings = {
	// 1. General
	rulesFolderPath: '_settings/lint-rules',
	exportFolderPath: '',
	liveLintScope: 'entire',
	ignoreFrontmatter: true,
	liveLintEnabled: true,
	debounceMs: 500,
	// 2. Proofreading Bar
	proofreadingBarPosition: 'top',
	proofreadingBarOffsetY: 0,
	proofreadingBarKeyboardOffsetY: 0,
	drawerContextChars: 2,
	drawerHeight: 220,
	drawerShowSection: true,
	drawerSectionMaxLevel: 1,
	drawerMessageFontSize: 13,
	severityColorError: '',
	severityColorWarning: '',
	severityColorInfo: '',
	// 3. Consistency Check
	consistencyBracketMode: 'ignore',
	bracketPairs: DEFAULT_BRACKET_PAIRS,
	consistencyKanjiBoundary: true,
	// 4. Installed Rule Files
	disabledRuleFiles: [],
	// 5. Community Rules Catalog
	catalogUrl: '',
	// 6. Folder-Specific Defaults
	folderRuleSettings: [],
};

export class OfflineCustomLinterSettingTab extends PluginSettingTab {
	plugin: OfflineCustomLinterPlugin;
	private catalogItems: RuleCatalogItem[] = [];
	private isFetchingCatalog = false;
	private isAutoLoadingRules = false;
	private hasAttemptedInitialLoad = false;
	private isDirty = false;
	private saveDebounceTimer: number | null = null;
	private matcherDebounceTimer: number | null = null;
	private activeSuggests: FolderSuggest[] = [];

	constructor(app: App, plugin: OfflineCustomLinterPlugin) {
		super(app, plugin);
		this.plugin = plugin;
		this.containerEl.addClass('offline-custom-linter-settings');

		this.plugin.ruleManager.onRulesUpdated(() => {
			this.refresh();
		});
	}

	private scheduleSaveSettings(delayMs = 300): void {
		if (this.saveDebounceTimer !== null) {
			window.clearTimeout(this.saveDebounceTimer);
		}
		this.saveDebounceTimer = window.setTimeout(() => {
			this.saveDebounceTimer = null;
			void this.plugin.saveSettings();
		}, delayMs);
	}

	private scheduleRefreshConsistencyMatcher(delayMs = 400): void {
		if (this.matcherDebounceTimer !== null) {
			window.clearTimeout(this.matcherDebounceTimer);
		}
		this.matcherDebounceTimer = window.setTimeout(() => {
			this.matcherDebounceTimer = null;
			this.plugin.ruleManager.refreshConsistencyMatcher();
		}, delayMs);
	}

	private flushPendingDebounces(): void {
		if (this.saveDebounceTimer !== null) {
			window.clearTimeout(this.saveDebounceTimer);
			this.saveDebounceTimer = null;
			void this.plugin.saveSettings();
		}
		if (this.matcherDebounceTimer !== null) {
			window.clearTimeout(this.matcherDebounceTimer);
			this.matcherDebounceTimer = null;
			this.plugin.ruleManager.refreshConsistencyMatcher();
		}
	}

	private cleanupSuggests(): void {
		for (const suggest of this.activeSuggests) {
			suggest.close();
		}
		this.activeSuggests = [];
	}

	hide(): void {
		this.flushPendingDebounces();
		this.cleanupSuggests();
		super.hide();
	}

	private checkAndAutoLoadRules(): void {
		if (this.isAutoLoadingRules || this.hasAttemptedInitialLoad) return;
		this.hasAttemptedInitialLoad = true;
		if (this.plugin.ruleManager.getInstalledRuleFiles().length === 0) {
			this.isAutoLoadingRules = true;
			void this.plugin.ruleManager
				.loadRules()
				.then(() => {
					this.isAutoLoadingRules = false;
					if (this.plugin.ruleManager.getInstalledRuleFiles().length > 0) {
						this.refresh();
					}
				})
				.catch((err) => {
					this.isAutoLoadingRules = false;
					console.error('[OfflineCustomLinter] Failed to auto-load rules in settings tab:', err);
				});
		}
	}

	private showRuleDownloadError(name: string, error: unknown): void {
		if (error instanceof CatalogValidationError) {
			const reason = t(error.reasonKey, error.reasonParams);
			if (error.ruleId) {
				new Notice(
					t('NOTICE_RULE_DOWNLOAD_REJECTED_RULE', {
						name,
						ruleId: error.ruleId,
						reason,
					}),
					8000,
				);
				return;
			}
			new Notice(
				t('NOTICE_RULE_DOWNLOAD_REJECTED', {
					name,
					reason,
				}),
				8000,
			);
			return;
		}
		new Notice(t('NOTICE_RULE_DOWNLOAD_ERROR', { name }));
	}

	private renderRuleFileSetting(
		setting: Setting,
		item: InstalledRuleFileInfo,
		ruleName: string,
	): void {
		setting.settingEl.addClass('offline-custom-linter-rule-file-item');
		if (item.parseError) {
			setting.descEl.addClass('mod-warning');
		} else if (item.ruleFile) {
			const ruleFile = item.ruleFile;
			setting.addButton((btn) => {
				btn
					.setIcon('pencil')
					.setTooltip(t('BUTTON_EDIT'))
					.onClick(() => {
						new RuleFileModal(
							this.app,
							item.file,
							ruleFile,
							this.plugin.ruleManager,
						).open();
					});
				btn.buttonEl.addClass('offline-custom-linter-icon-btn');
			});
		}

		setting.addButton((btn) => {
			btn
				.setIcon('trash-2')
				.setTooltip(t('SETTINGS_BUTTON_DELETE_RULE_FILE'))
				.setWarning()
				.onClick(() => {
					new ConfirmModal(
						this.app,
						t('SETTINGS_CONFIRM_DELETE_RULE_FILE', {
							name: ruleName,
							path: item.file.path,
						}),
						() => {
							void this.plugin.ruleManager
								.deleteRuleFile(item.file)
								.then(() => {
									new Notice(
										t('SETTINGS_NOTICE_RULE_FILE_DELETED', { name: ruleName }),
									);
									this.refresh();
								})
								.catch((err) => {
									console.error('[OfflineCustomLinter] Failed to delete rule file:', err);
								});
						},
						t('SETTINGS_BUTTON_DELETE_RULE_FILE'),
					).open();
				});
			btn.buttonEl.addClass('offline-custom-linter-icon-btn');
		});

		if (!item.parseError) {
			setting.addToggle((toggle) =>
				toggle.setValue(item.enabled).onChange(async (enabled) => {
					await this.plugin.ruleManager.toggleRuleFile(item.file.path, enabled);
				}),
			);
		}
	}

	getSettingDefinitions(): Record<string, unknown>[] {
		this.isDirty = false;
		this.checkAndAutoLoadRules();
		const installed = this.plugin.ruleManager.getInstalledRuleFiles();
		const ruleItems: Record<string, unknown>[] = [];

		if (installed.length === 0) {
			ruleItems.push({
				name: t('SETTINGS_NO_RULES_FOUND'),
				desc: '',
			});
		} else {
			for (const item of installed) {
				const ruleName = item.ruleFile?.name ?? item.file.name;
				const ruleCount = item.ruleFile?.rules.length ?? 0;
				const desc = item.parseError
					? item.parseError
					: t('RULE_FILE_DESC', { name: item.file.path, count: ruleCount });

				ruleItems.push({
					name: ruleName,
					desc,
					render: (setting: Setting) => {
						this.renderRuleFileSetting(setting, item, ruleName);
					},
				});
			}
		}

		// Add rule file and reload buttons combined directly into the rules group
		ruleItems.push({
			name: '',
			desc: '',
			render: (setting: Setting) => {
				setting
					.addButton((btn) =>
						btn
							.setButtonText(t('SETTINGS_CREATE_RULE_FILE'))
							.setCta()
							.onClick(() => {
								new CreateRuleFileModal(
									this.app,
									this.plugin.ruleManager,
									() => {
										this.refresh();
									},
								).open();
							}),
					)
					.addButton((btn) =>
						btn.setButtonText(t('SETTINGS_RELOAD_RULES')).onClick(async () => {
							await this.plugin.ruleManager.loadRules();
							new Notice(t('SETTINGS_NOTICE_RULES_RELOADED'));
							this.refresh();
						}),
					);
			},
		});

		const catalogItemsList: Record<string, unknown>[] = [];
		catalogItemsList.push({
			name: t('SETTINGS_CATALOG_URL'),
			desc: t('SETTINGS_CATALOG_URL_DESC'),
			render: (setting: Setting) => {
				setting.settingEl.addClass('offline-custom-linter-catalog-url-setting');
				setting.addText((text) => {
					text.inputEl.addClass('offline-custom-linter-catalog-url-input');
					text
						.setPlaceholder(DEFAULT_CATALOG_URL)
						.setValue(this.plugin.settings.catalogUrl ?? '')
						.onChange((value) => {
							this.plugin.settings.catalogUrl = value.trim();
							this.scheduleSaveSettings();
						});
				});
			},
		});

		catalogItemsList.push({
			name: '',
			desc: '',
			render: (setting: Setting) => {
				setting.addButton((btn) => {
					btn
						.setButtonText(t('SETTINGS_FETCH_CATALOG'))
						.setCta()
						.setDisabled(this.isFetchingCatalog)
						.onClick(async () => {
							this.isFetchingCatalog = true;
							btn.setDisabled(true);
							try {
								this.catalogItems = await this.plugin.catalogManager.fetchCatalog();
								new Notice(t('SETTINGS_NOTICE_CATALOG_FETCH_SUCCESS'));
							} catch (err) {
								if (err instanceof CatalogValidationError) {
									if (err.code === 'INVALID_URL') {
										new Notice(t('SETTINGS_NOTICE_CATALOG_URL_INVALID'), 8000);
									} else {
										new Notice(
											t('SETTINGS_NOTICE_CATALOG_FETCH_REJECTED', {
												reason: t(err.reasonKey, err.reasonParams),
											}),
											8000,
										);
									}
								} else {
									new Notice(t('SETTINGS_NOTICE_CATALOG_FETCH_ERROR'));
								}
							} finally {
								this.isFetchingCatalog = false;
								this.refresh();
							}
						});
				});
			},
		});

		for (const catItem of this.catalogItems) {
			const statusInfo = this.plugin.catalogManager.getRuleStatus(catItem);
			const authorDesc = catItem.author
				? t('SETTINGS_CATALOG_META_AUTHOR', { author: catItem.author })
				: '';
			const versionDesc = t('SETTINGS_CATALOG_META_VERSION', { version: catItem.version });
			const metaText = [authorDesc, versionDesc].filter(Boolean).join(' • ');
			const fullDesc = metaText ? `${catItem.description} (${metaText})` : catItem.description;

			catalogItemsList.push({
				name: catItem.name,
				desc: fullDesc,
				render: (setting: Setting) => {
					if (statusInfo.status === 'not-installed') {
						setting.addButton((btn) =>
							btn
								.setButtonText(t('SETTINGS_BUTTON_DOWNLOAD_RULE'))
								.setCta()
								.onClick(async () => {
									btn.setDisabled(true);
									try {
										await this.plugin.catalogManager.downloadRule(catItem);
										new Notice(t('SETTINGS_NOTICE_RULE_DOWNLOADED', { name: catItem.name }));
										await this.plugin.ruleManager.loadRules();
									} catch (err) {
										this.showRuleDownloadError(catItem.name, err);
									} finally {
										this.refresh();
									}
								}),
						);
					} else if (statusInfo.status === 'update-available') {
						setting.addButton((btn) =>
							btn
								.setButtonText(t('SETTINGS_BUTTON_UPDATE_RULE'))
								.setCta()
								.onClick(async () => {
									btn.setDisabled(true);
									try {
										const remoteRuleFile = await this.plugin.catalogManager.fetchRuleFile(catItem);
										const installedMatch = this.plugin.catalogManager.findInstalledFile(catItem);

										if (installedMatch && installedMatch.ruleFile) {
											const diffResult = diffRuleFiles(installedMatch.ruleFile, remoteRuleFile);
											if (diffResult.totalDiffCount === 0) {
												const merged = mergeRuleFiles(
													installedMatch.ruleFile,
													remoteRuleFile,
													diffResult,
												);
												await this.plugin.ruleManager.saveRuleFile(installedMatch.file.name, merged);
												new Notice(t('SETTINGS_NOTICE_RULE_UPDATE_NO_DIFF'));
												this.refresh();
											} else {
												new RuleUpdateModal(
													this.app,
													catItem,
													installedMatch.file,
													installedMatch.ruleFile,
													remoteRuleFile,
													diffResult,
													this.plugin.ruleManager,
													() => {
														this.refresh();
													},
													() => {
														btn.setDisabled(false);
													},
												).open();
											}
										} else {
											await this.plugin.catalogManager.downloadRule(catItem);
											new Notice(t('SETTINGS_NOTICE_RULE_DOWNLOADED', { name: catItem.name }));
											this.refresh();
										}
									} catch (err) {
										this.showRuleDownloadError(catItem.name, err);
										btn.setDisabled(false);
									}
								}),
						);
					} else {
						setting.addButton((btn) =>
							btn.setButtonText(t('SETTINGS_BUTTON_RULE_UP_TO_DATE')).setDisabled(true),
						);
					}
				},
			});
		}

		const folderSettings = this.plugin.settings.folderRuleSettings ?? [];
		const folderItems: Record<string, unknown>[] = [];

		if (folderSettings.length === 0) {
			folderItems.push({
				name: t('SETTINGS_NO_FOLDER_RULES'),
				desc: '',
			});
		} else {
			for (const f of folderSettings) {
				const enabledCount = f.enabledRuleFiles?.length ?? 0;
				const disabledCount = f.disabledRuleFiles?.length ?? 0;
				let desc = t('SETTINGS_FOLDER_RULES_STATUS', {
					enabled: enabledCount,
					disabled: disabledCount,
				});
				if (f.liveLintScope) {
					const scopeLabel =
						f.liveLintScope === 'section'
							? t('OPTION_SCOPE_SECTION')
							: f.liveLintScope === 'parallel-section'
								? t('OPTION_SCOPE_PARALLEL_SECTION')
								: t('OPTION_SCOPE_ENTIRE');
					desc += ` • ${t('SETTINGS_LABEL_SCOPE')}: ${scopeLabel}`;
				}
				if (f.liveLintEnabled !== undefined) {
					const liveLabel = f.liveLintEnabled
						? t('LIVE_LINT_STATE_ENABLED')
						: t('LIVE_LINT_STATE_DISABLED');
					desc += ` • ${t('SETTINGS_LIVE_LINT')}: ${liveLabel}`;
				}

				folderItems.push({
					name: t('SETTINGS_FOLDER_RULE_NAME', { path: f.folderPath }),
					desc,
					render: (setting: Setting) => {
						setting.settingEl.addClass('offline-custom-linter-folder-rule-item');
						setting
							.addButton((btn) => {
								btn
									.setIcon('settings')
									.setTooltip(t('SETTINGS_BUTTON_CONFIGURE_FOLDER_RULES'))
									.onClick(() => {
										new FolderRulesModal(
											this.app,
											f.folderPath,
											this.plugin.ruleManager,
											() => this.refresh(),
										).open();
									});
								btn.buttonEl.addClass('offline-custom-linter-icon-btn');
							})
							.addButton((btn) => {
								btn
									.setIcon('trash-2')
									.setTooltip(t('SETTINGS_BUTTON_REMOVE_FOLDER'))
									.setWarning()
									.onClick(() => {
										new ConfirmModal(
											this.app,
											t('SETTINGS_CONFIRM_REMOVE_FOLDER', { path: f.folderPath }),
											() => {
												void this.plugin.ruleManager
													.removeFolderRuleSetting(f.folderPath)
													.then(() => {
														this.refresh();
													});
											},
											t('SETTINGS_BUTTON_REMOVE_FOLDER'),
										).open();
									});
								btn.buttonEl.addClass('offline-custom-linter-icon-btn');
							});
					},
				});
			}
		}

		folderItems.push({
			name: '',
			desc: '',
			render: (setting: Setting) => {
				setting.addButton((btn) =>
					btn
						.setButtonText(t('SETTINGS_ADD_FOLDER_RULE'))
						.setCta()
						.onClick(() => {
							new SelectFolderModal(this.app, (folderPath) => {
								new FolderRulesModal(
									this.app,
									folderPath,
									this.plugin.ruleManager,
									() => this.refresh(),
								).open();
							}).open();
						}),
				);
			},
		});

		return [
			{
				type: 'group',
				items: [
					{
						name: t('SETTINGS_RULES_FOLDER'),
						desc: t('SETTINGS_RULES_FOLDER_DESC'),
						render: (setting: Setting) => {
							setting.addText((text) => {
								text
									.setPlaceholder(DEFAULT_SETTINGS.rulesFolderPath)
									.setValue(this.plugin.settings.rulesFolderPath);

								const applyRulesFolder = async (folderPath: string) => {
									const trimmed = folderPath.trim() || DEFAULT_SETTINGS.rulesFolderPath;
									if (trimmed === this.plugin.settings.rulesFolderPath) return;
									this.plugin.settings.rulesFolderPath = trimmed;
									text.setValue(trimmed);
									await this.plugin.saveSettings();
									await this.plugin.ruleManager.ensureRulesFolder();
									await this.plugin.ruleManager.loadRules();
								};

								text.inputEl.addEventListener('blur', () => {
									void applyRulesFolder(text.inputEl.value);
								});

								text.inputEl.addEventListener('keydown', (e) => {
									if (e.key === 'Enter') {
										e.preventDefault();
										text.inputEl.blur();
									}
								});

								this.activeSuggests.push(
									new FolderSuggest(this.app, text.inputEl, (folderPath) => {
										void applyRulesFolder(folderPath);
									}),
								);
							});
						},
					},
					{
						name: t('SETTINGS_EXPORT_FOLDER'),
						desc: t('SETTINGS_EXPORT_FOLDER_DESC'),
						render: (setting: Setting) => {
							setting.addText((text) => {
								text
									.setPlaceholder(t('SETTINGS_EXPORT_FOLDER_PLACEHOLDER'))
									.setValue(this.plugin.settings.exportFolderPath ?? '');

								const applyExportFolder = async (folderPath: string) => {
									const trimmed = folderPath.trim();
									if (trimmed === (this.plugin.settings.exportFolderPath ?? '')) return;
									this.plugin.settings.exportFolderPath = trimmed;
									text.setValue(trimmed);
									await this.plugin.saveSettings();
								};

								text.inputEl.addEventListener('blur', () => {
									void applyExportFolder(text.inputEl.value);
								});

								text.inputEl.addEventListener('keydown', (e) => {
									if (e.key === 'Enter') {
										e.preventDefault();
										text.inputEl.blur();
									}
								});

								this.activeSuggests.push(
									new FolderSuggest(this.app, text.inputEl, (folderPath) => {
										void applyExportFolder(folderPath);
									}),
								);
							});
						},
					},
					{
						name: t('SETTINGS_LIVE_LINT_SCOPE'),
						desc: t('SETTINGS_LIVE_LINT_SCOPE_DESC'),
						visible: () => this.plugin.settings.liveLintEnabled,
						control: {
							type: 'dropdown',
							key: 'liveLintScope',
							options: {
								entire: t('OPTION_SCOPE_ENTIRE'),
								section: t('OPTION_SCOPE_SECTION'),
								'parallel-section': t('OPTION_SCOPE_PARALLEL_SECTION'),
							},
						},
					},
					{
						name: t('SETTINGS_IGNORE_FRONTMATTER'),
						desc: t('SETTINGS_IGNORE_FRONTMATTER_DESC'),
						control: {
							type: 'toggle',
							key: 'ignoreFrontmatter',
						},
					},
					{
						name: t('SETTINGS_LIVE_LINT'),
						desc: t('SETTINGS_LIVE_LINT_DESC'),
						control: {
							type: 'toggle',
							key: 'liveLintEnabled',
						},
					},
					{
						name: t('SETTINGS_DEBOUNCE'),
						desc: t('SETTINGS_DEBOUNCE_DESC'),
						visible: () => this.plugin.settings.liveLintEnabled,
						control: {
							type: 'number',
							key: 'debounceMs',
							defaultValue: 500,
							min: 100,
							step: 50,
						},
					},
				],
			},
			{
				type: 'group',
				heading: t('SETTINGS_HEADING_PROOFREADING_BAR'),
				items: [
					{
						name: t('SETTINGS_PROOFREADING_BAR_POSITION'),
						desc: t('SETTINGS_PROOFREADING_BAR_POSITION_DESC'),
						control: {
							type: 'dropdown',
							key: 'proofreadingBarPosition',
							options: {
								top: t('SETTINGS_OPTION_POSITION_TOP'),
								bottom: t('SETTINGS_OPTION_POSITION_BOTTOM'),
							},
						},
					},
					{
						name: t('SETTINGS_PROOFREADING_BAR_OFFSET_Y'),
						desc: t('SETTINGS_PROOFREADING_BAR_OFFSET_Y_DESC'),
						control: {
							type: 'slider',
							key: 'proofreadingBarOffsetY',
							min: 0,
							max: 300,
							step: 5,
						},
					},
					{
						name: t('SETTINGS_DRAWER_CONTEXT_CHARS'),
						desc: t('SETTINGS_DRAWER_CONTEXT_CHARS_DESC'),
						control: {
							type: 'slider',
							key: 'drawerContextChars',
							min: 0,
							max: 10,
							step: 1,
						},
					},
					{
						name: t('SETTINGS_DRAWER_HEIGHT'),
						desc: t('SETTINGS_DRAWER_HEIGHT_DESC'),
						control: {
							type: 'slider',
							key: 'drawerHeight',
							min: 80,
							max: 400,
							step: 10,
						},
					},
					{
						name: t('SETTINGS_DRAWER_SHOW_SECTION'),
						desc: t('SETTINGS_DRAWER_SHOW_SECTION_DESC'),
						control: {
							type: 'toggle',
							key: 'drawerShowSection',
						},
					},
					{
						name: t('SETTINGS_DRAWER_SECTION_MAX_LEVEL'),
						desc: t('SETTINGS_DRAWER_SECTION_MAX_LEVEL_DESC'),
						visible: () => this.plugin.settings.drawerShowSection ?? true,
						control: {
							type: 'dropdown',
							key: 'drawerSectionMaxLevel',
							options: {
								'1': 'H1',
								'2': 'H2 (H1-H2)',
								'3': 'H3 (H1-H3)',
								'4': 'H4 (H1-H4)',
								'5': 'H5 (H1-H5)',
								'6': 'H6 (H1-H6)',
							},
						},
					},
					{
						name: t('SETTINGS_DRAWER_MESSAGE_FONT_SIZE'),
						desc: t('SETTINGS_DRAWER_MESSAGE_FONT_SIZE_DESC'),
						render: (setting: Setting) => this.configureDrawerFontSizeSetting(setting),
					},
					{
						name: t('SETTINGS_SEVERITY_COLOR_ERROR'),
						desc: t('SETTINGS_SEVERITY_COLOR_ERROR_DESC'),
						render: (setting: Setting) =>
							this.configureSeverityColorSetting(
								setting,
								'severityColorError',
								'--ocl-default-severity-error-color',
								'#e93147',
							),
					},
					{
						name: t('SETTINGS_SEVERITY_COLOR_WARNING'),
						desc: t('SETTINGS_SEVERITY_COLOR_WARNING_DESC'),
						render: (setting: Setting) =>
							this.configureSeverityColorSetting(
								setting,
								'severityColorWarning',
								'--ocl-default-severity-warning-color',
								'#ec7500',
							),
					},
					{
						name: t('SETTINGS_SEVERITY_COLOR_INFO'),
						desc: t('SETTINGS_SEVERITY_COLOR_INFO_DESC'),
						render: (setting: Setting) =>
							this.configureSeverityColorSetting(
								setting,
								'severityColorInfo',
								'--ocl-default-severity-info-color',
								'#888888',
							),
					},
				],
			},
			{
				type: 'group',
				heading: t('SETTINGS_HEADING_CONSISTENCY'),
				items: [
					{
						name: t('SETTINGS_CONSISTENCY_BRACKET_MODE'),
						desc: t('SETTINGS_CONSISTENCY_BRACKET_MODE_DESC'),
						control: {
							type: 'dropdown',
							key: 'consistencyBracketMode',
							options: {
								ignore: t('SETTINGS_OPTION_BRACKET_MODE_IGNORE'),
								separate: t('SETTINGS_OPTION_BRACKET_MODE_SEPARATE'),
								exclude: t('SETTINGS_OPTION_BRACKET_MODE_EXCLUDE'),
							},
						},
					},
					{
						name: t('SETTINGS_BRACKET_PAIRS'),
						desc: t('SETTINGS_BRACKET_PAIRS_DESC'),
						visible: () => (this.plugin.settings.consistencyBracketMode ?? 'ignore') !== 'ignore',
						control: {
							type: 'text',
							key: 'bracketPairs',
							placeholder: DEFAULT_BRACKET_PAIRS,
						},
					},
					{
						name: t('SETTINGS_CONSISTENCY_KANJI_BOUNDARY'),
						desc: t('SETTINGS_CONSISTENCY_KANJI_BOUNDARY_DESC'),
						control: {
							type: 'toggle',
							key: 'consistencyKanjiBoundary',
						},
					},
				],
			},
			{
				type: 'group',
				heading: t('SETTINGS_HEADING_RULES'),
				items: ruleItems,
			},
			{
				type: 'group',
				heading: t('SETTINGS_HEADING_CATALOG'),
				items: catalogItemsList,
			},
			{
				type: 'group',
				heading: t('SETTINGS_HEADING_FOLDER_RULES'),
				items: folderItems,
			},
			{
				type: 'group',
				heading: t('SETTINGS_HEADING_SUPPORT'),
				items: [
					{
						name: t('SETTINGS_DONATE'),
						desc: t('SETTINGS_DONATE_DESC'),
						render: (setting: Setting) =>
							setting.addButton((button) =>
								button
									.setButtonText(t('SETTINGS_DONATE_BUTTON'))
									.setCta()
									.onClick(() => {
										const fundingUrl =
											(this.plugin.manifest as { fundingUrl?: string }).fundingUrl ||
											'https://buymeacoffee.com/quels';
										window.open(fundingUrl, '_blank');
									}),
							),
					},
				],
			},
		];
	}

	getControlValue(key: string): unknown {
		if (key === 'drawerSectionMaxLevel') {
			return String(this.plugin.settings.drawerSectionMaxLevel ?? 1);
		}
		if (key === 'catalogUrl') {
			return this.plugin.settings.catalogUrl ?? '';
		}
		return (this.plugin.settings as unknown as Record<string, unknown>)[key];
	}

	async setControlValue(key: string, value: unknown): Promise<void> {
		switch (key) {
			case 'rulesFolderPath':
				this.plugin.settings.rulesFolderPath = (value as string).trim();
				await this.plugin.saveSettings();
				await this.plugin.ruleManager.ensureRulesFolder();
				await this.plugin.ruleManager.loadRules();
				this.refresh();
				break;
			case 'exportFolderPath':
				this.plugin.settings.exportFolderPath = (value as string).trim();
				await this.plugin.saveSettings();
				break;
			case 'liveLintScope':
				this.plugin.settings.liveLintScope = value as LiveLintScope;
				await this.plugin.saveSettings();
				this.plugin.linterManager?.reconfigureAll(
					this.plugin.app,
					this.plugin.settings.liveLintEnabled,
				);
				break;
			case 'ignoreFrontmatter':
				this.plugin.settings.ignoreFrontmatter = value as boolean;
				await this.plugin.saveSettings();
				globalScanCache.bumpRulesRevision();
				this.plugin.linterManager?.clearDocumentStates();
				this.plugin.linterManager?.reconfigureAll(
					this.plugin.app,
					this.plugin.settings.liveLintEnabled,
				);
				break;
			case 'liveLintEnabled':
				this.plugin.settings.liveLintEnabled = value as boolean;
				await this.plugin.saveSettings();
				this.plugin.toggleLiveLint(value as boolean);
				this.refresh();
				break;
			case 'debounceMs': {
				const num = typeof value === 'number' ? value : parseInt(value as string, 10);
				if (!isNaN(num) && num >= 100) {
					this.plugin.settings.debounceMs = num;
					this.scheduleSaveSettings();
				}
				break;
			}
			case 'proofreadingBarPosition':
				this.plugin.settings.proofreadingBarPosition = value as ProofreadingBarPosition;
				await this.plugin.saveSettings();
				this.plugin.proofreadingManager?.updatePosition(value as ProofreadingBarPosition);
				this.plugin.linterManager?.reconfigureAll(
					this.plugin.app,
					this.plugin.settings.liveLintEnabled,
				);
				break;
			case 'proofreadingBarOffsetY':
				this.plugin.settings.proofreadingBarOffsetY = value as number;
				this.scheduleSaveSettings();
				this.plugin.proofreadingManager?.updateLayoutAll();
				break;
			case 'drawerContextChars':
				this.plugin.settings.drawerContextChars = value as number;
				this.scheduleSaveSettings();
				this.plugin.proofreadingManager?.refreshDrawerAll();
				break;
			case 'drawerHeight':
				this.plugin.settings.drawerHeight = value as number;
				this.scheduleSaveSettings();
				this.plugin.proofreadingManager?.updateDrawerHeightAll();
				break;
			case 'drawerShowSection':
				this.plugin.settings.drawerShowSection = value as boolean;
				await this.plugin.saveSettings();
				this.plugin.proofreadingManager?.refreshDrawerAll();
				this.refresh();
				break;
			case 'drawerSectionMaxLevel':
				this.plugin.settings.drawerSectionMaxLevel =
					typeof value === 'number' ? value : parseInt(value as string, 10);
				await this.plugin.saveSettings();
				this.plugin.proofreadingManager?.refreshDrawerAll();
				break;
			case 'drawerMessageFontSize':
				this.plugin.settings.drawerMessageFontSize = value as number;
				this.scheduleSaveSettings();
				this.plugin.proofreadingManager?.updateDrawerStyleAll();
				break;
			case 'consistencyBracketMode':
				this.plugin.settings.consistencyBracketMode = value as ConsistencyBracketMode;
				await this.plugin.saveSettings();
				this.plugin.ruleManager.refreshConsistencyMatcher();
				this.refresh();
				break;
			case 'bracketPairs':
				this.plugin.settings.bracketPairs = (value as string).slice(
					0,
					MAX_BRACKET_PAIRS_INPUT_LENGTH,
				);
				this.scheduleSaveSettings();
				this.scheduleRefreshConsistencyMatcher();
				break;
			case 'consistencyKanjiBoundary':
				this.plugin.settings.consistencyKanjiBoundary = value as boolean;
				await this.plugin.saveSettings();
				this.plugin.ruleManager.refreshConsistencyMatcher();
				break;
			case 'catalogUrl':
				this.plugin.settings.catalogUrl = (value as string).trim();
				this.scheduleSaveSettings();
				break;
			default:
				return;
		}
		this.updateDisabledSettingItems();
	}

	updateDisabledSettingItems(): void {
		this.containerEl.querySelectorAll<HTMLElement>('.setting-item').forEach((itemEl) => {
			const hasDisabled = Boolean(
				itemEl.querySelector(
					'.setting-item-control .is-disabled, .setting-item-control [disabled], .setting-item-control input:disabled',
				),
			);
			itemEl.classList.toggle('is-disabled', hasDisabled);
		});
	}

	update(): void {
		const superTab = PluginSettingTab.prototype as unknown as { update?: () => void };
		if (typeof superTab.update === 'function') {
			superTab.update.call(this);
		}
		this.updateDisabledSettingItems();
		window.setTimeout(() => this.updateDisabledSettingItems(), 0);
	}

	renderTab(): void {
		const protoRenderTab = (PluginSettingTab.prototype as unknown as { renderTab?: () => void })
			.renderTab;
		if (typeof protoRenderTab === 'function') {
			protoRenderTab.call(this);
		}
		if (this.isDirty) {
			this.isDirty = false;
			const protoUpdate = (PluginSettingTab.prototype as unknown as { update?: () => void }).update;
			if (typeof protoUpdate === 'function') {
				protoUpdate.call(this);
			}
		}
		this.updateDisabledSettingItems();
		window.setTimeout(() => this.updateDisabledSettingItems(), 0);
	}

	refresh(): void {
		if (!this.containerEl.isConnected) {
			this.isDirty = true;
			return;
		}
		this.isDirty = false;
		const protoUpdate = (PluginSettingTab.prototype as unknown as { update?: () => void }).update;
		if (typeof protoUpdate === 'function') {
			protoUpdate.call(this);
			this.updateDisabledSettingItems();
			window.setTimeout(() => this.updateDisabledSettingItems(), 0);
		} else {
			this.display();
		}
	}

	/**
	 * Fallback renderer for Obsidian versions prior to v1.13 (which do not support getSettingDefinitions).
	 * Renders the exact same definitions returned by getSettingDefinitions() to keep a single source of truth.
	 */
	display(): void {
		this.cleanupSuggests();
		const { containerEl } = this;
		containerEl.empty();
		containerEl.addClass('offline-custom-linter-settings');

		interface DeclarativeControl {
			type: 'dropdown' | 'toggle' | 'slider' | 'number' | 'text';
			key: string;
			options?: Record<string, string>;
			min?: number;
			max?: number;
			step?: number;
			placeholder?: string;
			defaultValue?: number;
		}

		interface DeclarativeItem {
			name?: string;
			desc?: string;
			visible?: () => boolean;
			render?: (setting: Setting) => void;
			control?: DeclarativeControl;
		}

		interface DeclarativeGroup {
			type?: string;
			heading?: string;
			items?: DeclarativeItem[];
		}

		const groups = this.getSettingDefinitions() as unknown as DeclarativeGroup[];
		for (const group of groups) {
			const groupEl = containerEl.createDiv('offline-custom-linter-setting-group');
			if (group.heading) {
				new Setting(groupEl).setName(group.heading).setHeading();
			}

			for (const item of group.items ?? []) {
				if (typeof item.visible === 'function' && !item.visible()) {
					continue;
				}
				const setting = new Setting(groupEl);
				if (item.name) {
					setting.setName(item.name);
				}
				if (item.desc) {
					setting.setDesc(item.desc);
				}

				if (typeof item.render === 'function') {
					item.render(setting);
				} else if (item.control) {
					const ctrl = item.control;
					const currentVal = this.getControlValue(ctrl.key);
					const toText = (v: unknown, fallback = ''): string =>
						typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean'
							? String(v)
							: fallback;
					if (ctrl.type === 'dropdown' && ctrl.options) {
						setting.addDropdown((dd) => {
							for (const [optKey, optLabel] of Object.entries(ctrl.options!)) {
								dd.addOption(optKey, optLabel);
							}
							dd.setValue(toText(currentVal)).onChange((val) => {
								void this.setControlValue(ctrl.key, val);
							});
						});
					} else if (ctrl.type === 'toggle') {
						setting.addToggle((toggle) => {
							toggle.setValue(Boolean(currentVal)).onChange((val) => {
								void this.setControlValue(ctrl.key, val);
							});
						});
					} else if (ctrl.type === 'slider') {
						setting.addSlider((slider) => {
							slider
								.setLimits(ctrl.min ?? 0, ctrl.max ?? 100, ctrl.step ?? 1)
								.setValue(typeof currentVal === 'number' ? currentVal : (ctrl.min ?? 0))
								.setDynamicTooltip()
								.onChange((val) => {
									void this.setControlValue(ctrl.key, val);
								});
						});
					} else if (ctrl.type === 'number') {
						setting.addText((text) => {
							text.inputEl.type = 'number';
							if (ctrl.min !== undefined) text.inputEl.min = String(ctrl.min);
							if (ctrl.max !== undefined) text.inputEl.max = String(ctrl.max);
							if (ctrl.step !== undefined) text.inputEl.step = String(ctrl.step);
							const defaultStr = ctrl.defaultValue !== undefined ? String(ctrl.defaultValue) : '';
							text
								.setPlaceholder(defaultStr)
								.setValue(toText(currentVal, defaultStr))
								.onChange((val) => {
									void this.setControlValue(ctrl.key, val);
								});
						});
					} else if (ctrl.type === 'text') {
						setting.addText((text) => {
							if (ctrl.placeholder) text.setPlaceholder(ctrl.placeholder);
							text.setValue(toText(currentVal)).onChange((val) => {
								void this.setControlValue(ctrl.key, val);
							});
						});
					}
				}
			}
		}

		this.updateDisabledSettingItems();
	}

	private resolveThemeColorToHex(cssVar: string, fallbackHex: string): string {
		const raw = resolveThemeCssVarColor(activeDocument, cssVar);
		if (/^#[0-9a-fA-F]{6}$/.test(raw)) {
			return raw;
		}
		if (/^#[0-9a-fA-F]{3}$/.test(raw)) {
			const r = raw[1];
			const g = raw[2];
			const b = raw[3];
			return `#${r}${r}${g}${g}${b}${b}`;
		}
		const rgbMatch = raw.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
		if (rgbMatch && rgbMatch[1] && rgbMatch[2] && rgbMatch[3]) {
			const toHex = (n: string) =>
				Math.max(0, Math.min(255, parseInt(n, 10)))
					.toString(16)
					.padStart(2, '0');
			return `#${toHex(rgbMatch[1])}${toHex(rgbMatch[2])}${toHex(rgbMatch[3])}`;
		}
		return fallbackHex;
	}

	private configureDrawerFontSizeSetting(setting: Setting): void {
		let sliderRef: { setValue: (v: number) => void } | null = null;
		let isResetting = false;

		setting.settingEl.addClass('offline-custom-linter-resettable-setting');
		setting
			.addSlider((slider) => {
				sliderRef = slider;
				slider
					.setLimits(10, 20, 1)
					.setValue(this.plugin.settings.drawerMessageFontSize ?? DEFAULT_SETTINGS.drawerMessageFontSize)
					.setDynamicTooltip()
					.onChange((value) => {
						if (isResetting) return;
						this.plugin.settings.drawerMessageFontSize = value;
						this.scheduleSaveSettings();
						this.plugin.proofreadingManager?.updateDrawerStyleAll();
					});
			})
			.addButton((btn) => {
				btn
					.setIcon('rotate-ccw')
					.setTooltip(t('SETTINGS_BUTTON_RESET_DEFAULT'))
					.onClick(async () => {
						isResetting = true;
						try {
							sliderRef?.setValue(DEFAULT_SETTINGS.drawerMessageFontSize);
						} finally {
							isResetting = false;
						}
						this.plugin.settings.drawerMessageFontSize = DEFAULT_SETTINGS.drawerMessageFontSize;
						await this.plugin.saveSettings();
						this.plugin.proofreadingManager?.updateDrawerStyleAll();
					});
				btn.buttonEl.addClass('offline-custom-linter-icon-btn');
			});
	}

	private configureSeverityColorSetting(
		setting: Setting,
		key: 'severityColorError' | 'severityColorWarning' | 'severityColorInfo',
		cssVar: string,
		fallbackHex: string,
	): void {
		const saved = this.plugin.settings[key]?.trim() ?? '';
		const initialHex = saved || this.resolveThemeColorToHex(cssVar, fallbackHex);
		let colorPickerRef: { setValue: (v: string) => void } | null = null;
		let isResetting = false;

		setting.settingEl.addClass('offline-custom-linter-resettable-setting');
		setting
			.addColorPicker((cp) => {
				colorPickerRef = cp;
				cp.setValue(initialHex).onChange((value) => {
					if (isResetting) return;
					this.plugin.settings[key] = value;
					this.scheduleSaveSettings();
					this.plugin.applyAppearanceSettings();
				});
			})
			.addButton((btn) => {
				btn
					.setIcon('rotate-ccw')
					.setTooltip(t('SETTINGS_BUTTON_RESET_DEFAULT'))
					.onClick(async () => {
						isResetting = true;
						try {
							colorPickerRef?.setValue(this.resolveThemeColorToHex(cssVar, fallbackHex));
						} finally {
							isResetting = false;
						}
						this.plugin.settings[key] = '';
						await this.plugin.saveSettings();
						this.plugin.applyAppearanceSettings();
					});
				btn.buttonEl.addClass('offline-custom-linter-icon-btn');
			});
	}
}
