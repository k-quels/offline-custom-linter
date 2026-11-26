# Offline Custom Linter

[English](README.md) | 日本語

[![Obsidian Downloads](https://img.shields.io/badge/Obsidian-Community%20Plugin-7C3AED?logo=obsidian&logoColor=white)](https://obsidian.md/plugins?id=offline-custom-linter)
[![GitHub release](https://img.shields.io/github/v/release/k-quels/offline-custom-linter?include_prereleases&color=blue)](https://github.com/k-quels/offline-custom-linter/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

「Offline Custom Linter」は、**完全オフライン**で動作する、 [Obsidian](https://obsidian.md) 向けの文章校正用プラグインです。  

AIもクラウドも使用しません。お望みならPCも不要です！

あなたが決めたルールに粛々と従い、モバイルで100万字のノートを書く時にも、誤字脱字、書式ミス、表記ゆれなどをリアルタイムにチェックし修正できます。

校正ルールはご自身で一から作成できる他、ダウンロードした基本ルールをベースにお好きに調整することも可能です。

複雑な解析や提案はできませんが、あなた好みに育てた辞書で、あなただけの文章を書き上げるサポートができます。

シンプルで少々古風なルールベースの校正ですが、少なくとも私の執筆には十分な機能を備えています。<br>
もしあなたの好みにも合いそうなら、是非試してみてください。

▼ デスクトップ版<br>
<img src="./doc/images/overview_ja.png" width="550">

▼ モバイル版<br>
<img src="./doc/images/overview_mobile_ja.png" width="300">

---

## 主な機能

### 1. 完全オフライン動作 & モバイル対応
- 🔒 **プライバシー重視**：校正処理はオフラインで完結します。あなたのノートが外部へ送信されることはありません。（※設定画面のボタンからコミュニティルールを手動取得するときのみインターネット接続を使用します）
- 📚 **大規模ドキュメント対応**：100万文字の長文ノート＆モバイル環境でも快適に動作します。
  - ※ただし、10万箇所もの校正指摘があったら、減らすまでは少し重くなるかもしれません😔

### 2. 柔軟にカスタマイズ可能なルール

1. **表記ゆれ検知**
   - 異なる表記の混在を検出するためのルール。
   - 詳細設定
     - **台詞などの除外処理**：カッコの中/外を区別して検出したり、カッコ内を検出対象外にできます。 
     - **漢字境界ガード**：日本語校正向けの設定です。複合語の一部に対する誤検知を防止します。
       - 例：「とき/時」ルールが「時間」の「時」を検出しないようにします。
     - **除外フレーズ**：ルール単位で指定の表記を検知から除外できます。
       - 例：「ひとり/一人」ルールで「一人称」を指定すると、他の表記が「ひとり」でも「一人称」は表記ゆれとして検出されません。
2. **テキスト検索**
   - 指定した文字列をそのまま検出/置換したいときのルール。
   - 置換候補を設定しておくと、検出時にワンクリックで置換できます。（正規表現検索も同様です）
3. **正規表現検索**
   - JavaScript の正規表現を使った高度なパターン検出が可能なルール。
   - ※長大なドキュメントでの動作保証のため、1行ごとの検出のみに対応しています。

### 3. リアルタイム校正 & 校正スコープ設定
- **✒️ リアルタイム校正**：入力に合わせて即時校正を行うか、コマンド実行時のみ校正を行うか選べます。
- **🗃️ 校正スコープ**：検出を行う範囲の設定。
  - 校正対象：ドキュメント全体 / 現在のセクション / 並列セクション から選択できます。
  - 指定行以降のみ校正対象にできます。
- これらはノート毎に設定可能な他、多くは「フォルダ毎の初期値」としても設定可能です。

### 4. 校正バー
- エディタの上部または下部に表示される校正作業用UI。上下ドラッグで位置調整やサイズ調整が可能です。

- ▼ モバイルの表示例
  <br><img src="./doc/images/issue_list_mobile_detail_ja.png" width="500"><br>
  1. 前後の指摘へジャンプ
  2. カーソルを 直前の位置に戻す / 入力位置へ戻す(再クリック) 
  3. ルールの重要度による絞り込み
  4. ルール / 表記絞り込み
  5. 校正指摘一覧の表示 / 非表示
  6. ルール編集ウインドウを開く
  7. ノートの校正ルール設定ウインドウを開く

### 5. ルールファイル
- 指定したVault内ルールフォルダの `.md`（jsonコードブロック形式）または `.json` ファイルを読み込みます。
- 🖌️ **内蔵ルールエディタ**：ルールファイルの作成、ルールの追加・編集・削除はすべて UI 上で行えます。
  - ※ `.md`として保存している場合、Obsidian内からルールファイルの直接編集も可能です。
  <img src="./doc/images/rule_editor_ja.png" width="450">
- 💾 **CSV / TSV 入出力**: UTF-8（BOM付き）の CSV / TSV でエクスポートできます。
  - クリップボードへの TSV コピーにも対応しています。表計算ソフトなどでの編集に便利です。
  - 編集したファイルは差分プレビュー付きで再インポートできます。
- 書式例
  - **表記ゆれ**（`type: "consistency"`）：
    ```json
    {"id":"consistency-common-0001","type":"consistency","group":["表す","表わす"],"message":"表記ゆれがあります","severity":"info"}
    ```
  - **テキスト検索**（`type: "text"`）：
    ```json
    {"id":"typo-double-wo","type":"text","pattern":"をを","expected":"を","message":"助詞「を」が連続しています","severity":"warning"}
    ```
  - **正規表現検索**（`type: "regex"`）：
    ```json
    {"id":"single-ellipsis","type":"regex","pattern":"(?<![…])…(?![…])","expected":"……","message":"三点リーダーが単独で使用されています","severity":"info"}
    ```

### 6. ルールの適用範囲（グローバル / フォルダ / ノート単位）
- 🌏 **グローバル設定**：読み込んだルールファイル単位で、全体の有効 / 無効を切り替えられます。
- 📁 **フォルダ毎の初期値**：特定フォルダ配下のノートに対して、以下の初期値を設定できます。
  - ルールファイルの強制有効 / 強制無効
  - 校正スコープ
  - リアルタイム校正のオン / オフ
- 🗒️ **ノート個別設定**：Frontmatterの `linter-rules` で、ノート単位の設定が可能です。
  - ルールファイルの有効 / 無効
  - 個別ルールIDの無効化
  - 校正スコープ / リアルタイム校正のオン / オフ
  - ※校正バーの設定アイコンから、専用の校正ルール編集ダイアログで編集できます。
  <img src="./doc/images/note_rules_ja.png" width="450">

### 7. コミュニティルール
- 🌐 **コミュニティルールカタログ**：公式リポジトリ（またはカスタムURL）から、ルールファイルをダウンロードできます。
- 🔄️ **差分マージ更新**：ルール更新時は、追加・変更・削除をルール単位で選択できます。


---

## コマンド一覧

Obsidian のコマンドパレットから以下の操作を実行できます。

| コマンド                      | 説明                                                                     |
| :---------------------------- | :----------------------------------------------------------------------- |
| **ノート全体を校正**          | ノート全体のスキャンを実行し、指摘があれば校正バーを開きます。           |
| **現在のセクションを校正**    | 現在のカーソル位置が属する見出し以下のみをスキャンします。               |
| **校正指摘一覧を表示/非表示** | すべての指摘を一覧できるリストを開閉します。                             |
| **校正バーを表示/非表示**     | アクティブなエディタで校正バーの表示を切り替えます。                     |
| **リアルタイム校正をON/OFF**  | リアルタイム校正の有効/無効を切り替えます。                              |
| **次の指摘へ移動**            | 次の指摘箇所へカーソル・選択範囲を移動します（校正スコープに従います）。 |
| **前の指摘へ移動**            | 前の指摘箇所へカーソル・選択範囲を移動します（校正スコープに従います）。 |

---

## 収録コミュニティルール一覧

**設定 → Offline Custom Linter → コミュニティルール** から、本プラグインの公式カタログ（`rules/rules.json`）内のルールセットをダウンロードできます。

※ご自身で作成したルールを共有したい場合は、ご自身のリポジトリにrules.jsonとルールファイルを置けば、カスタムURLを指定してダウンロード可能になります。

### 日本語向けルール（`rules/ja/`）
- **`50_novel_symbols_ja.md`**（小説・文章記法）
  - 三点リーダー・ダッシュ、`！？` 直後の空白、和文中の半角スペース検知など。
- **`60_common_typos_ja.md`**（日本語の入力ミス検知）
  - 「にに」などの助詞の連続や、句読点の重複などの入力ミスの検出。
- **`70_sudachi_consistency_ja.md`**（Sudachiベース 表記ゆれ検知）
  - Sudachi 同義語辞書から抽出した同一語彙の表記ゆれ検知辞書。
- **`71_common_consistency_ja.md`**（ひらく漢字・送り仮名表記ゆれ）
  - 「時/とき」など、小説や日常文章で混在しやすい漢字の開き・送り仮名の表記ゆれ検出。
- **`80_markdown_format_ja.md`**（Markdown書式）
  - 全角スペースの混入や3行以上の連続空行の検出。
- **`85_tech_terms_ja.md`**（技術・Web用語の表記ゆれ）
  - IT・Web 用語の英語表記ゆれ検出（`email` / `e-mail`など）。

### 英語向けルール（`rules/en/`）
- **`50_punctuation_spacing_en.md`**（English punctuation & formatting）
  - 英語の句読点スペース、重複語（`the the` 等）、一般的な誤字の検出。
- **`70_us_uk_consistency_en.md`**（US/UK spelling consistency）
  - アメリカ英語とイギリス英語のスペル混在検出（`color` / `colour`、`analyze` / `analyse` 等）。
- **`80_markdown_format_en.md`**（Markdown formatting rules）
  - 全角スペースの混入や連続空行の検出。
- **`85_tech_terms_en.md`**（Tech & Web terms consistency）
  - IT・Web 用語の英語表記ゆれ検出（`email` / `e-mail`など）。

### 補足：コミュニティルールのファイル名について

- ファイル名の冒頭ナンバリングは以下の規則に則っています。
- ご自身のリポジトリなどでルールカタログを公開する場合、重複を避けるため、これらのナンバリング規則に沿っていただくことを推奨します。
- ローカルでお好みのルールファイルを追加する場合は00～49の利用を推奨しますが、プラグインがファイル名を利用するのはルールファイル一覧を表示する際の並び順のみですので、実際には特にファイル名に制限はありません。

```
【00〜49: ユーザー定義ルール】
【50～: 言語固有ルール 】
  ├─ 50〜59: 基本作法・記法・約物
  ├─ 60〜69: タイポ・誤字
  └─ 70〜79: 表記ゆれ・用語統一
    ├─ 70: 大容量辞書
    └─ 71: 日常・スタイル（送り仮名）
【80〜89: 共通ルールの多言語ローカライズ版】
  ├─ 80〜84: ドキュメント基本書式
  └─ 85〜89: デジタル・技術・Web用語統一
【90〜99: 特殊・実験的・プロジェクト用】
  └─ 将来の予約領域
```

---

## インストール方法

### コミュニティプラグインからインストール
1. Obsidian の **設定 → コミュニティプラグイン** を開きます。
2. 制限モードが有効な場合は無効化し、**閲覧** を選択します。
3. **Offline Custom Linter** を検索して **インストール** → **有効化** します。

### 手動インストール
1. 最新の [GitHub Releases](../../releases) から zipまたは`main.js`、`manifest.json`、`styles.css` をダウンロードします。
2. `<Vaultフォルダ>/.obsidian/plugins/offline-custom-linter/` に配置します。
3. Obsidian を再起動（またはリロード）し、**設定 → コミュニティプラグイン** から **Offline Custom Linter** を有効化します。

### インストール後のクイックスタート
- デフォルトではルールファイルの保存先として`_settings/lint-rules`フォルダが作成されます。<br>プラグイン設定から変更可能です。
- まずはプラグイン設定の「**コミュニティルール＞ルール一覧を取得**」からルールファイルをダウンロードし、任意の文章でリアルタイム校正の波線が引かれるか試すのがおすすめです。
- 波線クリック、またはコマンドで校正バーを開けます。
- 検出したくないルールがある場合、校正バーから手軽に無効化できます。



---

## 謝辞および第三者データのライセンス表記 

本リポジトリに含まれるコミュニティルール辞書には、以下のオープンソースプロジェクトおよび公的資料から抽出・再編成したデータが含まれています。貴重なデータを利用可能にしてくださっている開発者・関係者の皆様に深く感謝いたします。

### 1. Sudachi 同義語辞書
- **対象ファイル**：`rules/ja/70_sudachi_consistency_ja.md`
- **出典**：[WorksApplications/SudachiDict](https://github.com/WorksApplications/SudachiDict) (`synonyms.txt`)
- **著作権**：Copyright (c) 2017-2024 Works Applications Co., Ltd.
- **ライセンス**：[Apache License, Version 2.0](http://www.apache.org/licenses/LICENSE-2.0)
- **改変内容**：Sudachi 同義語辞書から、専門分野語彙の除外、英字混在・単数複数形の除外、代表表記の抽出などのフィルタリングおよびフォーマット変換を行って収録しています。詳しい処理は`tools/build_sudachi_consistency.py`を参照してください。

### 2. textlint-rule-ja-hiraku
- **対象ファイル**：`rules/ja/71_common_consistency_ja.md`
- **出典**：[akiomik/textlint-rule-ja-hiraku](https://github.com/akiomik/textlint-rule-ja-hiraku)
- **著作権**：Copyright (c) Akiomi Kamakura
- **ライセンス**：[Apache License, Version 2.0](http://www.apache.org/licenses/LICENSE-2.0)
- **改変内容**：品詞別辞書から漢字表記と平仮名表記のペアを抽出し、表記ゆれ検知ルールとして再編成しています。詳しい処理は`tools/build_common_consistency.py`を参照してください。

### 3. 文化庁 内閣告示『送り仮名の付け方』および公用文漢字使用基準
- **対象ファイル**：`rules/ja/71_common_consistency_ja.md`
- **出典**：文化庁 内閣告示『送り仮名の付け方』および公用文用字用語基準
- **ライセンス**：パブリックドメイン（著作権法第13条に基づく国若しくは地方公共団体の機関が発する告示・公的文書）
  

### 4. SCOWL VarCon — Variant Conversion Info
- **対象ファイル**：`rules/en/70_us_uk_consistency_en.md`
- **出典**：[SCOWL (Spell Checker Oriented Word Lists) - VarCon](http://wordlist.aspell.net/) (Version 2020.12.07)
- **著作権**:
  - Copyright (c) 2000-2020 Kevin Atkinson and Benjamin Titze（MIT / BSD 系の寛容なライセンス）
  - Original Ispell word lists: Copyright (c) 1993 Geoff Kuenning（Modified BSD-style license, clause 4 removed with permission）
- **改変内容**：SCOWL level <= 50 のアメリカ英語（US）とイギリス英語（UK）のスペル差異を抽出し、表記ゆれ検知ルールグループとして再編成しています。


---

## 開発支援

Offline Custom Linter を気に入っていただけましたら、サポートを考えていただけますと幸いです。

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-%E3%81%8A%E3%81%AB%E3%81%8E%E3%82%8A%E3%81%84%E3%81%A3%E3%81%93%E3%81%8A%E3%81%94%E3%82%8B-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/quels)

---

## ライセンス

本プラグイン本体は [MIT License](LICENSE) の下で公開されています。  
Copyright (c) 2020-2026 quels (<@k-quels>)
