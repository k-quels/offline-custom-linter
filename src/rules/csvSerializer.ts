import { ConsistencyRule, RegexRule, Rule, RuleSeverity, TextRule } from './types';

export type DelimiterType = ',' | '\t';

export interface ParseError {
	line: number;
	message: string;
}

export interface ParseResult {
	rules: Rule[];
	errors: ParseError[];
}

export const CSV_HEADERS = [
	'id',
	'type',
	'pattern',
	'expected',
	'message',
	'severity',
	'flags',
	'case_sensitive',
	'group',
	'exclude_phrases',
	'disabled',
] as const;

/**
 * Escapes a cell value for CSV/TSV according to RFC 4180 rules.
 */
export function escapeCell(value: string | undefined | null, delimiter: DelimiterType): string {
	if (value === undefined || value === null) {
		return '';
	}
	const str = String(value);
	const needsQuotes =
		str.includes(delimiter) ||
		str.includes('"') ||
		str.includes('\n') ||
		str.includes('\r');

	if (!needsQuotes) {
		return str;
	}

	return `"${str.replace(/"/g, '""')}"`;
}

/**
 * Escapes commas in list items with backslash and joins them with comma and space.
 */
export function serializeListField(items: string[]): string {
	return items
		.map((item) => item.replace(/\\/g, '\\\\').replace(/,/g, '\\,'))
		.join(', ');
}

/**
 * Serializes rules into CSV or TSV format.
 */
export function serializeRulesToCsv(rules: Rule[], delimiter: DelimiterType = ','): string {
	const headerLine = CSV_HEADERS.map((h) => escapeCell(h, delimiter)).join(delimiter);
	const lines: string[] = [headerLine];

	for (const rule of rules) {
		const id = rule.id;
		const type = rule.type;
		const message = rule.message;
		const severity = rule.severity || 'warning';
		const expected = rule.expected ?? '';
		const disabled = rule.disabled ? 'true' : 'false';

		let pattern = '';
		let flags = '';
		let caseSensitive = '';
		let group = '';
		let excludePhrases = '';

		if (rule.type === 'regex') {
			pattern = rule.pattern;
			flags = rule.flags ?? '';
		} else if (rule.type === 'text') {
			pattern = rule.pattern;
			caseSensitive = rule.caseSensitive === false ? 'false' : 'true';
		} else if (rule.type === 'consistency') {
			group = serializeListField(rule.group);
			excludePhrases = rule.excludePhrases ? serializeListField(rule.excludePhrases) : '';
		}

		const row = [
			escapeCell(id, delimiter),
			escapeCell(type, delimiter),
			escapeCell(pattern, delimiter),
			escapeCell(expected, delimiter),
			escapeCell(message, delimiter),
			escapeCell(severity, delimiter),
			escapeCell(flags, delimiter),
			escapeCell(caseSensitive, delimiter),
			escapeCell(group, delimiter),
			escapeCell(excludePhrases, delimiter),
			escapeCell(disabled, delimiter),
		];

		lines.push(row.join(delimiter));
	}

	return lines.join('\n');
}

/**
 * Robustly tokenizes a CSV or TSV string respecting RFC 4180 quoted fields with embedded newlines/quotes.
 */
export function parseDelimitedRows(text: string, delimiter: DelimiterType): { rows: string[][]; lineNumbers: number[] } {
	const rows: string[][] = [];
	const lineNumbers: number[] = [];

	let currentRow: string[] = [];
	let currentCell = '';
	let insideQuotes = false;
	let currentLineNumber = 1;
	let rowStartLine = 1;

	let i = 0;
	const len = text.length;

	while (i < len) {
		const char = text[i];

		if (insideQuotes) {
			if (char === '"') {
				if (i + 1 < len && text[i + 1] === '"') {
					currentCell += '"';
					i += 2;
					continue;
				} else {
					insideQuotes = false;
					i++;
					continue;
				}
			} else {
				if (char === '\n') {
					currentLineNumber++;
				}
				currentCell += char;
				i++;
				continue;
			}
		} else {
			if (char === '"') {
				insideQuotes = true;
				i++;
				continue;
			} else if (char === delimiter) {
				currentRow.push(currentCell);
				currentCell = '';
				i++;
				continue;
			} else if (char === '\r') {
				if (i + 1 < len && text[i + 1] === '\n') {
					i++;
				}
				currentRow.push(currentCell);
				currentCell = '';
				rows.push(currentRow);
				lineNumbers.push(rowStartLine);
				currentRow = [];
				currentLineNumber++;
				rowStartLine = currentLineNumber;
				i++;
				continue;
			} else if (char === '\n') {
				currentRow.push(currentCell);
				currentCell = '';
				rows.push(currentRow);
				lineNumbers.push(rowStartLine);
				currentRow = [];
				currentLineNumber++;
				rowStartLine = currentLineNumber;
				i++;
				continue;
			} else {
				currentCell += char;
				i++;
				continue;
			}
		}
	}

	if (insideQuotes) {
		// Unterminated quote
		currentRow.push(currentCell);
		rows.push(currentRow);
		lineNumbers.push(rowStartLine);
	} else if (currentCell.length > 0 || currentRow.length > 0) {
		currentRow.push(currentCell);
		rows.push(currentRow);
		lineNumbers.push(rowStartLine);
	}

	return { rows, lineNumbers };
}

/**
 * Detects delimiter (tab or comma) based on the first line or contents.
 */
export function detectDelimiter(text: string): DelimiterType {
	const firstLine = text.split(/\r?\n/)[0] ?? '';
	const tabCount = (firstLine.match(/\t/g) || []).length;
	const commaCount = (firstLine.match(/,/g) || []).length;
	return tabCount > commaCount ? '\t' : ',';
}

/**
 * Parses comma-separated phrases supporting escaped commas (\,) and backslashes (\\).
 */
export function parseListField(raw: string): string[] {
	const trimmed = raw.trim();
	if (!trimmed) return [];

	const items: string[] = [];
	let current = '';

	for (let i = 0; i < trimmed.length; i++) {
		const char = trimmed[i];
		if (char === '\\' && i + 1 < trimmed.length) {
			const next = trimmed[i + 1];
			if (next === ',' || next === '\\') {
				current += next;
				i++;
				continue;
			}
		}
		if (char === ',') {
			const item = current.trim();
			if (item.length > 0) {
				items.push(item);
			}
			current = '';
		} else {
			current += char;
		}
	}

	const last = current.trim();
	if (last.length > 0) {
		items.push(last);
	}

	return items;
}

/**
 * Parses and validates CSV/TSV content into Rule[] or errors.
 */
export function parseRulesFromCsv(text: string, delimiter?: DelimiterType): ParseResult {
	const result: ParseResult = {
		rules: [],
		errors: [],
	};

	const cleanText = text.replace(/^\uFEFF/, ''); // Strip BOM if present
	if (!cleanText.trim()) {
		return result;
	}

	const usedDelimiter = delimiter ?? detectDelimiter(cleanText);
	const { rows, lineNumbers } = parseDelimitedRows(cleanText, usedDelimiter);

	if (rows.length === 0) {
		return result;
	}

	const headerRow = rows[0];
	if (!headerRow) {
		return result;
	}

	const headerMap = new Map<string, number>();
	for (let colIdx = 0; colIdx < headerRow.length; colIdx++) {
		const normalized = (headerRow[colIdx] ?? '').trim().toLowerCase();
		if (normalized) {
			headerMap.set(normalized, colIdx);
		}
	}

	// Validate required columns
	const idCol = headerMap.get('id');
	const typeCol = headerMap.get('type');
	const messageCol = headerMap.get('message');

	if (idCol === undefined || typeCol === undefined || messageCol === undefined) {
		result.errors.push({
			line: lineNumbers[0] ?? 1,
			message: 'Missing required header columns (id, type, message).',
		});
		return result;
	}

	const patternCol = headerMap.get('pattern');
	const expectedCol = headerMap.get('expected');
	const severityCol = headerMap.get('severity');
	const flagsCol = headerMap.get('flags');
	const caseSensitiveCol = headerMap.get('case_sensitive');
	const groupCol = headerMap.get('group');
	const excludePhrasesCol = headerMap.get('exclude_phrases');
	const disabledCol = headerMap.get('disabled');

	const seenIds = new Set<string>();

	for (let r = 1; r < rows.length; r++) {
		const row = rows[r];
		const lineNum = lineNumbers[r] ?? r + 1;
		if (!row || row.length === 0 || (row.length === 1 && !row[0]?.trim())) {
			continue; // Skip empty line
		}

		const id = (row[idCol] ?? '').trim();
		const typeRaw = (row[typeCol] ?? '').trim().toLowerCase();
		const message = (row[messageCol] ?? '').trim();

		if (!id) {
			result.errors.push({ line: lineNum, message: 'Missing rule ID.' });
			continue;
		}

		if (seenIds.has(id)) {
			result.errors.push({ line: lineNum, message: `Duplicate rule ID: "${id}".` });
			continue;
		}
		seenIds.add(id);

		if (!message) {
			result.errors.push({ line: lineNum, message: `Rule "${id}" is missing a message.` });
			continue;
		}

		let severity: RuleSeverity = 'warning';
		if (severityCol !== undefined) {
			const sevRaw = (row[severityCol] ?? '').trim().toLowerCase();
			if (sevRaw === 'error' || sevRaw === 'warning' || sevRaw === 'info') {
				severity = sevRaw;
			} else if (sevRaw) {
				result.errors.push({
					line: lineNum,
					message: `Rule "${id}" has invalid severity "${sevRaw}". Must be error, warning, or info.`,
				});
				continue;
			}
		}

		const expected = expectedCol !== undefined && row[expectedCol] ? row[expectedCol] : undefined;
		const disabled = disabledCol !== undefined && (row[disabledCol] ?? '').trim().toLowerCase() === 'true';

		if (typeRaw === 'regex') {
			const pattern = patternCol !== undefined ? row[patternCol] ?? '' : '';
			if (!pattern) {
				result.errors.push({ line: lineNum, message: `Regex rule "${id}" requires a pattern.` });
				continue;
			}
			const flags = flagsCol !== undefined && row[flagsCol]?.trim() ? row[flagsCol].trim() : undefined;
			try {
				new RegExp(pattern, flags);
			} catch (e: unknown) {
				const errMsg = e instanceof Error ? e.message : String(e);
				result.errors.push({
					line: lineNum,
					message: `Regex rule "${id}" has invalid regex syntax: ${errMsg}`,
				});
				continue;
			}

			const rule: RegexRule = {
				id,
				type: 'regex',
				pattern,
				message,
				severity,
				...(expected !== undefined ? { expected } : {}),
				...(flags ? { flags } : {}),
				...(disabled ? { disabled: true } : {}),
			};
			result.rules.push(rule);
		} else if (typeRaw === 'text') {
			const pattern = patternCol !== undefined ? row[patternCol] ?? '' : '';
			if (!pattern) {
				result.errors.push({ line: lineNum, message: `Text rule "${id}" requires a pattern.` });
				continue;
			}
			let caseSensitive = true;
			if (caseSensitiveCol !== undefined) {
				const csRaw = (row[caseSensitiveCol] ?? '').trim().toLowerCase();
				if (csRaw === 'false') {
					caseSensitive = false;
				}
			}

			const rule: TextRule = {
				id,
				type: 'text',
				pattern,
				caseSensitive,
				message,
				severity,
				...(expected !== undefined ? { expected } : {}),
				...(disabled ? { disabled: true } : {}),
			};
			result.rules.push(rule);
		} else if (typeRaw === 'consistency') {
			const groupRaw = groupCol !== undefined ? row[groupCol] ?? '' : '';
			const group = parseListField(groupRaw);
			if (group.length < 2) {
				result.errors.push({
					line: lineNum,
					message: `Consistency rule "${id}" requires at least 2 variants in "group".`,
				});
				continue;
			}

			const excludePhrasesRaw = excludePhrasesCol !== undefined ? row[excludePhrasesCol] ?? '' : '';
			const excludePhrases = parseListField(excludePhrasesRaw);

			const rule: ConsistencyRule = {
				id,
				type: 'consistency',
				group,
				message,
				severity,
				...(excludePhrases.length > 0 ? { excludePhrases } : {}),
				...(disabled ? { disabled: true } : {}),
			};
			result.rules.push(rule);
		} else {
			result.errors.push({
				line: lineNum,
				message: `Rule "${id}" has unknown type "${typeRaw}". Must be regex, text, or consistency.`,
			});
		}
	}

	return result;
}
