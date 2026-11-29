import { Rule, RuleCatalogItem, RuleFile, RuleSeverity } from '../rules/types';
import type en from '../lang/locale/en';

export const MAX_CATALOG_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_CATALOG_ITEMS = 500;
export const MAX_RULE_FILE_BYTES = 20 * 1024 * 1024; // 20 MB
export const MAX_RULES_PER_FILE = 50_000;
export const MAX_CONSISTENCY_GROUP_SIZE = 200;
export const MAX_EXCLUDE_PHRASES_SIZE = 500;
export const MAX_PATTERN_LENGTH = 2_000;
export const MAX_ID_LENGTH = 200;
export const MAX_NAME_LENGTH = 200;
export const MAX_MESSAGE_LENGTH = 2_000;
export const MAX_EXPECTED_LENGTH = 2_000;
export const MAX_DESCRIPTION_LENGTH = 10_000;
export const MAX_REGEX_QUANTIFIER = 1_000;

export type CatalogValidationErrorCode =
	| 'INVALID_URL'
	| 'INVALID_PATH'
	| 'INVALID_FILENAME'
	| 'SIZE_LIMIT'
	| 'INVALID_CATALOG'
	| 'INVALID_RULE_FILE'
	| 'INVALID_RULE'
	| 'UNSAFE_REGEX';

export type CatalogReasonKey = keyof typeof en;

export class CatalogValidationError extends Error {
	public readonly code: CatalogValidationErrorCode;
	public readonly reasonKey: CatalogReasonKey;
	public readonly reasonParams?: Record<string, string | number>;
	public readonly ruleId?: string;

	constructor(
		code: CatalogValidationErrorCode,
		message: string,
		reasonKey: CatalogReasonKey,
		options?: { ruleId?: string; reasonParams?: Record<string, string | number> },
	) {
		super(message);
		this.name = 'CatalogValidationError';
		this.code = code;
		this.reasonKey = reasonKey;
		this.reasonParams = options?.reasonParams;
		this.ruleId = options?.ruleId;
	}
}

const VALID_SEVERITIES = new Set<RuleSeverity>(['error', 'warning', 'info']);

/**
 * Normalizes an arbitrary value to a safe RuleSeverity ('error' | 'warning' | 'info').
 */
export function normalizeSeverity(severity: unknown): RuleSeverity {
	if (typeof severity === 'string' && VALID_SEVERITIES.has(severity as RuleSeverity)) {
		return severity as RuleSeverity;
	}
	return 'warning';
}

/**
 * Checks whether a hostname refers to localhost or a private LAN address (RFC 1918 / loopback / .local).
 */
export function isLocalOrPrivateHost(hostname: string): boolean {
	const host = hostname.trim().toLowerCase();
	if (!host) return false;

	if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local')) {
		return true;
	}

	// IPv6 loopback (URL.hostname preserves brackets in browsers/Node for IPv6 literals)
	if (host === '::1' || host === '[::1]') {
		return true;
	}

	// IPv4 literal check
	const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
	if (ipv4Match) {
		const a = Number(ipv4Match[1]);
		const b = Number(ipv4Match[2]);
		const c = Number(ipv4Match[3]);
		const d = Number(ipv4Match[4]);
		if (a > 255 || b > 255 || c > 255 || d > 255) {
			return false;
		}
		// 127.0.0.0/8 (loopback)
		if (a === 127) return true;
		// 10.0.0.0/8 (private)
		if (a === 10) return true;
		// 172.16.0.0/12 (private)
		if (a === 172 && b >= 16 && b <= 31) return true;
		// 192.168.0.0/16 (private)
		if (a === 192 && b === 168) return true;
	}

	return false;
}

/**
 * Validates that a catalog URL uses HTTPS, or HTTP only for localhost / private LAN addresses.
 */
export function validateCatalogUrl(rawUrl: string): URL {
	let parsed: URL;
	try {
		parsed = new URL(rawUrl.trim());
	} catch {
		throw new CatalogValidationError(
			'INVALID_URL',
			`Invalid catalog URL: ${rawUrl}`,
			'CATALOG_ERR_INVALID_URL',
		);
	}

	if (parsed.protocol === 'https:') {
		return parsed;
	}

	if (parsed.protocol === 'http:' && isLocalOrPrivateHost(parsed.hostname)) {
		return parsed;
	}

	throw new CatalogValidationError(
		'INVALID_URL',
		`Unsupported or insecure catalog URL protocol: ${parsed.protocol}`,
		'CATALOG_ERR_INVALID_URL',
	);
}

function hasControlChar(str: string): boolean {
	for (let i = 0; i < str.length; i++) {
		const code = str.charCodeAt(i);
		if (code < 0x20 || code === 0x7f) {
			return true;
		}
	}
	return false;
}

/**
 * Validates that a rule file name is a safe single-segment filename without traversal or reserved characters.
 */
export function validateSafeRuleFileName(fileName: string): string {
	const clean = fileName.trim();
	if (!clean || clean.length > MAX_NAME_LENGTH) {
		throw new CatalogValidationError(
			'INVALID_FILENAME',
			`Invalid rule file name: "${fileName}"`,
			'CATALOG_ERR_INVALID_FILENAME',
		);
	}

	// Reject control characters, path separators, OS-reserved chars, and traversal sequences
	if (
		hasControlChar(clean) ||
		/[/\\<>:"|?*]/.test(clean) ||
		clean === '.' ||
		clean === '..' ||
		clean.includes('..')
	) {
		throw new CatalogValidationError(
			'INVALID_FILENAME',
			`Unsafe rule file name: "${fileName}"`,
			'CATALOG_ERR_INVALID_FILENAME',
		);
	}

	// Reject filenames with an empty stem such as ".md" or ".json"
	const stem = clean.replace(/\.(md|json)$/i, '');
	if (!stem || stem === '.') {
		throw new CatalogValidationError(
			'INVALID_FILENAME',
			`Rule file name has empty stem: "${fileName}"`,
			'CATALOG_ERR_INVALID_FILENAME',
		);
	}

	return clean;
}

/**
 * Validates a relative catalog item path and resolves it safely under the base URL.
 */
export function validateCatalogRulePath(
	rulePath: string,
	baseUrl: string,
): { resolvedUrl: string; fileName: string } {
	if (typeof rulePath !== 'string') {
		throw new CatalogValidationError(
			'INVALID_PATH',
			'Catalog item path must be a string.',
			'CATALOG_ERR_INVALID_PATH',
		);
	}

	const trimmed = rulePath.trim();
	if (!trimmed) {
		throw new CatalogValidationError(
			'INVALID_PATH',
			'Catalog item path cannot be empty.',
			'CATALOG_ERR_INVALID_PATH',
		);
	}

	// Reject control chars, backslashes, query/fragment, URL schemes, or leading slash
	if (
		hasControlChar(trimmed) ||
		/[\\?#]/.test(trimmed) ||
		trimmed.includes('://') ||
		trimmed.startsWith('/')
	) {
		throw new CatalogValidationError(
			'INVALID_PATH',
			`Unsafe catalog item path: "${rulePath}"`,
			'CATALOG_ERR_INVALID_PATH',
		);
	}

	const segments = trimmed.split('/');
	for (const seg of segments) {
		if (!seg || seg === '.' || seg === '..' || seg.includes('..')) {
			throw new CatalogValidationError(
				'INVALID_PATH',
				`Invalid path segment in "${rulePath}"`,
				'CATALOG_ERR_INVALID_PATH',
			);
		}
	}

	const lastSegment = segments[segments.length - 1] ?? '';
	if (!/\.(md|json)$/i.test(lastSegment)) {
		throw new CatalogValidationError(
			'INVALID_PATH',
			`Catalog item path must end with .md or .json: "${rulePath}"`,
			'CATALOG_ERR_INVALID_PATH',
		);
	}

	const fileName = validateSafeRuleFileName(lastSegment);

	const validatedBase = validateCatalogUrl(baseUrl);
	const normalizedBaseStr = `${validatedBase.toString().replace(/\/+$/, '')}/`;
	const normalizedBase = new URL(normalizedBaseStr);
	const resolved = new URL(trimmed, normalizedBase);

	if (
		resolved.origin !== normalizedBase.origin ||
		!resolved.pathname.startsWith(normalizedBase.pathname)
	) {
		throw new CatalogValidationError(
			'INVALID_PATH',
			`Catalog item path escapes base URL: "${rulePath}"`,
			'CATALOG_ERR_INVALID_PATH',
		);
	}

	return {
		resolvedUrl: resolved.toString(),
		fileName,
	};
}

interface RegexGroupFrame {
	hasQuantifier: boolean;
	alternationBranches: string[];
	currentBranchStart: number;
}

function readQuantifierInfo(
	pattern: string,
	pos: number,
): { endPos: number; isRepeating: boolean; maxCount: number } | null {
	const ch = pattern[pos];
	if (ch === '+' || ch === '*') {
		let endPos = pos + 1;
		if (pattern[endPos] === '?') endPos++;
		return { endPos, isRepeating: true, maxCount: Infinity };
	}
	if (ch === '?') {
		let endPos = pos + 1;
		if (pattern[endPos] === '?') endPos++;
		return { endPos, isRepeating: false, maxCount: 1 };
	}
	if (ch === '{') {
		const match = pattern.slice(pos).match(/^\{(\d+)(?:,(\d*))?\}/);
		if (match) {
			const min = Number(match[1]);
			const hasComma = match[0].includes(',');
			const maxStr = match[2];
			const max = !hasComma ? min : maxStr === '' ? Infinity : Number(maxStr);
			let endPos = pos + match[0].length;
			if (pattern[endPos] === '?') endPos++;
			return {
				endPos,
				isRepeating: max > 1,
				maxCount: Math.max(min, Number.isFinite(max) ? max : min),
			};
		}
	}
	return null;
}

function hasDangerousAlternation(branches: string[]): boolean {
	if (branches.length < 2) return false;
	const seen = new Set<string>();
	let hasWildcard = false;
	let hasComplementaryPair = false;
	const trimmedSet = new Set<string>();

	for (const raw of branches) {
		const b = raw.trim();
		if (b === '') {
			// Empty branch inside a quantified group, e.g. (a|)+
			return true;
		}
		if (seen.has(b)) {
			// Duplicate branch inside a quantified group, e.g. (a|a)+
			return true;
		}
		seen.add(b);
		trimmedSet.add(b);
		if (b === '.' || b === '[\\s\\S]' || b === '[\\S\\s]') {
			hasWildcard = true;
		}
	}

	if (
		(trimmedSet.has('\\s') && trimmedSet.has('\\S')) ||
		(trimmedSet.has('\\w') && trimmedSet.has('\\W')) ||
		(trimmedSet.has('\\d') && trimmedSet.has('\\D'))
	) {
		hasComplementaryPair = true;
	}

	return hasWildcard || hasComplementaryPair;
}

export interface RegexSafetyResult {
	safe: boolean;
	reason?: string;
	reasonKey?: CatalogReasonKey;
	reasonParams?: Record<string, string | number>;
}

/**
 * Performs static safety checks on a JavaScript regular expression to reject patterns
 * prone to catastrophic backtracking (ReDoS) or excessive resource usage.
 */
export function checkRegexSafety(pattern: string, flags?: string): RegexSafetyResult {
	if (typeof pattern !== 'string' || pattern.length === 0) {
		return {
			safe: false,
			reason: 'Empty regex pattern',
			reasonKey: 'CATALOG_ERR_REGEX_EMPTY',
		};
	}
	if (pattern.length > MAX_PATTERN_LENGTH) {
		return {
			safe: false,
			reason: `Regex pattern exceeds maximum length (${MAX_PATTERN_LENGTH})`,
			reasonKey: 'CATALOG_ERR_REGEX_TOO_LONG',
			reasonParams: { max: MAX_PATTERN_LENGTH },
		};
	}
	if (flags !== undefined && (typeof flags !== 'string' || flags.length > 10)) {
		return {
			safe: false,
			reason: 'Invalid regex flags',
			reasonKey: 'CATALOG_ERR_REGEX_INVALID_FLAGS',
		};
	}

	try {
		new RegExp(pattern, flags);
	} catch (err) {
		return {
			safe: false,
			reason: err instanceof Error ? err.message : 'Invalid regex syntax',
			reasonKey: 'CATALOG_ERR_REGEX_SYNTAX',
		};
	}

	const stack: RegexGroupFrame[] = [];
	let inCharClass = false;
	let i = 0;

	while (i < pattern.length) {
		const ch = pattern[i];

		if (ch === '\\') {
			i += 2;
			continue;
		}

		if (inCharClass) {
			if (ch === ']') {
				inCharClass = false;
			}
			i++;
			continue;
		}

		if (ch === '[') {
			inCharClass = true;
			i++;
			continue;
		}

		if (ch === '(') {
			let contentStart = i + 1;
			if (pattern[contentStart] === '?') {
				if (
					pattern.startsWith('(?:', i) ||
					pattern.startsWith('(?=', i) ||
					pattern.startsWith('(?!', i)
				) {
					contentStart = i + 3;
				} else if (
					pattern[i + 2] === '<' &&
					(pattern[i + 3] === '=' || pattern[i + 3] === '!')
				) {
					contentStart = i + 4;
				} else if (pattern[i + 2] === '<') {
					const nameEnd = pattern.indexOf('>', i + 3);
					if (nameEnd !== -1) {
						contentStart = nameEnd + 1;
					}
				}
			}
			stack.push({
				hasQuantifier: false,
				alternationBranches: [],
				currentBranchStart: contentStart,
			});
			i = contentStart;
			continue;
		}

		if (ch === '|' && stack.length > 0) {
			const top = stack[stack.length - 1]!;
			top.alternationBranches.push(pattern.slice(top.currentBranchStart, i));
			top.currentBranchStart = i + 1;
			i++;
			continue;
		}

		if (ch === ')') {
			const frame = stack.pop();
			const q = readQuantifierInfo(pattern, i + 1);
			if (q) {
				if (q.maxCount > MAX_REGEX_QUANTIFIER && Number.isFinite(q.maxCount)) {
					return {
						safe: false,
						reason: `Regex quantifier exceeds maximum limit (${MAX_REGEX_QUANTIFIER})`,
						reasonKey: 'CATALOG_ERR_REGEX_QUANTIFIER_LIMIT',
						reasonParams: { max: MAX_REGEX_QUANTIFIER },
					};
				}
				if (q.isRepeating && frame) {
					if (frame.hasQuantifier) {
						return {
							safe: false,
							reason: 'Nested quantifiers detected (potential ReDoS)',
							reasonKey: 'CATALOG_ERR_REGEX_NESTED_QUANTIFIER',
						};
					}
					frame.alternationBranches.push(pattern.slice(frame.currentBranchStart, i));
					if (hasDangerousAlternation(frame.alternationBranches)) {
						return {
							safe: false,
							reason: 'Ambiguous alternation under quantifier detected (potential ReDoS)',
							reasonKey: 'CATALOG_ERR_REGEX_AMBIGUOUS_ALTERNATION',
						};
					}
				}
				if (q.isRepeating && stack.length > 0) {
					stack[stack.length - 1]!.hasQuantifier = true;
				}
				i = q.endPos;
				continue;
			}
			if (frame?.hasQuantifier && stack.length > 0) {
				stack[stack.length - 1]!.hasQuantifier = true;
			}
			i++;
			continue;
		}

		const q = readQuantifierInfo(pattern, i);
		if (q) {
			if (q.maxCount > MAX_REGEX_QUANTIFIER && Number.isFinite(q.maxCount)) {
				return {
					safe: false,
					reason: `Regex quantifier exceeds maximum limit (${MAX_REGEX_QUANTIFIER})`,
					reasonKey: 'CATALOG_ERR_REGEX_QUANTIFIER_LIMIT',
					reasonParams: { max: MAX_REGEX_QUANTIFIER },
				};
			}
			if (q.isRepeating && stack.length > 0) {
				stack[stack.length - 1]!.hasQuantifier = true;
			}
			i = q.endPos;
			continue;
		}

		i++;
	}

	return { safe: true };
}

/**
 * Computes UTF-8 byte length of a string.
 */
export function getUtf8ByteLength(text: string): number {
	return new TextEncoder().encode(text).length;
}

/**
 * Validates catalog JSON items and enforces size and schema limits.
 */
export function validateCatalogItems(items: unknown, rawByteLength?: number): RuleCatalogItem[] {
	if (rawByteLength !== undefined && rawByteLength > MAX_CATALOG_BYTES) {
		throw new CatalogValidationError(
			'SIZE_LIMIT',
			`Catalog size exceeds maximum limit (${MAX_CATALOG_BYTES} bytes).`,
			'CATALOG_ERR_CATALOG_SIZE_LIMIT',
			{ reasonParams: { max: Math.round(MAX_CATALOG_BYTES / (1024 * 1024)) } },
		);
	}

	if (!Array.isArray(items)) {
		throw new CatalogValidationError(
			'INVALID_CATALOG',
			'Catalog JSON must be an array.',
			'CATALOG_ERR_INVALID_CATALOG',
		);
	}

	if (items.length > MAX_CATALOG_ITEMS) {
		throw new CatalogValidationError(
			'SIZE_LIMIT',
			`Catalog exceeds maximum item count (${MAX_CATALOG_ITEMS}).`,
			'CATALOG_ERR_CATALOG_ITEMS_LIMIT',
			{ reasonParams: { max: MAX_CATALOG_ITEMS } },
		);
	}

	const validated: RuleCatalogItem[] = [];
	for (let idx = 0; idx < items.length; idx++) {
		const raw: unknown = items[idx];
		if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
			throw new CatalogValidationError(
				'INVALID_CATALOG',
				`Catalog item at index ${idx} must be an object.`,
				'CATALOG_ERR_INVALID_CATALOG',
			);
		}
		const obj = raw as Record<string, unknown>;
		if (typeof obj.id !== 'string' || !obj.id.trim() || obj.id.length > MAX_ID_LENGTH) {
			throw new CatalogValidationError(
				'INVALID_CATALOG',
				`Catalog item at index ${idx} has invalid "id".`,
				'CATALOG_ERR_INVALID_CATALOG',
			);
		}
		if (typeof obj.name !== 'string' || !obj.name.trim() || obj.name.length > MAX_NAME_LENGTH) {
			throw new CatalogValidationError(
				'INVALID_CATALOG',
				`Catalog item "${obj.id}" has invalid "name".`,
				'CATALOG_ERR_INVALID_CATALOG',
			);
		}
		if (typeof obj.version !== 'string' || !obj.version.trim() || obj.version.length > 50) {
			throw new CatalogValidationError(
				'INVALID_CATALOG',
				`Catalog item "${obj.id}" has invalid "version".`,
				'CATALOG_ERR_INVALID_CATALOG',
			);
		}
		if (typeof obj.path !== 'string' || !obj.path.trim() || obj.path.length > 500) {
			throw new CatalogValidationError(
				'INVALID_CATALOG',
				`Catalog item "${obj.id}" has invalid "path".`,
				'CATALOG_ERR_INVALID_CATALOG',
			);
		}
		if (
			typeof obj.description !== 'string' ||
			obj.description.length > MAX_DESCRIPTION_LENGTH
		) {
			throw new CatalogValidationError(
				'INVALID_CATALOG',
				`Catalog item "${obj.id}" has invalid "description".`,
				'CATALOG_ERR_INVALID_CATALOG',
			);
		}
		if (
			obj.author !== undefined &&
			(typeof obj.author !== 'string' || obj.author.length > MAX_NAME_LENGTH)
		) {
			throw new CatalogValidationError(
				'INVALID_CATALOG',
				`Catalog item "${obj.id}" has invalid "author".`,
				'CATALOG_ERR_INVALID_CATALOG',
			);
		}
		validated.push(raw as RuleCatalogItem);
	}

	return validated;
}

/**
 * Validates a parsed RuleFile object, enforcing schema, size limits, and regex safety.
 */
export function validateRuleFile(
	parsed: unknown,
	options?: { rawByteLength?: number; checkRegex?: boolean },
): RuleFile {
	if (options?.rawByteLength !== undefined && options.rawByteLength > MAX_RULE_FILE_BYTES) {
		throw new CatalogValidationError(
			'SIZE_LIMIT',
			`Rule file size exceeds maximum limit (${MAX_RULE_FILE_BYTES} bytes).`,
			'CATALOG_ERR_RULE_FILE_SIZE_LIMIT',
			{ reasonParams: { max: Math.round(MAX_RULE_FILE_BYTES / (1024 * 1024)) } },
		);
	}

	if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
		throw new CatalogValidationError(
			'INVALID_RULE_FILE',
			'Invalid rule file downloaded: root must be an object.',
			'CATALOG_ERR_INVALID_RULE_FILE',
		);
	}

	const obj = parsed as Record<string, unknown>;
	if (!Array.isArray(obj.rules)) {
		throw new CatalogValidationError(
			'INVALID_RULE_FILE',
			'Invalid rule file downloaded: missing "rules" array.',
			'CATALOG_ERR_INVALID_RULE_FILE',
		);
	}

	if (obj.rules.length > MAX_RULES_PER_FILE) {
		throw new CatalogValidationError(
			'SIZE_LIMIT',
			`Rule file exceeds maximum rule count (${MAX_RULES_PER_FILE}).`,
			'CATALOG_ERR_RULES_COUNT_LIMIT',
			{ reasonParams: { max: MAX_RULES_PER_FILE } },
		);
	}

	if (obj.name !== undefined && (typeof obj.name !== 'string' || obj.name.length > MAX_NAME_LENGTH)) {
		throw new CatalogValidationError(
			'INVALID_RULE_FILE',
			'Invalid rule file "name".',
			'CATALOG_ERR_INVALID_RULE_FILE',
		);
	}
	if (obj.version !== undefined && (typeof obj.version !== 'string' || obj.version.length > 50)) {
		throw new CatalogValidationError(
			'INVALID_RULE_FILE',
			'Invalid rule file "version".',
			'CATALOG_ERR_INVALID_RULE_FILE',
		);
	}
	if (
		obj.description !== undefined &&
		(typeof obj.description !== 'string' || obj.description.length > MAX_DESCRIPTION_LENGTH)
	) {
		throw new CatalogValidationError(
			'INVALID_RULE_FILE',
			`Rule file "description" exceeds maximum length (${MAX_DESCRIPTION_LENGTH}).`,
			'CATALOG_ERR_INVALID_RULE_FILE',
		);
	}
	if (
		obj.markdownDescription !== undefined &&
		(typeof obj.markdownDescription !== 'string' ||
			obj.markdownDescription.length > MAX_DESCRIPTION_LENGTH)
	) {
		throw new CatalogValidationError(
			'INVALID_RULE_FILE',
			`Rule file "markdownDescription" exceeds maximum length (${MAX_DESCRIPTION_LENGTH}).`,
			'CATALOG_ERR_INVALID_RULE_FILE',
		);
	}
	if (obj.lang !== undefined && (typeof obj.lang !== 'string' || obj.lang.length > 50)) {
		throw new CatalogValidationError(
			'INVALID_RULE_FILE',
			'Invalid rule file "lang".',
			'CATALOG_ERR_INVALID_RULE_FILE',
		);
	}

	const checkRegex = options?.checkRegex !== false;
	const validatedRules: Rule[] = [];

	for (let idx = 0; idx < obj.rules.length; idx++) {
		const rawRule: unknown = obj.rules[idx];
		if (!rawRule || typeof rawRule !== 'object' || Array.isArray(rawRule)) {
			throw new CatalogValidationError(
				'INVALID_RULE',
				`Rule at index ${idx} must be an object.`,
				'CATALOG_ERR_INVALID_RULE',
				{ ruleId: `#${idx + 1}`, reasonParams: { field: 'object' } },
			);
		}

		const r = rawRule as Record<string, unknown>;
		const rawId = typeof r.id === 'string' && r.id.trim() ? r.id.trim() : `#${idx + 1}`;
		if (typeof r.id !== 'string' || !r.id.trim() || r.id.length > MAX_ID_LENGTH) {
			throw new CatalogValidationError(
				'INVALID_RULE',
				`Rule "${rawId}" has invalid "id".`,
				'CATALOG_ERR_INVALID_RULE',
				{ ruleId: rawId, reasonParams: { field: 'id' } },
			);
		}

		if (typeof r.message !== 'string' || r.message.length > MAX_MESSAGE_LENGTH) {
			throw new CatalogValidationError(
				'INVALID_RULE',
				`Rule "${rawId}" has invalid "message".`,
				'CATALOG_ERR_INVALID_RULE',
				{ ruleId: rawId, reasonParams: { field: 'message' } },
			);
		}

		if (
			r.severity !== undefined &&
			(typeof r.severity !== 'string' || !VALID_SEVERITIES.has(r.severity as RuleSeverity))
		) {
			const sevLabel = typeof r.severity === 'string' ? r.severity : typeof r.severity;
			throw new CatalogValidationError(
				'INVALID_RULE',
				`Rule "${rawId}" has invalid "severity": ${sevLabel}`,
				'CATALOG_ERR_INVALID_SEVERITY',
				{ ruleId: rawId, reasonParams: { severity: sevLabel } },
			);
		}

		if (
			r.expected !== undefined &&
			(typeof r.expected !== 'string' || r.expected.length > MAX_EXPECTED_LENGTH)
		) {
			throw new CatalogValidationError(
				'INVALID_RULE',
				`Rule "${rawId}" has invalid "expected".`,
				'CATALOG_ERR_INVALID_RULE',
				{ ruleId: rawId, reasonParams: { field: 'expected' } },
			);
		}

		if (r.disabled !== undefined && typeof r.disabled !== 'boolean') {
			throw new CatalogValidationError(
				'INVALID_RULE',
				`Rule "${rawId}" has invalid "disabled".`,
				'CATALOG_ERR_INVALID_RULE',
				{ ruleId: rawId, reasonParams: { field: 'disabled' } },
			);
		}

		if (r.type === 'text') {
			if (typeof r.pattern !== 'string' || r.pattern.length === 0 || r.pattern.length > MAX_PATTERN_LENGTH) {
				throw new CatalogValidationError(
					'INVALID_RULE',
					`Text rule "${rawId}" has invalid "pattern".`,
					'CATALOG_ERR_INVALID_RULE',
					{ ruleId: rawId, reasonParams: { field: 'pattern' } },
				);
			}
			if (r.caseSensitive !== undefined && typeof r.caseSensitive !== 'boolean') {
				throw new CatalogValidationError(
					'INVALID_RULE',
					`Text rule "${rawId}" has invalid "caseSensitive".`,
					'CATALOG_ERR_INVALID_RULE',
					{ ruleId: rawId, reasonParams: { field: 'caseSensitive' } },
				);
			}
		} else if (r.type === 'regex') {
			if (typeof r.pattern !== 'string' || r.pattern.length === 0 || r.pattern.length > MAX_PATTERN_LENGTH) {
				throw new CatalogValidationError(
					'INVALID_RULE',
					`Regex rule "${rawId}" has invalid "pattern".`,
					'CATALOG_ERR_INVALID_RULE',
					{ ruleId: rawId, reasonParams: { field: 'pattern' } },
				);
			}
			if (r.flags !== undefined && (typeof r.flags !== 'string' || r.flags.length > 10)) {
				throw new CatalogValidationError(
					'INVALID_RULE',
					`Regex rule "${rawId}" has invalid "flags".`,
					'CATALOG_ERR_REGEX_INVALID_FLAGS',
					{ ruleId: rawId },
				);
			}
			if (checkRegex) {
				const safety = checkRegexSafety(r.pattern, r.flags);
				if (!safety.safe) {
					throw new CatalogValidationError(
						'UNSAFE_REGEX',
						`Rule "${rawId}" rejected due to unsafe regex: ${safety.reason ?? 'unknown'}`,
						safety.reasonKey ?? 'CATALOG_ERR_REGEX_SYNTAX',
						{ ruleId: rawId, reasonParams: safety.reasonParams },
					);
				}
			}
		} else if (r.type === 'consistency') {
			if (
				!Array.isArray(r.group) ||
				r.group.length < 2 ||
				r.group.length > MAX_CONSISTENCY_GROUP_SIZE ||
				!r.group.every((g) => typeof g === 'string' && g.length > 0 && g.length <= MAX_PATTERN_LENGTH)
			) {
				throw new CatalogValidationError(
					'INVALID_RULE',
					`Consistency rule "${rawId}" has invalid "group".`,
					'CATALOG_ERR_INVALID_RULE',
					{ ruleId: rawId, reasonParams: { field: 'group' } },
				);
			}
			if (r.excludePhrases !== undefined) {
				if (
					!Array.isArray(r.excludePhrases) ||
					r.excludePhrases.length > MAX_EXCLUDE_PHRASES_SIZE ||
					!r.excludePhrases.every(
						(p) => typeof p === 'string' && p.length > 0 && p.length <= MAX_PATTERN_LENGTH,
					)
				) {
					throw new CatalogValidationError(
						'INVALID_RULE',
						`Consistency rule "${rawId}" has invalid "excludePhrases".`,
						'CATALOG_ERR_INVALID_RULE',
						{ ruleId: rawId, reasonParams: { field: 'excludePhrases' } },
					);
				}
			}
		} else {
			const typeLabel = typeof r.type === 'string' ? r.type : typeof r.type;
			throw new CatalogValidationError(
				'INVALID_RULE',
				`Rule "${rawId}" has unsupported type "${typeLabel}".`,
				'CATALOG_ERR_UNSUPPORTED_RULE_TYPE',
				{ ruleId: rawId, reasonParams: { type: typeLabel } },
			);
		}

		validatedRules.push(rawRule as Rule);
	}

	return {
		...(parsed as RuleFile),
		rules: validatedRules,
	};
}
