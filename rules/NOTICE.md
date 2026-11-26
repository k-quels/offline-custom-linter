# 第三者データおよびライセンス情報 (Third-Party Licenses & Notices)

本プラグインに含まれるコミュニティルール辞書には、以下のオープンソースプロジェクトおよび公的資料からのデータが含まれています。

---

## 1. Sudachi 表記ゆれ検知ルール (`rules/ja/70_sudachi_consistency_ja.md`)

- **出典**: [WorksApplications/SudachiDict](https://github.com/WorksApplications/SudachiDict) (`synonyms.txt`)
- **著作権**: Copyright (c) 2017-2024 Works Applications Co., Ltd.
- **ライセンス**: Apache License, Version 2.0
- **改変の告知**: Sudachi同義語辞書から、専門分野語彙（法律・医学・スポーツ・人名等）の除外、英字混在の除外、単数・複数形の除外、代表表記抽出などのノイズ削減フィルタリングおよびフォーマット変換を行って収録しています。

---

## 2. ひらく漢字・日常・送り仮名表記ゆれルール (`rules/ja/71_common_consistency_ja.md`)

- **出典 1**: [akiomik/textlint-rule-ja-hiraku](https://github.com/akiomik/textlint-rule-ja-hiraku)
  - **著作権**: Copyright (c) Akiomi Kamakura
  - **ライセンス**: Apache License, Version 2.0
  - **改変の告知**: 品詞別辞書（副詞・形式名詞・代名詞・接続詞・補助動詞等）から、漢字表記（surface_form）と平仮名表記（expected）のペアを抽出し、同一文書内の表記ゆれ検知ルールとして再編成しています。

- **出典 2**: 文化庁 内閣告示『送り仮名の付け方』および公用文漢字使用基準
  - **著作権**: パブリックドメイン（著作権法第13条に基づく国若しくは地方公共団体の機関が発する告示・公的文書）
  - **内容**: 単独の語（本則/許容）・複合の語（名詞化・複合動詞）の送り仮名表記ゆれペア。

---

## 3. US/UK スペル表記ゆれ検知ルール (`rules/en/70_us_uk_consistency_en.md`)

- **出典**: [SCOWL (Spell Checker Oriented Word Lists) - VarCon](http://wordlist.aspell.net/) (Version 2020.12.07)
- **著作権・ライセンス**:
  - Copyright (c) 2000-2020 by Kevin Atkinson and Benjamin Titze (MIT / BSD-style permissive license)
  - Original Ispell word lists: Copyright (c) 1993, Geoff Kuenning, Granada Hills, CA (Modified BSD-style license, clause 4 removed with permission)
- **改変の告知**: VarCon (`varcon.txt`) から SCOWL level <= 50 に該当するアメリカ英語（US）とイギリス英語（UK）のスペル差異ペアを抽出し、同一文書内の表記ゆれ検知ルールとして再編成しています。

---

## ライセンス条文全文 (Full License Texts)

第三者データのライセンス条文全文は以下のファイルに同梱しています：

- **Apache License, Version 2.0**: [licenses/APACHE-2.0.txt](licenses/APACHE-2.0.txt)（[公式条文](http://www.apache.org/licenses/LICENSE-2.0)）
- **SCOWL VarCon / Ispell License**: [licenses/SCOWL-VARCON.txt](licenses/SCOWL-VARCON.txt)

> [!NOTE]
> `WorksApplications/SudachiDict` の `LEGAL` ファイルには UniDic や NEologd に関する帰属表示が含まれていますが、これらは形態素解析辞書（`small_lex.csv` / `core_lex.csv` / `notcore_lex.csv` / `matrix.def.zip`）に対するものであり、本プラグインが利用している同義語辞書（`synonyms.txt`）には該当しないため、Apache License 2.0 第4条(d)に基づき除外しています。
