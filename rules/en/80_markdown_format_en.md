# Markdown formatting rules

```text
Detects formatting inconsistencies such as full-width spaces and excessive empty lines.
```

```json
{
  "name": "Markdown formatting rules",
  "version": "1.0.0",
  "lang": "en",
  "description": "Detects formatting inconsistencies such as full-width ideographic spaces and excessive consecutive empty lines.",
  "rules": [
    {"id":"full-width-space","type":"regex","pattern":"[　]+","message":"Full-width (ideographic) space detected","severity":"info"},
    {"id":"excessive-empty-lines","type":"regex","pattern":"\\n{3,}","expected":"\n\n","message":"Three or more consecutive empty lines found","severity":"info"}
  ]
}
```
