export type RuleSeverity = 'error' | 'warning' | 'info';

export type RuleType = 'regex' | 'text' | 'consistency';

export type ConsistencyBracketMode = 'ignore' | 'separate' | 'exclude';

export interface BaseRule {
	id: string;
	message: string;
	severity: RuleSeverity;
	expected?: string;
	disabled?: boolean;
}

export interface RegexRule extends BaseRule {
	type: 'regex';
	pattern: string;
	flags?: string;
}

export interface TextRule extends BaseRule {
	type: 'text';
	pattern: string;
	caseSensitive?: boolean;
}

export interface ConsistencyRule extends BaseRule {
	type: 'consistency';
	group: string[];
	excludePhrases?: string[];
}

export type Rule = RegexRule | TextRule | ConsistencyRule;

export interface RuleFile {
	name: string;
	version: string;
	lang?: string;
	description?: string;
	markdownDescription?: string;
	rules: Rule[];
}

export interface CompiledRule {
	rule: Rule;
	sourceFileName?: string;
	regex: RegExp;
}

export interface RuleCatalogItem {
	id: string;
	name: string;
	lang: string;
	language?: string;
	category: string;
	description: string;
	version: string;
	path: string;
	author?: string;
}

export interface LintIssue {
	id: string;
	ruleId: string;
	from: number;
	to: number;
	line: number;
	col: number;
	message: string;
	severity: RuleSeverity;
	matchedText: string;
	expected?: string;
	sourceFileName?: string;
	ruleGroup?: string[];
	inBracket?: boolean;
}

export interface SectionRange {
	headingText: string;
	level: number;
	from: number;
	to: number;
}

export type LiveLintScope = 'entire' | 'section' | 'parallel-section';

export interface FrontmatterLinterRules {
	enabled?: string[];
	disabled?: string[];
	disabledRules?: string[];
	scope?: LiveLintScope;
	liveLint?: boolean;
	startLine?: number;
}

export type RuleActivationSource = 'frontmatter' | 'folder' | 'global';

export interface RuleFileActiveState {
	enabled: boolean;
	source: RuleActivationSource;
	sourceDetail?: string;
}

