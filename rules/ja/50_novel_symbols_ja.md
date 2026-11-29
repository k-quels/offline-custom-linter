# 小説・文章記法ルール

```text
三点リーダーやダッシュの2連チェック、！？直後の空白、半角スペース検知など小説・日本語執筆の基本記法ルールです。
```

```json
{
  "name": "小説・文章記法ルール",
  "version": "1.0.0",
  "lang": "ja",
  "description": "三点リーダーやダッシュの2連チェック、！？直後の空白、半角スペース検知など小説・日本語執筆の基本記法ルールです。",
  "rules": [
    {"id":"single-ellipsis","type":"regex","pattern":"(?<![…])…(?![…])","expected":"……","message":"三点リーダーが単独で使用されています","severity":"info"},
    {"id":"single-dash","type":"regex","pattern":"(?<![―—])([―—])(?![―—])","expected":"――","message":"ダッシュが単独で使用されています","severity":"info"},
    {"id":"half-width-space","type":"regex","pattern":"(?<=[一-龠ぁ-んァ-ヶー！？!?、。）」』]) +(?=[一-龠ぁ-んァ-ヶー！？!?、。（「『])","message":"和文中に半角スペースがあります","severity":"warning"},
    {"id":"leading-trailing-space","type":"regex","pattern":"^ +(?=[一-龠ぁ-んァ-ヶー！？!?、（「『])|(?<=[一-龠ぁ-んァ-ヶー！？!?、。）」』]) +(?=\\r?$)","flags":"m","message":"行頭/行末に半角スペースがあります","severity":"info"},
    {"id":"missing-space-after-exclamation","type":"regex","pattern":"([！？!?])([^\\s！？!?」』）)］\\]｝｝\"'”’])","message":"感嘆符・疑問符の直後に空白がありません","severity":"warning"}
  ]
}
```
