# Markdown書式ルール

```text
全角スペースの混入や3行以上の連続空行などを検出します。
```

```json
{
  "name": "Markdown書式ルール",
  "version": "1.0.0",
  "lang": "ja",
  "description": "全角スペースの混入や3行以上の連続空行などを検出します。",
  "rules": [
    {"id":"full-width-space","type":"regex","pattern":"[　]+","message":"全角スペースが使用されています","severity":"info"},
    {"id":"excessive-empty-lines","type":"regex","pattern":"\\n{3,}","expected":"\n\n","message":"3行以上の連続空行があります","severity":"info"}
  ]
}
```
