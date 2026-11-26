import { requestUrl } from 'obsidian';
import { RuleCatalogItem, RuleFile } from '../rules/types';
import { RuleManager, parseRuleFileContent } from '../rules/ruleManager';

export const DEFAULT_CATALOG_URL =
	'https://raw.githubusercontent.com/k-quels/offline-custom-linter/master/rules/rules.json';
export const DEFAULT_RAW_BASE_URL =
	'https://raw.githubusercontent.com/k-quels/offline-custom-linter/master/rules';

export type RuleInstallStatus = 'not-installed' | 'update-available' | 'up-to-date';

export class CatalogManager {
	private ruleManager: RuleManager;
	private getSettings?: () => { catalogUrl?: string };
	private defaultCatalogUrl: string;
	private defaultRawBaseUrl: string;
	private resolvedForInput?: string;
	private resolvedCatalogUrl?: string;

	constructor(
		ruleManager: RuleManager,
		getSettingsOrDefaultCatalogUrl?: (() => { catalogUrl?: string }) | string,
		defaultCatalogUrl = DEFAULT_CATALOG_URL,
		defaultRawBaseUrl = DEFAULT_RAW_BASE_URL,
	) {
		this.ruleManager = ruleManager;
		if (typeof getSettingsOrDefaultCatalogUrl === 'function') {
			this.getSettings = getSettingsOrDefaultCatalogUrl;
			this.defaultCatalogUrl = defaultCatalogUrl;
			this.defaultRawBaseUrl = defaultRawBaseUrl;
		} else if (typeof getSettingsOrDefaultCatalogUrl === 'string') {
			this.defaultCatalogUrl = getSettingsOrDefaultCatalogUrl;
			this.defaultRawBaseUrl = typeof defaultCatalogUrl === 'string' && defaultCatalogUrl !== DEFAULT_CATALOG_URL
				? defaultCatalogUrl
				: defaultRawBaseUrl;
		} else {
			this.defaultCatalogUrl = defaultCatalogUrl;
			this.defaultRawBaseUrl = defaultRawBaseUrl;
		}
	}

	/**
	 * Returns the effective catalog JSON URL.
	 */
	getCatalogUrl(): string {
		const custom = typeof this.getSettings === 'function' ? this.getSettings().catalogUrl?.trim() : undefined;
		return custom || this.defaultCatalogUrl;
	}

	/**
	 * Returns the effective base URL for rule file downloads, inferred from catalog URL.
	 */
	getRawBaseUrl(): string {
		const customCatalog = typeof this.getSettings === 'function' ? this.getSettings().catalogUrl?.trim() : undefined;
		if (customCatalog) {
			if (this.resolvedForInput === customCatalog && this.resolvedCatalogUrl) {
				return this.extractParentUrl(this.resolvedCatalogUrl);
			}
			// If unresolved and not ending with .json, treat the URL as a directory containing rules.json.
			if (!this.isJsonUrl(customCatalog)) {
				return customCatalog.replace(/\/+$/, '');
			}
			return this.extractParentUrl(customCatalog);
		}

		return this.defaultRawBaseUrl;
	}

	private isJsonUrl(url: string): boolean {
		try {
			return new URL(url).pathname.toLowerCase().endsWith('.json');
		} catch {
			return (url.split(/[?#]/)[0] ?? '').toLowerCase().endsWith('.json');
		}
	}

	private buildFallbackCatalogUrl(url: string): string | null {
		if (this.isJsonUrl(url)) {
			return null;
		}
		try {
			const parsed = new URL(url);
			parsed.pathname = `${parsed.pathname.replace(/\/+$/, '')}/rules.json`;
			return parsed.toString();
		} catch {
			return `${url.replace(/\/+$/, '')}/rules.json`;
		}
	}

	private extractParentUrl(url: string): string {
		try {
			const parsed = new URL(url);
			const lastSlash = parsed.pathname.lastIndexOf('/');
			if (lastSlash > 0) {
				parsed.pathname = parsed.pathname.substring(0, lastSlash);
			} else {
				parsed.pathname = '';
			}
			parsed.search = '';
			parsed.hash = '';
			return parsed.toString().replace(/\/+$/, '');
		} catch {
			const lastSlash = url.lastIndexOf('/');
			if (lastSlash > 0) {
				return url.substring(0, lastSlash);
			}
			return url;
		}
	}

	private async fetchCatalogFromUrl(url: string): Promise<RuleCatalogItem[]> {
		const res = await requestUrl({
			url,
			headers: {
				'Cache-Control': 'no-cache',
			},
		});

		if (res.status >= 200 && res.status < 300) {
			const items = res.json as RuleCatalogItem[];
			if (Array.isArray(items)) {
				return items;
			}
		}
		throw new Error(`Failed to fetch catalog: HTTP ${res.status}`);
	}

	/**
	 * Fetches the rule catalog from the remote repository via requestUrl.
	 * If the configured URL does not end with .json and fails, falls back to `<url>/rules.json`.
	 */
	async fetchCatalog(): Promise<RuleCatalogItem[]> {
		const primaryUrl = this.getCatalogUrl();
		try {
			const items = await this.fetchCatalogFromUrl(primaryUrl);
			this.resolvedForInput = primaryUrl;
			this.resolvedCatalogUrl = primaryUrl;
			return items;
		} catch (primaryError) {
			const fallbackUrl = this.buildFallbackCatalogUrl(primaryUrl);
			if (fallbackUrl && fallbackUrl !== primaryUrl) {
				try {
					const items = await this.fetchCatalogFromUrl(fallbackUrl);
					this.resolvedForInput = primaryUrl;
					this.resolvedCatalogUrl = fallbackUrl;
					return items;
				} catch (fallbackError) {
					console.warn('[OfflineCustomLinter] Failed to fetch rule catalog:', fallbackError);
					throw fallbackError;
				}
			}
			console.warn('[OfflineCustomLinter] Failed to fetch rule catalog:', primaryError);
			throw primaryError;
		}
	}

	/**
	 * Fetches and parses a rule file from the remote catalog without saving.
	 */
	async fetchRuleFile(item: RuleCatalogItem): Promise<RuleFile> {
		try {
			const baseUrl = this.getRawBaseUrl().replace(/\/+$/, '');
			const rulePath = item.path.replace(/^\/+/, '');
			const url = `${baseUrl}/${rulePath}`;
			const res = await requestUrl({
				url,
				headers: {
					'Cache-Control': 'no-cache',
				},
			});

			if (res.status >= 200 && res.status < 300) {
				const isMd = item.path.endsWith('.md');
				let parsed: RuleFile;
				if (isMd) {
					parsed = parseRuleFileContent(res.text, true);
				} else if (res.json && typeof res.json === 'object') {
					parsed = res.json as RuleFile;
				} else {
					parsed = parseRuleFileContent(res.text, false);
				}

				if (!parsed || !Array.isArray(parsed.rules)) {
					throw new Error('Invalid rule file downloaded: missing "rules" array.');
				}

				return parsed;
			}
			throw new Error(`Download failed: HTTP ${res.status}`);
		} catch (error) {
			console.error(`[OfflineCustomLinter] Failed to fetch rule "${item.name}":`, error);
			throw error;
		}
	}

	/**
	 * Downloads and installs a rule file from the remote catalog into the vault.
	 */
	async downloadRule(item: RuleCatalogItem): Promise<boolean> {
		const parsed = await this.fetchRuleFile(item);
		const fileName = item.path.split('/').pop() ?? `${item.id}.md`;
		await this.ruleManager.saveRuleFile(fileName, parsed);
		return true;
	}

	/**
	 * Finds the installed rule file matching the given catalog item.
	 */
	findInstalledFile(item: RuleCatalogItem) {
		const installed = this.ruleManager.getInstalledRuleFiles();
		const fileName = item.path.split('/').pop();

		return installed.find(
			(i) =>
				i.file.name === fileName ||
				(i.ruleFile && i.ruleFile.name === item.name),
		);
	}

	/**
	 * Compares a catalog item with locally installed rules to determine status.
	 */
	getRuleStatus(item: RuleCatalogItem): {
		status: RuleInstallStatus;
		installedVersion?: string;
	} {
		const match = this.findInstalledFile(item);

		if (!match || !match.ruleFile) {
			return { status: 'not-installed' };
		}

		const installedVersion = match.ruleFile.version ?? '0.0.0';
		if (this.compareVersions(item.version, installedVersion) > 0) {
			return { status: 'update-available', installedVersion };
		}

		return { status: 'up-to-date', installedVersion };
	}

	/**
	 * Compares two semantic version strings. Returns 1 if v1 > v2, -1 if v1 < v2, 0 if equal.
	 */
	compareVersions(v1: string, v2: string): number {
		const p1 = v1.split('.').map((s) => parseInt(s, 10) || 0);
		const p2 = v2.split('.').map((s) => parseInt(s, 10) || 0);
		const maxLen = Math.max(p1.length, p2.length);

		for (let i = 0; i < maxLen; i++) {
			const num1 = p1[i] ?? 0;
			const num2 = p2[i] ?? 0;
			if (num1 > num2) return 1;
			if (num1 < num2) return -1;
		}

		return 0;
	}
}
