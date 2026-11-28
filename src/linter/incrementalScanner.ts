import { CompiledRule, ConsistencyRule, LintIssue } from '../rules/types';
import {
	buildLineStarts,
	ConsistencyMatcher,
	ConsistencyOccurrence,
	findFrontmatterRange,
	getConsistencyBucketKey,
	getConsistencyMessage,
	offsetToPosition,
	scanText,
} from './scanner';

export interface ChangeRange {
	fromA: number;
	toA: number;
	fromB: number;
	toB: number;
}

export interface DocumentLintState {
	fileKey: string;
	docText: string;
	rulesRev: number;
	lineStarts: number[];
	regularIssues: LintIssue[];
	consistencyOccurrences: ConsistencyOccurrence[];
	variantCounts: Map<string, Map<string, number>>;
	issues: LintIssue[];
	startLine?: number;
	startOffset?: number;
}

/**
 * Ensures a bucket's inner Map is cloned before mutation (Copy-on-Write) so unchanged
 * consistency rules are not deep-copied on every incremental edit.
 */
function ensureWritableBucket(
	counts: Map<string, Map<string, number>>,
	clonedBuckets: Set<string>,
	bucketKey: string,
): Map<string, number> {
	let variants = counts.get(bucketKey);
	if (!variants) {
		variants = new Map<string, number>();
		counts.set(bucketKey, variants);
		clonedBuckets.add(bucketKey);
		return variants;
	}
	if (!clonedBuckets.has(bucketKey)) {
		variants = new Map(variants);
		counts.set(bucketKey, variants);
		clonedBuckets.add(bucketKey);
	}
	return variants;
}

/**
 * Decrements the count of a variant for a specific rule. Removes the variant key if count reaches 0.
 */
function decrementVariantCount(
	counts: Map<string, Map<string, number>>,
	clonedBuckets: Set<string>,
	ruleId: string,
	variant: string,
): void {
	if (!counts.has(ruleId)) return;
	const variants = ensureWritableBucket(counts, clonedBuckets, ruleId);
	const current = variants.get(variant) ?? 0;
	if (current <= 1) {
		variants.delete(variant);
		if (variants.size === 0) {
			counts.delete(ruleId);
		}
	} else {
		variants.set(variant, current - 1);
	}
}

/**
 * Increments the count of a variant for a specific rule.
 */
function incrementVariantCount(
	counts: Map<string, Map<string, number>>,
	clonedBuckets: Set<string>,
	ruleId: string,
	variant: string,
): void {
	const variants = ensureWritableBucket(counts, clonedBuckets, ruleId);
	variants.set(variant, (variants.get(variant) ?? 0) + 1);
}

/**
 * Incrementally updates lineStarts after an edit without scanning the full document.
 */
function updateLineStarts(
	prevLineStarts: number[],
	oldScanFrom: number,
	oldScanTo: number,
	newScanFrom: number,
	newSlice: string,
	delta: number,
): number[] {
	// Keep all line starts <= oldScanFrom
	const nextLineStarts: number[] = [];
	let idx = 0;
	while (idx < prevLineStarts.length) {
		const start = prevLineStarts[idx]!;
		if (start > oldScanFrom) break;
		nextLineStarts.push(start);
		idx++;
	}

	// Add line starts created by newlines inside newSlice
	for (let i = 0; i < newSlice.length; i++) {
		if (newSlice.charCodeAt(i) === 10) {
			nextLineStarts.push(newScanFrom + i + 1);
		}
	}

	// Skip old line starts that fell inside (oldScanFrom, oldScanTo]
	while (idx < prevLineStarts.length && prevLineStarts[idx]! <= oldScanTo) {
		idx++;
	}

	// Shift remaining line starts by delta
	while (idx < prevLineStarts.length) {
		nextLineStarts.push(prevLineStarts[idx]! + delta);
		idx++;
	}

	return nextLineStarts.length > 0 ? nextLineStarts : [0];
}

/**
 * Computes boundary offsets for localized re-scanning, ensuring safe context margins
 * up to nearby newlines.
 */
export function computeScanBounds(
	oldText: string,
	newText: string,
	fromA: number,
	toA: number,
	fromB: number,
	toB: number,
	padding = 100,
): { oldScan: { from: number; to: number }; newScan: { from: number; to: number } } {
	const commonPrefix = Math.min(fromA, fromB);
	let scanStart = Math.max(0, commonPrefix - padding);
	const prevNl = oldText.lastIndexOf('\n', commonPrefix - 1);
	if (prevNl !== -1 && prevNl >= commonPrefix - padding * 2) {
		scanStart = prevNl + 1;
	} else if (prevNl === -1) {
		scanStart = 0;
	}

	let oldScanEnd = Math.min(oldText.length, toA + padding);
	const nextNlA = oldText.indexOf('\n', toA);
	if (nextNlA !== -1 && nextNlA <= toA + padding * 2) {
		oldScanEnd = nextNlA + 1;
	} else if (nextNlA === -1) {
		oldScanEnd = oldText.length;
	}

	const delta = toB - fromB - (toA - fromA);
	const newScanEnd = Math.min(newText.length, Math.max(scanStart, oldScanEnd + delta));

	return {
		oldScan: { from: scanStart, to: oldScanEnd },
		newScan: { from: scanStart, to: newScanEnd },
	};
}

/**
 * Creates the initial DocumentLintState from a complete scan.
 */
export function createInitialDocumentState(
	fileKey: string,
	docText: string,
	rulesRev: number,
	allIssues: LintIssue[],
	consistencyMatcher: ConsistencyMatcher,
	precomputedOccurrences?: ConsistencyOccurrence[],
	options?: {
		ignoreCodeBlocks?: boolean;
		ignoreFrontmatter?: boolean;
		startLine?: number;
		startOffset?: number;
		lineStarts?: number[];
	},
): DocumentLintState {
	const lineStarts = options?.lineStarts ?? buildLineStarts(docText);
	const regularIssues: LintIssue[] = [];

	for (const issue of allIssues) {
		if (!issue.ruleGroup) {
			regularIssues.push(issue);
		}
	}

	const consistencyOccurrences =
		precomputedOccurrences ??
		consistencyMatcher.findOccurrences(docText, {
			ignoreCodeBlocks: options?.ignoreCodeBlocks,
			ignoreFrontmatter: options?.ignoreFrontmatter,
			startLine: options?.startLine,
			startOffset: options?.startOffset,
		});
	const variantCounts = new Map<string, Map<string, number>>();
	const clonedBuckets = new Set<string>();
	const isSeparate = consistencyMatcher.getBracketMode() === 'separate';

	for (const occ of consistencyOccurrences) {
		const bucketKey =
			isSeparate && occ.inBracket
				? getConsistencyBucketKey(occ.ruleId, occ.inBracket)
				: occ.ruleId;
		incrementVariantCount(variantCounts, clonedBuckets, bucketKey, occ.variant);
	}

	return {
		fileKey,
		docText,
		rulesRev,
		lineStarts,
		regularIssues,
		consistencyOccurrences,
		variantCounts,
		issues: [...allIssues],
		startLine: options?.startLine,
		startOffset: options?.startOffset,
	};
}

/**
 * Performs an incremental lint scan on an edited document, re-scanning only the
 * localized region around the edit and incrementally updating consistency candidate counts.
 */
export function incrementalScan(
	prevState: DocumentLintState,
	newDocText: string,
	change: ChangeRange,
	rules: CompiledRule[],
	consistencyMatcher: ConsistencyMatcher,
	rulesRev: number,
	options?: {
		ignoreCodeBlocks?: boolean;
		ignoreFrontmatter?: boolean;
		startLine?: number;
		startOffset?: number;
	},
): DocumentLintState {
	const oldText = prevState.docText;
	const delta = change.toB - change.fromB - (change.toA - change.fromA);
	const ignoreFrontmatter = options?.ignoreFrontmatter !== false;
	const newDocFm = ignoreFrontmatter ? findFrontmatterRange(newDocText) : null;

	// Compute bounds for local slice re-scan
	const { oldScan, newScan } = computeScanBounds(
		oldText,
		newDocText,
		change.fromA,
		change.toA,
		change.fromB,
		change.toB,
	);

	// Calculate newline delta only across the edited region (avoids scanning entire 900k chars)
	let newlineDelta = 0;
	for (let i = newScan.from; i < newScan.to; i++) {
		if (newDocText.charCodeAt(i) === 10) newlineDelta++;
	}
	for (let i = oldScan.from; i < oldScan.to; i++) {
		if (oldText.charCodeAt(i) === 10) newlineDelta--;
	}

	// 1. Update regular regex / text replacement rules
	// Issues before edit maintain exact line/col. Issues after edit shift by delta and newlineDelta.
	const keptRegular: LintIssue[] = [];
	for (const issue of prevState.regularIssues) {
		if (issue.to <= oldScan.from) {
			keptRegular.push(issue);
		} else if (issue.from >= oldScan.to) {
			keptRegular.push({
				...issue,
				from: issue.from + delta,
				to: issue.to + delta,
				line: issue.line + newlineDelta,
			});
		}
	}

	// For the new localized slice, scan for regex rules
	const newSlice = newDocText.slice(newScan.from, newScan.to);
	const newSliceLineStarts = buildLineStarts(newSlice);
	const nextLineStarts = updateLineStarts(
		prevState.lineStarts,
		oldScan.from,
		oldScan.to,
		newScan.from,
		newSlice,
		delta,
	);

	// Determine starting line number of newScan.from in O(log L) using updated lineStarts
	const baseLine = offsetToPosition(newScan.from, nextLineStarts).line;

	const rawNewRegular = scanText(newSlice, rules, {
		baseOffset: newScan.from,
		lineStarts: newSliceLineStarts,
		consistencyMatcher: undefined,
		ignoreCodeBlocks: options?.ignoreCodeBlocks,
		ignoreFrontmatter,
		frontmatterRange: newDocFm,
		startLine: options?.startLine,
		startOffset: options?.startOffset,
	});

	const newRegularIssues: LintIssue[] = [];
	for (const issue of rawNewRegular) {
		const pos = offsetToPosition(issue.from, nextLineStarts);
		newRegularIssues.push({
			...issue,
			line: pos.line,
			col: pos.col,
		});
	}

	const combinedRegular = [...keptRegular, ...newRegularIssues];

	// 2. Incrementally update consistency occurrences and variant counts (Copy-on-Write per bucket)
	const affectedBucketKeys = new Set<string>();
	const variantCounts = new Map(prevState.variantCounts);
	const clonedBuckets = new Set<string>();
	const keptOccurrences: ConsistencyOccurrence[] = [];
	const ruleDefinitionMap = new Map<string, { rule: ConsistencyRule; sourceFileName?: string }>();
	const isSeparate = consistencyMatcher.getBracketMode() === 'separate';

	for (const occ of prevState.consistencyOccurrences) {
		const bucketKey =
			isSeparate && occ.inBracket
				? getConsistencyBucketKey(occ.ruleId, occ.inBracket)
				: occ.ruleId;
		ruleDefinitionMap.set(bucketKey, { rule: occ.rule, sourceFileName: occ.sourceFileName });
		if (occ.to <= oldScan.from) {
			keptOccurrences.push(occ);
		} else if (occ.from >= oldScan.to) {
			keptOccurrences.push({
				...occ,
				from: occ.from + delta,
				to: occ.to + delta,
			});
		} else {
			decrementVariantCount(variantCounts, clonedBuckets, bucketKey, occ.variant);
			affectedBucketKeys.add(bucketKey);
		}
	}

	// Scan only the new slice for consistency variants
	const newOccurrences = consistencyMatcher.findOccurrences(newSlice, {
		baseOffset: newScan.from,
		ignoreCodeBlocks: options?.ignoreCodeBlocks,
		ignoreFrontmatter,
		frontmatterRange: newDocFm,
		startLine: options?.startLine,
		startOffset: options?.startOffset,
	});

	for (const occ of newOccurrences) {
		const bucketKey =
			isSeparate && occ.inBracket
				? getConsistencyBucketKey(occ.ruleId, occ.inBracket)
				: occ.ruleId;
		ruleDefinitionMap.set(bucketKey, { rule: occ.rule, sourceFileName: occ.sourceFileName });
		incrementVariantCount(variantCounts, clonedBuckets, bucketKey, occ.variant);
		affectedBucketKeys.add(bucketKey);
	}

	// Merge sorted partitions without re-sorting entire array
	let splitIdx = 0;
	while (splitIdx < keptOccurrences.length) {
		const occ = keptOccurrences[splitIdx];
		if (!occ || occ.from >= newScan.from) {
			break;
		}
		splitIdx++;
	}
	const combinedOccurrences = [
		...keptOccurrences.slice(0, splitIdx),
		...newOccurrences,
		...keptOccurrences.slice(splitIdx),
	];

	// 3. Rebuild issues for affected consistency rules in a single O(occurrences) pass
	const keptConsistencyIssues: LintIssue[] = [];
	for (const issue of prevState.issues) {
		if (!issue.ruleGroup) continue;
		const issueBucketKey =
			isSeparate && issue.inBracket
				? getConsistencyBucketKey(issue.ruleId, issue.inBracket)
				: issue.ruleId;
		if (affectedBucketKeys.has(issueBucketKey)) continue;

		if (issue.to <= oldScan.from) {
			keptConsistencyIssues.push(issue);
		} else if (issue.from >= oldScan.to) {
			keptConsistencyIssues.push({
				...issue,
				from: issue.from + delta,
				to: issue.to + delta,
				line: issue.line + newlineDelta,
			});
		}
	}

	// Filter affected buckets down to those with >= 2 distinct variants
	const activeAffectedBuckets = new Map<
		string,
		{ rule: ConsistencyRule; sourceFileName?: string; displayMsg: string }
	>();
	for (const bucketKey of affectedBucketKeys) {
		const variants = variantCounts.get(bucketKey);
		if (!variants || variants.size < 2) continue;
		const def = ruleDefinitionMap.get(bucketKey);
		if (!def) continue;
		activeAffectedBuckets.set(bucketKey, {
			rule: def.rule,
			sourceFileName: def.sourceFileName,
			displayMsg: getConsistencyMessage(def.rule),
		});
	}

	const newConsistencyIssues: LintIssue[] = [];
	if (activeAffectedBuckets.size > 0) {
		for (const occ of combinedOccurrences) {
			const bucketKey =
				isSeparate && occ.inBracket
					? getConsistencyBucketKey(occ.ruleId, occ.inBracket)
					: occ.ruleId;
			const meta = activeAffectedBuckets.get(bucketKey);
			if (!meta) continue;

			const pos = offsetToPosition(occ.from, nextLineStarts);
			const newIssue: LintIssue = {
				id: `${meta.rule.id}-${occ.from}-${occ.to}`,
				ruleId: meta.rule.id,
				from: occ.from,
				to: occ.to,
				line: pos.line,
				col: pos.col,
				message: meta.displayMsg,
				severity: meta.rule.severity,
				matchedText: occ.variant,
				sourceFileName: meta.sourceFileName,
				ruleGroup: meta.rule.group,
			};
			if (occ.inBracket !== undefined) {
				newIssue.inBracket = occ.inBracket;
			}
			newConsistencyIssues.push(newIssue);
		}
	}

	// Suppress unused variable warning for baseLine (used for clarity if needed)
	void baseLine;

	const allIssues = [
		...combinedRegular,
		...keptConsistencyIssues,
		...newConsistencyIssues,
	];
	allIssues.sort((a, b) => a.from - b.from || a.to - b.to);

	return {
		fileKey: prevState.fileKey,
		docText: newDocText,
		rulesRev,
		lineStarts: nextLineStarts,
		regularIssues: combinedRegular,
		consistencyOccurrences: combinedOccurrences,
		variantCounts,
		issues: allIssues,
		startLine: options?.startLine,
		startOffset: options?.startOffset,
	};
}
