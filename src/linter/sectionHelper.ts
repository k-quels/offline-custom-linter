import { HeadingCache } from 'obsidian';
import { SectionRange } from '../rules/types';
import { findFrontmatterRange } from './scanner';

export interface HeadingInfo {
	level: number;
	lineStartOffset: number;
	headingText: string;
}

let cachedText: string | null = null;
let cachedHeadings: HeadingInfo[] = [];

/**
 * Finds all markdown headings in the given text, skipping headings inside frontmatter or fenced code blocks.
 */
export function findHeadings(text: string): HeadingInfo[] {
	if (!text || text.length === 0) {
		return [];
	}

	if (cachedText === text) {
		return cachedHeadings;
	}

	const headings: HeadingInfo[] = [];

	const fm = findFrontmatterRange(text);
	let lineStartOffset = fm ? fm.to : 0;
	let inCodeBlock = false;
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
				// Strip '\r'
				lineEnd--;
			}
		}

		const line = text.slice(lineStartOffset, lineEnd);
		const trimmedLine = line.trimEnd();

		// Check for code block fence (``` or ~~~)
		const fenceMatch = trimmedLine.match(/^(?: {0,3})(`{3,}|~{3,})/);
		if (fenceMatch && fenceMatch[1]) {
			const fence = fenceMatch[1];
			if (!inCodeBlock) {
				inCodeBlock = true;
				codeBlockFence = fence.charAt(0); // '`' or '~'
			} else if (fence.startsWith(codeBlockFence)) {
				inCodeBlock = false;
				codeBlockFence = '';
			}
			lineStartOffset = nextLineStart;
			continue;
		}

		if (!inCodeBlock) {
			// Check for markdown heading: 1-6 '#' followed by space or end of line
			const headingMatch = trimmedLine.match(/^(?: {0,3})(#{1,6})(?:[ \t]+(.*)|$)/);
			if (headingMatch && headingMatch[1]) {
				const level = headingMatch[1].length;
				const headingText = (headingMatch[2] ?? '').trim();
				headings.push({
					level,
					lineStartOffset,
					headingText,
				});
			}
		}

		lineStartOffset = nextLineStart;
	}

	cachedText = text;
	cachedHeadings = headings;
	return headings;
}

/**
 * Determines the section range containing the given cursor offset.
 *
 * - If cursor is before the first heading, the section spans from 0 to the first heading.
 * - If cursor is within/after a heading of level L, the section extends until the next
 *   heading of level <= L (same or higher level) or the end of the document.
 */
export function getSectionAtOffset(text: string, cursorOffset: number): SectionRange {
	const clampedOffset = Math.max(0, Math.min(cursorOffset, text.length));
	const headings = findHeadings(text);

	const firstHeading = headings[0];
	// Case 1: No headings in document
	if (!firstHeading) {
		return {
			headingText: '',
			level: 0,
			from: 0,
			to: text.length,
		};
	}

	// Case 2: Cursor is before the first heading
	if (clampedOffset < firstHeading.lineStartOffset) {
		return {
			headingText: '',
			level: 0,
			from: 0,
			to: firstHeading.lineStartOffset,
		};
	}

	// Find the last heading whose start offset is <= clampedOffset
	let currentHeadingIndex = 0;
	for (let i = 0; i < headings.length; i++) {
		const h = headings[i];
		if (h && h.lineStartOffset <= clampedOffset) {
			currentHeadingIndex = i;
		} else {
			break;
		}
	}

	const currentHeading = headings[currentHeadingIndex];
	if (!currentHeading) {
		return {
			headingText: '',
			level: 0,
			from: 0,
			to: text.length,
		};
	}

	const currentLevel = currentHeading.level;

	// Find the end offset: next heading with level <= currentLevel, or end of text
	let endOffset = text.length;
	for (let i = currentHeadingIndex + 1; i < headings.length; i++) {
		const nextHeading = headings[i];
		if (nextHeading && nextHeading.level <= currentLevel) {
			endOffset = nextHeading.lineStartOffset;
			break;
		}
	}

	return {
		headingText: currentHeading.headingText,
		level: currentLevel,
		from: currentHeading.lineStartOffset,
		to: endOffset,
	};
}

/**
 * Determines the section range strictly between adjacent headings (preceding heading to succeeding heading)
 * around the given cursor offset.
 */
export function getCurrentSectionAtOffset(text: string, cursorOffset: number): SectionRange {
	const clampedOffset = Math.max(0, Math.min(cursorOffset, text.length));
	const headings = findHeadings(text);

	if (headings.length === 0) {
		return {
			headingText: '',
			level: 0,
			from: 0,
			to: text.length,
		};
	}

	const firstHeading = headings[0];
	if (!firstHeading || clampedOffset < firstHeading.lineStartOffset) {
		return {
			headingText: '',
			level: 0,
			from: 0,
			to: firstHeading ? firstHeading.lineStartOffset : text.length,
		};
	}

	let currentHeadingIndex = 0;
	for (let i = 0; i < headings.length; i++) {
		const h = headings[i];
		if (h && h.lineStartOffset <= clampedOffset) {
			currentHeadingIndex = i;
		} else {
			break;
		}
	}

	const currentHeading = headings[currentHeadingIndex];
	if (!currentHeading) {
		return {
			headingText: '',
			level: 0,
			from: 0,
			to: text.length,
		};
	}

	const nextHeading = headings[currentHeadingIndex + 1];
	const endOffset = nextHeading ? nextHeading.lineStartOffset : text.length;

	return {
		headingText: currentHeading.headingText,
		level: currentHeading.level,
		from: currentHeading.lineStartOffset,
		to: endOffset,
	};
}

/**
 * Determines the parallel section range around the cursor offset.
 * Spans the entire block governed by the parent heading (e.g. all H2 sections under an H1,
 * without crossing into the next H1).
 */
export function getParallelSectionAtOffset(text: string, cursorOffset: number): SectionRange {
	const clampedOffset = Math.max(0, Math.min(cursorOffset, text.length));
	const headings = findHeadings(text);

	if (headings.length === 0) {
		return {
			headingText: '',
			level: 0,
			from: 0,
			to: text.length,
		};
	}

	const firstHeading = headings[0];
	if (!firstHeading || clampedOffset < firstHeading.lineStartOffset) {
		return {
			headingText: '',
			level: 0,
			from: 0,
			to: firstHeading ? firstHeading.lineStartOffset : text.length,
		};
	}

	let currentHeadingIndex = 0;
	for (let i = 0; i < headings.length; i++) {
		const h = headings[i];
		if (h && h.lineStartOffset <= clampedOffset) {
			currentHeadingIndex = i;
		} else {
			break;
		}
	}

	const currentHeading = headings[currentHeadingIndex];
	if (!currentHeading) {
		return {
			headingText: '',
			level: 0,
			from: 0,
			to: text.length,
		};
	}

	// Find the parent heading (nearest preceding heading with level < currentHeading.level)
	let parentHeadingIndex = -1;
	for (let i = currentHeadingIndex - 1; i >= 0; i--) {
		const h = headings[i];
		if (h && h.level < currentHeading.level) {
			parentHeadingIndex = i;
			break;
		}
	}

	if (parentHeadingIndex !== -1) {
		const parentHeading = headings[parentHeadingIndex];
		if (parentHeading) {
			const startOffset = parentHeading.lineStartOffset;
			let endOffset = text.length;
			for (let i = parentHeadingIndex + 1; i < headings.length; i++) {
				const nextH = headings[i];
				if (nextH && nextH.level <= parentHeading.level) {
					endOffset = nextH.lineStartOffset;
					break;
				}
			}
			return {
				headingText: parentHeading.headingText,
				level: parentHeading.level,
				from: startOffset,
				to: endOffset,
			};
		}
	}

	// If no parent heading exists (e.g. current is H1, or top-level headings without H1):
	// Spans from currentHeading until next heading of level <= currentHeading.level
	const startOffset = currentHeading.lineStartOffset;
	let endOffset = text.length;
	for (let i = currentHeadingIndex + 1; i < headings.length; i++) {
		const nextH = headings[i];
		if (nextH && nextH.level <= currentHeading.level) {
			endOffset = nextH.lineStartOffset;
			break;
		}
	}

	return {
		headingText: currentHeading.headingText,
		level: currentHeading.level,
		from: startOffset,
		to: endOffset,
	};
}

/**
 * Converts Obsidian's cached headings into HeadingInfo format.
 */
export function headingCacheToHeadingInfo(headings: HeadingCache[]): HeadingInfo[] {
	return headings.map((h) => ({
		level: h.level,
		lineStartOffset: h.position.start.offset,
		headingText: h.heading,
	}));
}

/**
 * Finds the heading (with level <= maxLevel) under which the given offset falls from a precomputed HeadingInfo array.
 * Uses binary search for high performance (O(log H)).
 */
export function getSectionHeadingFromHeadings(
	headings: HeadingInfo[],
	offset: number,
	maxLevel = 6,
): HeadingInfo | null {
	if (headings.length === 0) return null;

	let low = 0;
	let high = headings.length - 1;
	let bestIdx = -1;
	while (low <= high) {
		const mid = (low + high) >> 1;
		const h = headings[mid];
		if (h && h.lineStartOffset <= offset) {
			bestIdx = mid;
			low = mid + 1;
		} else {
			high = mid - 1;
		}
	}

	if (bestIdx === -1) return null;

	for (let i = bestIdx; i >= 0; i--) {
		const h = headings[i];
		if (h && h.level <= maxLevel) {
			return h;
		}
	}

	return null;
}

/**
 * Finds the heading (with level <= maxLevel) under which the given offset falls.
 * Uses binary search for high performance even in 1,000,000+ line documents.
 */
export function getSectionHeadingForOffset(
	text: string,
	offset: number,
	maxLevel = 6,
): HeadingInfo | null {
	const headings = findHeadings(text);
	return getSectionHeadingFromHeadings(headings, offset, maxLevel);
}
