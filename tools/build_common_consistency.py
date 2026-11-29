import os
import re
import json
import urllib.request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
RAW_DIR = os.path.join(BASE_DIR, "raw")
PLUGIN_RULES_DIR = os.path.abspath(os.path.join(BASE_DIR, "..", "rules", "ja"))
RULES_ROOT_DIR = os.path.abspath(os.path.join(BASE_DIR, "..", "rules"))
TARGET_FILE = os.path.join(PLUGIN_RULES_DIR, "71_common_consistency_ja.md")
SUDACHI_FILE = os.path.join(PLUGIN_RULES_DIR, "70_sudachi_consistency_ja.md")
NOTICE_FILE = os.path.join(RULES_ROOT_DIR, "NOTICE.md")

os.makedirs(RAW_DIR, exist_ok=True)

# 1. Ensure textlint-rule-ja-hiraku LICENSE is saved
LICENSE_FILE = os.path.join(BASE_DIR, "LICENSE")
if not os.path.exists(LICENSE_FILE):
    try:
        url = "https://raw.githubusercontent.com/akiomik/textlint-rule-ja-hiraku/master/LICENSE"
        urllib.request.urlretrieve(url, LICENSE_FILE)
        print("Downloaded textlint-rule-ja-hiraku LICENSE")
    except Exception as e:
        print(f"Failed to download textlint LICENSE: {e}")

# 2. Download raw dictionary files if not present
DICT_FILES = [
    'daimeishi.ts', 'fukujoshi.ts', 'fukushi.ts', 'hojodoushi.ts',
    'hojokeiyoushi.ts', 'keishikimeishi.ts', 'other-doushi.ts',
    'other-jodoushi.ts', 'other-kandoushi.ts', 'other-keiyoushi.ts',
    'other-meishi.ts', 'rentaishi.ts', 'setsuzokushi.ts'
]

for df in DICT_FILES:
    raw_path = os.path.join(RAW_DIR, df)
    if not os.path.exists(raw_path):
        url = f"https://raw.githubusercontent.com/akiomik/textlint-rule-ja-hiraku/master/src/dictionaries/{df}"
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req) as resp:
                content = resp.read().decode('utf-8')
                with open(raw_path, 'w', encoding='utf-8') as out:
                    out.write(content)
            print(f"Downloaded {df}")
        except Exception as e:
            print(f"Failed to download {df}: {e}")

# 3. Load Sudachi consistency rules to avoid duplicate groups
sudachi_words_set = set()
if os.path.exists(SUDACHI_FILE):
    with open(SUDACHI_FILE, 'r', encoding='utf-8') as f:
        for line in f:
            m = re.search(r'"group":\s*(\[[^\]]+\])', line)
            if m:
                try:
                    g = json.loads(m.group(1))
                    for w in g:
                        sudachi_words_set.add(w)
                except Exception:
                    pass

print(f"Sudachi existing unique words: {len(sudachi_words_set)}")

# ----------------------------------------------------------------------
# 1文字漢字の形式名詞・多義語の制御テーブル
# ----------------------------------------------------------------------

# 【方針A: 高ノイズ語の除外】
# 小説・日常文章で千件単位の誤爆やキャラ口調・実質名詞との意図的なひらき混在が発生する語。
# スクリプト上で除外（後から有効化したい場合はここからコメントアウトを外せば即座に復元可能）。
DROPPED_HIGH_NOISE_1CHAR = {
    '事': 'こと',    # 「〜すること」「私の事」「大事」など実質・形式名詞が混在し千件単位で誤爆
    '物': 'もの',    # 「食べ物」「着物」等の実質名詞と「〜というもの」が混在
    '前': 'まえ',    # 「駅の前」「お前/おまえ」「以前」など位置・時間・人称が混在
    '中': 'なか',    # 「部屋の中」以外に「世界中（じゅう）」「食事中（ちゅう）」など読み変化で誤爆
    '内': 'うち',    # 「家（うち）」「胸の内」「そのうち」など多義的
    '位': 'くらい',  # 「地位」「順位」「1位」などと衝突
    '程': 'ほど',    # 「程度」「日程」「行程」などと衝突
    '等': 'など',    # 「高等」「平等」や引用等と衝突
    '誰': 'だれ',    # 「誰か」「誰も」などと衝突
    '迄': 'まで',    # 「迄に」
    '尚': 'なお',    # 1文字漢字のため除外
    '又': 'また',    # 1文字漢字のため除外（「又は/または」は保持）
}

# 【方針A: 助詞・文脈付きへの安全展開】
# 単体の1文字漢字だと誤爆するが、「の」「た」「に」等の助詞・接続語を付加することで
# 自然な表記ゆれを誤爆ゼロで安全に検知できる語。
CONTEXTUAL_1CHAR_EXPANSIONS = {
    ('方', 'ほう'): [('の方', 'のほう'), ('た方', 'たほう'), ('る方', 'るほう')],
    ('時', 'とき'): [('の時', 'のとき'), ('た時', 'たとき'), ('る時', 'るとき')],
    ('所', 'ところ'): [('の所', 'のところ'), ('た所', 'たところ'), ('る所', 'るところ')],
    ('様', 'よう'): [('の様', 'のよう'), ('の様に', 'のように'), ('の様な', 'のような'), ('た様', 'たよう'), ('る様', 'るよう')],
    ('為', 'ため'): [('の為', 'のため'), ('為に', 'ために'), ('た為', 'たため'), ('る為', 'るため')],
    ('度', 'たび'): [('の度', 'のたび'), ('その度', 'そのたび'), ('る度', 'るたび')],
    ('筈', 'はず'): [('の筈', 'のはず'), ('筈だ', 'はずだ'), ('筈がない', 'はずがない')],
    ('毎', 'ごと'): [('毎に', 'ごとに')],
    ('側', 'そば'): [('の側', 'のそば')],
    ('傍', 'そば'): [('の傍', 'のそば')],
    ('上', 'うえ'): [('その上', 'そのうえ'), ('た上で', 'たうえで')],
    ('後', 'あと'): [('その後', 'そのあと'), ('後で', 'あとで')],
    ('他', 'ほか'): [('の他', 'のほか'), ('他に', 'ほかに'), ('他の', 'ほかの')],
    ('訳', 'わけ'): [('という訳', 'というわけ'), ('訳だ', 'わけだ'), ('訳がない', 'わけがない')],
}

# 4. Parse textlint-rule-ja-hiraku with Approach C transformation & filtering
def transform_entry(surface, expected, basic, fname):
    """
    - Contextualize 1-char kanji rules with safe particles ('の方/のほう', 'の時/のとき', etc.)
    - Drop high-noise 1-char formal nouns ('事/こと', '物/もの', '前/まえ', etc.)
    - If surface == basic (or basic is empty/non-inflecting POS), return [(surface, expected)]
    - If surface != basic:
        - Expand verb stems with functional particles to make them complete, unambiguous forms
        - Drop ambiguous / colliding forms ('こい', 'いろ', 'おい', 'あり', 'あれ', etc.)
    """
    # 1. Check 1-char kanji contextual expansion first
    if (surface, expected) in CONTEXTUAL_1CHAR_EXPANSIONS:
        return CONTEXTUAL_1CHAR_EXPANSIONS[(surface, expected)]

    # 2. Check high-noise drops
    if surface in DROPPED_HIGH_NOISE_1CHAR and DROPPED_HIGH_NOISE_1CHAR[surface] == expected:
        return []

    if not basic or surface == basic:
        return [(surface, expected)]

    # 1. 1-char auxiliary verb stems tokenized by Kuromoji:
    if surface == '居' and expected == 'い':
        return [('居て', 'いて'), ('居た', 'いた'), ('居ない', 'いない')]
    if surface == '見' and expected == 'み':
        return [('見て', 'みて'), ('見た', 'みた'), ('見ない', 'みない')]
    if surface == '来' and expected == 'き':
        return [('来て', 'きて'), ('来た', 'きた')]

    # 2. Sokuonbin: ends with 'っ'
    if surface.endswith('っ') and expected.endswith('っ'):
        if 'keiyoushi' in fname:
            return [(surface + 'た', expected + 'た')]
        else:
            return [(surface + 'て', expected + 'て'), (surface + 'た', expected + 'た')]

    # 3. I-onbin: 置い -> 置いて/おいて, 置いた/おいた; 頂い -> 頂いて/いただいて, 頂いた/いただいた
    if surface.endswith('い') and expected.endswith('い') and basic.endswith('く'):
        return [(surface + 'て', expected + 'て'), (surface + 'た', expected + 'た')]

    # 4. Mizenkei with 'ない': 行か, 置か, 頂か, 貰わ, 分から, 下さら
    if surface.endswith(('か', 'ら', 'わ')) and expected.endswith(('か', 'ら', 'わ')) and basic.endswith(('く', 'る', 'う')):
        return [(surface + 'ない', expected + 'ない')]

    # 5. Volitional with 'う': 行こ, 置こ, 頂こ, 貰お, 分かろ, 下さろ
    if surface.endswith(('こ', 'お')) and expected.endswith(('こ', 'お')):
        return [(surface + 'う', expected + 'う')]
    if surface in ('分かろ', '下さろ') and expected in ('わかろ', 'くださろ'):
        return [(surface + 'う', expected + 'う')]

    # 6. Specific polite forms
    if surface == '致し':
        return [('致します', 'いたします')]
    if surface == '御座い':
        return [('御座います', 'ございます')]
    if surface == '上げ':
        return [('上げて', 'あげて'), ('上げた', 'あげた')]
    if surface == '出来':
        return [('出来て', 'できて'), ('出来た', 'できた')]
    if surface == '纏め':
        return [('纏めて', 'まとめて'), ('纏めた', 'まとめた')]

    # 7. Safe standalone forms (3+ chars or unambiguous)
    safe_forms = {
        '下さい': 'ください',
        '下され': 'くだされ',
        '上げろ': 'あげろ',
        '上げよ': 'あげよ',
        '上げれば': 'あげれば',
        '頂き': 'いただき',
        '貰い': 'もらい',
        '分かり': 'わかり',
        '纏めよ': 'まとめよ',
        '欲しく': 'ほしく',
        '欲しけれ': 'ほしけれ',
        '欲しかろう': 'ほしかろう',
        '良く': 'よく',
        '上手く': 'うまく'
    }
    if surface in safe_forms and expected == safe_forms[surface]:
        return [(surface, expected)]

    if surface == '上げれ' and expected == 'あげれ':
        return [('上げれば', 'あげれば')]
    if surface == '頂け' and expected == 'いただけ':
        return [('頂ければ', 'いただければ'), ('頂ける', 'いただける')]
    if surface == '貰え' and expected == 'もらえ':
        return [('貰える', 'もらえる')]
    if surface == '欲しかろ' and expected == 'ほしかろ':
        return [('欲しかろう', 'ほしかろう')]

    # Everything else (e.g., 来い, 居ろ, 居よ, 居れ, 来れ, 来よ, 見ろ, 見よ, 見れ, 有り, 有れ, 行き, 行け, 置き, 置け, etc.) is dropped.
    return []

def parse_ts_dict(filepath):
    fname = os.path.basename(filepath)
    pairs = []
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    # Strip leading // to also consider pending/commented entries
    cleaned_lines = []
    for line in lines:
        cleaned = re.sub(r'^\s*//\s*', '', line)
        cleaned_lines.append(cleaned)
    content = "".join(cleaned_lines)
    
    blocks = re.split(r'\{\s*(?:message|tokens|expected)', content)
    for block in blocks:
        exp_m = re.search(r'expected:\s*[\'"]([^\'"]+)[\'"]', block)
        sur_m = re.findall(r'surface_form:\s*[\'"]([^\'"]+)[\'"]', block)
        basic_m = re.findall(r'basic_form:\s*[\'"]([^\'"]+)[\'"]', block)
        if exp_m and sur_m:
            expected = exp_m.group(1).strip()
            for i, s in enumerate(sur_m):
                s = s.strip()
                b = basic_m[i].strip() if i < len(basic_m) else ""
                if s and s != expected:
                    transformed = transform_entry(s, expected, b, fname)
                    for item_s, item_exp in transformed:
                        if item_s and item_exp and item_s != item_exp:
                            pairs.append((item_s, item_exp))
    return pairs

hiraku_extracted = []
for df in DICT_FILES:
    fp = os.path.join(RAW_DIR, df)
    if os.path.exists(fp):
        pairs = parse_ts_dict(fp)
        hiraku_extracted.extend(pairs)

# 5. Curated Agency for Cultural Affairs (文化庁) Okurigana & Official Common Kana guidelines
# (内閣告示「送り仮名の付け方」本則・許容ペア、公用文・出版で代表的な用字用語・小説頻出のひらく漢字)
OFFICIAL_OKURIGANA_AND_HIRAKU = [
    # 送り仮名の付け方（単独の語・活用のある語の本則/許容）
    ["行う", "行なう"],
    ["表す", "表わす"],
    ["著す", "著わす"],
    ["現れる", "現われる"],
    ["断る", "断わる"],
    ["賜る", "賜わる"],
    ["当たる", "当る"],
    ["終わる", "終る"],
    ["変わる", "変る"],
    ["暮らす", "暮す"],
    ["冷える", "冷る"],
    ["落ちる", "落る"],
    ["合わせる", "合せる"],
    ["考える", "考る"],
    ["覚える", "覚る"],
    ["企てる", "企る"],
    ["助ける", "助る"],
    ["訪れる", "訪る"],
    ["迎える", "迎る"],
    ["分ける", "分る"],
    ["荒れる", "荒る"],
    ["恐れる", "恐る"],
    ["乱れる", "乱る"],
    ["揺れる", "揺る"],

    # 送り仮名の付け方（複合の語・本則/許容）
    ["預かり金", "預り金"],
    ["浮き彫り", "浮彫り", "浮彫"],
    ["打ち合わせ", "打合せ", "打ち合せ"],
    ["移し替え", "移し替", "移替"],
    ["売り上げ", "売上", "売上げ"],
    ["売り渡し", "売渡", "売渡し"],
    ["買い取り", "買取", "買取り"],
    ["申し出", "申出"],
    ["申し込み", "申込", "申し込"],
    ["申し入れ", "申入れ", "申入"],
    ["受け付け", "受付", "受け付"],
    ["受け入れ", "受入", "受け入"],
    ["取り扱い", "取扱い", "取扱"],
    ["取り消し", "取消", "取消し"],
    ["問い合わせ", "問合せ", "問い合せ"],
    ["割り当て", "割当て", "割当"],
    ["差し引き", "差引", "差引き"],
    ["引き渡し", "引渡", "引渡し"],
    ["払い込み", "払込", "払い込"],
    ["振り込み", "振込", "振込み"],
    ["立て替え", "立替", "立替え"],
    ["貸し出し", "貸出", "貸出し"],
    ["切り替え", "切替", "切り替"],
    ["組み立て", "組立", "組み立"],
    ["詰め替え", "詰替", "詰め替"],
    ["乗り換え", "乗換", "乗り替", "乗替え"],
    ["落ち葉", "落葉"],
    ["落とし物", "落し物"],
    ["待ち合わせ", "待合せ", "待ち合せ"],
    ["持ち込み", "持込", "持ち込"],
    ["呼び出し", "呼出", "呼び出し"],
    ["見積もり", "見積", "見積り"],
    ["見出し", "見出"],
    ["見舞い", "見舞"],
    ["渡り鳥", "渡鳥"],
    ["組み合わせ", "組合せ"],
    ["締め切り", "締切", "締め切"],
    ["買い出し", "買出", "買い出し"],
    ["立ち会い", "立会", "立ち会"],
    ["引き受け", "引受", "引き受"],
    ["踏切", "踏み切り"],

    # 形式名詞・接尾辞・指示語・日常表記ゆれ（小説・文章作法定番）
    # 【高ノイズ・多義語のため方針Aに基づきコメントアウト（DROPPED_HIGH_NOISE_1CHAR にも登録）】
    # 必要に応じてコメント解除して有効化可能
    # ["事", "こと"],  # 形式名詞・実質名詞が混在し千件単位で誤爆するため除外
    # ["物", "もの"],  # 実質名詞・形式名詞混在のため除外
    # ["前", "まえ"],  # 位置・時間・人称（お前）混在のため除外
    # ["中", "なか"],  # 読み変化（じゅう、ちゅう等）のため除外
    # ["内", "うち"],  # 家・胸の内等多義的なため除外
    # ["位", "くらい"], # 順位・地位等と衝突
    # ["程", "ほど"],  # 程度・日程等と衝突
    # ["等", "など"],  # 高等・平等等と衝突
    # ["誰", "だれ"],  # 誰か等と衝突
    # ["迄", "まで"],

    # 【文脈付き・助詞付きに安全化した形式名詞・指示語】
    ["の方", "のほう"],
    ["た方", "たほう"],
    ["る方", "るほう"],
    ["の時", "のとき"],
    ["た時", "たとき"],
    ["る時", "るとき"],
    ["の所", "のところ"],
    ["た所", "たところ"],
    ["る所", "るところ"],
    ["の為", "のため"],
    ["為に", "ために"],
    ["た為", "たため"],
    ["る為", "るため"],
    ["という訳", "というわけ"],
    ["訳だ", "わけだ"],
    ["訳がない", "わけがない"],
    ["の筈", "のはず"],
    ["筈だ", "はずだ"],
    ["筈がない", "はずがない"],
    ["の度", "のたび"],
    ["その度", "そのたび"],
    ["る度", "るたび"],
    ["その上", "そのうえ"],
    ["た上で", "たうえで"],
    ["その後", "そのあと"],
    ["後で", "あとで"],
    ["の側", "のそば", "の傍"],
    ["の他", "のほか"],
    ["他に", "ほかに"],
    ["他の", "ほかの"],
    ["の様", "のよう"],
    ["の様に", "のように"],
    ["の様な", "のような"],
    ["た様", "たよう"],
    ["る様", "るよう"],
    ["毎に", "ごとに"],

    # 単独でも安全な2文字以上の表記ゆれ・動詞
    ["通り", "とおり"],
    ["言う", "いう"],
    ["思う", "おもう"],
    ["分かる", "わかる"],
    ["やはり", "やっぱり"],
    ["全然", "ぜんぜん"],
    ["全く", "まったく"],
    # ["他", "ほか"],  # -> 文脈付き "の他/のほか", "他に/ほかに" 等に展開
    ["全て", "すべて"],
    ["様々", "さまざま"],
    ["色々", "いろいろ"],
    ["丁度", "ちょうど"],
    ["是非", "ぜひ"],
    ["滅多に", "めったに"],
    ["流石", "さすが"],
    ["恐らく", "おそらく"],
    ["決して", "けっして"],
    ["折角", "せっかく"],
    ["大体", "だいたい"],
    ["既に", "すでに"],
    ["概ね", "おおむね"],
    ["直ちに", "ただちに"],
    ["殆ど", "ほとんど"],
    ["段々", "だんだん"],
    ["徐々に", "じょじょに"],
    ["何故", "なぜ"],
    ["如何して", "どうして"],
    ["幾ら", "いくら"],
    ["何処", "どこ"],
    # ["誰", "だれ"],  # 誰か等と衝突するため除外
    ["此れ", "これ"],
    ["其れ", "それ"],
    ["彼れ", "あれ"],
    ["何れ", "どれ"],
    ["此処", "ここ"],
    ["其処", "そこ"],
    ["彼処", "あそこ"],
    ["又は", "または"],
    ["若しくは", "もしくは"],
    ["及び", "および"],
    ["並びに", "ならびに"],
    ["但し", "ただし"],
    ["尤も", "もっとも"],
    ["従って", "したがって"],
    ["更に", "さらに"],
    ["寧ろ", "むしろ"],
    ["且つ", "かつ"],
    # ["尚", "なお"],  # 1文字漢字のため除外
    ["言わば", "いわば"],
    ["所謂", "いわゆる"],
    ["凡そ", "およそ"],
    ["却って", "かえって"],
    ["極めて", "きわめて"],
    ["忽ち", "たちまち"],
    ["偶々", "たまたま"],
    ["取り分け", "とりわけ"],
    ["何卒", "なにとぞ"],
    ["果たして", "はたして"],
    ["正に", "まさに"],
    ["況して", "まして"],
    ["専ら", "もっぱら"],
    ["漸く", "ようやく"],
    ["余程", "よほど"],
    ["態々", "わざわざ"],
    ["予め", "あらかじめ"],
    ["一旦", "いったん"],
    ["今更", "いまさら"],
    ["互いに", "たがいに"],
    ["共に", "ともに"],
    ["自ら", "みずから"],
    ["敢えて", "あえて"],
    ["併せて", "あわせて"],
    ["概して", "がいして"],
    ["辛うじて", "かろうじて"],
    ["悉く", "ことごとく"],
    ["然も", "しかも"],
    ["随分", "ずいぶん"],
    ["飽くまで", "あくまで"],
    ["微か", "かすか"],
    ["僅か", "わずか"],
    ["頷く", "うなずく"],
    ["微笑む", "ほほえむ"],
    ["呟く", "つぶやく"],
    ["窺う", "うかがう"],
    ["躊躇う", "ためらう"],
    ["彷徨う", "さまよう"],
    ["俯く", "うつむく"],
    ["跨ぐ", "またぐ"],
    ["躓く", "つまずく"],
    ["跨る", "またがる"],
    ["跨ぐ", "またぐ"],
]

# 6. Aggregate groups
all_groups = []

# Add curated official/guideline groups first
for g in OFFICIAL_OKURIGANA_AND_HIRAKU:
    # Deduplicate within group and preserve order
    dedup_g = []
    for w in g:
        if w not in dedup_g:
            dedup_g.append(w)
    if len(dedup_g) >= 2:
        all_groups.append(dedup_g)

# Add textlint-rule-ja-hiraku pairs
for kanji, kana in hiraku_extracted:
    # Check length
    if len(kanji) < 1 or len(kana) < 2:
        continue
    # Filter pure ascii
    if re.search(r'^[a-zA-Z0-9]+$', kanji):
        continue
    # Filter high-noise 1-char kanji if any slipped through
    if kanji in DROPPED_HIGH_NOISE_1CHAR and DROPPED_HIGH_NOISE_1CHAR[kanji] == kana:
        continue
    # Add as group [kanji, kana]
    all_groups.append([kanji, kana])

# 7. Merge overlapping groups and deduplicate
# If two groups share any word, merge them.
merged_groups = []
for group in all_groups:
    found_idx = None
    group_set = set(group)
    for idx, existing in enumerate(merged_groups):
        if group_set & set(existing):
            found_idx = idx
            break
    if found_idx is not None:
        for w in group:
            if w not in merged_groups[found_idx]:
                merged_groups[found_idx].append(w)
    else:
        merged_groups.append(list(group))

print(f"Total merged candidate groups: {len(merged_groups)}")

# 8. Filter groups against Sudachi
# If ALL or MAJORITY words of a group already exist together in a Sudachi group, drop it.
final_rules = []
dropped_sudachi_dup = 0
dropped_too_short = 0

rule_idx = 1
for g in merged_groups:
    # Ensure all words have length >= 2 (except 1-char kanji with 2+ char kana, like 時/とき)
    valid = True
    for w in g:
        if len(w) == 1 and not re.search(r'[\u4E00-\u9FFF]', w):
            # 1-char non-kanji (e.g. 1-char hiragana/katakana) is dangerous
            valid = False
            break
    if not valid:
        dropped_too_short += 1
        continue
    
    # Check if this exact group already exists in Sudachi
    # Count how many words of g are in Sudachi
    sudachi_overlap = [w for w in g if w in sudachi_words_set]
    if len(sudachi_overlap) == len(g) and len(g) >= 2:
        # Full overlap with Sudachi
        dropped_sudachi_dup += 1
        continue

    # Severity: "info" by default for stylistic consistency in prose/novels
    severity = "info"
    # Specific common confusions can be warning if desired, or uniform "info"
    rule_id = f"consistency-common-{rule_idx:04d}"
    final_rules.append({
        "id": rule_id,
        "type": "consistency",
        "group": g,
        "message": "表記ゆれがあります",
        "severity": severity
    })
    rule_idx += 1

print(f"Final common consistency rules count: {len(final_rules)}")
print(f"Dropped full Sudachi duplicates: {dropped_sudachi_dup}")
print(f"Dropped unsafe 1-char rules: {dropped_too_short}")

# 9. Format output Markdown (1 rule per line like Sudachi dictionary)
rule_title = "ひらく漢字・日常・送り仮名表記ゆれルール"
rule_description = "「時/とき」「事/こと」「行う/行なう」など、小説や日常文章で混在しやすい漢字の開き・送り仮名の表記ゆれを検出します。（出典: textlint-rule-ja-hiraku / 文化庁『送り仮名の付け方』）"

rules_lines = ",\n".join(
    "    " + json.dumps(r, ensure_ascii=False, separators=(",", ":"))
    for r in final_rules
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
小説や日常の日本語文章において混在しやすい「漢字のひらき」や「送り仮名」などの表記ゆれを検出します。

本ルールは、以下のオープンソースおよび公的基準に基づいて抽出・再編成（改変）されています。
詳細 (NOTICE.md): https://github.com/k-quels/offline-custom-linter/blob/master/rules/NOTICE.md
- 出典 1: akiomik/textlint-rule-ja-hiraku
  https://github.com/akiomik/textlint-rule-ja-hiraku
  - 著作権: Copyright (c) Akiomi Kamakura
  - ライセンス: Apache License, Version 2.0
    https://github.com/k-quels/offline-custom-linter/blob/master/rules/licenses/APACHE-2.0.txt
    (公式条文: https://www.apache.org/licenses/LICENSE-2.0)
  - 改変の告知: 品詞別辞書から漢字表記と平仮名表記のペアを抽出し、同一文書内の表記ゆれ検知ルール形式へ再編成しています。
- 出典 2: 文化庁 内閣告示『送り仮名の付け方』および公用文用字用語基準（パブリックドメイン / 著作権法第13条）
```

```json
{json_body}```
"""

with open(TARGET_FILE, 'w', encoding='utf-8') as out:
    out.write(md_content)

print(f"Saved to {TARGET_FILE}")

# 10. Create rules/NOTICE.md only if it does not already exist
if not os.path.exists(NOTICE_FILE):
    notice_content = """# 第三者データおよびライセンス情報 (Third-Party Licenses & Notices)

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
"""
    with open(NOTICE_FILE, 'w', encoding='utf-8') as out:
        out.write(notice_content)
    print(f"Saved {NOTICE_FILE}")
