import { App, Modal, Setting, TextComponent, TFile, setTooltip } from 'obsidian';
import { ConsistencyRule, RegexRule, Rule, RuleFile, RuleSeverity, RuleType, TextRule } from '../rules/types';
import { compileRule } from '../linter/scanner';
import { RuleManager } from '../rules/ruleManager';
import { t } from '../lang/helpers';

interface RuleEditState {
	id: string;
	type: RuleType;
	pattern?: string;
	groupText?: string;
	excludePhrasesText?: string;
	flags?: string;
	caseSensitive?: boolean;
	message: string;
	severity: RuleSeverity;
	expected?: string;
	disabled?: boolean;
	disabledInNote?: boolean;
}

export class RuleEditModal extends Modal {
	private state: RuleEditState;
	private isNew: boolean;
	private initialRuleId?: string;
	private onSave: (rule: Rule) => Promise<void>;
	private ruleManager?: RuleManager;
	private noteFile?: TFile | null;
	private errorEl!: HTMLElement;
	private dynamicContainer!: HTMLElement;
	private idComponent?: TextComponent;
	private messageComponent?: TextComponent;
	private messageDropdownContainer?: HTMLElement;
	private expectedSetting?: Setting;
	private currentRuleFile?: RuleFile;
	private ruleTFile?: TFile;
	private onNavigateToRuleFile?: () => void;
	private hasAttemptedSave = false;

	constructor(
		app: App,
		existingRule: Rule | null,
		onSave: (rule: Rule) => Promise<void>,
		ruleManager?: RuleManager,
		noteFile?: TFile | null,
		currentRuleFile?: RuleFile,
		ruleTFile?: TFile,
		onNavigateToRuleFile?: () => void,
	) {
		super(app);
		this.isNew = !existingRule;
		this.initialRuleId = existingRule?.id;
		this.ruleManager = ruleManager;
		this.noteFile = noteFile;
		this.currentRuleFile = currentRuleFile;
		this.ruleTFile = ruleTFile;
		this.onNavigateToRuleFile = onNavigateToRuleFile;

		// Resolve missing rule file or TFile if ruleManager is available
		if ((!this.ruleTFile || !this.currentRuleFile) && this.ruleManager) {
			const files = this.ruleManager.getInstalledRuleFiles();
			if (this.currentRuleFile && !this.ruleTFile) {
				const match = files.find((f) => f.ruleFile === this.currentRuleFile);
				if (match) {
					this.ruleTFile = match.file;
				}
			} else if (this.ruleTFile && !this.currentRuleFile) {
				const match = files.find((f) => f.file === this.ruleTFile);
				if (match && match.ruleFile) {
					this.currentRuleFile = match.ruleFile;
				}
			} else if (existingRule) {
				for (const info of files) {
					if (info.ruleFile && info.ruleFile.rules.some((r) => r.id === existingRule.id)) {
						this.ruleTFile = info.file;
						this.currentRuleFile = info.ruleFile;
						break;
					}
				}
			}
		}

		const disabledInNote =
			existingRule && noteFile && ruleManager
				? ruleManager.isRuleDisabledForNote(noteFile, existingRule.id)
				: false;

		if (existingRule) {
			if (existingRule.type === 'consistency') {
				this.state = {
					id: existingRule.id,
					type: 'consistency',
					groupText: existingRule.group.join(', '),
					excludePhrasesText: existingRule.excludePhrases?.join(', ') ?? '',
					message: existingRule.message,
					severity: existingRule.severity,
					disabled: existingRule.disabled,
					disabledInNote,
				};
			} else if (existingRule.type === 'regex') {
				this.state = {
					id: existingRule.id,
					type: 'regex',
					pattern: existingRule.pattern,
					flags: existingRule.flags,
					message: existingRule.message,
					severity: existingRule.severity,
					expected: existingRule.expected,
					disabled: existingRule.disabled,
					disabledInNote,
				};
			} else {
				this.state = {
					id: existingRule.id,
					type: 'text',
					pattern: existingRule.pattern,
					caseSensitive: existingRule.caseSensitive ?? true,
					message: existingRule.message,
					severity: existingRule.severity,
					expected: existingRule.expected,
					disabled: existingRule.disabled,
					disabledInNote,
				};
			}
		} else {
			this.state = {
				id: 'consistency-',
				type: 'consistency',
				pattern: '',
				message: t('PRESET_MSG_CONSISTENCY'),
				severity: 'info',
				caseSensitive: true,
				disabledInNote: false,
			};
		}
		this.onSave = onSave;
	}

	onOpen(): void {
		this.modalEl.addClass('offline-custom-linter-dialog-modal');
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass('offline-custom-linter-modal');
		contentEl.addClass('offline-custom-linter-rule-edit-modal');

		const titleEl = contentEl.createEl('h2', {
			cls: 'offline-custom-linter-rule-edit-title',
		});
		titleEl.createSpan({
			text: this.isNew
				? t('RULE_EDIT_TITLE_NEW')
				: t('RULE_EDIT_TITLE_EDIT'),
		});

		const ruleFileName = this.ruleTFile?.name ?? this.currentRuleFile?.name;
		if (ruleFileName) {
			const containerSpan = titleEl.createSpan({
				cls: 'offline-custom-linter-title-rule-file-container',
			});
			containerSpan.createSpan({ text: ' (' });
			const linkEl = containerSpan.createEl('a', {
				text: ruleFileName,
				cls: 'offline-custom-linter-title-rule-file-link',
				href: '#',
			});
			const tooltipText = t('RULE_EDIT_TOOLTIP_OPEN_RULE_FILE');
			setTooltip(linkEl, tooltipText);
			linkEl.setAttribute('aria-label', tooltipText);
			linkEl.addEventListener('click', (e) => {
				e.preventDefault();
				this.close();
				if (this.onNavigateToRuleFile) {
					this.onNavigateToRuleFile();
				}
			});
			containerSpan.createSpan({ text: ')' });
		}

		this.errorEl = contentEl.createDiv({
			cls: 'offline-custom-linter-error-message mod-warning',
		});
		this.errorEl.hide();

		const formContainer = contentEl.createDiv({
			cls: 'offline-custom-linter-form-container',
		});

		// Rule Type (consistency / text / regex)
		const typeSetting = new Setting(formContainer)
			.setName(t('RULE_EDIT_FIELD_TYPE'))
			.addDropdown((dropdown) =>
				dropdown
					.addOption('consistency', t('RULE_EDIT_FIELD_TYPE_CONSISTENCY'))
					.addOption('text', t('RULE_EDIT_FIELD_TYPE_TEXT'))
					.addOption('regex', t('RULE_EDIT_FIELD_TYPE_REGEX'))
					.setValue(this.state.type)
					.onChange((val) => {
						const oldType = this.state.type;
						const newType = val as RuleType;
						this.state.type = newType;
						this.renderConditionalFields();
						this.onTypeChanged(oldType, newType);
						this.validate();
					}),
			);
		typeSetting.settingEl.addClass(
			'mod-toggle',
			'offline-custom-linter-inline-setting',
			'offline-custom-linter-type-setting',
		);

		// Dynamic container for Pattern or Consistency Group fields
		this.dynamicContainer = formContainer.createDiv({
			cls: 'offline-custom-linter-dynamic-container',
		});
		this.renderConditionalFields();

		// Rule ID
		new Setting(formContainer)
			.setName(t('RULE_EDIT_FIELD_ID'))
			.setDesc(t('RULE_EDIT_FIELD_ID_DESC'))
			.addText((text) => {
				this.idComponent = text;
				text.setValue(this.state.id).onChange((val) => {
					this.state.id = val.trim();
					this.validate();
				});
			});

		// Expected replacement
		this.expectedSetting = new Setting(formContainer)
			.setName(t('RULE_EDIT_FIELD_EXPECTED'))
			.setDesc(t('RULE_EDIT_FIELD_EXPECTED_DESC'))
			.addText((text) =>
				text
					.setValue(this.state.expected ?? '')
					.onChange((val) => {
						this.state.expected = val.trim().length > 0 ? val.trim() : undefined;
					}),
			);
		this.updateExpectedVisibility();

		// Message
		new Setting(formContainer)
			.setName(t('RULE_EDIT_FIELD_MESSAGE'))
			.setDesc(t('RULE_EDIT_FIELD_MESSAGE_DESC'))
			.addText((text) => {
				this.messageComponent = text;
				text.setValue(this.state.message).onChange((val) => {
					this.state.message = val;
					this.validate();
				});
			});

		// Message Selection Dropdown (extracted from enabled rules + presets)
		this.messageDropdownContainer = formContainer.createDiv({
			cls: 'offline-custom-linter-message-dropdown-container',
		});
		this.renderMessageDropdown(this.messageDropdownContainer);

		// Severity
		const severitySetting = new Setting(formContainer)
			.setName(t('RULE_EDIT_FIELD_SEVERITY'))
			.addDropdown((dropdown) => {
				dropdown
					.addOption('info', t('SEVERITY_INFO'))
					.addOption('warning', t('SEVERITY_WARNING'))
					.addOption('error', t('SEVERITY_ERROR'))
					.setValue(this.state.severity)
					.onChange((val) => {
						const sev = val as RuleSeverity;
						this.state.severity = sev;
						updateSeverityLine(sev);
					});

				const selectEl = dropdown.selectEl;
				selectEl.addClass('offline-custom-linter-severity-dropdown');
			});

		const updateSeverityLine = (sev: RuleSeverity) => {
			const selectEl = severitySetting.controlEl.querySelector<HTMLSelectElement>('.dropdown');
			if (selectEl) {
				selectEl.setAttribute('data-severity', sev);
			}
		};

		severitySetting.settingEl.addClass(
			'mod-toggle',
			'offline-custom-linter-inline-setting',
		);
		updateSeverityLine(this.state.severity);

		// Per-note disable toggle (only when opened from a note)
		if (this.noteFile && this.ruleManager) {
			const noteDisableSetting = new Setting(formContainer)
				.setName(t('RULE_EDIT_FIELD_DISABLED_IN_NOTE'))
				.addToggle((toggle) =>
					toggle
						.setValue(this.state.disabledInNote === true)
						.onChange((val) => {
							this.state.disabledInNote = val;
						}),
				);
			noteDisableSetting.settingEl.addClass('offline-custom-linter-inline-setting');
		}

		// Global disable toggle
		const disableSetting = new Setting(formContainer)
			.setName(t('RULE_EDIT_FIELD_DISABLED'))
			.addToggle((toggle) =>
				toggle
					.setValue(this.state.disabled === true)
					.onChange((val) => {
						this.state.disabled = val ? true : undefined;
					}),
			);
		disableSetting.settingEl.addClass('offline-custom-linter-inline-setting');

		// Action buttons
		const actionSetting = new Setting(contentEl);
		actionSetting.settingEl.addClass('offline-custom-linter-modal-actions');

		actionSetting
			.addButton((btn) =>
				btn
					.setButtonText(t('BUTTON_SAVE'))
					.setCta()
					.onClick(async () => {
						this.hasAttemptedSave = true;
						if (this.validate(true)) {
							const rule = this.buildRule();
							if (this.noteFile && this.ruleManager) {
								if (
									this.initialRuleId &&
									this.initialRuleId !== rule.id &&
									this.ruleManager.isRuleDisabledForNote(this.noteFile, this.initialRuleId)
								) {
									await this.ruleManager.setNoteRuleDisabled(
										this.noteFile,
										this.initialRuleId,
										false,
									);
								}
								const wasDisabledInNote = this.ruleManager.isRuleDisabledForNote(
									this.noteFile,
									rule.id,
								);
								const wantDisabledInNote = this.state.disabledInNote === true;
								if (wasDisabledInNote !== wantDisabledInNote) {
									await this.ruleManager.setNoteRuleDisabled(
										this.noteFile,
										rule.id,
										wantDisabledInNote,
									);
								}
							}
							await this.onSave(rule);
							this.close();
						}
					}),
			)
			.addButton((btn) =>
				btn.setButtonText(t('BUTTON_CANCEL')).onClick(() => {
					this.close();
				}),
			);

		this.validate(false);
	}

	private getPresetMessages(): string[] {
		return [
			t('PRESET_MSG_CONSISTENCY'),
			t('RULE_EDIT_PRESET_MSG_PREFERRED'),
			t('RULE_EDIT_PRESET_MSG_MISUSE'),
			t('RULE_EDIT_PRESET_MSG_TYPO'),
			t('RULE_EDIT_PRESET_MSG_STYLE'),
			t('RULE_EDIT_PRESET_MSG_REDUNDANT'),
			t('RULE_EDIT_PRESET_MSG_AWKWARD'),
		];
	}

	private renderMessageDropdown(container: HTMLElement): void {
		container.empty();
		const messages = this.getPresetMessages();
		if (messages.length === 0) return;

		const setting = new Setting(container)
			.setName(t('RULE_EDIT_SELECT_EXISTING_MESSAGE'))
			.addDropdown((dropdown) => {
				dropdown.addOption('', t('RULE_EDIT_PLACEHOLDER_SELECT_MESSAGE'));
				for (const msg of messages) {
					dropdown.addOption(msg, msg);
				}
				dropdown.onChange((val) => {
					if (val) {
						this.state.message = val;
						this.messageComponent?.setValue(val);
						this.validate();
					}
				});
			});
		setting.settingEl.addClass(
			'mod-toggle',
			'offline-custom-linter-nested-setting',
			'offline-custom-linter-inline-setting',
		);
		setting.infoEl.addClass('offline-custom-linter-nested-setting-info');
		setting.nameEl.addClass('offline-custom-linter-nested-setting-name');
	}

	private onTypeChanged(oldType: RuleType, newType: RuleType): void {
		// Only replace the ID if it's completely empty or strictly equal to a bare default prefix
		const barePrefixes = ['consistency-', 'text-', 'regex-'];
		const isBarePrefixOrEmpty =
			!this.state.id ||
			this.state.id.trim() === '' ||
			barePrefixes.includes(this.state.id.trim());

		if (isBarePrefixOrEmpty) {
			const newPrefix = `${newType}-`;
			this.state.id = newPrefix;
			this.idComponent?.setValue(newPrefix);
		}

		const consistencyMsg = t('PRESET_MSG_CONSISTENCY');
		const typoMsg = t('RULE_EDIT_PRESET_MSG_TYPO');
		const isDefaultMsg =
			!this.state.message ||
			this.state.message === consistencyMsg ||
			this.state.message === typoMsg;

		if (isDefaultMsg) {
			const newMsg = newType === 'consistency' ? consistencyMsg : typoMsg;
			this.state.message = newMsg;
			this.messageComponent?.setValue(newMsg);
		}

		if (this.messageDropdownContainer) {
			this.renderMessageDropdown(this.messageDropdownContainer);
		}
	}

	private renderConditionalFields(): void {
		this.dynamicContainer.empty();
		this.updateExpectedVisibility();

		if (this.state.type === 'consistency') {
			new Setting(this.dynamicContainer)
				.setName(t('RULE_EDIT_FIELD_GROUP'))
				.setDesc(t('RULE_EDIT_FIELD_GROUP_DESC'))
				.addText((text) => {
					text
						.setPlaceholder(t('RULE_EDIT_FIELD_GROUP_PLACEHOLDER'))
						.setValue(this.state.groupText ?? '')
						.onChange((val) => {
							this.state.groupText = val;
							this.validate();
						});
					text.inputEl.addEventListener('blur', () => {
						if (this.state.groupText && (this.state.groupText.includes('、') || this.state.groupText.includes(','))) {
							const normalized = this.state.groupText
								.split(/[,、]/)
								.map((s) => s.trim())
								.filter((s) => s.length > 0)
								.join(', ');
							if (normalized !== this.state.groupText) {
								this.state.groupText = normalized;
								text.setValue(normalized);
							}
						}
					});
				});

			const excludeSetting = new Setting(this.dynamicContainer)
				.setName(t('RULE_EDIT_FIELD_EXCLUDE_PHRASES'))
				.setDesc(t('RULE_EDIT_FIELD_EXCLUDE_PHRASES_DESC'))
				.addText((text) => {
					text
						.setPlaceholder(t('RULE_EDIT_FIELD_EXCLUDE_PHRASES_PLACEHOLDER'))
						.setValue(this.state.excludePhrasesText ?? '')
						.onChange((val) => {
							this.state.excludePhrasesText = val;
						});
					text.inputEl.addEventListener('blur', () => {
						if (
							this.state.excludePhrasesText &&
							(this.state.excludePhrasesText.includes('、') ||
								this.state.excludePhrasesText.includes(','))
						) {
							const normalized = this.state.excludePhrasesText
								.split(/[,、]/)
								.map((s) => s.trim())
								.filter((s) => s.length > 0)
								.join(', ');
							if (normalized !== this.state.excludePhrasesText) {
								this.state.excludePhrasesText = normalized;
								text.setValue(normalized);
							}
						}
					});
				});
			excludeSetting.settingEl.addClass('offline-custom-linter-exclude-phrases-setting');

		} else {
			const isText = this.state.type === 'text';
			const patternName = isText
				? t('RULE_EDIT_FIELD_PATTERN_TEXT')
				: t('RULE_EDIT_FIELD_PATTERN');
			const patternDesc = isText
				? t('RULE_EDIT_FIELD_PATTERN_TEXT_DESC')
				: t('RULE_EDIT_FIELD_PATTERN_DESC');

			new Setting(this.dynamicContainer)
				.setName(patternName)
				.setDesc(patternDesc)
				.addText((text) =>
					text
						.setValue(this.state.pattern ?? '')
						.onChange((val) => {
							this.state.pattern = val;
							this.validate();
						}),
				);

			if (this.state.type === 'regex') {
				const flagsSetting = new Setting(this.dynamicContainer)
					.setName(t('RULE_EDIT_FIELD_FLAGS'))
					.setDesc(t('RULE_EDIT_FIELD_FLAGS_DESC'))
					.addText((text) => {
						text.inputEl.addClass('offline-custom-linter-short-input');
						text
							.setValue(this.state.flags ?? '')
							.onChange((val) => {
								this.state.flags = val;
								this.validate();
							});
					});
				flagsSetting.settingEl.addClass('mod-toggle', 'offline-custom-linter-inline-setting');
			} else if (this.state.type === 'text') {
				const caseSetting = new Setting(this.dynamicContainer)
					.setName(t('RULE_EDIT_FIELD_CASE_SENSITIVE'))
					.setDesc(t('RULE_EDIT_FIELD_CASE_SENSITIVE_DESC'))
					.addToggle((toggle) =>
						toggle
							.setValue(this.state.caseSensitive ?? true)
							.onChange((val) => {
								this.state.caseSensitive = val;
								this.validate();
							}),
					);
				caseSetting.settingEl.addClass('offline-custom-linter-inline-setting');
			}
		}
	}

	private updateExpectedVisibility(): void {
		if (this.expectedSetting) {
			const isHidden = this.state.type === 'consistency';
			this.expectedSetting.settingEl.toggleClass(
				'offline-custom-linter-setting-hidden',
				isHidden,
			);
			if (isHidden) {
				this.expectedSetting.settingEl.hide();
			} else {
				this.expectedSetting.settingEl.show();
			}
		}
	}

	private isIdDuplicated(id: string): boolean {
		const targetId = id.trim();
		if (!targetId) return false;

		// When editing, keeping the current rule's ID is not a duplicate
		if (this.initialRuleId && targetId === this.initialRuleId) {
			return false;
		}

		// Check against in-memory rules of currentRuleFile (if provided)
		if (this.currentRuleFile && Array.isArray(this.currentRuleFile.rules)) {
			for (const r of this.currentRuleFile.rules) {
				if (this.initialRuleId && r.id === this.initialRuleId) {
					continue;
				}
				if (r.id === targetId) {
					return true;
				}
			}
		}

		// Check across all installed rule files via RuleManager
		if (this.ruleManager?.hasRuleId(targetId, this.initialRuleId)) {
			return true;
		}

		return false;
	}

	private validate(showError?: boolean): boolean {
		const shouldShow = showError !== undefined ? showError : this.hasAttemptedSave;
		const trimmedId = this.state.id ? this.state.id.trim() : '';
		if (!trimmedId || trimmedId === 'consistency-' || trimmedId === 'text-' || trimmedId === 'regex-') {
			if (shouldShow) this.showError(t('RULE_EDIT_ERROR_ID_EMPTY'));
			return false;
		}

		if (this.isIdDuplicated(trimmedId)) {
			if (shouldShow) this.showError(t('RULE_EDIT_ERROR_ID_DUPLICATE'));
			return false;
		}

		if (this.state.type === 'consistency') {
			const groups = (this.state.groupText ?? '')
				.split(/[,、]/)
				.map((s) => s.trim())
				.filter((s) => s.length > 0);
			if (groups.length < 2) {
				if (shouldShow) this.showError(t('RULE_EDIT_ERROR_GROUP_MIN'));
				return false;
			}
		} else {
			if (!this.state.pattern || this.state.pattern.length === 0) {
				if (shouldShow) {
					const errorMsg =
						this.state.type === 'text'
							? t('RULE_EDIT_ERROR_PATTERN_TEXT_EMPTY')
							: t('RULE_EDIT_ERROR_PATTERN_EMPTY');
					this.showError(errorMsg);
				}
				return false;
			}

			if (this.state.type === 'regex') {
				const compiled = compileRule({
					id: this.state.id,
					type: 'regex',
					pattern: this.state.pattern,
					flags: this.state.flags,
					message: this.state.message || 'test',
					severity: this.state.severity,
				});
				if (!compiled) {
					if (shouldShow) this.showError(t('RULE_EDIT_ERROR_REGEX_INVALID'));
					return false;
				}
			}
		}

		if (!this.state.message || this.state.message.trim().length === 0) {
			if (shouldShow) this.showError(t('RULE_EDIT_ERROR_MESSAGE_EMPTY'));
			return false;
		}

		this.errorEl.hide();
		return true;
	}

	private buildRule(): Rule {
		if (this.state.type === 'consistency') {
			const group = (this.state.groupText ?? '')
				.split(/[,、]/)
				.map((s) => s.trim())
				.filter((s) => s.length > 0);
			const excludePhrases = (this.state.excludePhrasesText ?? '')
				.split(/[,、]/)
				.map((s) => s.trim())
				.filter((s) => s.length > 0);
			const rule: ConsistencyRule = {
				id: this.state.id.trim(),
				type: 'consistency',
				group,
				excludePhrases: excludePhrases.length > 0 ? excludePhrases : undefined,
				message: this.state.message.trim(),
				severity: this.state.severity,
				disabled: this.state.disabled,
			};
			return rule;
		}

		if (this.state.type === 'regex') {
			const rule: RegexRule = {
				id: this.state.id.trim(),
				type: 'regex',
				pattern: this.state.pattern ?? '',
				flags: this.state.flags?.trim() || undefined,
				message: this.state.message.trim(),
				severity: this.state.severity,
				expected: this.state.expected,
				disabled: this.state.disabled,
			};
			return rule;
		}

		const rule: TextRule = {
			id: this.state.id.trim(),
			type: 'text',
			pattern: this.state.pattern ?? '',
			caseSensitive: this.state.caseSensitive ?? true,
			message: this.state.message.trim(),
			severity: this.state.severity,
			expected: this.state.expected,
			disabled: this.state.disabled,
		};
		return rule;
	}

	private showError(msg: string): void {
		this.errorEl.setText(msg);
		this.errorEl.show();
	}
}
