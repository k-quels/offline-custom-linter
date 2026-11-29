import csv
import json
import os
import re
import sys
import urllib.request

# Ensure UTF-8 stdout on platforms like Windows
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
RAW_URL = "https://raw.githubusercontent.com/WorksApplications/SudachiDict/develop/src/main/text/synonyms.txt"
CSV_FILE = os.path.join(BASE_DIR, "synonyms.txt")

# Primary output markdown file in the current directory
OUTPUT_MD = os.path.join(BASE_DIR, "70_sudachi_consistency_ja.md")

# Optional: Path to sync directly into plugin rules directory
PLUGIN_RULES_MD = os.path.abspath(os.path.join(BASE_DIR, "..", "rules", "ja", "70_sudachi_consistency_ja.md"))
SYNC_TO_RULES_DIR = True

if not os.path.exists(CSV_FILE):
    print("Downloading synonyms.txt...")
    urllib.request.urlretrieve(RAW_URL, CSV_FILE)

# Exclude specialized fields to reduce noise
EXCLUDE_FIELDS = {"法律", "大学名", "組織名","組織名/スポーツ","ビジネス","旧企業名", "企業名", "店","店名","化学", "医療","政治","交通","動植物","人名","観光","商品","スポーツ","娯楽","IT","料理","ファッション","地名"}

# Minimum and maximum word length (words with length >= 10 are dropped as too specific)
MIN_WORD_LENGTH = 2
MAX_WORD_LENGTH = 9

# Configuration: Exclude non-representative forms (column 4 != '0' in SudachiDict: aliases, old names, errors)
EXCLUDE_NON_REPRESENTATIVE_FORMS = True

# Configuration: Exclude words containing specific keywords
EXCLUDE_KEYWORDS = {"手帳"}

# Configuration: Exclude entire groups containing alphabet / English entries
# Column 6 == '1' indicates alphabet notation according to Sudachi dictionary specification.
# Also matches any ASCII or full-width Latin alphabet characters [A-Za-zＡ-Ｚａ-ｚ].
EXCLUDE_ALPHABET_GROUPS = True

# Configuration: Exclude groups where variations are purely Hiragana vs Katakana differences (e.g. ['くし', 'クシ'])
EXCLUDE_KANA_ONLY_VARIATIONS = True

# Configuration: Exclude abbreviations/shortened forms (column 5 != '0' in SudachiDict, e.g. 'イタ飯', 'イメチェン', '取説')
EXCLUDE_ABBREVIATIONS = True

# Configuration: Exclude plural/singular variations (e.g. ['アポストロ', 'アポストロス'], ['オブジェクト', 'オブジェクツ'])
EXCLUDE_PLURAL_VARIATIONS = True

# Configuration: Exclude Katakana phonetic readings in Kanji groups
# - Drops group if only Kanji + Katakana reading (e.g. ['エンエン', '延々'])
# - For groups with Kanji + Hiragana + Katakana, removes short Katakana only (<= 2 chars, e.g. 'イス'), keeping 3+ chars (e.g. 'ハンコ')
EXCLUDE_KATA_READINGS_IN_KANJI_GROUPS = True

# Configuration: Simplify message by omitting the full variation list (keep only "表記ゆれがあります")
SIMPLIFY_MESSAGE = True

ALPHA_PATTERN = re.compile(r"[a-zA-Z\uff21-\uff3a\uff41-\uff5a]")
KATA_PATTERN = re.compile(r"^[\u30A1-\u30FA\u30FC・]+$")
KANJI_PATTERN = re.compile(r"[\u4E00-\u9FFF]")


def to_hiragana(text: str) -> str:
    """Convert Katakana characters to Hiragana for comparison."""
    return "".join(
        chr(ord(c) - 0x60) if 0x30A1 <= ord(c) <= 0x30F6 else c for c in text
    )


def get_plural_form(w1: str, w2: str) -> str | None:
    """Return the plural word if w1 and w2 form a Katakana singular/plural pair, else None."""
    if not (KATA_PATTERN.match(w1) and KATA_PATTERN.match(w2)):
        return None

    short, long = (w1, w2) if len(w1) <= len(w2) else (w2, w1)

    # 1. Suffix: +ス, +ズ, +ツ, +ース, +ーズ
    if len(long) > len(short) and long.startswith(short):
        suffix = long[len(short):]
        if suffix in ("ス", "ズ", "ツ", "ース", "ーズ"):
            return long

    # 2. Ending alternation: ト <-> ツ (e.g. オブジェクト <-> オブジェクツ)
    if w1.endswith("ト") and w2 == w1[:-1] + "ツ":
        return w2
    if w2.endswith("ト") and w1 == w2[:-1] + "ツ":
        return w1

    # 3. Ending alternation: ド <-> ズ / ヅ (e.g. カード <-> カーズ)
    if w1.endswith("ド") and w2 in (w1[:-1] + "ズ", w1[:-1] + "ヅ"):
        return w2
    if w2.endswith("ド") and w1 in (w2[:-1] + "ズ", w2[:-1] + "ヅ"):
        return w1

    return None


groups = {}
alphabet_group_keys = set()
field_excluded_count = 0
short_word_count = 0
long_word_count = 0
abbreviation_word_count = 0
non_representative_count = 0
keyword_excluded_count = 0

print("Parsing synonyms.txt for consistency groups...")
with open(CSV_FILE, "r", encoding="utf-8") as f:
    reader = csv.reader(f)
    for row in reader:
        if not row or len(row) < 9 or row[0].startswith("#"):
            continue

        group_id = row[0].strip()
        vocab_no = row[3].strip()     # Vocabulary number (same word, different notations)
        col4 = row[4].strip()         # Word form type (0: representative, 1: translation, 2: alias, 3: old name, 4: error)
        col5 = row[5].strip()         # Abbreviation info (0: representative, 1: alphabet abbrev, 2: Japanese abbrev)
        col6 = row[6].strip()         # Notation variation info (0: representative, 1: alphabet, 2: variation, 3: error)
        field_info = row[7].strip()   # Category / field
        word = row[8].strip()         # Surface form

        key = (group_id, vocab_no)

        # Check if this row belongs to an alphabet notation
        if col6 == "1" or ALPHA_PATTERN.search(word):
            alphabet_group_keys.add(key)

        # Skip specialized domains
        if any(ex in field_info for ex in EXCLUDE_FIELDS):
            field_excluded_count += 1
            continue

        # Skip non-representative forms (aliases, old names, errors) if configured
        if EXCLUDE_NON_REPRESENTATIVE_FORMS and col4 != "0":
            non_representative_count += 1
            continue

        # Skip abbreviations if configured
        if EXCLUDE_ABBREVIATIONS and col5 != "0":
            abbreviation_word_count += 1
            continue

        # Skip words outside length boundaries
        if len(word) < MIN_WORD_LENGTH:
            short_word_count += 1
            continue
        if len(word) > MAX_WORD_LENGTH:
            long_word_count += 1
            continue

        # Skip words containing excluded keywords
        if any(kw in word for kw in EXCLUDE_KEYWORDS):
            keyword_excluded_count += 1
            continue

        if key not in groups:
            groups[key] = set()

        groups[key].add(word)

rules = []
total_candidates = 0
excluded_alphabet_group_count = 0
excluded_kana_only_group_count = 0
excluded_plural_group_count = 0
excluded_kata_kanji_dropped_count = 0
excluded_kata_kanji_shrunk_count = 0

for (group_id, vocab_no), word_set in groups.items():
    key = (group_id, vocab_no)
    if len(word_set) >= 2:
        total_candidates += 1
        if EXCLUDE_ALPHABET_GROUPS and key in alphabet_group_keys:
            excluded_alphabet_group_count += 1
            continue

        if EXCLUDE_KANA_ONLY_VARIATIONS:
            # Check if all variations in this group normalize to the same Hiragana string
            norm_set = {to_hiragana(w) for w in word_set}
            if len(norm_set) == 1:
                excluded_kana_only_group_count += 1
                continue

        if EXCLUDE_PLURAL_VARIATIONS:
            # Detect and remove plural forms from katakana pairs
            words = list(word_set)
            plurals_to_remove = set()
            for i in range(len(words)):
                for j in range(i + 1, len(words)):
                    pl = get_plural_form(words[i], words[j])
                    if pl:
                        plurals_to_remove.add(pl)
            if plurals_to_remove:
                word_set = word_set - plurals_to_remove
                if len(word_set) < 2:
                    excluded_plural_group_count += 1
                    continue

        if EXCLUDE_KATA_READINGS_IN_KANJI_GROUPS:
            # Check if group contains Kanji words
            has_kanji = any(KANJI_PATTERN.search(w) for w in word_set)
            if has_kanji:
                pure_kata_words = {w for w in word_set if KATA_PATTERN.match(w)}
                if pure_kata_words:
                    non_kata_words = word_set - pure_kata_words
                    if len(non_kata_words) < 2:
                        # Dropped completely (e.g. ['エンエン', '延々'])
                        excluded_kata_kanji_dropped_count += 1
                        continue
                    else:
                        # Shrunk: only remove short Katakana words (<= 2 chars, e.g. 'イス')
                        short_kata = {w for w in pure_kata_words if len(w) <= 2}
                        if short_kata:
                            word_set = word_set - short_kata
                            excluded_kata_kanji_shrunk_count += 1

        word_list = sorted(list(word_set))
        message = "表記ゆれがあります" if SIMPLIFY_MESSAGE else f"表記ゆれがあります: {', '.join(word_list)}"

        rules.append({
            "id": f"consistency-{group_id}-{vocab_no}",
            "type": "consistency",
            "group": word_list,
            "message": message,
            "severity": "info"
        })

# Format as Markdown rule file matching the Obsidian plugin format
rule_title = "Sudachiベース 表記ゆれ検知ルール"
rule_description = "Sudachi同義語辞書から抽出した同一語彙の表記ゆれ検知ルールです。"

rules_lines = ",\n".join(
    "    " + json.dumps(r, ensure_ascii=False, separators=(",", ":"))
    for r in rules
)

json_body = (
    "{\n"
    f'  "name": "{rule_title}",\n'
    '  "version": "1.0.0",\n'
    '  "lang": "ja",\n'
    f'  "description": "{rule_description}",\n'
    '  "rules": [\n'
    f"{rules_lines}\n"
    "  ]\n"
    "}\n"
)

md_content = f"""# {rule_title}

```text
{rule_description}

- 出典: WorksApplications/SudachiDict (synonyms.txt)
  https://github.com/WorksApplications/SudachiDict
- 著作権: Copyright (c) 2017-2024 Works Applications Co., Ltd.
- ライセンス: Apache License, Version 2.0
  https://github.com/k-quels/offline-custom-linter/blob/master/rules/licenses/APACHE-2.0.txt
  (公式条文: https://www.apache.org/licenses/LICENSE-2.0)
- 改変の告知: 元の synonyms.txt に対し、専門分野語彙・英字混在・単数/複数形・略語等の除外フィルタリングおよび本プラグイン用の表記ゆれ検知ルール形式への変換（改変）を行って収録しています。
  詳細 (NOTICE.md): https://github.com/k-quels/offline-custom-linter/blob/master/rules/NOTICE.md
```

```json
{json_body}```
"""

# Write to primary output markdown file
with open(OUTPUT_MD, "w", encoding="utf-8") as f:
    f.write(md_content)
print(f"Saved markdown rules to: {OUTPUT_MD}")

# Optionally sync to plugin rules directory
if SYNC_TO_RULES_DIR and os.path.exists(os.path.dirname(PLUGIN_RULES_MD)):
    with open(PLUGIN_RULES_MD, "w", encoding="utf-8") as f:
        f.write(md_content)
    print(f"Synchronized markdown rules to: {PLUGIN_RULES_MD}")

print("\n--- Summary ---")
print(f"Total potential consistency groups (>= 2 variations): {total_candidates}")
if EXCLUDE_ALPHABET_GROUPS:
    print(f"Alphabet-related groups excluded: {excluded_alphabet_group_count}")
if EXCLUDE_KANA_ONLY_VARIATIONS:
    print(f"Kana-only (Hiragana vs Katakana) groups excluded: {excluded_kana_only_group_count}")
if EXCLUDE_NON_REPRESENTATIVE_FORMS:
    print(f"Non-representative forms excluded (col4 != '0'): {non_representative_count}")
if len(EXCLUDE_KEYWORDS) > 0:
    print(f"Keyword-excluded words (keywords: {EXCLUDE_KEYWORDS}): {keyword_excluded_count}")
print(f"Words exceeding max length (> {MAX_WORD_LENGTH}): {long_word_count}")
if EXCLUDE_ABBREVIATIONS:
    print(f"Abbreviation words excluded (col5 != '0'): {abbreviation_word_count}")
if EXCLUDE_PLURAL_VARIATIONS:
    print(f"Plural-variation groups excluded: {excluded_plural_group_count}")
if EXCLUDE_KATA_READINGS_IN_KANJI_GROUPS:
    print(f"Kanji-Katakana pairs dropped: {excluded_kata_kanji_dropped_count}")
    print(f"Short Katakana words (<= 2 chars) removed from Kanji groups: {excluded_kata_kanji_shrunk_count}")
print(f"Final exported consistency groups: {len(rules)}")

# Preview samples
print("\n--- Sample output (first 10 groups) ---")
for r in rules[:10]:
    print(r["group"])