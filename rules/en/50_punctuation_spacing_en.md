# English punctuation, spacing, and repeated words

```text
Detects careless typographical errors, repeated words, and punctuation spacing issues in English writing.
```

```json
{
  "name": "English punctuation & formatting",
  "version": "1.0.0",
  "lang": "en",
  "description": "Detects common English punctuation spacing mistakes, doubled words (e.g. \"the the\"), and obvious typographical errors.",
  "rules": [
    {"id":"doubled-word-the","type":"regex","pattern":"\\b(the)\\s+\\1\\b","flags":"i","message":"Repeated word: \"the the\"","severity":"warning"},
    {"id":"doubled-word-a","type":"regex","pattern":"\\b(a|an)\\s+\\1\\b","flags":"i","message":"Repeated word: \"a a\" / \"an an\"","severity":"warning"},
    {"id":"doubled-word-in","type":"regex","pattern":"\\b(in)\\s+\\1\\b","flags":"i","message":"Repeated word: \"in in\"","severity":"warning"},
    {"id":"doubled-word-on","type":"regex","pattern":"\\b(on)\\s+\\1\\b","flags":"i","message":"Repeated word: \"on on\"","severity":"warning"},
    {"id":"doubled-word-at","type":"regex","pattern":"\\b(at)\\s+\\1\\b","flags":"i","message":"Repeated word: \"at at\"","severity":"warning"},
    {"id":"doubled-word-is","type":"regex","pattern":"\\b(is)\\s+\\1\\b","flags":"i","message":"Repeated word: \"is is\"","severity":"warning"},
    {"id":"doubled-word-it","type":"regex","pattern":"\\b(it)\\s+\\1\\b","flags":"i","message":"Repeated word: \"it it\"","severity":"warning"},
    {"id":"doubled-word-and","type":"regex","pattern":"\\b(and)\\s+\\1\\b","flags":"i","message":"Repeated word: \"and and\"","severity":"warning"},
    {"id":"doubled-word-to","type":"regex","pattern":"\\b(to)\\s+\\1\\b","flags":"i","message":"Repeated word: \"to to\"","severity":"warning"},
    {"id":"doubled-word-of","type":"regex","pattern":"\\b(of)\\s+\\1\\b","flags":"i","message":"Repeated word: \"of of\"","severity":"warning"},
    {"id":"doubled-word-for","type":"regex","pattern":"\\b(for)\\s+\\1\\b","flags":"i","message":"Repeated word: \"for for\"","severity":"warning"},
    {"id":"doubled-word-with","type":"regex","pattern":"\\b(with)\\s+\\1\\b","flags":"i","message":"Repeated word: \"with with\"","severity":"warning"},
    {"id":"doubled-word-as","type":"regex","pattern":"\\b(as)\\s+\\1\\b","flags":"i","message":"Repeated word: \"as as\"","severity":"warning"},
    {"id":"doubled-word-by","type":"regex","pattern":"\\b(by)\\s+\\1\\b","flags":"i","message":"Repeated word: \"by by\"","severity":"warning"},
    {"id":"missing-space-after-comma","type":"regex","pattern":"(?<=[a-zA-Z]),(?=[a-zA-Z])","message":"Missing space after comma","severity":"warning"},
    {"id":"space-before-colon-semicolon","type":"regex","pattern":"(?<=\\S)\\s+([:;])","message":"Unexpected space before colon or semicolon","severity":"info"},
    {"id":"typo-its-apostrophe","type":"regex","pattern":"\\bits'\\b","flags":"i","message":"\"its'\" is not a valid English word. Did you mean \"its\" or \"it's\"?","severity":"warning"},
    {"id":"typo-modal-of","type":"regex","pattern":"\\b(could|should|would|might|must)\\s+of\\b","flags":"i","message":"Did you mean \"$1 have\" instead of \"$1 of\"?","severity":"warning"},
    {"id":"typo-teh","type":"regex","pattern":"\\bteh\\b","flags":"i","expected":"the","message":"Common typo: did you mean \"the\"?","severity":"warning"},
    {"id":"typo-seperate","type":"text","pattern":"seperate","caseSensitive":false,"expected":"separate","message":"Common misspelling: did you mean \"separate\"?","severity":"warning"},
    {"id":"typo-recieve","type":"text","pattern":"recieve","caseSensitive":false,"expected":"receive","message":"Common misspelling: did you mean \"receive\"?","severity":"warning"},
    {"id":"typo-untill","type":"text","pattern":"untill","caseSensitive":false,"expected":"until","message":"Common misspelling: did you mean \"until\"?","severity":"warning"}
  ]
}
```
