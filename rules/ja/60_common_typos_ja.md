# 日本語の入力検知ルール

```text
「にに」などの助詞の連続や、句読点の重複といった明らかな入力ミスを検出します。
```

```json
{
  "name": "日本語の入力ミス検知ルール",
  "version": "1.0.0",
  "lang": "ja",
  "description": "助詞の連続や句読点の重複などの入力ミスを検出します。",
  "rules": [
    {"id":"typo-double-wo","type":"text","pattern":"をを","expected":"を","message":"助詞「を」が連続しています","severity":"warning"},
    {"id":"typo-double-ni","type":"regex","pattern":"(?<![あおかくだたぜなべまやわりむうし])にに(?![てたるげぎごぶなじわう])","expected":"に","message":"助詞「に」が連続しています","severity":"warning"},
    {"id":"typo-double-ga","type":"regex","pattern":"(?<=[一-龠々ァ-ヶーれ])がが(?![がんっまらいくぞ])","expected":"が","message":"助詞「が」が連続しています","severity":"warning"},
    {"id":"typo-double-de","type":"regex","pattern":"(?<=[一-龠々ァ-ヶーれこ])でで(?![きたてるなまよれかあいおくはも])","expected":"で","message":"助詞「で」が連続しています","severity":"warning"},
    {"id":"typo-double-he","type":"regex","pattern":"(?<=[一-龠々ァ-ヶー])へへ(?![へっんるたやい])","expected":"へ","message":"助詞「へ」が連続しています","severity":"warning"},
    {"id":"typo-double-to","type":"regex","pattern":"(?<=[一-龠々ァ-ヶー])とと(?![てもにきこるめまぶどおけなしうろ])","expected":"と","message":"助詞「と」が連続しています","severity":"warning"},
    {"id":"typo-double-no","type":"regex","pattern":"(?<=[一-龠々ァ-ヶー])のの(?![しめ字くむるびこぞせちみ])","expected":"の","message":"助詞「の」が連続しています","severity":"warning"},
    {"id":"typo-double-made","type":"text","pattern":"までまで","expected":"まで","message":"助詞「まで」が連続しています","severity":"warning"},
    {"id":"typo-double-node","type":"text","pattern":"のでので","expected":"ので","message":"接続助詞「ので」が連続しています","severity":"warning"},
    {"id":"typo-double-touten","type":"regex","pattern":"(?<![、])、、(?![、])","expected":"、","message":"読点「、」が連続しています","severity":"warning"},
    {"id":"typo-double-kuten","type":"regex","pattern":"(?<![。])。。(?![。])","expected":"。","message":"句点「。」が連続しています","severity":"warning"}
  ]
}
```
