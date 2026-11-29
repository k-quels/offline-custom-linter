#!/usr/bin/env python3
"""
build_us_uk_consistency.py
Generates rules/en/70_us_uk_consistency_en.md from SCOWL VarCon (varcon.txt).
Extracts American (US) vs British (UK) spelling consistency rules.
"""

import argparse
import json
import os
import re
import sys
from typing import Dict, List, Set, Tuple


def parse_varcon(
    file_path: str, max_level: int = 50
) -> List[Dict[str, any]]:
    """
    Parses varcon.txt and returns consistency rule groups.
    """
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"VarCon file not found: {file_path}")

    current_level = 999
    # Map normalized canonical key -> set of variants
    groups: Dict[str, Set[str]] = {}

    with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
        for line_num, line in enumerate(f, 1):
            line = line.strip()
            if not line:
                continue

            # Header / cluster comments
            if line.startswith("#"):
                m = re.search(r"\(level\s+(\d+)\)", line)
                if m:
                    current_level = int(m.group(1))
                else:
                    # If not specified, keep previous or default
                    pass
                continue

            if current_level > max_level:
                continue

            # Parse variants in line
            parts = line.split("/")
            us_variants: Set[str] = set()
            uk_variants: Set[str] = set()

            for part in parts:
                part = part.strip()
                # Ignore notes like | :1
                if "|" in part:
                    part = part.split("|")[0].strip()
                if ":" not in part:
                    continue

                tags_part, word = part.split(":", 1)
                word = word.strip()

                # Basic sanitization
                # Skip possessives ('s) and abbreviations / very short tokens
                if "'" in word or len(word) < 3:
                    continue
                # Skip if contains non-alphabet / non-hyphen
                if not re.match(r"^[a-zA-Z\-]+$", word):
                    continue

                tags = tags_part.strip().split()

                # A: American standard
                # B: British -ise standard
                is_us_std = any(t in ("A", "A.") for t in tags)
                is_uk_std = any(t in ("B", "B.") for t in tags)

                # Check if variant is marked as invalid or uncommon
                # e.g. Av (US variant), Bv (UK variant)
                if is_us_std:
                    us_variants.add(word)
                if is_uk_std:
                    uk_variants.add(word)

            # Find genuine differences between US and UK
            diff_us = {w for w in us_variants if w.lower() not in {k.lower() for k in uk_variants}}
            diff_uk = {w for w in uk_variants if w.lower() not in {u.lower() for u in us_variants}}

            if diff_us and diff_uk:
                # Merge into group
                all_variants = diff_us | diff_uk
                # Choose shortest lower word as canonical group key
                key = sorted(list(all_variants), key=lambda x: (len(x), x.lower()))[0].lower()
                if key not in groups:
                    groups[key] = set()
                groups[key].update(all_variants)

    # Convert groups to sorted rule list
    rules = []
    rule_idx = 1
    for key in sorted(groups.keys()):
        raw_variants = groups[key]
        # Normalize: keep case-sensitive variants or clean list
        # Remove duplicates case-insensitively while preserving standard casing
        seen_lower = set()
        cleaned_variants = []
        for v in sorted(raw_variants, key=lambda x: (x.lower(), x)):
            vl = v.lower()
            if vl not in seen_lower:
                seen_lower.add(vl)
                cleaned_variants.append(vl)

        if len(cleaned_variants) >= 2:
            rules.append({
                "id": f"consistency-us-uk-{rule_idx:04d}",
                "type": "consistency",
                "group": cleaned_variants,
                "message": "Inconsistent US/UK spelling detected",
                "severity": "info",
            })
            rule_idx += 1

    return rules


def generate_markdown(rules: List[Dict[str, any]], max_level: int) -> str:
    metadata = {
        "name": "US/UK spelling consistency",
        "version": "1.0.0",
        "lang": "en",
        "description": f"Detects inconsistent American vs British English spellings (e.g. color vs colour, organize vs organise). Sourced from SCOWL VarCon (level <= {max_level}).",
        "rules": rules,
    }

    json_str = json.dumps(metadata, ensure_ascii=False, indent=2)

    md_content = f"""# US and UK spelling consistency rules

```text
Detects inconsistent American English (US) vs British English (UK) spellings within a document (e.g. color vs colour, analyze vs analyse, center vs centre).

- Source: SCOWL (Spell Checker Oriented Word Lists) - VarCon (Version 2020.12.07)
  http://wordlist.aspell.net/varcon/
- Copyright:
  - Copyright (c) 2000-2020 by Kevin Atkinson and Benjamin Titze (MIT / BSD-style permissive license)
  - Original Ispell word lists: Copyright (c) 1993, Geoff Kuenning, Granada Hills, CA (Modified BSD-style license, clause 4 removed with permission)
- License:
  - SCOWL-VARCON.txt: https://github.com/k-quels/offline-custom-linter/blob/master/rules/licenses/SCOWL-VARCON.txt
  - NOTICE.md: https://github.com/k-quels/offline-custom-linter/blob/master/rules/NOTICE.md
- Modifications: Modified from the original varcon.txt by extracting US vs. UK spelling pairs (SCOWL level <= {max_level}) and reorganizing them into consistency detection rule groups for this plugin.
```

```json
{json_str}
```
"""
    return md_content


def main():
    parser = argparse.ArgumentParser(description="Generate US/UK consistency rules from VarCon.")
    parser.add_argument(
        "--input",
        default=".external/docs/VarCon/raw/varcon.txt",
        help="Path to raw varcon.txt",
    )
    parser.add_argument(
        "--output",
        default="rules/en/70_us_uk_consistency_en.md",
        help="Path to output markdown rule file",
    )
    parser.add_argument(
        "--level",
        type=int,
        default=50,
        help="Maximum SCOWL level (default: 50, standard dictionary words)",
    )
    args = parser.parse_args()

    print(f"Reading VarCon from: {args.input} (max level: {args.level})")
    rules = parse_varcon(args.input, max_level=args.level)
    print(f"Extracted {len(rules)} distinct US/UK spelling consistency rules.")

    md_output = generate_markdown(rules, max_level=args.level)

    out_dir = os.path.dirname(args.output)
    if out_dir:
        os.makedirs(out_dir, exist_ok=True)

    with open(args.output, "w", encoding="utf-8") as f:
        f.write(md_output)

    print(f"Successfully generated: {args.output}")


if __name__ == "__main__":
    main()
