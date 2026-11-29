import { CompiledRule, ConsistencyBracketMode, ConsistencyRule, LintIssue, Rule } from '../rules/types';
import { t } from '../lang/helpers';
import { checkRegexSafety } from '../utils/security';

/**
 * Cancellation token for cooperative asynchronous aborts.
 */
export class CancellationToken {
	private cancelled = false;
	private listeners: Array<() => void> = [];

	public cancel(): void {
		if (this.cancelled) return;
		this.cancelled = true;
		for (const cb of this.listeners) {
			try {
				cb();
			} catch (e) {
				console.error(e);
			}
		}
		this.listeners = [];
	}

	public get isCancelled(): boolean {
		return this.cancelled;
	}

	public onCancel(callback: () => void): void {
		if (this.cancelled) {
			callback();
		} else {
			this.listeners.push(callback);
		}
	}
}

/**
 * Yields execution back to the browser event loop to prevent UI freezing.
 */
export function yieldToEventLoop(): Promise<void> {
	return new Promise((resolve) => window.setTimeout(resolve, 0));
}

/**
 * Escapes special regex characters in a literal string.
 */
export function escapeRegex(literal: string): string {
	return literal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Compiles a user-defined rule into a safe RegExp instance with global flag.
 * Returns null if compilation fails or if rule is consistency type.
 */
export function compileRule(rule: Rule, sourceFileName?: string): CompiledRule | null {
	if (rule.type === 'consistency') {
		return null;
	}

	if (!rule.pattern || rule.pattern.length === 0) {
		return null;
	}

	try {
		if (rule.type === 'text') {
			const escaped = escapeRegex(rule.pattern);
			const flags = rule.caseSensitive === false ? 'gi' : 'g';
			return {
				rule,
				sourceFileName,
				regex: new RegExp(escaped, flags),
			};
		}

		if (rule.type === 'regex') {
			let flags = rule.flags ?? '';
			if (!flags.includes('g')) {
				flags += 'g';
			}
			// Avoid duplicate flags if user included 'g'
			const uniqueFlags = Array.from(new Set(flags)).join('');
			const safety = checkRegexSafety(rule.pattern, uniqueFlags);
			if (!safety.safe) {
				console.warn(
					`[OfflineCustomLinter] Skipped unsafe regex rule "${rule.id}": ${safety.reason ?? 'unknown'}`,
				);
				return null;
			}
			return {
				rule,
				sourceFileName,
				regex: new RegExp(rule.pattern, uniqueFlags),
			};
		}
	} catch (error) {
		console.warn(`[OfflineCustomLinter] Failed to compile rule "${rule.id}":`, error);
		return null;
	}

	return null;
}

/**
 * Compiles a list of rules, filtering out invalid or failed ones.
 */
export function compileRules(rules: Rule[], sourceFileName?: string): CompiledRule[] {
	const compiled: CompiledRule[] = [];
	for (const rule of rules) {
		if (rule.disabled) {
			continue;
		}
		const result = compileRule(rule, sourceFileName);
		if (result) {
			compiled.push(result);
		}
	}
	return compiled;
}

export interface BracketPair {
	open: string;
	close: string;
}

export const DEFAULT_BRACKET_PAIRS = '「」 『』 （） () "" “”';
export const MAX_BRACKET_PAIRS = 20;
export const MAX_BRACKET_PAIRS_INPUT_LENGTH = 200;

/**
 * Checks whether a single character (code point) is a valid bracket/quote symbol
 * (rejects letters, numbers, whitespace, and control characters).
 */
function isValidBracketChar(ch: string): boolean {
	if (!ch) return false;
	return !/[\p{L}\p{N}\p{Cc}\s]/u.test(ch);
}

/**
 * Parses a user-configured bracket pairs string (e.g. '「」 『』 （） () "" “”')
 * into an array of opening and closing bracket pairs.
 * Ignores invalid characters (letters/numbers) and caps the number of pairs for safety.
 */
export function parseBracketPairs(raw: string): BracketPair[] {
	if (typeof raw !== 'string' || raw.length === 0) {
		return [];
	}
	const safeRaw =
		raw.length > MAX_BRACKET_PAIRS_INPUT_LENGTH
			? raw.slice(0, MAX_BRACKET_PAIRS_INPUT_LENGTH)
			: raw;

	const pairs: BracketPair[] = [];
	const seen = new Set<string>();
	const tokens = safeRaw.split(/[\s,、，]+/).filter(Boolean);
	for (const token of tokens) {
		const chars = Array.from(token);
		// Odd-length tokens cannot form valid 2-character pairs
		if (chars.length < 2 || chars.length % 2 !== 0) {
			continue;
		}
		for (let i = 0; i + 1 < chars.length; i += 2) {
			if (pairs.length >= MAX_BRACKET_PAIRS) {
				return pairs;
			}
			const open = chars[i];
			const close = chars[i + 1];
			if (!open || !close) continue;
			if (!isValidBracketChar(open) || !isValidBracketChar(close)) {
				continue;
			}
			const key = `${open}${close}`;
			if (!seen.has(key)) {
				seen.add(key);
				pairs.push({ open, close });
			}
		}
	}
	return pairs;
}

/**
 * Finds all matched bracket/quote ranges in text on a per-line basis.
 * Unclosed brackets at the end of a line (\n) are discarded so they do not bleed into subsequent lines.
 * Returns a sorted, non-overlapping array of [from, to] ranges.
 */
export function findBracketRanges(
	text: string,
	pairs: BracketPair[],
): Array<{ from: number; to: number }> {
	if (pairs.length === 0 || text.length === 0) {
		return [];
	}

	const specialCodes = new Set<number>([10]); // '\n'
	for (const p of pairs) {
		if (p.open.length > 0) specialCodes.add(p.open.charCodeAt(0));
		if (p.close.length > 0) specialCodes.add(p.close.charCodeAt(0));
	}

	const ranges: Array<{ from: number; to: number }> = [];
	const stack: Array<{ pairIdx: number; from: number }> = [];
	const lineRanges: Array<{ from: number; to: number }> = [];

	const flushLine = () => {
		stack.length = 0;
		if (lineRanges.length === 0) return;
		if (lineRanges.length === 1) {
			const single = lineRanges[0];
			if (single) ranges.push(single);
			lineRanges.length = 0;
			return;
		}
		lineRanges.sort((a, b) => a.from - b.from || b.to - a.to);
		let current = lineRanges[0]!;
		for (let k = 1; k < lineRanges.length; k++) {
			const next = lineRanges[k]!;
			if (next.from <= current.to) {
				if (next.to > current.to) {
					current = { from: current.from, to: next.to };
				}
			} else {
				ranges.push(current);
				current = next;
			}
		}
		ranges.push(current);
		lineRanges.length = 0;
	};

	const len = text.length;
	for (let i = 0; i < len; i++) {
		const code = text.charCodeAt(i);
		if (!specialCodes.has(code)) {
			continue;
		}

		if (code === 10) {
			flushLine();
			continue;
		}

		let handled = false;
		// Check closing brackets first (handles symmetric quotes like "" when already open on stack)
		for (let pIdx = 0; pIdx < pairs.length; pIdx++) {
			const p = pairs[pIdx]!;
			if (p.close.charCodeAt(0) === code && text.startsWith(p.close, i)) {
				let matchStackIdx = -1;
				for (let s = stack.length - 1; s >= 0; s--) {
					if (stack[s]?.pairIdx === pIdx) {
						matchStackIdx = s;
						break;
					}
				}
				if (matchStackIdx !== -1) {
					const matched = stack[matchStackIdx]!;
					stack.length = matchStackIdx;
					lineRanges.push({
						from: matched.from,
						to: i + p.close.length,
					});
					i += p.close.length - 1;
					handled = true;
					break;
				}
			}
		}

		if (handled) continue;

		// Check opening brackets
		for (let pIdx = 0; pIdx < pairs.length; pIdx++) {
			const p = pairs[pIdx]!;
			if (p.open.charCodeAt(0) === code && text.startsWith(p.open, i)) {
				stack.push({ pairIdx: pIdx, from: i });
				i += p.open.length - 1;
				break;
			}
		}
	}

	flushLine();
	return ranges;
}

/**
 * Returns the grouping key for a consistency rule occurrence/issue,
 * separating inside-bracket and outside-bracket buckets when inBracket is boolean.
 */
export function getConsistencyBucketKey(ruleId: string, inBracket?: boolean): string {
	return inBracket ? `${ruleId}\0in` : ruleId;
}

/**
 * Fast multi-pattern Trie for scanning large consistency dictionaries (e.g. Sudachi synonyms).
 */
export interface ConsistencyOccurrence {
	ruleId: string;
	variant: string;
	from: number;
	to: number;
	rule: ConsistencyRule;
	sourceFileName?: string;
	inBracket?: boolean;
}

export function getConsistencyMessage(rule: ConsistencyRule): string {
	const rawMsg = rule.message || '';
	const defaultMsg = t('PRESET_MSG_CONSISTENCY');
	const hasCustomMsg =
		rawMsg &&
		rawMsg !== defaultMsg &&
		rawMsg !== '表記ゆれがあります' &&
		rawMsg !== 'Inconsistent spelling detected.' &&
		!rawMsg.startsWith('「') &&
		!rawMsg.startsWith('Inconsistent');

	return hasCustomMsg ? rawMsg : defaultMsg;
}

interface ConsistencyMatchEntry {
	rule: ConsistencyRule;
	variant: string;
	sourceFileName?: string;
}

/**
 * Checks if a UTF-16 character code belongs to CJK Unified Ideographs (Kanji) or iteration marks.
 */
export function isKanjiChar(code: number): boolean {
	return (
		(code >= 0x4e00 && code <= 0x9faf) ||
		(code >= 0x3400 && code <= 0x4dbf) ||
		(code >= 0xf900 && code <= 0xfaff) ||
		code === 0x3005 // 々 (Kanji iteration mark)
	);
}

interface TrieNode {
	children?: Map<number, TrieNode>;
	entries?: ConsistencyMatchEntry[];
}

export interface ConsistencyMatcherOptions {
	bracketMode?: ConsistencyBracketMode;
	bracketPairs?: string;
	kanjiBoundaryGuard?: boolean;
}

export class ConsistencyMatcher {
	private root: TrieNode = {};
	private count = 0;
	private bracketMode: ConsistencyBracketMode;
	private bracketPairs: BracketPair[];
	private kanjiBoundaryGuard: boolean;

	constructor(
		rules: Array<{ rule: ConsistencyRule; sourceFileName?: string }>,
		options?: ConsistencyMatcherOptions,
	) {
		this.bracketMode = options?.bracketMode ?? 'ignore';
		this.bracketPairs = parseBracketPairs(options?.bracketPairs ?? DEFAULT_BRACKET_PAIRS);
		this.kanjiBoundaryGuard = options?.kanjiBoundaryGuard ?? true;

		for (const item of rules) {
			if (item.rule.disabled || !Array.isArray(item.rule.group) || item.rule.group.length < 2) {
				continue;
			}
			this.count++;
			for (const word of item.rule.group) {
				if (!word || word.length === 0) continue;
				this.insert(word, {
					rule: item.rule,
					variant: word,
					sourceFileName: item.sourceFileName,
				});
			}
		}
	}

	get isEmpty(): boolean {
		return this.count === 0;
	}

	getBracketMode(): ConsistencyBracketMode {
		return this.bracketMode;
	}

	private shouldSkipByKanjiBoundary(
		variant: string,
		text: string,
		from: number,
		to: number,
		textLen: number,
	): boolean {
		if (!this.kanjiBoundaryGuard) {
			return false;
		}
		const vLen = variant.length;
		// If variant starts with a single kanji (or 1-char variant), skip if preceding char is kanji (part of compound word)
		if (isKanjiChar(variant.charCodeAt(0))) {
			const isSingleKanjiAtStart = vLen === 1 || !isKanjiChar(variant.charCodeAt(1));
			if (isSingleKanjiAtStart) {
				const prevChar = from > 0 ? text.charCodeAt(from - 1) : 0;
				if (isKanjiChar(prevChar)) {
					return true;
				}
			}
		}
		// If variant ends with a single kanji (or 1-char variant), skip if following char is kanji (e.g. "る時" + "間" in "る時間", "の様" + "子")
		if (isKanjiChar(variant.charCodeAt(vLen - 1))) {
			const isSingleKanjiAtEnd = vLen === 1 || !isKanjiChar(variant.charCodeAt(vLen - 2));
			if (isSingleKanjiAtEnd) {
				const nextChar = to < textLen ? text.charCodeAt(to) : 0;
				if (isKanjiChar(nextChar)) {
					return true;
				}
			}
		}
		return false;
	}

	private shouldSkipByExcludePhrases(
		variant: string,
		excludePhrases: string[] | undefined,
		text: string,
		from: number,
		_to: number,
		textLen: number,
	): boolean {
		if (!excludePhrases || excludePhrases.length === 0) {
			return false;
		}
		const vLen = variant.length;
		for (const phrase of excludePhrases) {
			if (!phrase) continue;
			const pLen = phrase.length;
			let searchPos = 0;
			// Check every occurrence of variant within the exclusion phrase
			while (searchPos <= pLen - vLen) {
				const idx = phrase.indexOf(variant, searchPos);
				if (idx === -1) break;
				const phraseStart = from - idx;
				if (phraseStart >= 0 && phraseStart + pLen <= textLen) {
					if (text.startsWith(phrase, phraseStart)) {
						return true;
					}
				}
				searchPos = idx + 1;
			}
		}
		return false;
	}

	private insert(word: string, entry: ConsistencyMatchEntry): void {
		let curr = this.root;
		for (let i = 0; i < word.length; i++) {
			const code = word.charCodeAt(i);
			if (!curr.children) {
				curr.children = new Map();
			}
			let next = curr.children.get(code);
			if (!next) {
				next = {};
				curr.children.set(code, next);
			}
			curr = next;
		}
		if (!curr.entries) {
			curr.entries = [];
		}
		curr.entries.push(entry);
	}

	/**
	 * Finds all occurrences of consistency dictionary variants in the given text.
	 */
	findOccurrences(
		text: string,
		options: {
			baseOffset?: number;
			ignoreCodeBlocks?: boolean;
			ignoreFrontmatter?: boolean;
			frontmatterRange?: { from: number; to: number } | null;
			startLine?: number;
			startOffset?: number;
			ignoredRanges?: Array<{ from: number; to: number }>;
		} = {},
	): ConsistencyOccurrence[] {
		if (this.isEmpty || !this.root.children || text.length === 0) {
			return [];
		}

		const baseOffset = options.baseOffset ?? 0;
		const ignoredRanges = options.ignoredRanges ?? getEffectiveIgnoredRanges(text, options);
		if (
			ignoredRanges.length === 1 &&
			ignoredRanges[0] &&
			ignoredRanges[0].from === 0 &&
			ignoredRanges[0].to >= text.length
		) {
			return [];
		}
		const checkBrackets = this.bracketPairs.length > 0;
		const bracketRanges = checkBrackets ? findBracketRanges(text, this.bracketPairs) : [];
		const occurrences: ConsistencyOccurrence[] = [];

		const textLen = text.length;
		const rootChildren = this.root.children;
		const scanStart =
			ignoredRanges[0] && ignoredRanges[0].from === 0 ? ignoredRanges[0].to : 0;
		// Reuse a single Map across all character positions to avoid 1M+ allocations on huge documents
		const ruleMatchesAtI = new Map<string, ConsistencyOccurrence>();
		for (let i = scanStart; i < textLen; i++) {
			let curr: TrieNode | undefined = rootChildren.get(text.charCodeAt(i));
			if (!curr) continue;

			for (let j = i; j < textLen;) {
				if (curr.entries) {
					if (!(ignoredRanges.length > 0 && isInsideRanges(i, j + 1, ignoredRanges))) {
						const insideBracket =
							checkBrackets && isInsideRanges(i, j + 1, bracketRanges);
						if (!(this.bracketMode === 'exclude' && insideBracket)) {
							for (const entry of curr.entries) {
								if (this.shouldSkipByKanjiBoundary(entry.variant, text, i, j + 1, textLen)) {
									continue;
								}
								if (
									this.shouldSkipByExcludePhrases(
										entry.variant,
										entry.rule.excludePhrases,
										text,
										i,
										j + 1,
										textLen,
									)
								) {
									continue;
								}

								const existing = ruleMatchesAtI.get(entry.rule.id);
								if (!existing || j + 1 - i > existing.to - existing.from) {
									ruleMatchesAtI.set(entry.rule.id, {
										ruleId: entry.rule.id,
										variant: entry.variant,
										from: baseOffset + i,
										to: baseOffset + j + 1,
										rule: entry.rule,
										sourceFileName: entry.sourceFileName,
										inBracket: insideBracket,
									});
								}
							}
						}
					}
				}
				j++;
				if (j >= textLen) break;
				curr = curr.children?.get(text.charCodeAt(j));
				if (!curr) break;
			}

			if (ruleMatchesAtI.size > 0) {
				for (const match of ruleMatchesAtI.values()) {
					occurrences.push(match);
				}
				ruleMatchesAtI.clear();
			}
		}

		return occurrences;
	}

	scan(text: string, options: ScanOptions = {}): LintIssue[] {
		if (this.isEmpty || !this.root.children || text.length === 0) {
			return [];
		}

		const baseOffset = options.baseOffset ?? 0;
		const lineStarts = options.lineStarts ?? buildLineStarts(text);
		const occurrences = this.findOccurrences(text, {
			baseOffset,
			ignoreCodeBlocks: options.ignoreCodeBlocks,
			ignoreFrontmatter: options.ignoreFrontmatter,
			frontmatterRange: options.frontmatterRange,
			startLine: options.startLine,
			startOffset: options.startOffset,
			ignoredRanges: options.ignoredRanges,
		});

		// Record occurrences grouped by bucket key (ruleId + optional bracket context)
		const ruleOccurrences = new Map<
			string,
			{
				rule: ConsistencyRule;
				sourceFileName?: string;
				occurrences: ConsistencyOccurrence[];
			}
		>();

		for (const occ of occurrences) {
			const bucketKey =
				this.bracketMode === 'separate' && occ.inBracket
					? getConsistencyBucketKey(occ.ruleId, occ.inBracket)
					: occ.ruleId;
			let rec = ruleOccurrences.get(bucketKey);
			if (!rec) {
				rec = {
					rule: occ.rule,
					sourceFileName: occ.sourceFileName,
					occurrences: [],
				};
				ruleOccurrences.set(bucketKey, rec);
			}
			rec.occurrences.push(occ);
		}

		const issues: LintIssue[] = [];

		for (const rec of ruleOccurrences.values()) {
			const distinctVariants = new Set(rec.occurrences.map((o) => o.variant));
			// If two or more distinct variants from this group appear, flag consistency issues
			if (distinctVariants.size >= 2) {
				const displayMsg = getConsistencyMessage(rec.rule);

				for (const occ of rec.occurrences) {
					const pos = offsetToPosition(occ.from - baseOffset, lineStarts);
					const issue: LintIssue = {
						id: `${rec.rule.id}-${occ.from}-${occ.to}`,
						ruleId: rec.rule.id,
						from: occ.from,
						to: occ.to,
						line: pos.line,
						col: pos.col,
						message: displayMsg,
						severity: rec.rule.severity,
						matchedText: occ.variant,
						sourceFileName: rec.sourceFileName,
						ruleGroup: rec.rule.group,
					};
					if (occ.inBracket !== undefined) {
						issue.inBracket = occ.inBracket;
					}
					issues.push(issue);
				}
			}
		}

		return issues;
	}

	/**
	 * Asynchronously scans text for consistency issues with cooperative event-loop yielding.
	 */
	public async scanAsync(
		text: string,
		options: ScanOptions = {},
	): Promise<LintIssue[] | null> {
		if (this.isEmpty || !this.root.children || text.length === 0) {
			return [];
		}

		const token = options.cancellationToken;
		if (token?.isCancelled) return null;

		const baseOffset = options.baseOffset ?? 0;
		const lineStarts = options.lineStarts ?? buildLineStarts(text);
		const ruleOccurrences = new Map<
			string,
			{
				rule: ConsistencyRule;
				sourceFileName?: string;
				occurrences: Array<{ variant: string; from: number; to: number; inBracket?: boolean }>;
			}
		>();

		const ignoredRanges = options.ignoredRanges ?? getEffectiveIgnoredRanges(text, options);
		if (
			ignoredRanges.length === 1 &&
			ignoredRanges[0] &&
			ignoredRanges[0].from === 0 &&
			ignoredRanges[0].to >= text.length
		) {
			return [];
		}
		const checkBrackets = this.bracketPairs.length > 0;
		const bracketRanges = checkBrackets ? findBracketRanges(text, this.bracketPairs) : [];

		const textLen = text.length;
		const rootChildren = this.root.children;
		const chunkSize = 25000;
		const scanStart =
			ignoredRanges[0] && ignoredRanges[0].from === 0 ? ignoredRanges[0].to : 0;
		const ruleMatchesAtI = new Map<
			string,
			{ entry: ConsistencyMatchEntry; from: number; to: number; inBracket?: boolean }
		>();

		for (let i = scanStart; i < textLen; i++) {
			if (i > 0 && i % chunkSize === 0) {
				if (token?.isCancelled) return null;
				await yieldToEventLoop();
				if (options.onProgress) {
					options.onProgress({
						percent: Math.floor((i / textLen) * 75),
						stage: 'consistency',
					});
				}
			}

			let curr: TrieNode | undefined = rootChildren.get(text.charCodeAt(i));
			if (!curr) continue;

			for (let j = i; j < textLen;) {
				if (curr.entries) {
					if (!(ignoredRanges.length > 0 && isInsideRanges(i, j + 1, ignoredRanges))) {
						const insideBracket =
							checkBrackets && isInsideRanges(i, j + 1, bracketRanges);
						if (!(this.bracketMode === 'exclude' && insideBracket)) {
							for (const entry of curr.entries) {
								if (this.shouldSkipByKanjiBoundary(entry.variant, text, i, j + 1, textLen)) {
									continue;
								}
								if (
									this.shouldSkipByExcludePhrases(
										entry.variant,
										entry.rule.excludePhrases,
										text,
										i,
										j + 1,
										textLen,
									)
								) {
									continue;
								}

								const existing = ruleMatchesAtI.get(entry.rule.id);
								if (!existing || j + 1 - i > existing.to - existing.from) {
									ruleMatchesAtI.set(entry.rule.id, {
										entry,
										from: i,
										to: j + 1,
										inBracket: insideBracket,
									});
								}
							}
						}
					}
				}
				j++;
				if (j >= textLen) break;
				curr = curr.children?.get(text.charCodeAt(j));
				if (!curr) break;
			}

			if (ruleMatchesAtI.size > 0) {
				for (const m of ruleMatchesAtI.values()) {
					const bucketKey =
						this.bracketMode === 'separate' && m.inBracket
							? getConsistencyBucketKey(m.entry.rule.id, m.inBracket)
							: m.entry.rule.id;
					let rec = ruleOccurrences.get(bucketKey);
					if (!rec) {
						rec = {
							rule: m.entry.rule,
							sourceFileName: m.entry.sourceFileName,
							occurrences: [],
						};
						ruleOccurrences.set(bucketKey, rec);
					}
					rec.occurrences.push({
						variant: m.entry.variant,
						from: m.from,
						to: m.to,
						inBracket: m.inBracket,
					});
				}
				ruleMatchesAtI.clear();
			}
		}

		if (token?.isCancelled) return null;

		if (options.onProgress) {
			options.onProgress({ percent: 75, stage: 'consistency' });
		}

		// Optionally collect occurrences to eliminate double-scanning in createInitialDocumentState
		if (options.collectedOccurrences) {
			for (const rec of ruleOccurrences.values()) {
				for (const occ of rec.occurrences) {
					const collectedOcc: ConsistencyOccurrence = {
						ruleId: rec.rule.id,
						variant: occ.variant,
						from: baseOffset + occ.from,
						to: baseOffset + occ.to,
						rule: rec.rule,
						sourceFileName: rec.sourceFileName,
					};
					if (occ.inBracket !== undefined) {
						collectedOcc.inBracket = occ.inBracket;
					}
					options.collectedOccurrences.push(collectedOcc);
				}
			}
		}

		const issues: LintIssue[] = [];
		const totalRules = ruleOccurrences.size;
		let ruleCount = 0;

		for (const rec of ruleOccurrences.values()) {
			ruleCount++;
			if (ruleCount % 200 === 0) {
				if (token?.isCancelled) return null;
				await yieldToEventLoop();
				if (options.onProgress && totalRules > 0) {
					const pct = 75 + Math.floor((ruleCount / totalRules) * 20);
					options.onProgress({ percent: pct, stage: 'consistency' });
				}
			}

			const distinctVariants = new Set(rec.occurrences.map((o) => o.variant));
			if (distinctVariants.size >= 2) {
				const displayMsg = getConsistencyMessage(rec.rule);

				for (const occ of rec.occurrences) {
					const pos = offsetToPosition(occ.from, lineStarts);
					const issue: LintIssue = {
						id: `${rec.rule.id}-${baseOffset + occ.from}-${baseOffset + occ.to}`,
						ruleId: rec.rule.id,
						from: baseOffset + occ.from,
						to: baseOffset + occ.to,
						line: pos.line,
						col: pos.col,
						message: displayMsg,
						severity: rec.rule.severity,
						matchedText: occ.variant,
						sourceFileName: rec.sourceFileName,
						ruleGroup: rec.rule.group,
					};
					if (occ.inBracket !== undefined) {
						issue.inBracket = occ.inBracket;
					}
					issues.push(issue);
				}
			}
		}

		if (token?.isCancelled) return null;

		if (options.onProgress) {
			options.onProgress({ percent: 96, stage: 'consistency' });
		}
		await yieldToEventLoop();

		issues.sort((a, b) => a.from - b.from || a.to - b.to);

		if (options.onProgress) {
			options.onProgress({ percent: 98, stage: 'consistency' });
		}

		return issues;
	}
}

/**
 * Builds an array containing the starting offset of each line.
 * This enables O(log L) binary search for line/col lookup even in very large documents.
 */
export function buildLineStarts(text: string): number[] {
	const lineStarts: number[] = [0];
	for (let i = 0; i < text.length; i++) {
		if (text.charCodeAt(i) === 10) {
			// '\n'
			lineStarts.push(i + 1);
		}
	}
	return lineStarts;
}

/**
 * Finds the 1-based line and 0-based column for an offset using binary search on lineStarts.
 */
export function offsetToPosition(
	offset: number,
	lineStarts: number[],
): { line: number; col: number } {
	let low = 0;
	let high = lineStarts.length - 1;
	let lineIndex = 0;
	let lineStartOffset = 0;

	while (low <= high) {
		const mid = (low + high) >> 1;
		const midOffset = lineStarts[mid];
		if (midOffset !== undefined && midOffset <= offset) {
			lineIndex = mid;
			lineStartOffset = midOffset;
			low = mid + 1;
		} else {
			high = mid - 1;
		}
	}

	return {
		line: lineIndex + 1, // 1-based line
		col: offset - lineStartOffset, // 0-based column
	};
}

/**
 * Detects the range of YAML frontmatter at the beginning of markdown text, if present.
 * Returns null if no valid frontmatter is found.
 */
export function findFrontmatterRange(text: string): { from: number; to: number } | null {
	if (!text || text.length < 4) {
		return null;
	}

	let offset = 0;
	if (text.charCodeAt(0) === 0xfeff) {
		offset = 1;
	}

	// Must start with "---"
	if (!text.startsWith('---', offset)) {
		return null;
	}

	// First line must contain only "---" followed by optional whitespace and newline
	const firstLineEnd = text.indexOf('\n', offset);
	if (firstLineEnd === -1) {
		return null;
	}
	const nextLineStart = firstLineEnd + 1;
	let firstLineTrimmedEnd = firstLineEnd;
	if (firstLineTrimmedEnd > offset && text.charCodeAt(firstLineTrimmedEnd - 1) === 13) {
		firstLineTrimmedEnd--;
	}
	const firstLineContent = text.slice(offset + 3, firstLineTrimmedEnd).trim();
	if (firstLineContent.length > 0) {
		return null;
	}

	let lineStartOffset = nextLineStart;
	// Safety limit: avoid searching excessively deep into huge unclosed files
	const maxScanLimit = Math.min(text.length, 100000);

	while (lineStartOffset < text.length) {
		if (lineStartOffset > maxScanLimit) {
			return null;
		}

		let lineEnd = text.indexOf('\n', lineStartOffset);
		let nextStart: number;
		if (lineEnd === -1) {
			lineEnd = text.length;
			nextStart = text.length;
		} else {
			nextStart = lineEnd + 1;
			if (lineEnd > lineStartOffset && text.charCodeAt(lineEnd - 1) === 13) {
				lineEnd--;
			}
		}

		const line = text.slice(lineStartOffset, lineEnd).trim();
		if (line === '---' || line === '...') {
			return { from: 0, to: nextStart };
		}

		lineStartOffset = nextStart;
	}

	return null;
}

/**
 * Finds all fenced code block ranges (``` or ~~~) in markdown text.
 */
export function findCodeBlockRanges(
	text: string,
	startOffset = 0,
): Array<{ from: number; to: number }> {
	const ranges: Array<{ from: number; to: number }> = [];
	let lineStartOffset = Math.max(0, startOffset);
	let inCodeBlock = false;
	let blockStart = 0;
	let codeBlockFence = '';

	while (lineStartOffset < text.length) {
		let lineEnd = text.indexOf('\n', lineStartOffset);
		let nextLineStart: number;
		if (lineEnd === -1) {
			lineEnd = text.length;
			nextLineStart = text.length;
		} else {
			nextLineStart = lineEnd + 1;
			if (lineEnd > lineStartOffset && text.charCodeAt(lineEnd - 1) === 13) {
				lineEnd--;
			}
		}

		// Fast-path: a fenced code block can only start with up to 3 spaces followed by '`' (96) or '~' (126)
		const firstCode = lineStartOffset < lineEnd ? text.charCodeAt(lineStartOffset) : 0;
		if (firstCode === 32 || firstCode === 96 || firstCode === 126) {
			let p = lineStartOffset;
			const maxSpaceEnd = Math.min(lineEnd, lineStartOffset + 3);
			while (p < maxSpaceEnd && text.charCodeAt(p) === 32) {
				p++;
			}
			const fenceCode = p < lineEnd ? text.charCodeAt(p) : 0;
			if (fenceCode === 96 || fenceCode === 126) {
				let fenceEnd = p;
				while (fenceEnd < lineEnd && text.charCodeAt(fenceEnd) === fenceCode) {
					fenceEnd++;
				}
				if (fenceEnd - p >= 3) {
					const fenceChar = fenceCode === 96 ? '`' : '~';
					if (!inCodeBlock) {
						inCodeBlock = true;
						blockStart = lineStartOffset;
						codeBlockFence = fenceChar;
					} else if (fenceChar === codeBlockFence) {
						inCodeBlock = false;
						ranges.push({ from: blockStart, to: nextLineStart });
						codeBlockFence = '';
					}
				}
			}
		}

		lineStartOffset = nextLineStart;
	}

	if (inCodeBlock) {
		ranges.push({ from: blockStart, to: text.length });
	}

	return ranges;
}

/**
 * Checks if a [from, to] range is inside any sorted, non-overlapping ranges using O(log R) binary search.
 */
export function isInsideRanges(
	from: number,
	to: number,
	ranges: Array<{ from: number; to: number }>,
): boolean {
	let low = 0;
	let high = ranges.length - 1;
	while (low <= high) {
		const mid = (low + high) >> 1;
		const r = ranges[mid];
		if (!r) break;
		if (r.to <= from) {
			low = mid + 1;
		} else if (r.from > from) {
			high = mid - 1;
		} else {
			return from >= r.from && to <= r.to;
		}
	}
	return false;
}

export interface ScanProgress {
	percent: number;
	stage: string;
}

/**
 * Computes the 0-based character offset where the given 1-based line begins.
 * Returns 0 if startLine <= 1, and text.length if the document has fewer lines than startLine.
 */
export function getLineStartOffset(
	text: string,
	startLine: number,
	lineStarts?: number[],
): number {
	if (!Number.isFinite(startLine) || startLine <= 1) {
		return 0;
	}
	const targetLine = Math.floor(startLine);
	if (lineStarts) {
		return targetLine - 1 < lineStarts.length ? (lineStarts[targetLine - 1] ?? text.length) : text.length;
	}
	let currentLine = 1;
	let pos = 0;
	while (currentLine < targetLine) {
		const nl = text.indexOf('\n', pos);
		if (nl === -1) {
			return text.length;
		}
		pos = nl + 1;
		currentLine++;
	}
	return pos;
}

/**
 * Options for scanning text.
 */
export interface ScanOptions {
	/** Offset to add to all returned issue positions (used when scanning a section) */
	baseOffset?: number;
	/** Pre-built line starts array if already computed */
	lineStarts?: number[];
	/** Maximum number of issues to return (guard against catastrophic runaway) */
	maxIssues?: number;
	/** Optional consistency matcher for multi-variant inconsistency checks */
	consistencyMatcher?: ConsistencyMatcher;
	/** Whether to ignore matches inside fenced code blocks (default true) */
	ignoreCodeBlocks?: boolean;
	/** Whether to ignore matches inside frontmatter (default true) */
	ignoreFrontmatter?: boolean;
	/** Pre-computed frontmatter range in entire document coordinates if already known */
	frontmatterRange?: { from: number; to: number } | null;
	/** 1-based line number from which linting starts (0 or <= 1 means no restriction) */
	startLine?: number;
	/** Pre-computed 0-based start offset in entire document coordinates */
	startOffset?: number;
	/** Cancellation token to abort long-running asynchronous scans */
	cancellationToken?: CancellationToken;
	/** Progress callback reported periodically during large document scans */
	onProgress?: (progress: ScanProgress) => void;
	/** Optional array to receive all collected consistency occurrences without re-scanning */
	collectedOccurrences?: ConsistencyOccurrence[];
	/** Pre-computed ignored ranges in text-relative coordinates to avoid redundant full-text scans */
	ignoredRanges?: Array<{ from: number; to: number }>;
}

/**
 * Calculates all non-overlapping ignored ranges in text (frontmatter, start-line prefix, and/or code blocks)
 * sorted ascending by starting offset.
 */
export function getEffectiveIgnoredRanges(
	text: string,
	options: {
		baseOffset?: number;
		ignoreCodeBlocks?: boolean;
		ignoreFrontmatter?: boolean;
		frontmatterRange?: { from: number; to: number } | null;
		startLine?: number;
		startOffset?: number;
	} = {},
): Array<{ from: number; to: number }> {
	const ignoreCodeBlocks = options.ignoreCodeBlocks !== false;
	const ignoreFrontmatter = options.ignoreFrontmatter !== false;
	const baseOffset = options.baseOffset ?? 0;

	let sliceFmRange: { from: number; to: number } | null = null;
	if (ignoreFrontmatter) {
		let docFm = options.frontmatterRange;
		if (docFm === undefined && baseOffset === 0) {
			docFm = findFrontmatterRange(text);
		}
		if (docFm) {
			const sliceFrom = Math.max(0, docFm.from - baseOffset);
			const sliceTo = Math.max(0, Math.min(text.length, docFm.to - baseOffset));
			if (sliceFrom < sliceTo) {
				sliceFmRange = { from: sliceFrom, to: sliceTo };
			}
		}
	}

	let sliceStartOffset = 0;
	let docStartOffset = options.startOffset;
	if (docStartOffset === undefined && baseOffset === 0 && options.startLine && options.startLine > 1) {
		docStartOffset = getLineStartOffset(text, options.startLine);
	}
	if (docStartOffset !== undefined && docStartOffset > baseOffset) {
		sliceStartOffset = Math.min(text.length, docStartOffset - baseOffset);
	}

	const prefixEnd = Math.max(
		sliceStartOffset,
		sliceFmRange && sliceFmRange.from === 0 ? sliceFmRange.to : 0,
	);

	const ranges: Array<{ from: number; to: number }> = [];
	if (prefixEnd > 0) {
		ranges.push({ from: 0, to: prefixEnd });
	} else if (sliceFmRange) {
		ranges.push(sliceFmRange);
	}

	if (ignoreCodeBlocks) {
		const cbStartOffset = sliceFmRange ? sliceFmRange.to : 0;
		const codeBlockRanges = findCodeBlockRanges(text, cbStartOffset);
		for (const cb of codeBlockRanges) {
			const last = ranges[ranges.length - 1];
			if (last && cb.from <= last.to) {
				last.to = Math.max(last.to, cb.to);
			} else {
				ranges.push(cb);
			}
		}
	}

	return ranges;
}

/**
 * Scans a text buffer using the compiled rules and returns detected issues.
 */
export function scanText(
	text: string,
	rules: CompiledRule[],
	options: ScanOptions = {},
): LintIssue[] {
	const baseOffset = options.baseOffset ?? 0;
	const lineStarts = options.lineStarts ?? buildLineStarts(text);
	const maxIssues = options.maxIssues ?? 5000;
	const ignoredRanges = getEffectiveIgnoredRanges(text, options);
	if (
		ignoredRanges.length === 1 &&
		ignoredRanges[0] &&
		ignoredRanges[0].from === 0 &&
		ignoredRanges[0].to >= text.length
	) {
		if (options.onProgress) {
			options.onProgress({ percent: 100, stage: 'complete' });
		}
		return [];
	}
	const issues: LintIssue[] = [];

	for (const compiled of rules) {
		const { rule, sourceFileName, regex } = compiled;
		regex.lastIndex = 0;

		let match: RegExpExecArray | null;
		while ((match = regex.exec(text)) !== null) {
			const matchedText = match[0];
			const matchLength = matchedText.length;
			const fromInText = match.index;
			const toInText = fromInText + matchLength;

			// Guard against zero-width matches to avoid infinite loop
			if (matchLength === 0) {
				regex.lastIndex = fromInText + 1;
				if (regex.lastIndex > text.length) {
					break;
				}
				continue;
			}

			if (ignoredRanges.length > 0 && isInsideRanges(fromInText, toInText, ignoredRanges)) {
				continue;
			}

			const pos = offsetToPosition(fromInText, lineStarts);

			issues.push({
				id: `${rule.id}-${baseOffset + fromInText}-${baseOffset + toInText}`,
				ruleId: rule.id,
				from: baseOffset + fromInText,
				to: baseOffset + toInText,
				line: pos.line,
				col: pos.col,
				message: rule.message,
				severity: rule.severity,
				matchedText,
				expected: rule.expected,
				sourceFileName,
			});

			if (issues.length >= maxIssues) {
				break;
			}
		}

		if (issues.length >= maxIssues) {
			break;
		}
	}

	// Scan consistency rules if provided (never capped by maxIssues so all occurrences are reported)
	if (options.consistencyMatcher && !options.consistencyMatcher.isEmpty) {
		const consistencyIssues = options.consistencyMatcher.scan(text, {
			baseOffset,
			lineStarts,
			ignoreCodeBlocks: options.ignoreCodeBlocks,
			ignoreFrontmatter: options.ignoreFrontmatter,
			frontmatterRange: options.frontmatterRange,
			startLine: options.startLine,
			startOffset: options.startOffset,
			ignoredRanges,
		});
		issues.push(...consistencyIssues);
	}

	// Sort issues by start position ascending, then end position ascending
	issues.sort((a, b) => a.from - b.from || a.to - b.to);

	return issues;
}

/**
 * Asynchronously scans text with cooperative multitasking, yielding to the event loop
 * and reporting progress to keep the UI completely responsive on large documents.
 * Returns null if cancelled via the cancellationToken.
 */
export async function scanTextAsync(
	text: string,
	rules: CompiledRule[],
	options: ScanOptions = {},
): Promise<LintIssue[] | null> {
	const token = options.cancellationToken;
	if (token?.isCancelled) return null;

	// For small texts (< 30,000 characters), execute synchronously for best responsiveness
	if (text.length < 30000) {
		return scanText(text, rules, options);
	}

	const baseOffset = options.baseOffset ?? 0;
	const lineStarts = options.lineStarts ?? buildLineStarts(text);
	const maxIssues = options.maxIssues ?? 5000;
	const ignoredRanges = getEffectiveIgnoredRanges(text, options);
	if (
		ignoredRanges.length === 1 &&
		ignoredRanges[0] &&
		ignoredRanges[0].from === 0 &&
		ignoredRanges[0].to >= text.length
	) {
		if (options.onProgress) {
			options.onProgress({ percent: 100, stage: 'complete' });
		}
		return [];
	}
	const issues: LintIssue[] = [];

	const totalStages =
		rules.length + (options.consistencyMatcher && !options.consistencyMatcher.isEmpty ? 1 : 0);
	let currentStage = 0;

	// 1. Scan regex and text replacement rules
	for (let ruleIdx = 0; ruleIdx < rules.length; ruleIdx++) {
		if (token?.isCancelled) return null;

		const compiled = rules[ruleIdx];
		if (!compiled) continue;
		const { rule, sourceFileName, regex } = compiled;
		regex.lastIndex = 0;

		let match: RegExpExecArray | null;
		let matchCount = 0;
		while ((match = regex.exec(text)) !== null) {
			matchCount++;
			if (matchCount % 500 === 0) {
				if (token?.isCancelled) return null;
				await yieldToEventLoop();
			}

			const matchedText = match[0];
			const matchLength = matchedText.length;
			const fromInText = match.index;
			const toInText = fromInText + matchLength;

			if (matchLength === 0) {
				regex.lastIndex = fromInText + 1;
				if (regex.lastIndex > text.length) {
					break;
				}
				continue;
			}

			if (ignoredRanges.length > 0 && isInsideRanges(fromInText, toInText, ignoredRanges)) {
				continue;
			}

			const pos = offsetToPosition(fromInText, lineStarts);

			issues.push({
				id: `${rule.id}-${baseOffset + fromInText}-${baseOffset + toInText}`,
				ruleId: rule.id,
				from: baseOffset + fromInText,
				to: baseOffset + toInText,
				line: pos.line,
				col: pos.col,
				message: rule.message,
				severity: rule.severity,
				matchedText,
				expected: rule.expected,
				sourceFileName,
			});

			if (issues.length >= maxIssues) {
				break;
			}
		}

		currentStage++;
		if (options.onProgress && totalStages > 0) {
			const percent = Math.min(90, Math.floor((currentStage / totalStages) * 100));
			options.onProgress({ percent, stage: rule.id });
		}

		// Yield to event loop periodically
		if (ruleIdx % 5 === 0) {
			await yieldToEventLoop();
		}

		if (issues.length >= maxIssues) {
			break;
		}
	}

	if (token?.isCancelled) return null;

	// 2. Scan consistency rules (never capped by maxIssues so all occurrences are reported)
	if (options.consistencyMatcher && !options.consistencyMatcher.isEmpty) {
		const consistencyIssues = await options.consistencyMatcher.scanAsync(text, {
			baseOffset,
			lineStarts,
			cancellationToken: token,
			collectedOccurrences: options.collectedOccurrences,
			ignoreCodeBlocks: options.ignoreCodeBlocks,
			ignoreFrontmatter: options.ignoreFrontmatter,
			frontmatterRange: options.frontmatterRange,
			startLine: options.startLine,
			startOffset: options.startOffset,
			ignoredRanges,
			onProgress: (progress) => {
				if (options.onProgress) {
					const basePct = Math.floor((rules.length / totalStages) * 100);
					const combined = Math.min(
						99,
						basePct + Math.floor((progress.percent / 100) * (100 - basePct)),
					);
					options.onProgress({ percent: combined, stage: 'consistency' });
				}
			},
		});

		if (token?.isCancelled || consistencyIssues === null) {
			return null;
		}
		issues.push(...consistencyIssues);
	}

	if (token?.isCancelled) return null;

	issues.sort((a, b) => a.from - b.from || a.to - b.to);
	if (options.onProgress) {
		options.onProgress({ percent: 100, stage: 'complete' });
	}
	return issues;
}
