# Technical & Web terms consistency

```text
Detects inconsistent spelling and hyphenation of common IT and Web terms (e.g. email / e-mail, plugin / plug-in, frontend / front-end).
(References: Google Developer Documentation Style Guide / Microsoft Writing Style Guide)
```

```json
{
  "name": "Tech & Web terms consistency",
  "version": "1.0.0",
  "lang": "en",
  "description": "Detects inconsistent spelling and hyphenation of common IT and Web terms (e.g. email / e-mail, plugin / plug-in, frontend / front-end).",
  "rules": [
    {"id":"tech-email","type":"consistency","group":["email","e-mail","Email","E-mail"],"message":"Inconsistent spelling detected (email / e-mail)","severity":"info"},
    {"id":"tech-plugin","type":"consistency","group":["plugin","plug-in","Plugin","Plug-in"],"message":"Inconsistent spelling detected (plugin / plug-in)","severity":"info"},
    {"id":"tech-frontend","type":"consistency","group":["frontend","front-end","front end","Frontend","Front-end","Front end"],"message":"Inconsistent spelling detected (frontend / front-end)","severity":"info"},
    {"id":"tech-backend","type":"consistency","group":["backend","back-end","back end","Backend","Back-end","Back end"],"message":"Inconsistent spelling detected (backend / back-end)","severity":"info"},
    {"id":"tech-opensource","type":"consistency","group":["open source","open-source","opensource","Open source","Open-source"],"message":"Inconsistent spelling detected (open source / open-source)","severity":"info"},
    {"id":"tech-online","type":"consistency","group":["online","on-line","Online","On-line"],"message":"Inconsistent spelling detected (online / on-line)","severity":"info"},
    {"id":"tech-offline","type":"consistency","group":["offline","off-line","Offline","Off-line"],"message":"Inconsistent spelling detected (offline / off-line)","severity":"info"},
    {"id":"tech-wifi","type":"consistency","group":["wifi","wi-fi","WiFi","Wi-Fi"],"message":"Inconsistent spelling detected (Wi-Fi / wifi)","severity":"info"},
    {"id":"tech-website","type":"consistency","group":["website","web site","Website","Web site"],"message":"Inconsistent spelling detected (website / web site)","severity":"info"},
    {"id":"tech-dataset","type":"consistency","group":["dataset","data set","Dataset","Data set"],"message":"Inconsistent spelling detected (dataset / data set)","severity":"info"},
    {"id":"tech-metadata","type":"consistency","group":["metadata","meta data","Metadata","Meta data"],"message":"Inconsistent spelling detected (metadata / meta data)","severity":"info"},
    {"id":"tech-codebase","type":"consistency","group":["codebase","code base","Codebase","Code base"],"message":"Inconsistent spelling detected (codebase / code base)","severity":"info"},
    {"id":"tech-runtime","type":"consistency","group":["runtime","run time","run-time","Runtime","Run time"],"message":"Inconsistent spelling detected (runtime / run time)","severity":"info"},
    {"id":"tech-standalone","type":"consistency","group":["standalone","stand-alone","Standalone","Stand-alone"],"message":"Inconsistent spelling detected (standalone / stand-alone)","severity":"info"},
    {"id":"tech-filename","type":"consistency","group":["filename","file name","Filename","File name"],"message":"Inconsistent spelling detected (filename / file name)","severity":"info"},
    {"id":"tech-filesystem","type":"consistency","group":["filesystem","file system","Filesystem","File system"],"message":"Inconsistent spelling detected (filesystem / file system)","severity":"info"},
    {"id":"tech-workflow","type":"consistency","group":["workflow","work flow","Workflow","Work flow"],"message":"Inconsistent spelling detected (workflow / work flow)","severity":"info"},
    {"id":"tech-built-in","type":"consistency","group":["built-in","builtin","Built-in","Builtin"],"message":"Inconsistent spelling detected (built-in / builtin)","severity":"info"},
    {"id":"tech-roadmap","type":"consistency","group":["roadmap","road map","Roadmap","Road map"],"message":"Inconsistent spelling detected (roadmap / road map)","severity":"info"},
    {"id":"tech-lifecycle","type":"consistency","group":["lifecycle","life cycle","Lifecycle","Life cycle"],"message":"Inconsistent spelling detected (lifecycle / life cycle)","severity":"info"}
  ]
}
```
