# 技術・Web用語 表記ゆれルール

```text
IT・Web技術用語で混在しやすいハイフン・スペースの表記ゆれを検出します（例: email/e-mail, plugin/plug-in, frontend/front-end）。
（参考基準: Google Developer Documentation Style Guide / Microsoft Writing Style Guide）
```

```json
{
  "name": "技術・Web用語 表記ゆれルール",
  "version": "1.0.0",
  "lang": "ja",
  "description": "IT・Web技術用語で混在しやすいハイフン・スペースの英語表記ゆれを検出します（例: email/e-mail, plugin/plug-in, frontend/front-end）。",
  "rules": [
    {"id":"tech-email","type":"consistency","group":["email","e-mail","Email","E-mail"],"message":"表記ゆれがあります（email / e-mail）","severity":"info"},
    {"id":"tech-plugin","type":"consistency","group":["plugin","plug-in","Plugin","Plug-in"],"message":"表記ゆれがあります（plugin / plug-in）","severity":"info"},
    {"id":"tech-frontend","type":"consistency","group":["frontend","front-end","front end","Frontend","Front-end","Front end"],"message":"表記ゆれがあります（frontend / front-end）","severity":"info"},
    {"id":"tech-backend","type":"consistency","group":["backend","back-end","back end","Backend","Back-end","Back end"],"message":"表記ゆれがあります（backend / back-end）","severity":"info"},
    {"id":"tech-opensource","type":"consistency","group":["open source","open-source","opensource","Open source","Open-source"],"message":"表記ゆれがあります（open source / open-source）","severity":"info"},
    {"id":"tech-online","type":"consistency","group":["online","on-line","Online","On-line"],"message":"表記ゆれがあります（online / on-line）","severity":"info"},
    {"id":"tech-offline","type":"consistency","group":["offline","off-line","Offline","Off-line"],"message":"表記ゆれがあります（offline / off-line）","severity":"info"},
    {"id":"tech-wifi","type":"consistency","group":["wifi","wi-fi","WiFi","Wi-Fi"],"message":"表記ゆれがあります（Wi-Fi / wifi）","severity":"info"},
    {"id":"tech-website","type":"consistency","group":["website","web site","Website","Web site"],"message":"表記ゆれがあります（website / web site）","severity":"info"},
    {"id":"tech-dataset","type":"consistency","group":["dataset","data set","Dataset","Data set"],"message":"表記ゆれがあります（dataset / data set）","severity":"info"},
    {"id":"tech-metadata","type":"consistency","group":["metadata","meta data","Metadata","Meta data"],"message":"表記ゆれがあります（metadata / meta data）","severity":"info"},
    {"id":"tech-codebase","type":"consistency","group":["codebase","code base","Codebase","Code base"],"message":"表記ゆれがあります（codebase / code base）","severity":"info"},
    {"id":"tech-runtime","type":"consistency","group":["runtime","run time","run-time","Runtime","Run time"],"message":"表記ゆれがあります（runtime / run time）","severity":"info"},
    {"id":"tech-standalone","type":"consistency","group":["standalone","stand-alone","Standalone","Stand-alone"],"message":"表記ゆれがあります（standalone / stand-alone）","severity":"info"},
    {"id":"tech-filename","type":"consistency","group":["filename","file name","Filename","File name"],"message":"表記ゆれがあります（filename / file name）","severity":"info"},
    {"id":"tech-filesystem","type":"consistency","group":["filesystem","file system","Filesystem","File system"],"message":"表記ゆれがあります（filesystem / file system）","severity":"info"},
    {"id":"tech-workflow","type":"consistency","group":["workflow","work flow","Workflow","Work flow"],"message":"表記ゆれがあります（workflow / work flow）","severity":"info"},
    {"id":"tech-built-in","type":"consistency","group":["built-in","builtin","Built-in","Builtin"],"message":"表記ゆれがあります（built-in / builtin）","severity":"info"},
    {"id":"tech-roadmap","type":"consistency","group":["roadmap","road map","Roadmap","Road map"],"message":"表記ゆれがあります（roadmap / road map）","severity":"info"},
    {"id":"tech-lifecycle","type":"consistency","group":["lifecycle","life cycle","Lifecycle","Life cycle"],"message":"表記ゆれがあります（lifecycle / life cycle）","severity":"info"}
  ]
}
```
