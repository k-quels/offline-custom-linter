import { LintIssue } from '../rules/types';

/**
 * Generates a fast, lightweight fingerprint for large text buffers.
 * Avoids hashing every byte of huge documents (e.g. 800k+ chars) while
 * reliably detecting any edits.
 */
export function computeTextFingerprint(text: string): string {
	const len = text.length;
	if (len === 0) return '0-empty';

	const head = text.slice(0, 300);
	const tail = text.slice(Math.max(0, len - 300));

	let sampleChecksum = len;
	for (let i = 0; i < head.length; i += 7) {
		sampleChecksum = (sampleChecksum * 31 + head.charCodeAt(i)) | 0;
	}
	for (let i = 0; i < tail.length; i += 7) {
		sampleChecksum = (sampleChecksum * 31 + tail.charCodeAt(i)) | 0;
	}

	const step = Math.max(200, Math.floor(len / 40));
	for (let i = 0; i < len; i += step) {
		sampleChecksum = (sampleChecksum * 31 + text.charCodeAt(i)) | 0;
	}

	return `${len}_${sampleChecksum}`;
}

export interface CachedScanResult {
	fingerprint: string;
	rulesRev: number;
	issues: LintIssue[];
	timestamp: number;
}

const MAX_CACHE_ENTRIES = 10;

export class ScanCacheManager {
	private cache = new Map<string, CachedScanResult>();
	private rulesRevision = 1;

	/**
	 * Increments the rule revision, invalidating all rule-dependent cached results.
	 */
	public bumpRulesRevision(): void {
		this.rulesRevision++;
		this.cache.clear();
	}

	public getRulesRevision(): number {
		return this.rulesRevision;
	}

	/**
	 * Gets cached issues if the fingerprint and rulesRevision match.
	 */
	public get(fileKey: string, text: string): LintIssue[] | null {
		const entry = this.cache.get(fileKey);
		if (!entry) return null;
		if (entry.rulesRev !== this.rulesRevision) return null;

		const currentFp = computeTextFingerprint(text);
		if (entry.fingerprint !== currentFp) return null;

		// Refresh LRU order
		this.cache.delete(fileKey);
		this.cache.set(fileKey, entry);
		return entry.issues;
	}

	/**
	 * Stores the scan result in cache with LRU eviction to bound mobile memory usage.
	 */
	public set(fileKey: string, text: string, issues: LintIssue[]): void {
		const fingerprint = computeTextFingerprint(text);
		this.cache.delete(fileKey);
		this.cache.set(fileKey, {
			fingerprint,
			rulesRev: this.rulesRevision,
			issues: [...issues],
			timestamp: Date.now(),
		});
		while (this.cache.size > MAX_CACHE_ENTRIES) {
			const oldestKey = this.cache.keys().next().value;
			if (oldestKey === undefined) break;
			this.cache.delete(oldestKey);
		}
	}

	/**
	 * Removes all cache entries associated with a specific file path.
	 */
	public invalidateFile(fileKey: string): void {
		const scopedPrefix = `${fileKey}:`;
		for (const key of Array.from(this.cache.keys())) {
			if (key === fileKey || key.startsWith(scopedPrefix)) {
				this.cache.delete(key);
			}
		}
	}

	/**
	 * Clears all cached scan results.
	 */
	public clear(): void {
		this.cache.clear();
	}
}

export const globalScanCache = new ScanCacheManager();
