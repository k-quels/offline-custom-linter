import { App, Modal, Notice, Setting, TFile, setIcon } from 'obsidian';
import { RuleManager } from '../rules/ruleManager';
import { LiveLintScope } from '../rules/types';
import { RuleFileModal } from './RuleFileModal';
import { CreateRuleFileModal } from './CreateRuleFileModal';
import { t } from '../lang/helpers';

export class NoteRulesModal extends Modal {
	private file: TFile;
	private ruleManager: RuleManager;
	private onRulesChanged?: () => void;

	constructor(
		app: App,
		file: TFile,
		ruleManager: RuleManager,
		onRulesChanged?: () => void,
	) {
		super(app);
		this.file = file;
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
		contentEl.addClass('offline-custom-linter-note-rules-modal');

		contentEl.createEl('h2', {
			text: t('NOTE_RULES_TITLE', { name: this.file.basename }),
		});

		contentEl.createEl('p', {
			cls: 'offline-custom-linter-modal-desc',
			text: t('NOTE_RULES_DESC'),
		});

		// Live Lint & Scope configuration for Note
		const effectiveLiveInfo = this.ruleManager.getEffectiveLiveLintingForFile(this.file);
		const explicitLiveInfo = this.ruleManager.getNoteLiveLintState(this.file);
		const effectiveScopeInfo = this.ruleManager.getEffectiveScopeForFile(this.file);
		const explicitScopeInfo = this.ruleManager.getNoteScopeState(this.file);

		let liveSourceLabel = '';
		if (effectiveLiveInfo.source === 'frontmatter') {
			liveSourceLabel = t('NOTE_RULES_SOURCE_FRONTMATTER');
		} else if (effectiveLiveInfo.source === 'folder') {
			liveSourceLabel = t('NOTE_RULES_SOURCE_FOLDER', {
				path: effectiveLiveInfo.sourceDetail ?? '',
			});
		} else {
			liveSourceLabel = t('NOTE_RULES_SOURCE_GLOBAL');
		}

		const liveStateLabel = effectiveLiveInfo.enabled
			? t('LIVE_LINT_STATE_ENABLED')
			: t('LIVE_LINT_STATE_DISABLED');

		const liveStateDesc =
			explicitLiveInfo.liveLint !== 'inherited'
				? t('NOTE_RULES_LIVE_LINT_DESC_OVERRIDDEN', {
						state: explicitLiveInfo.liveLint
							? t('LIVE_LINT_STATE_ENABLED')
							: t('LIVE_LINT_STATE_DISABLED'),
					})
				: t('NOTE_RULES_LIVE_LINT_DESC_INHERITED', {
						source: liveSourceLabel,
						state: liveStateLabel,
					});

		const scopeContainer = contentEl.createDiv({
			cls: 'offline-custom-linter-scope-container',
		});

		const liveSetting = new Setting(scopeContainer)
			.setName(t('SETTINGS_LIVE_LINT'))
			.setDesc(liveStateDesc);

		if (explicitLiveInfo.liveLint !== 'inherited') {
			liveSetting.addButton((btn) => {
				btn
					.setIcon('rotate-ccw')
					.setTooltip(t('NOTE_RULES_BUTTON_RESET_INHERITED'))
					.onClick(async () => {
						await this.ruleManager.setNoteLiveLintState(this.file, 'inherited');
						new Notice(t('NOTE_RULES_NOTICE_UPDATED'));
						this.onRulesChanged?.();
						this.render();
					});
				btn.buttonEl.addClass('offline-custom-linter-icon-btn');
			});
		}

		liveSetting.addDropdown((dropdown) => {
			const currentVal =
				explicitLiveInfo.liveLint === true
					? 'enabled'
					: explicitLiveInfo.liveLint === false
						? 'disabled'
						: 'inherited';
			dropdown
				.addOption('inherited', t('OPTION_RULE_INHERITED'))
				.addOption('enabled', t('OPTION_LIVE_LINT_ENABLED'))
				.addOption('disabled', t('OPTION_LIVE_LINT_DISABLED'))
				.setValue(currentVal)
				.onChange(async (val) => {
					const state =
						val === 'enabled' ? true : val === 'disabled' ? false : 'inherited';
					await this.ruleManager.setNoteLiveLintState(this.file, state);
					new Notice(t('NOTE_RULES_NOTICE_UPDATED'));
					this.onRulesChanged?.();
					this.render();
				});
		});

		let sourceLabel = '';
		if (effectiveScopeInfo.source === 'frontmatter') {
			sourceLabel = t('NOTE_RULES_SOURCE_FRONTMATTER');
		} else if (effectiveScopeInfo.source === 'folder') {
			sourceLabel = t('NOTE_RULES_SOURCE_FOLDER', {
				path: effectiveScopeInfo.sourceDetail ?? '',
			});
		} else {
			sourceLabel = t('NOTE_RULES_SOURCE_GLOBAL');
		}

		const scopeDescMap: Record<LiveLintScope, string> = {
			entire: t('NOTE_RULES_SCOPE_DESC_ENTIRE'),
			section: t('NOTE_RULES_SCOPE_DESC_SECTION'),
			'parallel-section': t('NOTE_RULES_SCOPE_DESC_PARALLEL_SECTION'),
		};

		const scopeStateDesc =
			explicitScopeInfo.scope !== 'inherited'
				? scopeDescMap[explicitScopeInfo.scope]
				: t('NOTE_RULES_SCOPE_DESC_INHERITED', {
						source: sourceLabel,
						desc: scopeDescMap[effectiveScopeInfo.scope],
					});

		const scopeSetting = new Setting(scopeContainer)
			.setName(t('SETTINGS_LIVE_LINT_SCOPE'))
			.setDesc(scopeStateDesc);

		if (explicitScopeInfo.scope !== 'inherited') {
			scopeSetting.addButton((btn) => {
				btn
					.setIcon('rotate-ccw')
					.setTooltip(t('NOTE_RULES_BUTTON_RESET_INHERITED'))
					.onClick(async () => {
						await this.ruleManager.setNoteScopeState(this.file, 'inherited');
						new Notice(t('NOTE_RULES_NOTICE_UPDATED'));
						this.onRulesChanged?.();
						this.render();
					});
				btn.buttonEl.addClass('offline-custom-linter-icon-btn');
			});
		}

		scopeSetting.addDropdown((dropdown) => {
			dropdown
				.addOption('inherited', t('OPTION_RULE_INHERITED'))
				.addOption('entire', t('OPTION_SCOPE_ENTIRE'))
				.addOption('section', t('OPTION_SCOPE_SECTION'))
				.addOption('parallel-section', t('OPTION_SCOPE_PARALLEL_SECTION'))
				.setValue(explicitScopeInfo.scope)
				.onChange(async (val) => {
					await this.ruleManager.setNoteScopeState(
						this.file,
						val as LiveLintScope | 'inherited',
					);
					new Notice(t('NOTE_RULES_NOTICE_UPDATED'));
					this.onRulesChanged?.();
					this.render();
				});
		});

		const currentStartLine = this.ruleManager.getNoteStartLine(this.file);
		const startLineDesc =
			currentStartLine > 0
				? t('NOTE_RULES_START_LINE_DESC_ACTIVE', { line: currentStartLine })
				: t('NOTE_RULES_START_LINE_DESC');

		const startLineSetting = new Setting(scopeContainer)
			.setName(t('NOTE_RULES_START_LINE'))
			.setDesc(startLineDesc);

		if (currentStartLine > 0) {
			startLineSetting.addButton((btn) => {
				btn
					.setIcon('rotate-ccw')
					.setTooltip(t('NOTE_RULES_BUTTON_RESET_DEFAULT'))
					.onClick(async () => {
						await this.ruleManager.setNoteStartLine(this.file, 0);
						new Notice(t('NOTE_RULES_NOTICE_UPDATED'));
						this.onRulesChanged?.();
						this.render();
					});
				btn.buttonEl.addClass('offline-custom-linter-icon-btn');
			});
		}

		startLineSetting.addText((text) => {
			text.inputEl.type = 'number';
			text.inputEl.min = '0';
			text.inputEl.step = '1';
			text.inputEl.addClass('offline-custom-linter-start-line-input');
			text.setPlaceholder('0').setValue(String(currentStartLine));

			const commitStartLine = async () => {
				const raw = text.getValue().trim();
				const parsed = raw === '' ? 0 : Number(raw);
				const normalized =
					Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 0;
				if (normalized === currentStartLine) {
					text.setValue(String(currentStartLine));
					return;
				}
				await this.ruleManager.setNoteStartLine(this.file, normalized);
				new Notice(t('NOTE_RULES_NOTICE_UPDATED'));
				this.onRulesChanged?.();
				this.render();
			};

			text.inputEl.addEventListener('blur', () => {
				void commitStartLine();
			});
			text.inputEl.addEventListener('keydown', (e: KeyboardEvent) => {
				if (e.key === 'Enter') {
					e.preventDefault();
					void commitStartLine();
				}
			});
		});

		contentEl.createEl('h3', {
			text: t('NOTE_RULES_HEADING_RULES'),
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
		} else {

			for (const info of installed) {
				const ruleName = info.ruleFile?.name ?? info.file.name;
				const ruleCount = info.ruleFile?.rules.length ?? 0;
				const activeState = this.ruleManager.isRuleFileActiveForFile(info, this.file);
				const explicitNoteState = this.ruleManager.getNoteRuleFileState(
					this.file,
					info.file.name,
				);

				const desc = info.parseError
					? info.parseError
					: `${info.file.name} (${ruleCount})`;

				const setting = new Setting(listContainer)
					.setName(ruleName)
					.setDesc(desc);

				if (info.parseError) {
					setting.descEl.addClass('mod-warning');
					continue;
				}

				if (info.ruleFile) {
					setting.addButton((btn) => {
						btn
							.setIcon('pencil')
							.setTooltip(t('BUTTON_EDIT'))
							.onClick(() => {
								if (info.ruleFile) {
									new RuleFileModal(
										this.app,
										info.file,
										info.ruleFile,
										this.ruleManager,
										() => {
											this.onRulesChanged?.();
											this.render();
										},
										this.file,
									).open();
								}
							});
						btn.buttonEl.addClass('offline-custom-linter-icon-btn');
					});
				}

				if (explicitNoteState !== 'inherited') {
					setting.addButton((btn) => {
						btn
							.setIcon('rotate-ccw')
							.setTooltip(t('NOTE_RULES_BUTTON_RESET_INHERITED'))
							.onClick(async () => {
								await this.ruleManager.setNoteRuleFileState(
									this.file,
									info.file.name,
									'inherited',
								);
								new Notice(t('NOTE_RULES_NOTICE_UPDATED'));
								this.onRulesChanged?.();
								this.render();
							});
						btn.buttonEl.addClass('offline-custom-linter-icon-btn');
					});
				}

				setting.addToggle((toggle) =>
					toggle
						.setValue(activeState.enabled)
						.onChange(async (newEnabled) => {
							await this.ruleManager.setNoteRuleFileState(
								this.file,
								info.file.name,
								newEnabled ? 'enabled' : 'disabled',
							);
							new Notice(t('NOTE_RULES_NOTICE_UPDATED'));
							this.onRulesChanged?.();
							this.render();
						}),
				);
			}
		}

		const footerEl = contentEl.createDiv({
			cls: 'offline-custom-linter-modal-footer',
		});

		const createBtn = footerEl.createEl('button', {
			cls: 'offline-custom-linter-btn-secondary',
			type: 'button',
		});
		setIcon(createBtn.createSpan({ cls: 'offline-custom-linter-btn-icon' }), 'plus');
		createBtn.createSpan({ text: t('SETTINGS_CREATE_RULE_FILE') });
		createBtn.addEventListener('click', () => {
			new CreateRuleFileModal(
				this.app,
				this.ruleManager,
				() => {
					this.onRulesChanged?.();
					this.render();
				},
			).open();
		});
	}

	onClose(): void {
		const { contentEl } = this;
		contentEl.empty();
	}
}
