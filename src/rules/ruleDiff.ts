import { Rule, RuleFile } from './types';

export interface PropertyDiff {
	property: string;
	oldVal: string;
	newVal: string;
}

export interface AddedRuleDiff {
	rule: Rule;
	choice: 'remote' | 'local';
}

export interface ModifiedRuleDiff {
	localRule: Rule;
	remoteRule: Rule;
	choice: 'remote' | 'local';
	changes: PropertyDiff[];
}

export interface LocalOnlyRuleDiff {
	rule: Rule;
	choice: 'remote' | 'local';
}

export interface UnchangedRuleDiff {
	localRule: Rule;
	remoteRule: Rule;
}

export interface RuleFileDiffResult {
	added: AddedRuleDiff[];
	modified: ModifiedRuleDiff[];
	localOnly: LocalOnlyRuleDiff[];
	unchanged: UnchangedRuleDiff[];
	totalDiffCount: number;
}

/**
 * Compares two rules excluding their `disabled` state and returns changed properties.
 */
export function getRuleChanges(localRule: Rule, remoteRule: Rule): PropertyDiff[] {
	const changes: PropertyDiff[] = [];

	if (localRule.type !== remoteRule.type) {
		changes.push({
			property: 'type',
			oldVal: localRule.type,
			newVal: remoteRule.type,
		});
	}

	if (localRule.message !== remoteRule.message) {
		changes.push({
			property: 'message',
			oldVal: localRule.message,
			newVal: remoteRule.message,
		});
	}

	if (localRule.severity !== remoteRule.severity) {
		changes.push({
			property: 'severity',
			oldVal: localRule.severity,
			newVal: remoteRule.severity,
		});
	}

	const oldExpected = localRule.expected ?? '';
	const newExpected = remoteRule.expected ?? '';
	if (oldExpected !== newExpected) {
		changes.push({
			property: 'expected',
			oldVal: oldExpected,
			newVal: newExpected,
		});
	}

	// Pattern comparison based on type
	if (localRule.type === 'regex' && remoteRule.type === 'regex') {
		if (localRule.pattern !== remoteRule.pattern) {
			changes.push({
				property: 'pattern',
				oldVal: localRule.pattern,
				newVal: remoteRule.pattern,
			});
		}
		const oldFlags = localRule.flags ?? '';
		const newFlags = remoteRule.flags ?? '';
		if (oldFlags !== newFlags) {
			changes.push({
				property: 'flags',
				oldVal: oldFlags,
				newVal: newFlags,
			});
		}
	} else if (localRule.type === 'text' && remoteRule.type === 'text') {
		if (localRule.pattern !== remoteRule.pattern) {
			changes.push({
				property: 'pattern',
				oldVal: localRule.pattern,
				newVal: remoteRule.pattern,
			});
		}
		const oldCase = !!localRule.caseSensitive;
		const newCase = !!remoteRule.caseSensitive;
		if (oldCase !== newCase) {
			changes.push({
				property: 'caseSensitive',
				oldVal: String(oldCase),
				newVal: String(newCase),
			});
		}
	} else if (localRule.type === 'consistency' && remoteRule.type === 'consistency') {
		const oldGroup = localRule.group.join(', ');
		const newGroup = remoteRule.group.join(', ');
		if (oldGroup !== newGroup) {
			changes.push({
				property: 'group',
				oldVal: oldGroup,
				newVal: newGroup,
			});
		}

		const oldExclude = localRule.excludePhrases?.join(', ') ?? '';
		const newExclude = remoteRule.excludePhrases?.join(', ') ?? '';
		if (oldExclude !== newExclude) {
			changes.push({
				property: 'excludePhrases',
				oldVal: oldExclude,
				newVal: newExclude,
			});
		}
	}

	return changes;
}

/**
 * Calculates the difference between a local RuleFile and a remote RuleFile.
 */
export function diffRuleFiles(localFile: RuleFile, remoteFile: RuleFile): RuleFileDiffResult {
	const localMap = new Map<string, Rule>();
	for (const rule of localFile.rules) {
		localMap.set(rule.id, rule);
	}

	const remoteMap = new Map<string, Rule>();
	for (const rule of remoteFile.rules) {
		remoteMap.set(rule.id, rule);
	}

	const added: AddedRuleDiff[] = [];
	const modified: ModifiedRuleDiff[] = [];
	const unchanged: UnchangedRuleDiff[] = [];
	const localOnly: LocalOnlyRuleDiff[] = [];

	for (const remoteRule of remoteFile.rules) {
		const localRule = localMap.get(remoteRule.id);
		if (!localRule) {
			added.push({ rule: remoteRule, choice: 'remote' });
		} else {
			const changes = getRuleChanges(localRule, remoteRule);
			if (changes.length > 0) {
				modified.push({
					localRule,
					remoteRule,
					choice: 'remote',
					changes,
				});
			} else {
				unchanged.push({ localRule, remoteRule });
			}
		}
	}

	for (const localRule of localFile.rules) {
		if (!remoteMap.has(localRule.id)) {
			localOnly.push({ rule: localRule, choice: 'local' });
		}
	}

	const totalDiffCount = added.length + modified.length + localOnly.length;

	return {
		added,
		modified,
		localOnly,
		unchanged,
		totalDiffCount,
	};
}

/**
 * Merges local and remote RuleFiles based on user selections in RuleFileDiffResult.
 * Preserves the disabled state of existing local rules and merges local excludePhrases.
 */
export function mergeRuleFiles(
	localFile: RuleFile,
	remoteFile: RuleFile,
	diffResult: RuleFileDiffResult,
): RuleFile {
	const addedMap = new Map<string, AddedRuleDiff>();
	for (const a of diffResult.added) {
		addedMap.set(a.rule.id, a);
	}

	const modifiedMap = new Map<string, ModifiedRuleDiff>();
	for (const m of diffResult.modified) {
		modifiedMap.set(m.remoteRule.id, m);
	}

	const unchangedMap = new Map<string, UnchangedRuleDiff>();
	for (const u of diffResult.unchanged) {
		unchangedMap.set(u.remoteRule.id, u);
	}

	const mergedRules: Rule[] = [];

	// 1. Process rules from remote order
	for (const remoteRule of remoteFile.rules) {
		const added = addedMap.get(remoteRule.id);
		if (added) {
			if (added.choice === 'remote') {
				mergedRules.push(deepCloneRule(remoteRule));
			}
			continue;
		}

		const modified = modifiedMap.get(remoteRule.id);
		if (modified) {
			if (modified.choice === 'remote') {
				const merged = deepCloneRule(remoteRule);
				// Preserve local disabled state
				if (modified.localRule.disabled !== undefined) {
					merged.disabled = modified.localRule.disabled;
				} else {
					delete merged.disabled;
				}

				// Preserve and merge local excludePhrases for consistency rules
				if (merged.type === 'consistency' && modified.localRule.type === 'consistency') {
					const localExcludes = modified.localRule.excludePhrases ?? [];
					const remoteExcludes = merged.excludePhrases ?? [];
					const combined = Array.from(new Set([...remoteExcludes, ...localExcludes]));
					if (combined.length > 0) {
						merged.excludePhrases = combined;
					} else {
						delete merged.excludePhrases;
					}
				}

				mergedRules.push(merged);
			} else {
				// Keep local rule
				mergedRules.push(deepCloneRule(modified.localRule));
			}
			continue;
		}

		const unchanged = unchangedMap.get(remoteRule.id);
		if (unchanged) {
			const merged = deepCloneRule(remoteRule);
			// Preserve local disabled state
			if (unchanged.localRule.disabled !== undefined) {
				merged.disabled = unchanged.localRule.disabled;
			} else {
				delete merged.disabled;
			}

			// Preserve and merge local excludePhrases for consistency rules
			if (merged.type === 'consistency' && unchanged.localRule.type === 'consistency') {
				const localExcludes = unchanged.localRule.excludePhrases ?? [];
				const remoteExcludes = merged.excludePhrases ?? [];
				const combined = Array.from(new Set([...remoteExcludes, ...localExcludes]));
				if (combined.length > 0) {
					merged.excludePhrases = combined;
				} else {
					delete merged.excludePhrases;
				}
			}

			mergedRules.push(merged);
			continue;
		}
	}

	// 2. Append local-only rules that were kept
	for (const localOnly of diffResult.localOnly) {
		if (localOnly.choice === 'local') {
			mergedRules.push(deepCloneRule(localOnly.rule));
		}
	}

	return {
		name: remoteFile.name || localFile.name,
		version: remoteFile.version,
		lang: remoteFile.lang ?? localFile.lang,
		description: remoteFile.description ?? localFile.description,
		rules: mergedRules,
	};
}

/**
 * Creates a clean deep copy of a rule object.
 */
function deepCloneRule(rule: Rule): Rule {
	return JSON.parse(JSON.stringify(rule)) as Rule;
}

