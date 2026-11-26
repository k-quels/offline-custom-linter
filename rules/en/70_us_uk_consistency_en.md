# US and UK spelling consistency rules

Detects inconsistent American English (US) vs British English (UK) spellings within a document (e.g. `color` vs `colour`, `analyze` vs `analyse`, `center` vs `centre`).

- **Source**: [SCOWL (Spell Checker Oriented Word Lists) - VarCon](http://wordlist.aspell.net/varcon/) (Version 2020.12.07)
- **Copyright**:
  - Copyright (c) 2000-2020 by Kevin Atkinson and Benjamin Titze (MIT / BSD-style permissive license)
  - Original Ispell word lists: Copyright (c) 1993, Geoff Kuenning, Granada Hills, CA (Modified BSD-style license, clause 4 removed with permission)
- **License**: See [SCOWL-VARCON.txt](https://github.com/k-quels/offline-custom-linter/blob/master/rules/licenses/SCOWL-VARCON.txt) and [NOTICE.md](https://github.com/k-quels/offline-custom-linter/blob/master/rules/NOTICE.md)
- **Modifications**: Modified from the original `varcon.txt` by extracting US vs. UK spelling pairs (SCOWL level <= 50) and reorganizing them into consistency detection rule groups for this plugin.

```json
{
  "name": "US/UK spelling consistency",
  "version": "1.0.0",
  "lang": "en",
  "description": "Detects inconsistent American vs British English spellings (e.g. color vs colour, organize vs organise). Sourced from SCOWL VarCon (level <= 50).",
  "rules": [
    {
      "id": "consistency-us-uk-0001",
      "type": "consistency",
      "group": [
        "abetter",
        "abettor"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0002",
      "type": "consistency",
      "group": [
        "abetters",
        "abettors"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0003",
      "type": "consistency",
      "group": [
        "abridgement",
        "abridgment"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0004",
      "type": "consistency",
      "group": [
        "abridgements",
        "abridgments"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0005",
      "type": "consistency",
      "group": [
        "absinth",
        "absinthe"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0006",
      "type": "consistency",
      "group": [
        "absinthes",
        "absinths"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0007",
      "type": "consistency",
      "group": [
        "acclimatisation",
        "acclimatization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0008",
      "type": "consistency",
      "group": [
        "acclimatise",
        "acclimatize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0009",
      "type": "consistency",
      "group": [
        "acclimatised",
        "acclimatized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0010",
      "type": "consistency",
      "group": [
        "acclimatises",
        "acclimatizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0011",
      "type": "consistency",
      "group": [
        "acclimatising",
        "acclimatizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0012",
      "type": "consistency",
      "group": [
        "accouterment",
        "accoutrement"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0013",
      "type": "consistency",
      "group": [
        "accouterments",
        "accoutrements"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0014",
      "type": "consistency",
      "group": [
        "acknowledgement",
        "acknowledgment"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0015",
      "type": "consistency",
      "group": [
        "acknowledgements",
        "acknowledgments"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0016",
      "type": "consistency",
      "group": [
        "actualisation",
        "actualization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0017",
      "type": "consistency",
      "group": [
        "actualisations",
        "actualizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0018",
      "type": "consistency",
      "group": [
        "actualise",
        "actualize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0019",
      "type": "consistency",
      "group": [
        "actualised",
        "actualized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0020",
      "type": "consistency",
      "group": [
        "actualises",
        "actualizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0021",
      "type": "consistency",
      "group": [
        "actualising",
        "actualizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0022",
      "type": "consistency",
      "group": [
        "adapter",
        "adaptor"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0023",
      "type": "consistency",
      "group": [
        "adapters",
        "adaptors"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0024",
      "type": "consistency",
      "group": [
        "aggrandise",
        "aggrandize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0025",
      "type": "consistency",
      "group": [
        "aggrandised",
        "aggrandized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0026",
      "type": "consistency",
      "group": [
        "aggrandisement",
        "aggrandizement"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0027",
      "type": "consistency",
      "group": [
        "aggrandisements",
        "aggrandizements"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0028",
      "type": "consistency",
      "group": [
        "aggrandises",
        "aggrandizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0029",
      "type": "consistency",
      "group": [
        "aggrandising",
        "aggrandizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0030",
      "type": "consistency",
      "group": [
        "ageing",
        "aging"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0031",
      "type": "consistency",
      "group": [
        "ageings",
        "agings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0032",
      "type": "consistency",
      "group": [
        "agonise",
        "agonize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0033",
      "type": "consistency",
      "group": [
        "agonised",
        "agonized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0034",
      "type": "consistency",
      "group": [
        "agonises",
        "agonizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0035",
      "type": "consistency",
      "group": [
        "agonising",
        "agonizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0036",
      "type": "consistency",
      "group": [
        "agonisinglier",
        "agonizinglier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0037",
      "type": "consistency",
      "group": [
        "agonisingliest",
        "agonizingliest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0038",
      "type": "consistency",
      "group": [
        "agonisingly",
        "agonizingly"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0039",
      "type": "consistency",
      "group": [
        "aerofoil",
        "airfoil"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0040",
      "type": "consistency",
      "group": [
        "aerofoils",
        "airfoils"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0041",
      "type": "consistency",
      "group": [
        "aeroplane",
        "airplane"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0042",
      "type": "consistency",
      "group": [
        "aeroplanes",
        "airplanes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0043",
      "type": "consistency",
      "group": [
        "alphabetise",
        "alphabetize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0044",
      "type": "consistency",
      "group": [
        "alphabetised",
        "alphabetized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0045",
      "type": "consistency",
      "group": [
        "alphabetises",
        "alphabetizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0046",
      "type": "consistency",
      "group": [
        "alphabetising",
        "alphabetizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0047",
      "type": "consistency",
      "group": [
        "aluminium",
        "aluminum"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0048",
      "type": "consistency",
      "group": [
        "aluminiums",
        "aluminums"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0049",
      "type": "consistency",
      "group": [
        "americanisation",
        "americanization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0050",
      "type": "consistency",
      "group": [
        "americanisations",
        "americanizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0051",
      "type": "consistency",
      "group": [
        "americanise",
        "americanize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0052",
      "type": "consistency",
      "group": [
        "americanised",
        "americanized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0053",
      "type": "consistency",
      "group": [
        "americanises",
        "americanizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0054",
      "type": "consistency",
      "group": [
        "americanising",
        "americanizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0055",
      "type": "consistency",
      "group": [
        "amortisation",
        "amortization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0056",
      "type": "consistency",
      "group": [
        "amortisations",
        "amortizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0057",
      "type": "consistency",
      "group": [
        "amortise",
        "amortize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0058",
      "type": "consistency",
      "group": [
        "amortised",
        "amortized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0059",
      "type": "consistency",
      "group": [
        "amortises",
        "amortizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0060",
      "type": "consistency",
      "group": [
        "amortising",
        "amortizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0061",
      "type": "consistency",
      "group": [
        "amphitheater",
        "amphitheatre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0062",
      "type": "consistency",
      "group": [
        "amphitheaters",
        "amphitheatres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0063",
      "type": "consistency",
      "group": [
        "analog",
        "analogue"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0064",
      "type": "consistency",
      "group": [
        "analogs",
        "analogues"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0065",
      "type": "consistency",
      "group": [
        "analyse",
        "analyze"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0066",
      "type": "consistency",
      "group": [
        "analysed",
        "analyzed"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0067",
      "type": "consistency",
      "group": [
        "analyser",
        "analyzer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0068",
      "type": "consistency",
      "group": [
        "analysers",
        "analyzers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0069",
      "type": "consistency",
      "group": [
        "analyses",
        "analyzes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0070",
      "type": "consistency",
      "group": [
        "analysing",
        "analyzing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0071",
      "type": "consistency",
      "group": [
        "anaemia",
        "anemia"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0072",
      "type": "consistency",
      "group": [
        "anaemias",
        "anemias"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0073",
      "type": "consistency",
      "group": [
        "anaemic",
        "anemic"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0074",
      "type": "consistency",
      "group": [
        "anaemicer",
        "anemicer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0075",
      "type": "consistency",
      "group": [
        "anaemicest",
        "anemicest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0076",
      "type": "consistency",
      "group": [
        "anaemics",
        "anemics"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0077",
      "type": "consistency",
      "group": [
        "anaesthesia",
        "anesthesia"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0078",
      "type": "consistency",
      "group": [
        "anaesthesias",
        "anesthesias"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0079",
      "type": "consistency",
      "group": [
        "anaesthesiologies",
        "anesthesiologies"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0080",
      "type": "consistency",
      "group": [
        "anaesthesiologist",
        "anesthesiologist"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0081",
      "type": "consistency",
      "group": [
        "anaesthesiologists",
        "anesthesiologists"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0082",
      "type": "consistency",
      "group": [
        "anaesthesiology",
        "anesthesiology"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0083",
      "type": "consistency",
      "group": [
        "anaesthetic",
        "anesthetic"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0084",
      "type": "consistency",
      "group": [
        "anaestheticer",
        "anestheticer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0085",
      "type": "consistency",
      "group": [
        "anaestheticest",
        "anestheticest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0086",
      "type": "consistency",
      "group": [
        "anaesthetics",
        "anesthetics"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0087",
      "type": "consistency",
      "group": [
        "anaesthetist",
        "anesthetist"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0088",
      "type": "consistency",
      "group": [
        "anaesthetists",
        "anesthetists"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0089",
      "type": "consistency",
      "group": [
        "anaesthetise",
        "anesthetize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0090",
      "type": "consistency",
      "group": [
        "anaesthetised",
        "anesthetized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0091",
      "type": "consistency",
      "group": [
        "anaesthetises",
        "anesthetizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0092",
      "type": "consistency",
      "group": [
        "anaesthetising",
        "anesthetizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0093",
      "type": "consistency",
      "group": [
        "antagonise",
        "antagonize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0094",
      "type": "consistency",
      "group": [
        "antagonised",
        "antagonized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0095",
      "type": "consistency",
      "group": [
        "antagonises",
        "antagonizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0096",
      "type": "consistency",
      "group": [
        "antagonising",
        "antagonizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0097",
      "type": "consistency",
      "group": [
        "anthologise",
        "anthologize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0098",
      "type": "consistency",
      "group": [
        "anthologised",
        "anthologized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0099",
      "type": "consistency",
      "group": [
        "anthologises",
        "anthologizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0100",
      "type": "consistency",
      "group": [
        "anthologising",
        "anthologizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0101",
      "type": "consistency",
      "group": [
        "apologise",
        "apologize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0102",
      "type": "consistency",
      "group": [
        "apologised",
        "apologized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0103",
      "type": "consistency",
      "group": [
        "apologises",
        "apologizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0104",
      "type": "consistency",
      "group": [
        "apologising",
        "apologizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0105",
      "type": "consistency",
      "group": [
        "apotheosise",
        "apotheosize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0106",
      "type": "consistency",
      "group": [
        "apotheosised",
        "apotheosized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0107",
      "type": "consistency",
      "group": [
        "apotheosises",
        "apotheosizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0108",
      "type": "consistency",
      "group": [
        "apotheosising",
        "apotheosizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0109",
      "type": "consistency",
      "group": [
        "appal",
        "appall"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0110",
      "type": "consistency",
      "group": [
        "appalls",
        "appals"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0111",
      "type": "consistency",
      "group": [
        "appareled",
        "apparelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0112",
      "type": "consistency",
      "group": [
        "appareling",
        "apparelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0113",
      "type": "consistency",
      "group": [
        "appetise",
        "appetize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0114",
      "type": "consistency",
      "group": [
        "appetised",
        "appetized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0115",
      "type": "consistency",
      "group": [
        "appetiser",
        "appetizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0116",
      "type": "consistency",
      "group": [
        "appetisers",
        "appetizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0117",
      "type": "consistency",
      "group": [
        "appetises",
        "appetizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0118",
      "type": "consistency",
      "group": [
        "appetising",
        "appetizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0119",
      "type": "consistency",
      "group": [
        "appetisingly",
        "appetizingly"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0120",
      "type": "consistency",
      "group": [
        "arbor",
        "arbour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0121",
      "type": "consistency",
      "group": [
        "arbores",
        "arboures"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0122",
      "type": "consistency",
      "group": [
        "arbors",
        "arbours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0123",
      "type": "consistency",
      "group": [
        "ardor",
        "ardour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0124",
      "type": "consistency",
      "group": [
        "ardors",
        "ardours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0125",
      "type": "consistency",
      "group": [
        "armor",
        "armour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0126",
      "type": "consistency",
      "group": [
        "armored",
        "armoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0127",
      "type": "consistency",
      "group": [
        "armorer",
        "armourer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0128",
      "type": "consistency",
      "group": [
        "armorers",
        "armourers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0129",
      "type": "consistency",
      "group": [
        "armoring",
        "armouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0130",
      "type": "consistency",
      "group": [
        "armors",
        "armours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0131",
      "type": "consistency",
      "group": [
        "armory",
        "armoury"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0132",
      "type": "consistency",
      "group": [
        "arses",
        "asses"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0133",
      "type": "consistency",
      "group": [
        "artefact",
        "artifact"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0134",
      "type": "consistency",
      "group": [
        "artefacts",
        "artifacts"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0135",
      "type": "consistency",
      "group": [
        "arse",
        "ass"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0136",
      "type": "consistency",
      "group": [
        "arsehole",
        "asshole"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0137",
      "type": "consistency",
      "group": [
        "arseholes",
        "assholes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0138",
      "type": "consistency",
      "group": [
        "atomiser",
        "atomizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0139",
      "type": "consistency",
      "group": [
        "atomisers",
        "atomizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0140",
      "type": "consistency",
      "group": [
        "attitudinise",
        "attitudinize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0141",
      "type": "consistency",
      "group": [
        "attitudinised",
        "attitudinized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0142",
      "type": "consistency",
      "group": [
        "attitudinises",
        "attitudinizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0143",
      "type": "consistency",
      "group": [
        "attitudinising",
        "attitudinizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0144",
      "type": "consistency",
      "group": [
        "attitudinisings",
        "attitudinizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0145",
      "type": "consistency",
      "group": [
        "authorisation",
        "authorization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0146",
      "type": "consistency",
      "group": [
        "authorisations",
        "authorizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0147",
      "type": "consistency",
      "group": [
        "authorise",
        "authorize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0148",
      "type": "consistency",
      "group": [
        "authorised",
        "authorized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0149",
      "type": "consistency",
      "group": [
        "authorises",
        "authorizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0150",
      "type": "consistency",
      "group": [
        "authorising",
        "authorizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0151",
      "type": "consistency",
      "group": [
        "backpedaled",
        "backpedalled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0152",
      "type": "consistency",
      "group": [
        "backpedaling",
        "backpedalling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0153",
      "type": "consistency",
      "group": [
        "balk",
        "baulk"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0154",
      "type": "consistency",
      "group": [
        "balked",
        "baulked"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0155",
      "type": "consistency",
      "group": [
        "balking",
        "baulking"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0156",
      "type": "consistency",
      "group": [
        "balks",
        "baulks"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0157",
      "type": "consistency",
      "group": [
        "baptise",
        "baptize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0158",
      "type": "consistency",
      "group": [
        "baptised",
        "baptized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0159",
      "type": "consistency",
      "group": [
        "baptises",
        "baptizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0160",
      "type": "consistency",
      "group": [
        "baptising",
        "baptizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0161",
      "type": "consistency",
      "group": [
        "bark",
        "barque"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0162",
      "type": "consistency",
      "group": [
        "barks",
        "barques"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0163",
      "type": "consistency",
      "group": [
        "barreled",
        "barrelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0164",
      "type": "consistency",
      "group": [
        "barreling",
        "barrelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0165",
      "type": "consistency",
      "group": [
        "bastardise",
        "bastardize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0166",
      "type": "consistency",
      "group": [
        "bastardised",
        "bastardized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0167",
      "type": "consistency",
      "group": [
        "bastardises",
        "bastardizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0168",
      "type": "consistency",
      "group": [
        "bastardising",
        "bastardizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0169",
      "type": "consistency",
      "group": [
        "bedeviled",
        "bedevilled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0170",
      "type": "consistency",
      "group": [
        "bedeviling",
        "bedevilling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0171",
      "type": "consistency",
      "group": [
        "behavior",
        "behaviour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0172",
      "type": "consistency",
      "group": [
        "behavioral",
        "behavioural"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0173",
      "type": "consistency",
      "group": [
        "behavioraler",
        "behaviouraler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0174",
      "type": "consistency",
      "group": [
        "behavioralest",
        "behaviouralest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0175",
      "type": "consistency",
      "group": [
        "behaviors",
        "behaviours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0176",
      "type": "consistency",
      "group": [
        "behoove",
        "behove"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0177",
      "type": "consistency",
      "group": [
        "behooved",
        "behoved"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0178",
      "type": "consistency",
      "group": [
        "behooves",
        "behoves"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0179",
      "type": "consistency",
      "group": [
        "behooving",
        "behoving"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0180",
      "type": "consistency",
      "group": [
        "behoovings",
        "behovings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0181",
      "type": "consistency",
      "group": [
        "belabor",
        "belabour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0182",
      "type": "consistency",
      "group": [
        "belabored",
        "belaboured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0183",
      "type": "consistency",
      "group": [
        "belaboring",
        "belabouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0184",
      "type": "consistency",
      "group": [
        "belabors",
        "belabours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0185",
      "type": "consistency",
      "group": [
        "baeria",
        "beria"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0186",
      "type": "consistency",
      "group": [
        "beveled",
        "bevelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0187",
      "type": "consistency",
      "group": [
        "beveler",
        "beveller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0188",
      "type": "consistency",
      "group": [
        "bevelers",
        "bevellers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0189",
      "type": "consistency",
      "group": [
        "beveling",
        "bevelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0190",
      "type": "consistency",
      "group": [
        "bevelings",
        "bevellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0191",
      "type": "consistency",
      "group": [
        "baeyer",
        "beyer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0192",
      "type": "consistency",
      "group": [
        "blond",
        "blonde"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0193",
      "type": "consistency",
      "group": [
        "blondes",
        "blonds"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0194",
      "type": "consistency",
      "group": [
        "blowsier",
        "blowzier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0195",
      "type": "consistency",
      "group": [
        "blowsiest",
        "blowziest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0196",
      "type": "consistency",
      "group": [
        "blowsy",
        "blowzy"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0197",
      "type": "consistency",
      "group": [
        "bowdlerise",
        "bowdlerize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0198",
      "type": "consistency",
      "group": [
        "bowdlerised",
        "bowdlerized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0199",
      "type": "consistency",
      "group": [
        "bowdlerises",
        "bowdlerizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0200",
      "type": "consistency",
      "group": [
        "bowdlerising",
        "bowdlerizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0201",
      "type": "consistency",
      "group": [
        "briar",
        "brier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0202",
      "type": "consistency",
      "group": [
        "briars",
        "briers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0203",
      "type": "consistency",
      "group": [
        "brutalise",
        "brutalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0204",
      "type": "consistency",
      "group": [
        "brutalised",
        "brutalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0205",
      "type": "consistency",
      "group": [
        "brutalises",
        "brutalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0206",
      "type": "consistency",
      "group": [
        "brutalising",
        "brutalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0207",
      "type": "consistency",
      "group": [
        "burglarise",
        "burglarize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0208",
      "type": "consistency",
      "group": [
        "burglarised",
        "burglarized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0209",
      "type": "consistency",
      "group": [
        "burglarises",
        "burglarizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0210",
      "type": "consistency",
      "group": [
        "burglarising",
        "burglarizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0211",
      "type": "consistency",
      "group": [
        "bused",
        "bussed"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0212",
      "type": "consistency",
      "group": [
        "buses",
        "busses"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0213",
      "type": "consistency",
      "group": [
        "busheled",
        "bushelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0214",
      "type": "consistency",
      "group": [
        "busheling",
        "bushelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0215",
      "type": "consistency",
      "group": [
        "bushelings",
        "bushellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0216",
      "type": "consistency",
      "group": [
        "busing",
        "bussing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0217",
      "type": "consistency",
      "group": [
        "busings",
        "bussings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0218",
      "type": "consistency",
      "group": [
        "caftan",
        "kaftan"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0219",
      "type": "consistency",
      "group": [
        "caftans",
        "kaftans"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0220",
      "type": "consistency",
      "group": [
        "caliber",
        "calibre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0221",
      "type": "consistency",
      "group": [
        "calibers",
        "calibres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0222",
      "type": "consistency",
      "group": [
        "calisthenic",
        "callisthenic"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0223",
      "type": "consistency",
      "group": [
        "calisthenics",
        "callisthenics"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0224",
      "type": "consistency",
      "group": [
        "calk",
        "caulk"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0225",
      "type": "consistency",
      "group": [
        "calked",
        "caulked"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0226",
      "type": "consistency",
      "group": [
        "calking",
        "caulking"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0227",
      "type": "consistency",
      "group": [
        "calks",
        "caulks"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0228",
      "type": "consistency",
      "group": [
        "canceled",
        "cancelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0229",
      "type": "consistency",
      "group": [
        "canceling",
        "cancelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0230",
      "type": "consistency",
      "group": [
        "candor",
        "candour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0231",
      "type": "consistency",
      "group": [
        "candors",
        "candours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0232",
      "type": "consistency",
      "group": [
        "cannibalise",
        "cannibalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0233",
      "type": "consistency",
      "group": [
        "cannibalised",
        "cannibalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0234",
      "type": "consistency",
      "group": [
        "cannibalises",
        "cannibalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0235",
      "type": "consistency",
      "group": [
        "cannibalising",
        "cannibalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0236",
      "type": "consistency",
      "group": [
        "canonisation",
        "canonization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0237",
      "type": "consistency",
      "group": [
        "canonisations",
        "canonizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0238",
      "type": "consistency",
      "group": [
        "canonise",
        "canonize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0239",
      "type": "consistency",
      "group": [
        "canonised",
        "canonized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0240",
      "type": "consistency",
      "group": [
        "canonises",
        "canonizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0241",
      "type": "consistency",
      "group": [
        "canonising",
        "canonizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0242",
      "type": "consistency",
      "group": [
        "capitalisation",
        "capitalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0243",
      "type": "consistency",
      "group": [
        "capitalisations",
        "capitalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0244",
      "type": "consistency",
      "group": [
        "capitalise",
        "capitalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0245",
      "type": "consistency",
      "group": [
        "capitalised",
        "capitalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0246",
      "type": "consistency",
      "group": [
        "capitalises",
        "capitalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0247",
      "type": "consistency",
      "group": [
        "capitalising",
        "capitalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0248",
      "type": "consistency",
      "group": [
        "carburetor",
        "carburettor"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0249",
      "type": "consistency",
      "group": [
        "carburetors",
        "carburettors"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0250",
      "type": "consistency",
      "group": [
        "caroled",
        "carolled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0251",
      "type": "consistency",
      "group": [
        "caroler",
        "caroller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0252",
      "type": "consistency",
      "group": [
        "carolers",
        "carollers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0253",
      "type": "consistency",
      "group": [
        "caroling",
        "carolling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0254",
      "type": "consistency",
      "group": [
        "caster",
        "castor"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0255",
      "type": "consistency",
      "group": [
        "casters",
        "castors"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0256",
      "type": "consistency",
      "group": [
        "catalog",
        "catalogue"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0257",
      "type": "consistency",
      "group": [
        "cataloged",
        "catalogued"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0258",
      "type": "consistency",
      "group": [
        "cataloger",
        "cataloguer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0259",
      "type": "consistency",
      "group": [
        "catalogers",
        "cataloguers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0260",
      "type": "consistency",
      "group": [
        "cataloging",
        "cataloguing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0261",
      "type": "consistency",
      "group": [
        "catalogs",
        "catalogues"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0262",
      "type": "consistency",
      "group": [
        "catalyse",
        "catalyze"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0263",
      "type": "consistency",
      "group": [
        "catalysed",
        "catalyzed"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0264",
      "type": "consistency",
      "group": [
        "catalyses",
        "catalyzes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0265",
      "type": "consistency",
      "group": [
        "catalysing",
        "catalyzing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0266",
      "type": "consistency",
      "group": [
        "catechise",
        "catechize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0267",
      "type": "consistency",
      "group": [
        "catechised",
        "catechized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0268",
      "type": "consistency",
      "group": [
        "catechises",
        "catechizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0269",
      "type": "consistency",
      "group": [
        "catechising",
        "catechizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0270",
      "type": "consistency",
      "group": [
        "catechisings",
        "catechizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0271",
      "type": "consistency",
      "group": [
        "categorisation",
        "categorization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0272",
      "type": "consistency",
      "group": [
        "categorisations",
        "categorizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0273",
      "type": "consistency",
      "group": [
        "categorise",
        "categorize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0274",
      "type": "consistency",
      "group": [
        "categorised",
        "categorized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0275",
      "type": "consistency",
      "group": [
        "categorises",
        "categorizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0276",
      "type": "consistency",
      "group": [
        "categorising",
        "categorizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0277",
      "type": "consistency",
      "group": [
        "cauterise",
        "cauterize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0278",
      "type": "consistency",
      "group": [
        "cauterised",
        "cauterized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0279",
      "type": "consistency",
      "group": [
        "cauterises",
        "cauterizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0280",
      "type": "consistency",
      "group": [
        "cauterising",
        "cauterizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0281",
      "type": "consistency",
      "group": [
        "caviled",
        "cavilled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0282",
      "type": "consistency",
      "group": [
        "caviling",
        "cavilling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0283",
      "type": "consistency",
      "group": [
        "cavilings",
        "cavillings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0284",
      "type": "consistency",
      "group": [
        "center",
        "centre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0285",
      "type": "consistency",
      "group": [
        "centerfold",
        "centrefold"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0286",
      "type": "consistency",
      "group": [
        "centerfolds",
        "centrefolds"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0287",
      "type": "consistency",
      "group": [
        "centerpiece",
        "centrepiece"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0288",
      "type": "consistency",
      "group": [
        "centerpieces",
        "centrepieces"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0289",
      "type": "consistency",
      "group": [
        "centers",
        "centres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0290",
      "type": "consistency",
      "group": [
        "centiliter",
        "centilitre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0291",
      "type": "consistency",
      "group": [
        "centiliters",
        "centilitres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0292",
      "type": "consistency",
      "group": [
        "centimeter",
        "centimetre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0293",
      "type": "consistency",
      "group": [
        "centimeters",
        "centimetres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0294",
      "type": "consistency",
      "group": [
        "centralisation",
        "centralization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0295",
      "type": "consistency",
      "group": [
        "centralisations",
        "centralizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0296",
      "type": "consistency",
      "group": [
        "centralise",
        "centralize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0297",
      "type": "consistency",
      "group": [
        "centralised",
        "centralized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0298",
      "type": "consistency",
      "group": [
        "centralises",
        "centralizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0299",
      "type": "consistency",
      "group": [
        "centralising",
        "centralizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0300",
      "type": "consistency",
      "group": [
        "centered",
        "centred"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0301",
      "type": "consistency",
      "group": [
        "centering",
        "centring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0302",
      "type": "consistency",
      "group": [
        "centerings",
        "centrings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0303",
      "type": "consistency",
      "group": [
        "caesium",
        "cesium"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0304",
      "type": "consistency",
      "group": [
        "caesiums",
        "cesiums"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0305",
      "type": "consistency",
      "group": [
        "channeled",
        "channelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0306",
      "type": "consistency",
      "group": [
        "channeling",
        "channelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0307",
      "type": "consistency",
      "group": [
        "chaperon",
        "chaperone"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0308",
      "type": "consistency",
      "group": [
        "chaperones",
        "chaperons"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0309",
      "type": "consistency",
      "group": [
        "characterisation",
        "characterization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0310",
      "type": "consistency",
      "group": [
        "characterisations",
        "characterizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0311",
      "type": "consistency",
      "group": [
        "characterise",
        "characterize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0312",
      "type": "consistency",
      "group": [
        "characterised",
        "characterized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0313",
      "type": "consistency",
      "group": [
        "characterises",
        "characterizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0314",
      "type": "consistency",
      "group": [
        "characterising",
        "characterizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0315",
      "type": "consistency",
      "group": [
        "check",
        "cheque"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0316",
      "type": "consistency",
      "group": [
        "checkbook",
        "chequebook"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0317",
      "type": "consistency",
      "group": [
        "checkbooks",
        "chequebooks"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0318",
      "type": "consistency",
      "group": [
        "checker",
        "chequer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0319",
      "type": "consistency",
      "group": [
        "checkerboard",
        "chequerboard"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0320",
      "type": "consistency",
      "group": [
        "checkerboards",
        "chequerboards"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0321",
      "type": "consistency",
      "group": [
        "checkered",
        "chequered"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0322",
      "type": "consistency",
      "group": [
        "checkering",
        "chequering"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0323",
      "type": "consistency",
      "group": [
        "checkers",
        "chequers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0324",
      "type": "consistency",
      "group": [
        "checks",
        "cheques"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0325",
      "type": "consistency",
      "group": [
        "chili",
        "chilli"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0326",
      "type": "consistency",
      "group": [
        "chilies",
        "chillies"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0327",
      "type": "consistency",
      "group": [
        "chiseled",
        "chiselled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0328",
      "type": "consistency",
      "group": [
        "chiseler",
        "chiseller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0329",
      "type": "consistency",
      "group": [
        "chiselers",
        "chisellers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0330",
      "type": "consistency",
      "group": [
        "chiseling",
        "chiselling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0331",
      "type": "consistency",
      "group": [
        "circularise",
        "circularize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0332",
      "type": "consistency",
      "group": [
        "circularised",
        "circularized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0333",
      "type": "consistency",
      "group": [
        "circularises",
        "circularizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0334",
      "type": "consistency",
      "group": [
        "circularising",
        "circularizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0335",
      "type": "consistency",
      "group": [
        "civilisation",
        "civilization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0336",
      "type": "consistency",
      "group": [
        "civilisations",
        "civilizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0337",
      "type": "consistency",
      "group": [
        "civilise",
        "civilize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0338",
      "type": "consistency",
      "group": [
        "civilised",
        "civilized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0339",
      "type": "consistency",
      "group": [
        "civilises",
        "civilizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0340",
      "type": "consistency",
      "group": [
        "civilising",
        "civilizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0341",
      "type": "consistency",
      "group": [
        "clamor",
        "clamour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0342",
      "type": "consistency",
      "group": [
        "clamored",
        "clamoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0343",
      "type": "consistency",
      "group": [
        "clamoring",
        "clamouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0344",
      "type": "consistency",
      "group": [
        "clamors",
        "clamours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0345",
      "type": "consistency",
      "group": [
        "clangor",
        "clangour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0346",
      "type": "consistency",
      "group": [
        "clangored",
        "clangoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0347",
      "type": "consistency",
      "group": [
        "clangoring",
        "clangouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0348",
      "type": "consistency",
      "group": [
        "clangors",
        "clangours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0349",
      "type": "consistency",
      "group": [
        "clarinetist",
        "clarinettist"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0350",
      "type": "consistency",
      "group": [
        "clarinetists",
        "clarinettists"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0351",
      "type": "consistency",
      "group": [
        "cognisance",
        "cognizance"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0352",
      "type": "consistency",
      "group": [
        "cognisances",
        "cognizances"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0353",
      "type": "consistency",
      "group": [
        "cognisant",
        "cognizant"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0354",
      "type": "consistency",
      "group": [
        "cognisanter",
        "cognizanter"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0355",
      "type": "consistency",
      "group": [
        "cognisantest",
        "cognizantest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0356",
      "type": "consistency",
      "group": [
        "collectable",
        "collectible"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0357",
      "type": "consistency",
      "group": [
        "collectables",
        "collectibles"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0358",
      "type": "consistency",
      "group": [
        "collectivise",
        "collectivize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0359",
      "type": "consistency",
      "group": [
        "collectivised",
        "collectivized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0360",
      "type": "consistency",
      "group": [
        "collectivises",
        "collectivizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0361",
      "type": "consistency",
      "group": [
        "collectivising",
        "collectivizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0362",
      "type": "consistency",
      "group": [
        "colonisation",
        "colonization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0363",
      "type": "consistency",
      "group": [
        "colonisations",
        "colonizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0364",
      "type": "consistency",
      "group": [
        "colonise",
        "colonize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0365",
      "type": "consistency",
      "group": [
        "colonised",
        "colonized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0366",
      "type": "consistency",
      "group": [
        "coloniser",
        "colonizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0367",
      "type": "consistency",
      "group": [
        "colonisers",
        "colonizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0368",
      "type": "consistency",
      "group": [
        "colonises",
        "colonizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0369",
      "type": "consistency",
      "group": [
        "colonising",
        "colonizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0370",
      "type": "consistency",
      "group": [
        "color",
        "colour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0371",
      "type": "consistency",
      "group": [
        "colorblind",
        "colourblind"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0372",
      "type": "consistency",
      "group": [
        "colored",
        "coloured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0373",
      "type": "consistency",
      "group": [
        "coloreds",
        "coloureds"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0374",
      "type": "consistency",
      "group": [
        "colorer",
        "colourer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0375",
      "type": "consistency",
      "group": [
        "colorers",
        "colourers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0376",
      "type": "consistency",
      "group": [
        "colorfast",
        "colourfast"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0377",
      "type": "consistency",
      "group": [
        "colorful",
        "colourful"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0378",
      "type": "consistency",
      "group": [
        "colorfuler",
        "colourfuler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0379",
      "type": "consistency",
      "group": [
        "colorfulest",
        "colourfulest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0380",
      "type": "consistency",
      "group": [
        "colorfullier",
        "colourfullier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0381",
      "type": "consistency",
      "group": [
        "colorfulliest",
        "colourfulliest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0382",
      "type": "consistency",
      "group": [
        "colorfully",
        "colourfully"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0383",
      "type": "consistency",
      "group": [
        "coloring",
        "colouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0384",
      "type": "consistency",
      "group": [
        "colorings",
        "colourings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0385",
      "type": "consistency",
      "group": [
        "colorless",
        "colourless"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0386",
      "type": "consistency",
      "group": [
        "colorlesser",
        "colourlesser"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0387",
      "type": "consistency",
      "group": [
        "colorlessest",
        "colourlessest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0388",
      "type": "consistency",
      "group": [
        "colorrest",
        "colourest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0389",
      "type": "consistency",
      "group": [
        "colors",
        "colours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0390",
      "type": "consistency",
      "group": [
        "commercialisation",
        "commercialization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0391",
      "type": "consistency",
      "group": [
        "commercialisations",
        "commercializations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0392",
      "type": "consistency",
      "group": [
        "commercialise",
        "commercialize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0393",
      "type": "consistency",
      "group": [
        "commercialised",
        "commercialized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0394",
      "type": "consistency",
      "group": [
        "commercialises",
        "commercializes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0395",
      "type": "consistency",
      "group": [
        "commercialising",
        "commercializing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0396",
      "type": "consistency",
      "group": [
        "compartmentalise",
        "compartmentalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0397",
      "type": "consistency",
      "group": [
        "compartmentalised",
        "compartmentalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0398",
      "type": "consistency",
      "group": [
        "compartmentalises",
        "compartmentalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0399",
      "type": "consistency",
      "group": [
        "compartmentalising",
        "compartmentalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0400",
      "type": "consistency",
      "group": [
        "computerisation",
        "computerization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0401",
      "type": "consistency",
      "group": [
        "computerisations",
        "computerizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0402",
      "type": "consistency",
      "group": [
        "computerise",
        "computerize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0403",
      "type": "consistency",
      "group": [
        "computerised",
        "computerized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0404",
      "type": "consistency",
      "group": [
        "computerises",
        "computerizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0405",
      "type": "consistency",
      "group": [
        "computerising",
        "computerizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0406",
      "type": "consistency",
      "group": [
        "conceptualisation",
        "conceptualization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0407",
      "type": "consistency",
      "group": [
        "conceptualisations",
        "conceptualizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0408",
      "type": "consistency",
      "group": [
        "conceptualise",
        "conceptualize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0409",
      "type": "consistency",
      "group": [
        "conceptualised",
        "conceptualized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0410",
      "type": "consistency",
      "group": [
        "conceptualises",
        "conceptualizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0411",
      "type": "consistency",
      "group": [
        "conceptualising",
        "conceptualizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0412",
      "type": "consistency",
      "group": [
        "cosied",
        "cozied"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0413",
      "type": "consistency",
      "group": [
        "cosier",
        "cozier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0414",
      "type": "consistency",
      "group": [
        "cosies",
        "cozies"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0415",
      "type": "consistency",
      "group": [
        "cosiest",
        "coziest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0416",
      "type": "consistency",
      "group": [
        "cosily",
        "cozily"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0417",
      "type": "consistency",
      "group": [
        "cosiness",
        "coziness"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0418",
      "type": "consistency",
      "group": [
        "cosy",
        "cozy"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0419",
      "type": "consistency",
      "group": [
        "cosying",
        "cozying"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0420",
      "type": "consistency",
      "group": [
        "councillor",
        "councilor"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0421",
      "type": "consistency",
      "group": [
        "councillors",
        "councilors"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0422",
      "type": "consistency",
      "group": [
        "counseled",
        "counselled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0423",
      "type": "consistency",
      "group": [
        "counseling",
        "counselling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0424",
      "type": "consistency",
      "group": [
        "counsellor",
        "counselor"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0425",
      "type": "consistency",
      "group": [
        "counsellors",
        "counselors"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0426",
      "type": "consistency",
      "group": [
        "criticise",
        "criticize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0427",
      "type": "consistency",
      "group": [
        "criticised",
        "criticized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0428",
      "type": "consistency",
      "group": [
        "criticises",
        "criticizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0429",
      "type": "consistency",
      "group": [
        "criticising",
        "criticizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0430",
      "type": "consistency",
      "group": [
        "crosier",
        "crozier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0431",
      "type": "consistency",
      "group": [
        "crosiers",
        "croziers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0432",
      "type": "consistency",
      "group": [
        "crueler",
        "crueller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0433",
      "type": "consistency",
      "group": [
        "cruelest",
        "cruellest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0434",
      "type": "consistency",
      "group": [
        "crystallisation",
        "crystallization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0435",
      "type": "consistency",
      "group": [
        "crystallisations",
        "crystallizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0436",
      "type": "consistency",
      "group": [
        "crystallise",
        "crystallize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0437",
      "type": "consistency",
      "group": [
        "crystallised",
        "crystallized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0438",
      "type": "consistency",
      "group": [
        "crystallises",
        "crystallizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0439",
      "type": "consistency",
      "group": [
        "crystallising",
        "crystallizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0440",
      "type": "consistency",
      "group": [
        "cudgeled",
        "cudgelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0441",
      "type": "consistency",
      "group": [
        "cudgeling",
        "cudgelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0442",
      "type": "consistency",
      "group": [
        "cudgelings",
        "cudgellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0443",
      "type": "consistency",
      "group": [
        "curb",
        "kerb"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0444",
      "type": "consistency",
      "group": [
        "curbed",
        "kerbed"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0445",
      "type": "consistency",
      "group": [
        "curbing",
        "kerbing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0446",
      "type": "consistency",
      "group": [
        "curbs",
        "kerbs"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0447",
      "type": "consistency",
      "group": [
        "customisation",
        "customization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0448",
      "type": "consistency",
      "group": [
        "customisations",
        "customizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0449",
      "type": "consistency",
      "group": [
        "customise",
        "customize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0450",
      "type": "consistency",
      "group": [
        "customised",
        "customized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0451",
      "type": "consistency",
      "group": [
        "customises",
        "customizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0452",
      "type": "consistency",
      "group": [
        "customising",
        "customizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0453",
      "type": "consistency",
      "group": [
        "czar",
        "tsar"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0454",
      "type": "consistency",
      "group": [
        "czars",
        "tsars"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0455",
      "type": "consistency",
      "group": [
        "decentralisation",
        "decentralization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0456",
      "type": "consistency",
      "group": [
        "decentralisations",
        "decentralizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0457",
      "type": "consistency",
      "group": [
        "decentralise",
        "decentralize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0458",
      "type": "consistency",
      "group": [
        "decentralised",
        "decentralized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0459",
      "type": "consistency",
      "group": [
        "decentralises",
        "decentralizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0460",
      "type": "consistency",
      "group": [
        "decentralising",
        "decentralizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0461",
      "type": "consistency",
      "group": [
        "decolonisation",
        "decolonization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0462",
      "type": "consistency",
      "group": [
        "decolonisations",
        "decolonizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0463",
      "type": "consistency",
      "group": [
        "decolonise",
        "decolonize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0464",
      "type": "consistency",
      "group": [
        "decolonised",
        "decolonized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0465",
      "type": "consistency",
      "group": [
        "decolonises",
        "decolonizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0466",
      "type": "consistency",
      "group": [
        "decolonising",
        "decolonizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0467",
      "type": "consistency",
      "group": [
        "decriminalisation",
        "decriminalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0468",
      "type": "consistency",
      "group": [
        "decriminalisations",
        "decriminalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0469",
      "type": "consistency",
      "group": [
        "decriminalise",
        "decriminalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0470",
      "type": "consistency",
      "group": [
        "decriminalised",
        "decriminalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0471",
      "type": "consistency",
      "group": [
        "decriminalises",
        "decriminalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0472",
      "type": "consistency",
      "group": [
        "decriminalising",
        "decriminalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0473",
      "type": "consistency",
      "group": [
        "defence",
        "defense"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0474",
      "type": "consistency",
      "group": [
        "defenced",
        "defensed"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0475",
      "type": "consistency",
      "group": [
        "defenceless",
        "defenseless"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0476",
      "type": "consistency",
      "group": [
        "defencelesser",
        "defenselesser"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0477",
      "type": "consistency",
      "group": [
        "defencelessest",
        "defenselessest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0478",
      "type": "consistency",
      "group": [
        "defences",
        "defenses"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0479",
      "type": "consistency",
      "group": [
        "defencing",
        "defensing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0480",
      "type": "consistency",
      "group": [
        "dehumanisation",
        "dehumanization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0481",
      "type": "consistency",
      "group": [
        "dehumanisations",
        "dehumanizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0482",
      "type": "consistency",
      "group": [
        "dehumanise",
        "dehumanize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0483",
      "type": "consistency",
      "group": [
        "dehumanised",
        "dehumanized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0484",
      "type": "consistency",
      "group": [
        "dehumanises",
        "dehumanizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0485",
      "type": "consistency",
      "group": [
        "dehumanising",
        "dehumanizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0486",
      "type": "consistency",
      "group": [
        "demagnetisation",
        "demagnetization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0487",
      "type": "consistency",
      "group": [
        "demagnetisations",
        "demagnetizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0488",
      "type": "consistency",
      "group": [
        "demagnetise",
        "demagnetize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0489",
      "type": "consistency",
      "group": [
        "demagnetised",
        "demagnetized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0490",
      "type": "consistency",
      "group": [
        "demagnetises",
        "demagnetizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0491",
      "type": "consistency",
      "group": [
        "demagnetising",
        "demagnetizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0492",
      "type": "consistency",
      "group": [
        "demeanor",
        "demeanour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0493",
      "type": "consistency",
      "group": [
        "demeanors",
        "demeanours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0494",
      "type": "consistency",
      "group": [
        "demilitarisation",
        "demilitarization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0495",
      "type": "consistency",
      "group": [
        "demilitarisations",
        "demilitarizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0496",
      "type": "consistency",
      "group": [
        "demilitarise",
        "demilitarize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0497",
      "type": "consistency",
      "group": [
        "demilitarised",
        "demilitarized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0498",
      "type": "consistency",
      "group": [
        "demilitarises",
        "demilitarizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0499",
      "type": "consistency",
      "group": [
        "demilitarising",
        "demilitarizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0500",
      "type": "consistency",
      "group": [
        "demobilisation",
        "demobilization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0501",
      "type": "consistency",
      "group": [
        "demobilisations",
        "demobilizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0502",
      "type": "consistency",
      "group": [
        "demobilise",
        "demobilize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0503",
      "type": "consistency",
      "group": [
        "demobilised",
        "demobilized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0504",
      "type": "consistency",
      "group": [
        "demobilises",
        "demobilizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0505",
      "type": "consistency",
      "group": [
        "demobilising",
        "demobilizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0506",
      "type": "consistency",
      "group": [
        "democratisation",
        "democratization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0507",
      "type": "consistency",
      "group": [
        "democratisations",
        "democratizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0508",
      "type": "consistency",
      "group": [
        "democratise",
        "democratize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0509",
      "type": "consistency",
      "group": [
        "democratised",
        "democratized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0510",
      "type": "consistency",
      "group": [
        "democratises",
        "democratizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0511",
      "type": "consistency",
      "group": [
        "democratising",
        "democratizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0512",
      "type": "consistency",
      "group": [
        "demoralisation",
        "demoralization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0513",
      "type": "consistency",
      "group": [
        "demoralisations",
        "demoralizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0514",
      "type": "consistency",
      "group": [
        "demoralise",
        "demoralize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0515",
      "type": "consistency",
      "group": [
        "demoralised",
        "demoralized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0516",
      "type": "consistency",
      "group": [
        "demoralises",
        "demoralizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0517",
      "type": "consistency",
      "group": [
        "demoralising",
        "demoralizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0518",
      "type": "consistency",
      "group": [
        "dentin",
        "dentine"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0519",
      "type": "consistency",
      "group": [
        "dentines",
        "dentins"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0520",
      "type": "consistency",
      "group": [
        "deodorise",
        "deodorize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0521",
      "type": "consistency",
      "group": [
        "deodorised",
        "deodorized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0522",
      "type": "consistency",
      "group": [
        "deodoriser",
        "deodorizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0523",
      "type": "consistency",
      "group": [
        "deodorisers",
        "deodorizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0524",
      "type": "consistency",
      "group": [
        "deodorises",
        "deodorizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0525",
      "type": "consistency",
      "group": [
        "deodorising",
        "deodorizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0526",
      "type": "consistency",
      "group": [
        "departmentalise",
        "departmentalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0527",
      "type": "consistency",
      "group": [
        "departmentalised",
        "departmentalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0528",
      "type": "consistency",
      "group": [
        "departmentalises",
        "departmentalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0529",
      "type": "consistency",
      "group": [
        "departmentalising",
        "departmentalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0530",
      "type": "consistency",
      "group": [
        "dependant",
        "dependent"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0531",
      "type": "consistency",
      "group": [
        "dependants",
        "dependents"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0532",
      "type": "consistency",
      "group": [
        "depoliticise",
        "depoliticize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0533",
      "type": "consistency",
      "group": [
        "depoliticised",
        "depoliticized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0534",
      "type": "consistency",
      "group": [
        "depoliticises",
        "depoliticizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0535",
      "type": "consistency",
      "group": [
        "depoliticising",
        "depoliticizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0536",
      "type": "consistency",
      "group": [
        "deputise",
        "deputize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0537",
      "type": "consistency",
      "group": [
        "deputised",
        "deputized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0538",
      "type": "consistency",
      "group": [
        "deputises",
        "deputizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0539",
      "type": "consistency",
      "group": [
        "deputising",
        "deputizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0540",
      "type": "consistency",
      "group": [
        "descendant",
        "descendent"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0541",
      "type": "consistency",
      "group": [
        "desensitisation",
        "desensitization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0542",
      "type": "consistency",
      "group": [
        "desensitisations",
        "desensitizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0543",
      "type": "consistency",
      "group": [
        "desensitise",
        "desensitize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0544",
      "type": "consistency",
      "group": [
        "desensitised",
        "desensitized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0545",
      "type": "consistency",
      "group": [
        "desensitises",
        "desensitizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0546",
      "type": "consistency",
      "group": [
        "desensitising",
        "desensitizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0547",
      "type": "consistency",
      "group": [
        "destabilise",
        "destabilize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0548",
      "type": "consistency",
      "group": [
        "destabilised",
        "destabilized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0549",
      "type": "consistency",
      "group": [
        "destabilises",
        "destabilizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0550",
      "type": "consistency",
      "group": [
        "destabilising",
        "destabilizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0551",
      "type": "consistency",
      "group": [
        "deviled",
        "devilled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0552",
      "type": "consistency",
      "group": [
        "deviling",
        "devilling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0553",
      "type": "consistency",
      "group": [
        "dialed",
        "dialled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0554",
      "type": "consistency",
      "group": [
        "dialing",
        "dialling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0555",
      "type": "consistency",
      "group": [
        "dialings",
        "diallings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0556",
      "type": "consistency",
      "group": [
        "dialyse",
        "dialyze"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0557",
      "type": "consistency",
      "group": [
        "dialysed",
        "dialyzed"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0558",
      "type": "consistency",
      "group": [
        "dialyses",
        "dialyzes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0559",
      "type": "consistency",
      "group": [
        "dialysing",
        "dialyzing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0560",
      "type": "consistency",
      "group": [
        "diarrhea",
        "diarrhoea"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0561",
      "type": "consistency",
      "group": [
        "diarrheas",
        "diarrhoeas"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0562",
      "type": "consistency",
      "group": [
        "digitisation",
        "digitization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0563",
      "type": "consistency",
      "group": [
        "digitisations",
        "digitizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0564",
      "type": "consistency",
      "group": [
        "digitise",
        "digitize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0565",
      "type": "consistency",
      "group": [
        "digitised",
        "digitized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0566",
      "type": "consistency",
      "group": [
        "digitises",
        "digitizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0567",
      "type": "consistency",
      "group": [
        "digitising",
        "digitizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0568",
      "type": "consistency",
      "group": [
        "dike",
        "dyke"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0569",
      "type": "consistency",
      "group": [
        "diked",
        "dyked"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0570",
      "type": "consistency",
      "group": [
        "dikes",
        "dykes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0571",
      "type": "consistency",
      "group": [
        "diking",
        "dyking"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0572",
      "type": "consistency",
      "group": [
        "discolor",
        "discolour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0573",
      "type": "consistency",
      "group": [
        "discolored",
        "discoloured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0574",
      "type": "consistency",
      "group": [
        "discoloreds",
        "discoloureds"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0575",
      "type": "consistency",
      "group": [
        "discoloring",
        "discolouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0576",
      "type": "consistency",
      "group": [
        "discolors",
        "discolours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0577",
      "type": "consistency",
      "group": [
        "disemboweled",
        "disembowelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0578",
      "type": "consistency",
      "group": [
        "disemboweling",
        "disembowelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0579",
      "type": "consistency",
      "group": [
        "disfavor",
        "disfavour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0580",
      "type": "consistency",
      "group": [
        "disfavored",
        "disfavoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0581",
      "type": "consistency",
      "group": [
        "disfavoring",
        "disfavouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0582",
      "type": "consistency",
      "group": [
        "disfavors",
        "disfavours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0583",
      "type": "consistency",
      "group": [
        "disheveled",
        "dishevelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0584",
      "type": "consistency",
      "group": [
        "disheveling",
        "dishevelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0585",
      "type": "consistency",
      "group": [
        "dishonor",
        "dishonour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0586",
      "type": "consistency",
      "group": [
        "dishonorable",
        "dishonourable"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0587",
      "type": "consistency",
      "group": [
        "dishonorabler",
        "dishonourabler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0588",
      "type": "consistency",
      "group": [
        "dishonorables",
        "dishonourables"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0589",
      "type": "consistency",
      "group": [
        "dishonorablest",
        "dishonourablest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0590",
      "type": "consistency",
      "group": [
        "dishonorablier",
        "dishonourablier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0591",
      "type": "consistency",
      "group": [
        "dishonorablies",
        "dishonourablies"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0592",
      "type": "consistency",
      "group": [
        "dishonorabliest",
        "dishonourabliest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0593",
      "type": "consistency",
      "group": [
        "dishonorably",
        "dishonourably"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0594",
      "type": "consistency",
      "group": [
        "dishonored",
        "dishonoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0595",
      "type": "consistency",
      "group": [
        "dishonoring",
        "dishonouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0596",
      "type": "consistency",
      "group": [
        "dishonors",
        "dishonours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0597",
      "type": "consistency",
      "group": [
        "disorganisation",
        "disorganization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0598",
      "type": "consistency",
      "group": [
        "disorganisations",
        "disorganizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0599",
      "type": "consistency",
      "group": [
        "disorganise",
        "disorganize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0600",
      "type": "consistency",
      "group": [
        "disorganised",
        "disorganized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0601",
      "type": "consistency",
      "group": [
        "disorganises",
        "disorganizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0602",
      "type": "consistency",
      "group": [
        "disorganising",
        "disorganizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0603",
      "type": "consistency",
      "group": [
        "distil",
        "distill"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0604",
      "type": "consistency",
      "group": [
        "distills",
        "distils"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0605",
      "type": "consistency",
      "group": [
        "doweled",
        "dowelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0606",
      "type": "consistency",
      "group": [
        "doweling",
        "dowelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0607",
      "type": "consistency",
      "group": [
        "draft",
        "draught"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0608",
      "type": "consistency",
      "group": [
        "draftier",
        "draughtier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0609",
      "type": "consistency",
      "group": [
        "draftiest",
        "draughtiest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0610",
      "type": "consistency",
      "group": [
        "draftiness",
        "draughtiness"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0611",
      "type": "consistency",
      "group": [
        "draftinesses",
        "draughtinesses"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0612",
      "type": "consistency",
      "group": [
        "drafts",
        "draughts"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0613",
      "type": "consistency",
      "group": [
        "draftsman",
        "draughtsman"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0614",
      "type": "consistency",
      "group": [
        "draftsmanship",
        "draughtsmanship"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0615",
      "type": "consistency",
      "group": [
        "draftsmanships",
        "draughtsmanships"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0616",
      "type": "consistency",
      "group": [
        "draftsmen",
        "draughtsmen"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0617",
      "type": "consistency",
      "group": [
        "drafty",
        "draughty"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0618",
      "type": "consistency",
      "group": [
        "dramatisation",
        "dramatization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0619",
      "type": "consistency",
      "group": [
        "dramatisations",
        "dramatizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0620",
      "type": "consistency",
      "group": [
        "dramatise",
        "dramatize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0621",
      "type": "consistency",
      "group": [
        "dramatised",
        "dramatized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0622",
      "type": "consistency",
      "group": [
        "dramatises",
        "dramatizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0623",
      "type": "consistency",
      "group": [
        "dramatising",
        "dramatizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0624",
      "type": "consistency",
      "group": [
        "drily",
        "dryly"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0625",
      "type": "consistency",
      "group": [
        "driveled",
        "drivelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0626",
      "type": "consistency",
      "group": [
        "driveling",
        "drivelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0627",
      "type": "consistency",
      "group": [
        "dueled",
        "duelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0628",
      "type": "consistency",
      "group": [
        "dueling",
        "duelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0629",
      "type": "consistency",
      "group": [
        "duelings",
        "duellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0630",
      "type": "consistency",
      "group": [
        "duelist",
        "duellist"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0631",
      "type": "consistency",
      "group": [
        "duelists",
        "duellists"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0632",
      "type": "consistency",
      "group": [
        "economise",
        "economize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0633",
      "type": "consistency",
      "group": [
        "economised",
        "economized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0634",
      "type": "consistency",
      "group": [
        "economises",
        "economizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0635",
      "type": "consistency",
      "group": [
        "economising",
        "economizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0636",
      "type": "consistency",
      "group": [
        "edema",
        "oedema"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0637",
      "type": "consistency",
      "group": [
        "edemas",
        "oedemas"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0638",
      "type": "consistency",
      "group": [
        "editorialise",
        "editorialize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0639",
      "type": "consistency",
      "group": [
        "editorialised",
        "editorialized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0640",
      "type": "consistency",
      "group": [
        "editorialises",
        "editorializes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0641",
      "type": "consistency",
      "group": [
        "editorialising",
        "editorializing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0642",
      "type": "consistency",
      "group": [
        "empathise",
        "empathize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0643",
      "type": "consistency",
      "group": [
        "empathised",
        "empathized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0644",
      "type": "consistency",
      "group": [
        "empathises",
        "empathizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0645",
      "type": "consistency",
      "group": [
        "empathising",
        "empathizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0646",
      "type": "consistency",
      "group": [
        "emphasise",
        "emphasize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0647",
      "type": "consistency",
      "group": [
        "emphasised",
        "emphasized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0648",
      "type": "consistency",
      "group": [
        "emphasises",
        "emphasizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0649",
      "type": "consistency",
      "group": [
        "emphasising",
        "emphasizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0650",
      "type": "consistency",
      "group": [
        "enameled",
        "enamelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0651",
      "type": "consistency",
      "group": [
        "enameling",
        "enamelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0652",
      "type": "consistency",
      "group": [
        "enamelings",
        "enamellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0653",
      "type": "consistency",
      "group": [
        "enamor",
        "enamour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0654",
      "type": "consistency",
      "group": [
        "enamored",
        "enamoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0655",
      "type": "consistency",
      "group": [
        "enamoreds",
        "enamoureds"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0656",
      "type": "consistency",
      "group": [
        "enamoring",
        "enamouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0657",
      "type": "consistency",
      "group": [
        "enamors",
        "enamours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0658",
      "type": "consistency",
      "group": [
        "endeavor",
        "endeavour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0659",
      "type": "consistency",
      "group": [
        "endeavored",
        "endeavoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0660",
      "type": "consistency",
      "group": [
        "endeavoring",
        "endeavouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0661",
      "type": "consistency",
      "group": [
        "endeavors",
        "endeavours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0662",
      "type": "consistency",
      "group": [
        "energise",
        "energize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0663",
      "type": "consistency",
      "group": [
        "energised",
        "energized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0664",
      "type": "consistency",
      "group": [
        "energiser",
        "energizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0665",
      "type": "consistency",
      "group": [
        "energisers",
        "energizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0666",
      "type": "consistency",
      "group": [
        "energises",
        "energizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0667",
      "type": "consistency",
      "group": [
        "energising",
        "energizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0668",
      "type": "consistency",
      "group": [
        "enrol",
        "enroll"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0669",
      "type": "consistency",
      "group": [
        "enrollment",
        "enrolment"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0670",
      "type": "consistency",
      "group": [
        "enrollments",
        "enrolments"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0671",
      "type": "consistency",
      "group": [
        "enrolls",
        "enrols"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0672",
      "type": "consistency",
      "group": [
        "enthral",
        "enthrall"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0673",
      "type": "consistency",
      "group": [
        "enthralls",
        "enthrals"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0674",
      "type": "consistency",
      "group": [
        "aeon",
        "eon"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0675",
      "type": "consistency",
      "group": [
        "aeons",
        "eons"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0676",
      "type": "consistency",
      "group": [
        "epaulet",
        "epaulette"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0677",
      "type": "consistency",
      "group": [
        "epaulets",
        "epaulettes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0678",
      "type": "consistency",
      "group": [
        "epicenter",
        "epicentre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0679",
      "type": "consistency",
      "group": [
        "epicenters",
        "epicentres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0680",
      "type": "consistency",
      "group": [
        "epitomise",
        "epitomize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0681",
      "type": "consistency",
      "group": [
        "epitomised",
        "epitomized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0682",
      "type": "consistency",
      "group": [
        "epitomises",
        "epitomizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0683",
      "type": "consistency",
      "group": [
        "epitomising",
        "epitomizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0684",
      "type": "consistency",
      "group": [
        "equaled",
        "equalled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0685",
      "type": "consistency",
      "group": [
        "equaling",
        "equalling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0686",
      "type": "consistency",
      "group": [
        "equalisation",
        "equalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0687",
      "type": "consistency",
      "group": [
        "equalisations",
        "equalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0688",
      "type": "consistency",
      "group": [
        "equalise",
        "equalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0689",
      "type": "consistency",
      "group": [
        "equalised",
        "equalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0690",
      "type": "consistency",
      "group": [
        "equaliser",
        "equalizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0691",
      "type": "consistency",
      "group": [
        "equalisers",
        "equalizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0692",
      "type": "consistency",
      "group": [
        "equalises",
        "equalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0693",
      "type": "consistency",
      "group": [
        "equalising",
        "equalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0694",
      "type": "consistency",
      "group": [
        "equalisings",
        "equalizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0695",
      "type": "consistency",
      "group": [
        "esophagi",
        "oesophagi"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0696",
      "type": "consistency",
      "group": [
        "esophagus",
        "oesophagus"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0697",
      "type": "consistency",
      "group": [
        "estrogen",
        "oestrogen"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0698",
      "type": "consistency",
      "group": [
        "estrogens",
        "oestrogens"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0699",
      "type": "consistency",
      "group": [
        "aetiology",
        "etiology"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0700",
      "type": "consistency",
      "group": [
        "eulogise",
        "eulogize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0701",
      "type": "consistency",
      "group": [
        "eulogised",
        "eulogized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0702",
      "type": "consistency",
      "group": [
        "eulogises",
        "eulogizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0703",
      "type": "consistency",
      "group": [
        "eulogising",
        "eulogizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0704",
      "type": "consistency",
      "group": [
        "evangelise",
        "evangelize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0705",
      "type": "consistency",
      "group": [
        "evangelised",
        "evangelized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0706",
      "type": "consistency",
      "group": [
        "evangelises",
        "evangelizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0707",
      "type": "consistency",
      "group": [
        "evangelising",
        "evangelizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0708",
      "type": "consistency",
      "group": [
        "eviler",
        "eviller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0709",
      "type": "consistency",
      "group": [
        "evilest",
        "evillest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0710",
      "type": "consistency",
      "group": [
        "extemporise",
        "extemporize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0711",
      "type": "consistency",
      "group": [
        "extemporised",
        "extemporized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0712",
      "type": "consistency",
      "group": [
        "extemporises",
        "extemporizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0713",
      "type": "consistency",
      "group": [
        "extemporising",
        "extemporizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0714",
      "type": "consistency",
      "group": [
        "factorisation",
        "factorization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0715",
      "type": "consistency",
      "group": [
        "factorisations",
        "factorizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0716",
      "type": "consistency",
      "group": [
        "factorise",
        "factorize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0717",
      "type": "consistency",
      "group": [
        "factorised",
        "factorized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0718",
      "type": "consistency",
      "group": [
        "factorises",
        "factorizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0719",
      "type": "consistency",
      "group": [
        "factorising",
        "factorizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0720",
      "type": "consistency",
      "group": [
        "faggot",
        "fagot"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0721",
      "type": "consistency",
      "group": [
        "faggoted",
        "fagoted"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0722",
      "type": "consistency",
      "group": [
        "faggoting",
        "fagoting"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0723",
      "type": "consistency",
      "group": [
        "faggots",
        "fagots"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0724",
      "type": "consistency",
      "group": [
        "familiarisation",
        "familiarization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0725",
      "type": "consistency",
      "group": [
        "familiarisations",
        "familiarizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0726",
      "type": "consistency",
      "group": [
        "familiarise",
        "familiarize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0727",
      "type": "consistency",
      "group": [
        "familiarised",
        "familiarized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0728",
      "type": "consistency",
      "group": [
        "familiarises",
        "familiarizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0729",
      "type": "consistency",
      "group": [
        "familiarising",
        "familiarizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0730",
      "type": "consistency",
      "group": [
        "fantasise",
        "fantasize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0731",
      "type": "consistency",
      "group": [
        "fantasised",
        "fantasized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0732",
      "type": "consistency",
      "group": [
        "fantasises",
        "fantasizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0733",
      "type": "consistency",
      "group": [
        "fantasising",
        "fantasizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0734",
      "type": "consistency",
      "group": [
        "faradise",
        "faradize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0735",
      "type": "consistency",
      "group": [
        "faradised",
        "faradized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0736",
      "type": "consistency",
      "group": [
        "faradises",
        "faradizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0737",
      "type": "consistency",
      "group": [
        "faradising",
        "faradizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0738",
      "type": "consistency",
      "group": [
        "favor",
        "favour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0739",
      "type": "consistency",
      "group": [
        "favorable",
        "favourable"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0740",
      "type": "consistency",
      "group": [
        "favorabler",
        "favourabler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0741",
      "type": "consistency",
      "group": [
        "favorables",
        "favourables"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0742",
      "type": "consistency",
      "group": [
        "favorablest",
        "favourablest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0743",
      "type": "consistency",
      "group": [
        "favorablier",
        "favourablier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0744",
      "type": "consistency",
      "group": [
        "favorabliest",
        "favourabliest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0745",
      "type": "consistency",
      "group": [
        "favorably",
        "favourably"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0746",
      "type": "consistency",
      "group": [
        "favored",
        "favoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0747",
      "type": "consistency",
      "group": [
        "favoreds",
        "favoureds"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0748",
      "type": "consistency",
      "group": [
        "favoring",
        "favouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0749",
      "type": "consistency",
      "group": [
        "favorings",
        "favourings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0750",
      "type": "consistency",
      "group": [
        "favorite",
        "favourite"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0751",
      "type": "consistency",
      "group": [
        "favoriter",
        "favouriter"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0752",
      "type": "consistency",
      "group": [
        "favorites",
        "favourites"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0753",
      "type": "consistency",
      "group": [
        "favoritest",
        "favouritest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0754",
      "type": "consistency",
      "group": [
        "favoritism",
        "favouritism"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0755",
      "type": "consistency",
      "group": [
        "favoritisms",
        "favouritisms"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0756",
      "type": "consistency",
      "group": [
        "favors",
        "favours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0757",
      "type": "consistency",
      "group": [
        "faecal",
        "fecal"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0758",
      "type": "consistency",
      "group": [
        "faeces",
        "feces"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0759",
      "type": "consistency",
      "group": [
        "fertilisation",
        "fertilization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0760",
      "type": "consistency",
      "group": [
        "fertilisations",
        "fertilizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0761",
      "type": "consistency",
      "group": [
        "fertilise",
        "fertilize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0762",
      "type": "consistency",
      "group": [
        "fertilised",
        "fertilized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0763",
      "type": "consistency",
      "group": [
        "fertiliser",
        "fertilizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0764",
      "type": "consistency",
      "group": [
        "fertilisers",
        "fertilizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0765",
      "type": "consistency",
      "group": [
        "fertilises",
        "fertilizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0766",
      "type": "consistency",
      "group": [
        "fertilising",
        "fertilizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0767",
      "type": "consistency",
      "group": [
        "fervor",
        "fervour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0768",
      "type": "consistency",
      "group": [
        "fervors",
        "fervours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0769",
      "type": "consistency",
      "group": [
        "fiber",
        "fibre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0770",
      "type": "consistency",
      "group": [
        "fiberboard",
        "fibreboard"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0771",
      "type": "consistency",
      "group": [
        "fiberboards",
        "fibreboards"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0772",
      "type": "consistency",
      "group": [
        "fiberglass",
        "fibreglass"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0773",
      "type": "consistency",
      "group": [
        "fiberglasses",
        "fibreglasses"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0774",
      "type": "consistency",
      "group": [
        "fibers",
        "fibres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0775",
      "type": "consistency",
      "group": [
        "fictionalise",
        "fictionalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0776",
      "type": "consistency",
      "group": [
        "fictionalised",
        "fictionalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0777",
      "type": "consistency",
      "group": [
        "fictionalises",
        "fictionalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0778",
      "type": "consistency",
      "group": [
        "fictionalising",
        "fictionalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0779",
      "type": "consistency",
      "group": [
        "finalise",
        "finalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0780",
      "type": "consistency",
      "group": [
        "finalised",
        "finalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0781",
      "type": "consistency",
      "group": [
        "finalises",
        "finalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0782",
      "type": "consistency",
      "group": [
        "finalising",
        "finalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0783",
      "type": "consistency",
      "group": [
        "flanneled",
        "flannelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0784",
      "type": "consistency",
      "group": [
        "flanneling",
        "flannelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0785",
      "type": "consistency",
      "group": [
        "flavor",
        "flavour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0786",
      "type": "consistency",
      "group": [
        "flavored",
        "flavoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0787",
      "type": "consistency",
      "group": [
        "flavorful",
        "flavourful"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0788",
      "type": "consistency",
      "group": [
        "flavorfuler",
        "flavourfuler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0789",
      "type": "consistency",
      "group": [
        "flavorfulest",
        "flavourfulest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0790",
      "type": "consistency",
      "group": [
        "flavoring",
        "flavouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0791",
      "type": "consistency",
      "group": [
        "flavorings",
        "flavourings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0792",
      "type": "consistency",
      "group": [
        "flavorless",
        "flavourless"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0793",
      "type": "consistency",
      "group": [
        "flavorlesser",
        "flavourlesser"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0794",
      "type": "consistency",
      "group": [
        "flavorlessest",
        "flavourlessest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0795",
      "type": "consistency",
      "group": [
        "flavors",
        "flavours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0796",
      "type": "consistency",
      "group": [
        "flier",
        "flyer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0797",
      "type": "consistency",
      "group": [
        "fliers",
        "flyers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0798",
      "type": "consistency",
      "group": [
        "flautist",
        "flutist"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0799",
      "type": "consistency",
      "group": [
        "flautists",
        "flutists"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0800",
      "type": "consistency",
      "group": [
        "fogeys",
        "fogies"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0801",
      "type": "consistency",
      "group": [
        "fogey",
        "fogy"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0802",
      "type": "consistency",
      "group": [
        "foregather",
        "forgather"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0803",
      "type": "consistency",
      "group": [
        "foregathered",
        "forgathered"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0804",
      "type": "consistency",
      "group": [
        "foregathering",
        "forgathering"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0805",
      "type": "consistency",
      "group": [
        "foregathers",
        "forgathers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0806",
      "type": "consistency",
      "group": [
        "formalisation",
        "formalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0807",
      "type": "consistency",
      "group": [
        "formalisations",
        "formalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0808",
      "type": "consistency",
      "group": [
        "formalise",
        "formalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0809",
      "type": "consistency",
      "group": [
        "formalised",
        "formalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0810",
      "type": "consistency",
      "group": [
        "formalises",
        "formalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0811",
      "type": "consistency",
      "group": [
        "formalising",
        "formalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0812",
      "type": "consistency",
      "group": [
        "formulae",
        "formulas"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0813",
      "type": "consistency",
      "group": [
        "fossilisation",
        "fossilization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0814",
      "type": "consistency",
      "group": [
        "fossilisations",
        "fossilizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0815",
      "type": "consistency",
      "group": [
        "fossilise",
        "fossilize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0816",
      "type": "consistency",
      "group": [
        "fossilised",
        "fossilized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0817",
      "type": "consistency",
      "group": [
        "fossilises",
        "fossilizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0818",
      "type": "consistency",
      "group": [
        "fossilising",
        "fossilizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0819",
      "type": "consistency",
      "group": [
        "fraternisation",
        "fraternization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0820",
      "type": "consistency",
      "group": [
        "fraternisations",
        "fraternizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0821",
      "type": "consistency",
      "group": [
        "fraternise",
        "fraternize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0822",
      "type": "consistency",
      "group": [
        "fraternised",
        "fraternized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0823",
      "type": "consistency",
      "group": [
        "fraternises",
        "fraternizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0824",
      "type": "consistency",
      "group": [
        "fraternising",
        "fraternizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0825",
      "type": "consistency",
      "group": [
        "fueled",
        "fuelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0826",
      "type": "consistency",
      "group": [
        "fueling",
        "fuelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0827",
      "type": "consistency",
      "group": [
        "fulfil",
        "fulfill"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0828",
      "type": "consistency",
      "group": [
        "fulfillment",
        "fulfilment"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0829",
      "type": "consistency",
      "group": [
        "fulfillments",
        "fulfilments"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0830",
      "type": "consistency",
      "group": [
        "fulfills",
        "fulfils"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0831",
      "type": "consistency",
      "group": [
        "funneled",
        "funnelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0832",
      "type": "consistency",
      "group": [
        "funneling",
        "funnelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0833",
      "type": "consistency",
      "group": [
        "furor",
        "furore"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0834",
      "type": "consistency",
      "group": [
        "furores",
        "furors"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0835",
      "type": "consistency",
      "group": [
        "galvanise",
        "galvanize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0836",
      "type": "consistency",
      "group": [
        "galvanised",
        "galvanized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0837",
      "type": "consistency",
      "group": [
        "galvanises",
        "galvanizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0838",
      "type": "consistency",
      "group": [
        "galvanising",
        "galvanizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0839",
      "type": "consistency",
      "group": [
        "gamboled",
        "gambolled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0840",
      "type": "consistency",
      "group": [
        "gamboling",
        "gambolling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0841",
      "type": "consistency",
      "group": [
        "generalisation",
        "generalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0842",
      "type": "consistency",
      "group": [
        "generalisations",
        "generalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0843",
      "type": "consistency",
      "group": [
        "generalise",
        "generalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0844",
      "type": "consistency",
      "group": [
        "generalised",
        "generalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0845",
      "type": "consistency",
      "group": [
        "generalises",
        "generalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0846",
      "type": "consistency",
      "group": [
        "generalising",
        "generalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0847",
      "type": "consistency",
      "group": [
        "gibe",
        "jibe"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0848",
      "type": "consistency",
      "group": [
        "gibed",
        "jibed"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0849",
      "type": "consistency",
      "group": [
        "gibes",
        "jibes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0850",
      "type": "consistency",
      "group": [
        "gibing",
        "jibing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0851",
      "type": "consistency",
      "group": [
        "glamorise",
        "glamorize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0852",
      "type": "consistency",
      "group": [
        "glamorised",
        "glamorized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0853",
      "type": "consistency",
      "group": [
        "glamorises",
        "glamorizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0854",
      "type": "consistency",
      "group": [
        "glamorising",
        "glamorizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0855",
      "type": "consistency",
      "group": [
        "glycerin",
        "glycerine"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0856",
      "type": "consistency",
      "group": [
        "glycerines",
        "glycerins"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0857",
      "type": "consistency",
      "group": [
        "gobbledegook",
        "gobbledygook"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0858",
      "type": "consistency",
      "group": [
        "gobbledegooks",
        "gobbledygooks"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0859",
      "type": "consistency",
      "group": [
        "goiter",
        "goitre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0860",
      "type": "consistency",
      "group": [
        "goiters",
        "goitres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0861",
      "type": "consistency",
      "group": [
        "gonorrhea",
        "gonorrhoea"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0862",
      "type": "consistency",
      "group": [
        "gonorrheas",
        "gonorrhoeas"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0863",
      "type": "consistency",
      "group": [
        "graveled",
        "gravelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0864",
      "type": "consistency",
      "group": [
        "graveling",
        "gravelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0865",
      "type": "consistency",
      "group": [
        "gray",
        "grey"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0866",
      "type": "consistency",
      "group": [
        "grayed",
        "greyed"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0867",
      "type": "consistency",
      "group": [
        "grayer",
        "greyer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0868",
      "type": "consistency",
      "group": [
        "grayest",
        "greyest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0869",
      "type": "consistency",
      "group": [
        "graying",
        "greying"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0870",
      "type": "consistency",
      "group": [
        "grayish",
        "greyish"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0871",
      "type": "consistency",
      "group": [
        "grayness",
        "greyness"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0872",
      "type": "consistency",
      "group": [
        "grays",
        "greys"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0873",
      "type": "consistency",
      "group": [
        "groin",
        "groyne"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0874",
      "type": "consistency",
      "group": [
        "groined",
        "groyned"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0875",
      "type": "consistency",
      "group": [
        "groining",
        "groyning"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0876",
      "type": "consistency",
      "group": [
        "groins",
        "groynes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0877",
      "type": "consistency",
      "group": [
        "groveled",
        "grovelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0878",
      "type": "consistency",
      "group": [
        "groveler",
        "groveller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0879",
      "type": "consistency",
      "group": [
        "grovelers",
        "grovellers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0880",
      "type": "consistency",
      "group": [
        "groveling",
        "grovelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0881",
      "type": "consistency",
      "group": [
        "grueled",
        "gruelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0882",
      "type": "consistency",
      "group": [
        "grueling",
        "gruelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0883",
      "type": "consistency",
      "group": [
        "gruelings",
        "gruellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0884",
      "type": "consistency",
      "group": [
        "gybe",
        "jibe"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0885",
      "type": "consistency",
      "group": [
        "gybed",
        "jibed"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0886",
      "type": "consistency",
      "group": [
        "gybes",
        "jibes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0887",
      "type": "consistency",
      "group": [
        "gybing",
        "jibing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0888",
      "type": "consistency",
      "group": [
        "gynaecological",
        "gynecological"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0889",
      "type": "consistency",
      "group": [
        "gynaecologicaler",
        "gynecologicaler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0890",
      "type": "consistency",
      "group": [
        "gynaecologicalest",
        "gynecologicalest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0891",
      "type": "consistency",
      "group": [
        "gynaecologicals",
        "gynecologicals"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0892",
      "type": "consistency",
      "group": [
        "gynaecologies",
        "gynecologies"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0893",
      "type": "consistency",
      "group": [
        "gynaecologist",
        "gynecologist"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0894",
      "type": "consistency",
      "group": [
        "gynaecologists",
        "gynecologists"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0895",
      "type": "consistency",
      "group": [
        "gynaecology",
        "gynecology"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0896",
      "type": "consistency",
      "group": [
        "harbor",
        "harbour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0897",
      "type": "consistency",
      "group": [
        "harbored",
        "harboured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0898",
      "type": "consistency",
      "group": [
        "harboring",
        "harbouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0899",
      "type": "consistency",
      "group": [
        "harbors",
        "harbours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0900",
      "type": "consistency",
      "group": [
        "harmonisation",
        "harmonization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0901",
      "type": "consistency",
      "group": [
        "harmonisations",
        "harmonizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0902",
      "type": "consistency",
      "group": [
        "harmonise",
        "harmonize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0903",
      "type": "consistency",
      "group": [
        "harmonised",
        "harmonized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0904",
      "type": "consistency",
      "group": [
        "harmonises",
        "harmonizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0905",
      "type": "consistency",
      "group": [
        "harmonising",
        "harmonizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0906",
      "type": "consistency",
      "group": [
        "hellenisation",
        "hellenization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0907",
      "type": "consistency",
      "group": [
        "hellenisations",
        "hellenizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0908",
      "type": "consistency",
      "group": [
        "hellenise",
        "hellenize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0909",
      "type": "consistency",
      "group": [
        "hellenised",
        "hellenized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0910",
      "type": "consistency",
      "group": [
        "hellenises",
        "hellenizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0911",
      "type": "consistency",
      "group": [
        "hellenising",
        "hellenizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0912",
      "type": "consistency",
      "group": [
        "haematologies",
        "hematologies"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0913",
      "type": "consistency",
      "group": [
        "haematologist",
        "hematologist"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0914",
      "type": "consistency",
      "group": [
        "haematologists",
        "hematologists"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0915",
      "type": "consistency",
      "group": [
        "haematology",
        "hematology"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0916",
      "type": "consistency",
      "group": [
        "haemoglobin",
        "hemoglobin"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0917",
      "type": "consistency",
      "group": [
        "haemophilia",
        "hemophilia"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0918",
      "type": "consistency",
      "group": [
        "haemophiliac",
        "hemophiliac"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0919",
      "type": "consistency",
      "group": [
        "haemophiliacs",
        "hemophiliacs"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0920",
      "type": "consistency",
      "group": [
        "haemorrhage",
        "hemorrhage"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0921",
      "type": "consistency",
      "group": [
        "haemorrhaged",
        "hemorrhaged"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0922",
      "type": "consistency",
      "group": [
        "haemorrhages",
        "hemorrhages"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0923",
      "type": "consistency",
      "group": [
        "haemorrhaging",
        "hemorrhaging"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0924",
      "type": "consistency",
      "group": [
        "haemorrhoid",
        "hemorrhoid"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0925",
      "type": "consistency",
      "group": [
        "haemorrhoids",
        "hemorrhoids"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0926",
      "type": "consistency",
      "group": [
        "hippie",
        "hippy"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0927",
      "type": "consistency",
      "group": [
        "homogenisation",
        "homogenization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0928",
      "type": "consistency",
      "group": [
        "homogenisations",
        "homogenizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0929",
      "type": "consistency",
      "group": [
        "homogenise",
        "homogenize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0930",
      "type": "consistency",
      "group": [
        "homogenised",
        "homogenized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0931",
      "type": "consistency",
      "group": [
        "homogenises",
        "homogenizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0932",
      "type": "consistency",
      "group": [
        "homogenising",
        "homogenizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0933",
      "type": "consistency",
      "group": [
        "honor",
        "honour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0934",
      "type": "consistency",
      "group": [
        "honorable",
        "honourable"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0935",
      "type": "consistency",
      "group": [
        "honorabler",
        "honourabler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0936",
      "type": "consistency",
      "group": [
        "honorables",
        "honourables"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0937",
      "type": "consistency",
      "group": [
        "honorablest",
        "honourablest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0938",
      "type": "consistency",
      "group": [
        "honorablier",
        "honourablier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0939",
      "type": "consistency",
      "group": [
        "honorablies",
        "honourablies"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0940",
      "type": "consistency",
      "group": [
        "honorabliest",
        "honourabliest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0941",
      "type": "consistency",
      "group": [
        "honorably",
        "honourably"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0942",
      "type": "consistency",
      "group": [
        "honored",
        "honoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0943",
      "type": "consistency",
      "group": [
        "honoring",
        "honouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0944",
      "type": "consistency",
      "group": [
        "honors",
        "honours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0945",
      "type": "consistency",
      "group": [
        "hospitalisation",
        "hospitalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0946",
      "type": "consistency",
      "group": [
        "hospitalisations",
        "hospitalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0947",
      "type": "consistency",
      "group": [
        "hospitalise",
        "hospitalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0948",
      "type": "consistency",
      "group": [
        "hospitalised",
        "hospitalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0949",
      "type": "consistency",
      "group": [
        "hospitalises",
        "hospitalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0950",
      "type": "consistency",
      "group": [
        "hospitalising",
        "hospitalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0951",
      "type": "consistency",
      "group": [
        "humanisation",
        "humanization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0952",
      "type": "consistency",
      "group": [
        "humanisations",
        "humanizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0953",
      "type": "consistency",
      "group": [
        "humanise",
        "humanize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0954",
      "type": "consistency",
      "group": [
        "humanised",
        "humanized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0955",
      "type": "consistency",
      "group": [
        "humaniser",
        "humanizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0956",
      "type": "consistency",
      "group": [
        "humanisers",
        "humanizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0957",
      "type": "consistency",
      "group": [
        "humanises",
        "humanizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0958",
      "type": "consistency",
      "group": [
        "humanising",
        "humanizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0959",
      "type": "consistency",
      "group": [
        "humor",
        "humour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0960",
      "type": "consistency",
      "group": [
        "humored",
        "humoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0961",
      "type": "consistency",
      "group": [
        "humoring",
        "humouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0962",
      "type": "consistency",
      "group": [
        "humorless",
        "humourless"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0963",
      "type": "consistency",
      "group": [
        "humorlesser",
        "humourlesser"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0964",
      "type": "consistency",
      "group": [
        "humorlessest",
        "humourlessest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0965",
      "type": "consistency",
      "group": [
        "humorlessness",
        "humourlessness"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0966",
      "type": "consistency",
      "group": [
        "humorlessnesses",
        "humourlessnesses"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0967",
      "type": "consistency",
      "group": [
        "humors",
        "humours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0968",
      "type": "consistency",
      "group": [
        "hybridise",
        "hybridize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0969",
      "type": "consistency",
      "group": [
        "hybridised",
        "hybridized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0970",
      "type": "consistency",
      "group": [
        "hybridises",
        "hybridizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0971",
      "type": "consistency",
      "group": [
        "hybridising",
        "hybridizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0972",
      "type": "consistency",
      "group": [
        "hypnotise",
        "hypnotize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0973",
      "type": "consistency",
      "group": [
        "hypnotised",
        "hypnotized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0974",
      "type": "consistency",
      "group": [
        "hypnotises",
        "hypnotizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0975",
      "type": "consistency",
      "group": [
        "hypnotising",
        "hypnotizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0976",
      "type": "consistency",
      "group": [
        "hypothesise",
        "hypothesize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0977",
      "type": "consistency",
      "group": [
        "hypothesised",
        "hypothesized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0978",
      "type": "consistency",
      "group": [
        "hypothesises",
        "hypothesizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0979",
      "type": "consistency",
      "group": [
        "hypothesising",
        "hypothesizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0980",
      "type": "consistency",
      "group": [
        "idealisation",
        "idealization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0981",
      "type": "consistency",
      "group": [
        "idealisations",
        "idealizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0982",
      "type": "consistency",
      "group": [
        "idealise",
        "idealize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0983",
      "type": "consistency",
      "group": [
        "idealised",
        "idealized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0984",
      "type": "consistency",
      "group": [
        "idealises",
        "idealizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0985",
      "type": "consistency",
      "group": [
        "idealising",
        "idealizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0986",
      "type": "consistency",
      "group": [
        "idolise",
        "idolize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0987",
      "type": "consistency",
      "group": [
        "idolised",
        "idolized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0988",
      "type": "consistency",
      "group": [
        "idolises",
        "idolizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0989",
      "type": "consistency",
      "group": [
        "idolising",
        "idolizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0990",
      "type": "consistency",
      "group": [
        "immobilisation",
        "immobilization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0991",
      "type": "consistency",
      "group": [
        "immobilisations",
        "immobilizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0992",
      "type": "consistency",
      "group": [
        "immobilise",
        "immobilize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0993",
      "type": "consistency",
      "group": [
        "immobilised",
        "immobilized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0994",
      "type": "consistency",
      "group": [
        "immobilises",
        "immobilizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0995",
      "type": "consistency",
      "group": [
        "immobilising",
        "immobilizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0996",
      "type": "consistency",
      "group": [
        "immortalise",
        "immortalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0997",
      "type": "consistency",
      "group": [
        "immortalised",
        "immortalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0998",
      "type": "consistency",
      "group": [
        "immortalises",
        "immortalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-0999",
      "type": "consistency",
      "group": [
        "immortalising",
        "immortalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1000",
      "type": "consistency",
      "group": [
        "immunisation",
        "immunization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1001",
      "type": "consistency",
      "group": [
        "immunisations",
        "immunizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1002",
      "type": "consistency",
      "group": [
        "immunise",
        "immunize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1003",
      "type": "consistency",
      "group": [
        "immunised",
        "immunized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1004",
      "type": "consistency",
      "group": [
        "immunises",
        "immunizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1005",
      "type": "consistency",
      "group": [
        "immunising",
        "immunizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1006",
      "type": "consistency",
      "group": [
        "impaneled",
        "impanelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1007",
      "type": "consistency",
      "group": [
        "impaneling",
        "impanelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1008",
      "type": "consistency",
      "group": [
        "imperiled",
        "imperilled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1009",
      "type": "consistency",
      "group": [
        "imperiling",
        "imperilling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1010",
      "type": "consistency",
      "group": [
        "individualise",
        "individualize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1011",
      "type": "consistency",
      "group": [
        "individualised",
        "individualized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1012",
      "type": "consistency",
      "group": [
        "individualises",
        "individualizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1013",
      "type": "consistency",
      "group": [
        "individualising",
        "individualizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1014",
      "type": "consistency",
      "group": [
        "industrialisation",
        "industrialization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1015",
      "type": "consistency",
      "group": [
        "industrialisations",
        "industrializations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1016",
      "type": "consistency",
      "group": [
        "industrialise",
        "industrialize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1017",
      "type": "consistency",
      "group": [
        "industrialised",
        "industrialized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1018",
      "type": "consistency",
      "group": [
        "industrialises",
        "industrializes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1019",
      "type": "consistency",
      "group": [
        "industrialising",
        "industrializing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1020",
      "type": "consistency",
      "group": [
        "initialed",
        "initialled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1021",
      "type": "consistency",
      "group": [
        "initialing",
        "initialling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1022",
      "type": "consistency",
      "group": [
        "initialisation",
        "initialization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1023",
      "type": "consistency",
      "group": [
        "initialisations",
        "initializations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1024",
      "type": "consistency",
      "group": [
        "initialise",
        "initialize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1025",
      "type": "consistency",
      "group": [
        "initialised",
        "initialized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1026",
      "type": "consistency",
      "group": [
        "initialises",
        "initializes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1027",
      "type": "consistency",
      "group": [
        "initialising",
        "initializing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1028",
      "type": "consistency",
      "group": [
        "installment",
        "instalment"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1029",
      "type": "consistency",
      "group": [
        "installments",
        "instalments"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1030",
      "type": "consistency",
      "group": [
        "instil",
        "instill"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1031",
      "type": "consistency",
      "group": [
        "instills",
        "instils"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1032",
      "type": "consistency",
      "group": [
        "institutionalise",
        "institutionalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1033",
      "type": "consistency",
      "group": [
        "institutionalised",
        "institutionalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1034",
      "type": "consistency",
      "group": [
        "institutionalises",
        "institutionalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1035",
      "type": "consistency",
      "group": [
        "institutionalising",
        "institutionalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1036",
      "type": "consistency",
      "group": [
        "intellectualise",
        "intellectualize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1037",
      "type": "consistency",
      "group": [
        "intellectualised",
        "intellectualized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1038",
      "type": "consistency",
      "group": [
        "intellectualises",
        "intellectualizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1039",
      "type": "consistency",
      "group": [
        "intellectualising",
        "intellectualizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1040",
      "type": "consistency",
      "group": [
        "internalise",
        "internalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1041",
      "type": "consistency",
      "group": [
        "internalised",
        "internalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1042",
      "type": "consistency",
      "group": [
        "internalises",
        "internalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1043",
      "type": "consistency",
      "group": [
        "internalising",
        "internalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1044",
      "type": "consistency",
      "group": [
        "internationalise",
        "internationalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1045",
      "type": "consistency",
      "group": [
        "internationalised",
        "internationalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1046",
      "type": "consistency",
      "group": [
        "internationalises",
        "internationalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1047",
      "type": "consistency",
      "group": [
        "internationalising",
        "internationalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1048",
      "type": "consistency",
      "group": [
        "iodise",
        "iodize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1049",
      "type": "consistency",
      "group": [
        "iodised",
        "iodized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1050",
      "type": "consistency",
      "group": [
        "iodises",
        "iodizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1051",
      "type": "consistency",
      "group": [
        "iodising",
        "iodizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1052",
      "type": "consistency",
      "group": [
        "ionisation",
        "ionization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1053",
      "type": "consistency",
      "group": [
        "ionisations",
        "ionizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1054",
      "type": "consistency",
      "group": [
        "ionise",
        "ionize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1055",
      "type": "consistency",
      "group": [
        "ionised",
        "ionized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1056",
      "type": "consistency",
      "group": [
        "ionises",
        "ionizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1057",
      "type": "consistency",
      "group": [
        "ionising",
        "ionizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1058",
      "type": "consistency",
      "group": [
        "ionisings",
        "ionizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1059",
      "type": "consistency",
      "group": [
        "italicise",
        "italicize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1060",
      "type": "consistency",
      "group": [
        "italicised",
        "italicized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1061",
      "type": "consistency",
      "group": [
        "italicises",
        "italicizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1062",
      "type": "consistency",
      "group": [
        "italicising",
        "italicizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1063",
      "type": "consistency",
      "group": [
        "itemisation",
        "itemization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1064",
      "type": "consistency",
      "group": [
        "itemisations",
        "itemizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1065",
      "type": "consistency",
      "group": [
        "itemise",
        "itemize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1066",
      "type": "consistency",
      "group": [
        "itemised",
        "itemized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1067",
      "type": "consistency",
      "group": [
        "itemises",
        "itemizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1068",
      "type": "consistency",
      "group": [
        "itemising",
        "itemizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1069",
      "type": "consistency",
      "group": [
        "jeopardise",
        "jeopardize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1070",
      "type": "consistency",
      "group": [
        "jeopardised",
        "jeopardized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1071",
      "type": "consistency",
      "group": [
        "jeopardises",
        "jeopardizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1072",
      "type": "consistency",
      "group": [
        "jeopardising",
        "jeopardizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1073",
      "type": "consistency",
      "group": [
        "jeweled",
        "jewelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1074",
      "type": "consistency",
      "group": [
        "jeweler",
        "jeweller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1075",
      "type": "consistency",
      "group": [
        "jewelers",
        "jewellers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1076",
      "type": "consistency",
      "group": [
        "jeweling",
        "jewelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1077",
      "type": "consistency",
      "group": [
        "jewellery",
        "jewelry"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1078",
      "type": "consistency",
      "group": [
        "judgement",
        "judgment"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1079",
      "type": "consistency",
      "group": [
        "judgemental",
        "judgmental"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1080",
      "type": "consistency",
      "group": [
        "judgementaler",
        "judgmentaler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1081",
      "type": "consistency",
      "group": [
        "judgementalest",
        "judgmentalest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1082",
      "type": "consistency",
      "group": [
        "judgements",
        "judgments"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1083",
      "type": "consistency",
      "group": [
        "kenneled",
        "kennelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1084",
      "type": "consistency",
      "group": [
        "kenneling",
        "kennelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1085",
      "type": "consistency",
      "group": [
        "kilometer",
        "kilometre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1086",
      "type": "consistency",
      "group": [
        "kilometers",
        "kilometres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1087",
      "type": "consistency",
      "group": [
        "kindergartener",
        "kindergartner"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1088",
      "type": "consistency",
      "group": [
        "kindergarteners",
        "kindergartners"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1089",
      "type": "consistency",
      "group": [
        "labeled",
        "labelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1090",
      "type": "consistency",
      "group": [
        "labeling",
        "labelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1091",
      "type": "consistency",
      "group": [
        "labor",
        "labour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1092",
      "type": "consistency",
      "group": [
        "labored",
        "laboured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1093",
      "type": "consistency",
      "group": [
        "laborer",
        "labourer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1094",
      "type": "consistency",
      "group": [
        "laborers",
        "labourers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1095",
      "type": "consistency",
      "group": [
        "laboring",
        "labouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1096",
      "type": "consistency",
      "group": [
        "laborings",
        "labourings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1097",
      "type": "consistency",
      "group": [
        "labors",
        "labours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1098",
      "type": "consistency",
      "group": [
        "lackluster",
        "lacklustre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1099",
      "type": "consistency",
      "group": [
        "lacklusters",
        "lacklustres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1100",
      "type": "consistency",
      "group": [
        "lacklusterrer",
        "lacklustrer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1101",
      "type": "consistency",
      "group": [
        "lacklusterrest",
        "lacklustrest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1102",
      "type": "consistency",
      "group": [
        "lasagna",
        "lasagne"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1103",
      "type": "consistency",
      "group": [
        "lasagnas",
        "lasagnes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1104",
      "type": "consistency",
      "group": [
        "legalisation",
        "legalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1105",
      "type": "consistency",
      "group": [
        "legalisations",
        "legalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1106",
      "type": "consistency",
      "group": [
        "legalise",
        "legalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1107",
      "type": "consistency",
      "group": [
        "legalised",
        "legalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1108",
      "type": "consistency",
      "group": [
        "legalises",
        "legalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1109",
      "type": "consistency",
      "group": [
        "legalising",
        "legalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1110",
      "type": "consistency",
      "group": [
        "legitimise",
        "legitimize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1111",
      "type": "consistency",
      "group": [
        "legitimised",
        "legitimized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1112",
      "type": "consistency",
      "group": [
        "legitimises",
        "legitimizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1113",
      "type": "consistency",
      "group": [
        "legitimising",
        "legitimizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1114",
      "type": "consistency",
      "group": [
        "leukaemia",
        "leukemia"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1115",
      "type": "consistency",
      "group": [
        "leukaemias",
        "leukemias"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1116",
      "type": "consistency",
      "group": [
        "leveled",
        "levelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1117",
      "type": "consistency",
      "group": [
        "leveler",
        "leveller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1118",
      "type": "consistency",
      "group": [
        "levelers",
        "levellers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1119",
      "type": "consistency",
      "group": [
        "levelest",
        "levellest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1120",
      "type": "consistency",
      "group": [
        "leveling",
        "levelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1121",
      "type": "consistency",
      "group": [
        "libeled",
        "libelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1122",
      "type": "consistency",
      "group": [
        "libeler",
        "libeller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1123",
      "type": "consistency",
      "group": [
        "libelers",
        "libellers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1124",
      "type": "consistency",
      "group": [
        "libeling",
        "libelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1125",
      "type": "consistency",
      "group": [
        "libellous",
        "libelous"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1126",
      "type": "consistency",
      "group": [
        "libellouser",
        "libelouser"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1127",
      "type": "consistency",
      "group": [
        "libellousest",
        "libelousest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1128",
      "type": "consistency",
      "group": [
        "liberalisation",
        "liberalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1129",
      "type": "consistency",
      "group": [
        "liberalisations",
        "liberalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1130",
      "type": "consistency",
      "group": [
        "liberalise",
        "liberalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1131",
      "type": "consistency",
      "group": [
        "liberalised",
        "liberalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1132",
      "type": "consistency",
      "group": [
        "liberalises",
        "liberalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1133",
      "type": "consistency",
      "group": [
        "liberalising",
        "liberalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1134",
      "type": "consistency",
      "group": [
        "licence",
        "license"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1135",
      "type": "consistency",
      "group": [
        "licences",
        "licenses"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1136",
      "type": "consistency",
      "group": [
        "licorice",
        "liquorice"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1137",
      "type": "consistency",
      "group": [
        "likable",
        "likeable"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1138",
      "type": "consistency",
      "group": [
        "likableness",
        "likeableness"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1139",
      "type": "consistency",
      "group": [
        "likablenesses",
        "likeablenesses"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1140",
      "type": "consistency",
      "group": [
        "lionise",
        "lionize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1141",
      "type": "consistency",
      "group": [
        "lionised",
        "lionized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1142",
      "type": "consistency",
      "group": [
        "lionises",
        "lionizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1143",
      "type": "consistency",
      "group": [
        "lionising",
        "lionizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1144",
      "type": "consistency",
      "group": [
        "liquidise",
        "liquidize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1145",
      "type": "consistency",
      "group": [
        "liquidised",
        "liquidized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1146",
      "type": "consistency",
      "group": [
        "liquidises",
        "liquidizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1147",
      "type": "consistency",
      "group": [
        "liquidising",
        "liquidizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1148",
      "type": "consistency",
      "group": [
        "lissom",
        "lissome"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1149",
      "type": "consistency",
      "group": [
        "liter",
        "litre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1150",
      "type": "consistency",
      "group": [
        "liters",
        "litres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1151",
      "type": "consistency",
      "group": [
        "livable",
        "liveable"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1152",
      "type": "consistency",
      "group": [
        "localisation",
        "localization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1153",
      "type": "consistency",
      "group": [
        "localisations",
        "localizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1154",
      "type": "consistency",
      "group": [
        "localise",
        "localize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1155",
      "type": "consistency",
      "group": [
        "localised",
        "localized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1156",
      "type": "consistency",
      "group": [
        "localises",
        "localizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1157",
      "type": "consistency",
      "group": [
        "localising",
        "localizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1158",
      "type": "consistency",
      "group": [
        "louver",
        "louvre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1159",
      "type": "consistency",
      "group": [
        "louvers",
        "louvres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1160",
      "type": "consistency",
      "group": [
        "louvered",
        "louvred"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1161",
      "type": "consistency",
      "group": [
        "lupin",
        "lupine"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1162",
      "type": "consistency",
      "group": [
        "lupines",
        "lupins"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1163",
      "type": "consistency",
      "group": [
        "luster",
        "lustre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1164",
      "type": "consistency",
      "group": [
        "lusters",
        "lustres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1165",
      "type": "consistency",
      "group": [
        "lustered",
        "lustred"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1166",
      "type": "consistency",
      "group": [
        "lustering",
        "lustring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1167",
      "type": "consistency",
      "group": [
        "magnetisation",
        "magnetization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1168",
      "type": "consistency",
      "group": [
        "magnetisations",
        "magnetizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1169",
      "type": "consistency",
      "group": [
        "magnetise",
        "magnetize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1170",
      "type": "consistency",
      "group": [
        "magnetised",
        "magnetized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1171",
      "type": "consistency",
      "group": [
        "magnetises",
        "magnetizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1172",
      "type": "consistency",
      "group": [
        "magnetising",
        "magnetizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1173",
      "type": "consistency",
      "group": [
        "maneuver",
        "manoeuvre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1174",
      "type": "consistency",
      "group": [
        "maneuverabilities",
        "manoeuvrabilities"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1175",
      "type": "consistency",
      "group": [
        "maneuverability",
        "manoeuvrability"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1176",
      "type": "consistency",
      "group": [
        "maneuverable",
        "manoeuvrable"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1177",
      "type": "consistency",
      "group": [
        "maneuverabler",
        "manoeuvrabler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1178",
      "type": "consistency",
      "group": [
        "maneuverablest",
        "manoeuvrablest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1179",
      "type": "consistency",
      "group": [
        "maneuvered",
        "manoeuvred"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1180",
      "type": "consistency",
      "group": [
        "maneuvering",
        "manoeuvring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1181",
      "type": "consistency",
      "group": [
        "maneuverings",
        "manoeuvrings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1182",
      "type": "consistency",
      "group": [
        "maneuvers",
        "manoeuvres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1183",
      "type": "consistency",
      "group": [
        "marshaled",
        "marshalled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1184",
      "type": "consistency",
      "group": [
        "marshaling",
        "marshalling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1185",
      "type": "consistency",
      "group": [
        "marveled",
        "marvelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1186",
      "type": "consistency",
      "group": [
        "marveling",
        "marvelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1187",
      "type": "consistency",
      "group": [
        "marvellous",
        "marvelous"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1188",
      "type": "consistency",
      "group": [
        "marvellouser",
        "marvelouser"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1189",
      "type": "consistency",
      "group": [
        "marvellousest",
        "marvelousest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1190",
      "type": "consistency",
      "group": [
        "marvellouslier",
        "marvelouslier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1191",
      "type": "consistency",
      "group": [
        "marvellousliest",
        "marvelousliest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1192",
      "type": "consistency",
      "group": [
        "marvellously",
        "marvelously"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1193",
      "type": "consistency",
      "group": [
        "mat",
        "matt",
        "matte"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1194",
      "type": "consistency",
      "group": [
        "materialisation",
        "materialization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1195",
      "type": "consistency",
      "group": [
        "materialisations",
        "materializations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1196",
      "type": "consistency",
      "group": [
        "materialise",
        "materialize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1197",
      "type": "consistency",
      "group": [
        "materialised",
        "materialized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1198",
      "type": "consistency",
      "group": [
        "materialises",
        "materializes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1199",
      "type": "consistency",
      "group": [
        "materialising",
        "materializing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1200",
      "type": "consistency",
      "group": [
        "math",
        "maths"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1201",
      "type": "consistency",
      "group": [
        "mats",
        "mattes",
        "matts"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1202",
      "type": "consistency",
      "group": [
        "matt",
        "matte"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1203",
      "type": "consistency",
      "group": [
        "maximisation",
        "maximization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1204",
      "type": "consistency",
      "group": [
        "maximisations",
        "maximizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1205",
      "type": "consistency",
      "group": [
        "maximise",
        "maximize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1206",
      "type": "consistency",
      "group": [
        "maximised",
        "maximized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1207",
      "type": "consistency",
      "group": [
        "maximises",
        "maximizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1208",
      "type": "consistency",
      "group": [
        "maximising",
        "maximizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1209",
      "type": "consistency",
      "group": [
        "meager",
        "meagre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1210",
      "type": "consistency",
      "group": [
        "meagerly",
        "meagrely"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1211",
      "type": "consistency",
      "group": [
        "meagerness",
        "meagreness"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1212",
      "type": "consistency",
      "group": [
        "meagernesses",
        "meagrenesses"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1213",
      "type": "consistency",
      "group": [
        "meagerrer",
        "meagrer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1214",
      "type": "consistency",
      "group": [
        "meagerrest",
        "meagrest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1215",
      "type": "consistency",
      "group": [
        "mechanisation",
        "mechanization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1216",
      "type": "consistency",
      "group": [
        "mechanisations",
        "mechanizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1217",
      "type": "consistency",
      "group": [
        "mechanise",
        "mechanize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1218",
      "type": "consistency",
      "group": [
        "mechanised",
        "mechanized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1219",
      "type": "consistency",
      "group": [
        "mechanises",
        "mechanizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1220",
      "type": "consistency",
      "group": [
        "mechanising",
        "mechanizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1221",
      "type": "consistency",
      "group": [
        "medalist",
        "medallist"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1222",
      "type": "consistency",
      "group": [
        "medalists",
        "medallists"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1223",
      "type": "consistency",
      "group": [
        "memorialise",
        "memorialize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1224",
      "type": "consistency",
      "group": [
        "memorialised",
        "memorialized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1225",
      "type": "consistency",
      "group": [
        "memorialises",
        "memorializes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1226",
      "type": "consistency",
      "group": [
        "memorialising",
        "memorializing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1227",
      "type": "consistency",
      "group": [
        "memorisation",
        "memorization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1228",
      "type": "consistency",
      "group": [
        "memorisations",
        "memorizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1229",
      "type": "consistency",
      "group": [
        "memorise",
        "memorize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1230",
      "type": "consistency",
      "group": [
        "memorised",
        "memorized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1231",
      "type": "consistency",
      "group": [
        "memorises",
        "memorizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1232",
      "type": "consistency",
      "group": [
        "memorising",
        "memorizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1233",
      "type": "consistency",
      "group": [
        "meow",
        "miaow"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1234",
      "type": "consistency",
      "group": [
        "meowed",
        "miaowed"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1235",
      "type": "consistency",
      "group": [
        "meowing",
        "miaowing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1236",
      "type": "consistency",
      "group": [
        "meows",
        "miaows"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1237",
      "type": "consistency",
      "group": [
        "mercerise",
        "mercerize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1238",
      "type": "consistency",
      "group": [
        "mercerised",
        "mercerized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1239",
      "type": "consistency",
      "group": [
        "mercerises",
        "mercerizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1240",
      "type": "consistency",
      "group": [
        "mercerising",
        "mercerizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1241",
      "type": "consistency",
      "group": [
        "mesmerise",
        "mesmerize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1242",
      "type": "consistency",
      "group": [
        "mesmerised",
        "mesmerized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1243",
      "type": "consistency",
      "group": [
        "mesmerises",
        "mesmerizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1244",
      "type": "consistency",
      "group": [
        "mesmerising",
        "mesmerizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1245",
      "type": "consistency",
      "group": [
        "metabolise",
        "metabolize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1246",
      "type": "consistency",
      "group": [
        "metabolised",
        "metabolized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1247",
      "type": "consistency",
      "group": [
        "metabolises",
        "metabolizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1248",
      "type": "consistency",
      "group": [
        "metabolising",
        "metabolizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1249",
      "type": "consistency",
      "group": [
        "metastasise",
        "metastasize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1250",
      "type": "consistency",
      "group": [
        "metastasised",
        "metastasized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1251",
      "type": "consistency",
      "group": [
        "metastasises",
        "metastasizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1252",
      "type": "consistency",
      "group": [
        "metastasising",
        "metastasizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1253",
      "type": "consistency",
      "group": [
        "meter",
        "metre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1254",
      "type": "consistency",
      "group": [
        "meters",
        "metres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1255",
      "type": "consistency",
      "group": [
        "micrometer",
        "micrometre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1256",
      "type": "consistency",
      "group": [
        "micrometers",
        "micrometres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1257",
      "type": "consistency",
      "group": [
        "militarisation",
        "militarization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1258",
      "type": "consistency",
      "group": [
        "militarisations",
        "militarizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1259",
      "type": "consistency",
      "group": [
        "militarise",
        "militarize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1260",
      "type": "consistency",
      "group": [
        "militarised",
        "militarized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1261",
      "type": "consistency",
      "group": [
        "militarises",
        "militarizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1262",
      "type": "consistency",
      "group": [
        "militarising",
        "militarizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1263",
      "type": "consistency",
      "group": [
        "milliliter",
        "millilitre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1264",
      "type": "consistency",
      "group": [
        "milliliters",
        "millilitres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1265",
      "type": "consistency",
      "group": [
        "millimeter",
        "millimetre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1266",
      "type": "consistency",
      "group": [
        "millimeters",
        "millimetres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1267",
      "type": "consistency",
      "group": [
        "miniaturisation",
        "miniaturization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1268",
      "type": "consistency",
      "group": [
        "miniaturisations",
        "miniaturizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1269",
      "type": "consistency",
      "group": [
        "miniaturise",
        "miniaturize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1270",
      "type": "consistency",
      "group": [
        "miniaturised",
        "miniaturized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1271",
      "type": "consistency",
      "group": [
        "miniaturises",
        "miniaturizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1272",
      "type": "consistency",
      "group": [
        "miniaturising",
        "miniaturizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1273",
      "type": "consistency",
      "group": [
        "minimisation",
        "minimization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1274",
      "type": "consistency",
      "group": [
        "minimisations",
        "minimizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1275",
      "type": "consistency",
      "group": [
        "minimise",
        "minimize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1276",
      "type": "consistency",
      "group": [
        "minimised",
        "minimized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1277",
      "type": "consistency",
      "group": [
        "minimises",
        "minimizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1278",
      "type": "consistency",
      "group": [
        "minimising",
        "minimizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1279",
      "type": "consistency",
      "group": [
        "misbehavior",
        "misbehaviour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1280",
      "type": "consistency",
      "group": [
        "misbehaviors",
        "misbehaviours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1281",
      "type": "consistency",
      "group": [
        "misdemeanor",
        "misdemeanour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1282",
      "type": "consistency",
      "group": [
        "misdemeanors",
        "misdemeanours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1283",
      "type": "consistency",
      "group": [
        "misjudgement",
        "misjudgment"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1284",
      "type": "consistency",
      "group": [
        "misjudgements",
        "misjudgments"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1285",
      "type": "consistency",
      "group": [
        "miter",
        "mitre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1286",
      "type": "consistency",
      "group": [
        "miters",
        "mitres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1287",
      "type": "consistency",
      "group": [
        "mitered",
        "mitred"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1288",
      "type": "consistency",
      "group": [
        "mitering",
        "mitring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1289",
      "type": "consistency",
      "group": [
        "mobilisation",
        "mobilization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1290",
      "type": "consistency",
      "group": [
        "mobilisations",
        "mobilizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1291",
      "type": "consistency",
      "group": [
        "mobilise",
        "mobilize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1292",
      "type": "consistency",
      "group": [
        "mobilised",
        "mobilized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1293",
      "type": "consistency",
      "group": [
        "mobilises",
        "mobilizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1294",
      "type": "consistency",
      "group": [
        "mobilising",
        "mobilizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1295",
      "type": "consistency",
      "group": [
        "modeled",
        "modelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1296",
      "type": "consistency",
      "group": [
        "modeler",
        "modeller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1297",
      "type": "consistency",
      "group": [
        "modelers",
        "modellers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1298",
      "type": "consistency",
      "group": [
        "modeling",
        "modelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1299",
      "type": "consistency",
      "group": [
        "modelings",
        "modellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1300",
      "type": "consistency",
      "group": [
        "modernisation",
        "modernization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1301",
      "type": "consistency",
      "group": [
        "modernisations",
        "modernizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1302",
      "type": "consistency",
      "group": [
        "modernise",
        "modernize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1303",
      "type": "consistency",
      "group": [
        "modernised",
        "modernized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1304",
      "type": "consistency",
      "group": [
        "modernises",
        "modernizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1305",
      "type": "consistency",
      "group": [
        "modernising",
        "modernizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1306",
      "type": "consistency",
      "group": [
        "moisturise",
        "moisturize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1307",
      "type": "consistency",
      "group": [
        "moisturised",
        "moisturized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1308",
      "type": "consistency",
      "group": [
        "moisturiser",
        "moisturizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1309",
      "type": "consistency",
      "group": [
        "moisturisers",
        "moisturizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1310",
      "type": "consistency",
      "group": [
        "moisturises",
        "moisturizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1311",
      "type": "consistency",
      "group": [
        "moisturising",
        "moisturizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1312",
      "type": "consistency",
      "group": [
        "mold",
        "mould"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1313",
      "type": "consistency",
      "group": [
        "molded",
        "moulded"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1314",
      "type": "consistency",
      "group": [
        "molder",
        "moulder"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1315",
      "type": "consistency",
      "group": [
        "moldered",
        "mouldered"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1316",
      "type": "consistency",
      "group": [
        "moldering",
        "mouldering"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1317",
      "type": "consistency",
      "group": [
        "molders",
        "moulders"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1318",
      "type": "consistency",
      "group": [
        "moldier",
        "mouldier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1319",
      "type": "consistency",
      "group": [
        "moldiest",
        "mouldiest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1320",
      "type": "consistency",
      "group": [
        "molding",
        "moulding"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1321",
      "type": "consistency",
      "group": [
        "moldings",
        "mouldings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1322",
      "type": "consistency",
      "group": [
        "molds",
        "moulds"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1323",
      "type": "consistency",
      "group": [
        "moldy",
        "mouldy"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1324",
      "type": "consistency",
      "group": [
        "mollusc",
        "mollusk"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1325",
      "type": "consistency",
      "group": [
        "molluscs",
        "mollusks"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1326",
      "type": "consistency",
      "group": [
        "molt",
        "moult"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1327",
      "type": "consistency",
      "group": [
        "molted",
        "moulted"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1328",
      "type": "consistency",
      "group": [
        "molting",
        "moulting"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1329",
      "type": "consistency",
      "group": [
        "molts",
        "moults"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1330",
      "type": "consistency",
      "group": [
        "mom",
        "mum"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1331",
      "type": "consistency",
      "group": [
        "moms",
        "mums"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1332",
      "type": "consistency",
      "group": [
        "monopolisation",
        "monopolization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1333",
      "type": "consistency",
      "group": [
        "monopolisations",
        "monopolizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1334",
      "type": "consistency",
      "group": [
        "monopolise",
        "monopolize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1335",
      "type": "consistency",
      "group": [
        "monopolised",
        "monopolized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1336",
      "type": "consistency",
      "group": [
        "monopolises",
        "monopolizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1337",
      "type": "consistency",
      "group": [
        "monopolising",
        "monopolizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1338",
      "type": "consistency",
      "group": [
        "moralise",
        "moralize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1339",
      "type": "consistency",
      "group": [
        "moralised",
        "moralized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1340",
      "type": "consistency",
      "group": [
        "moralises",
        "moralizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1341",
      "type": "consistency",
      "group": [
        "moralising",
        "moralizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1342",
      "type": "consistency",
      "group": [
        "motorise",
        "motorize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1343",
      "type": "consistency",
      "group": [
        "motorised",
        "motorized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1344",
      "type": "consistency",
      "group": [
        "motorises",
        "motorizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1345",
      "type": "consistency",
      "group": [
        "motorising",
        "motorizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1346",
      "type": "consistency",
      "group": [
        "multicolored",
        "multicoloured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1347",
      "type": "consistency",
      "group": [
        "multicoloredder",
        "multicolouredder"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1348",
      "type": "consistency",
      "group": [
        "multicoloreddest",
        "multicoloureddest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1349",
      "type": "consistency",
      "group": [
        "moustache",
        "mustache"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1350",
      "type": "consistency",
      "group": [
        "moustaches",
        "mustaches"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1351",
      "type": "consistency",
      "group": [
        "myna",
        "mynah"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1352",
      "type": "consistency",
      "group": [
        "mynahes",
        "mynas"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1353",
      "type": "consistency",
      "group": [
        "nasalise",
        "nasalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1354",
      "type": "consistency",
      "group": [
        "nasalised",
        "nasalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1355",
      "type": "consistency",
      "group": [
        "nasalises",
        "nasalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1356",
      "type": "consistency",
      "group": [
        "nasalising",
        "nasalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1357",
      "type": "consistency",
      "group": [
        "nationalisation",
        "nationalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1358",
      "type": "consistency",
      "group": [
        "nationalisations",
        "nationalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1359",
      "type": "consistency",
      "group": [
        "nationalise",
        "nationalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1360",
      "type": "consistency",
      "group": [
        "nationalised",
        "nationalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1361",
      "type": "consistency",
      "group": [
        "nationalises",
        "nationalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1362",
      "type": "consistency",
      "group": [
        "nationalising",
        "nationalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1363",
      "type": "consistency",
      "group": [
        "naturalisation",
        "naturalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1364",
      "type": "consistency",
      "group": [
        "naturalisations",
        "naturalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1365",
      "type": "consistency",
      "group": [
        "naturalise",
        "naturalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1366",
      "type": "consistency",
      "group": [
        "naturalised",
        "naturalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1367",
      "type": "consistency",
      "group": [
        "naturalises",
        "naturalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1368",
      "type": "consistency",
      "group": [
        "naturalising",
        "naturalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1369",
      "type": "consistency",
      "group": [
        "naught",
        "nought"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1370",
      "type": "consistency",
      "group": [
        "naughts",
        "noughts"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1371",
      "type": "consistency",
      "group": [
        "neighbor",
        "neighbour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1372",
      "type": "consistency",
      "group": [
        "neighbored",
        "neighboured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1373",
      "type": "consistency",
      "group": [
        "neighborhood",
        "neighbourhood"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1374",
      "type": "consistency",
      "group": [
        "neighborhoods",
        "neighbourhoods"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1375",
      "type": "consistency",
      "group": [
        "neighboring",
        "neighbouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1376",
      "type": "consistency",
      "group": [
        "neighborings",
        "neighbourings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1377",
      "type": "consistency",
      "group": [
        "neighborlier",
        "neighbourlier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1378",
      "type": "consistency",
      "group": [
        "neighborliest",
        "neighbourliest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1379",
      "type": "consistency",
      "group": [
        "neighborliness",
        "neighbourliness"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1380",
      "type": "consistency",
      "group": [
        "neighborlinesses",
        "neighbourlinesses"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1381",
      "type": "consistency",
      "group": [
        "neighborly",
        "neighbourly"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1382",
      "type": "consistency",
      "group": [
        "neighbors",
        "neighbours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1383",
      "type": "consistency",
      "group": [
        "neutralisation",
        "neutralization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1384",
      "type": "consistency",
      "group": [
        "neutralisations",
        "neutralizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1385",
      "type": "consistency",
      "group": [
        "neutralise",
        "neutralize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1386",
      "type": "consistency",
      "group": [
        "neutralised",
        "neutralized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1387",
      "type": "consistency",
      "group": [
        "neutraliser",
        "neutralizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1388",
      "type": "consistency",
      "group": [
        "neutralisers",
        "neutralizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1389",
      "type": "consistency",
      "group": [
        "neutralises",
        "neutralizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1390",
      "type": "consistency",
      "group": [
        "neutralising",
        "neutralizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1391",
      "type": "consistency",
      "group": [
        "niter",
        "nitre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1392",
      "type": "consistency",
      "group": [
        "niters",
        "nitres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1393",
      "type": "consistency",
      "group": [
        "nitroglycerin",
        "nitroglycerine"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1394",
      "type": "consistency",
      "group": [
        "nitroglycerines",
        "nitroglycerins"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1395",
      "type": "consistency",
      "group": [
        "normalisation",
        "normalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1396",
      "type": "consistency",
      "group": [
        "normalisations",
        "normalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1397",
      "type": "consistency",
      "group": [
        "normalise",
        "normalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1398",
      "type": "consistency",
      "group": [
        "normalised",
        "normalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1399",
      "type": "consistency",
      "group": [
        "normalises",
        "normalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1400",
      "type": "consistency",
      "group": [
        "normalising",
        "normalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1401",
      "type": "consistency",
      "group": [
        "notarise",
        "notarize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1402",
      "type": "consistency",
      "group": [
        "notarised",
        "notarized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1403",
      "type": "consistency",
      "group": [
        "notarises",
        "notarizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1404",
      "type": "consistency",
      "group": [
        "notarising",
        "notarizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1405",
      "type": "consistency",
      "group": [
        "numbskull",
        "numskull"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1406",
      "type": "consistency",
      "group": [
        "numbskulls",
        "numskulls"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1407",
      "type": "consistency",
      "group": [
        "ocher",
        "ochre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1408",
      "type": "consistency",
      "group": [
        "ochers",
        "ochres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1409",
      "type": "consistency",
      "group": [
        "ochered",
        "ochred"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1410",
      "type": "consistency",
      "group": [
        "ocherrer",
        "ochrer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1411",
      "type": "consistency",
      "group": [
        "ocherrest",
        "ochrest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1412",
      "type": "consistency",
      "group": [
        "ochering",
        "ochring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1413",
      "type": "consistency",
      "group": [
        "odor",
        "odour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1414",
      "type": "consistency",
      "group": [
        "odorless",
        "odourless"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1415",
      "type": "consistency",
      "group": [
        "odorlesser",
        "odourlesser"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1416",
      "type": "consistency",
      "group": [
        "odorlessest",
        "odourlessest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1417",
      "type": "consistency",
      "group": [
        "odors",
        "odours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1418",
      "type": "consistency",
      "group": [
        "offence",
        "offense"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1419",
      "type": "consistency",
      "group": [
        "offences",
        "offenses"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1420",
      "type": "consistency",
      "group": [
        "omelet",
        "omelette"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1421",
      "type": "consistency",
      "group": [
        "omelets",
        "omelettes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1422",
      "type": "consistency",
      "group": [
        "onward",
        "onwards"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1423",
      "type": "consistency",
      "group": [
        "optimisation",
        "optimization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1424",
      "type": "consistency",
      "group": [
        "optimisations",
        "optimizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1425",
      "type": "consistency",
      "group": [
        "optimise",
        "optimize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1426",
      "type": "consistency",
      "group": [
        "optimised",
        "optimized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1427",
      "type": "consistency",
      "group": [
        "optimiser",
        "optimizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1428",
      "type": "consistency",
      "group": [
        "optimisers",
        "optimizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1429",
      "type": "consistency",
      "group": [
        "optimises",
        "optimizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1430",
      "type": "consistency",
      "group": [
        "optimising",
        "optimizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1431",
      "type": "consistency",
      "group": [
        "organdie",
        "organdy"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1432",
      "type": "consistency",
      "group": [
        "organisation",
        "organization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1433",
      "type": "consistency",
      "group": [
        "organisational",
        "organizational"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1434",
      "type": "consistency",
      "group": [
        "organisationaler",
        "organizationaler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1435",
      "type": "consistency",
      "group": [
        "organisationalest",
        "organizationalest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1436",
      "type": "consistency",
      "group": [
        "organisationals",
        "organizationals"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1437",
      "type": "consistency",
      "group": [
        "organisations",
        "organizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1438",
      "type": "consistency",
      "group": [
        "organise",
        "organize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1439",
      "type": "consistency",
      "group": [
        "organised",
        "organized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1440",
      "type": "consistency",
      "group": [
        "organiser",
        "organizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1441",
      "type": "consistency",
      "group": [
        "organisers",
        "organizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1442",
      "type": "consistency",
      "group": [
        "organises",
        "organizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1443",
      "type": "consistency",
      "group": [
        "organising",
        "organizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1444",
      "type": "consistency",
      "group": [
        "orthopaedic",
        "orthopedic"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1445",
      "type": "consistency",
      "group": [
        "orthopaedicer",
        "orthopedicer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1446",
      "type": "consistency",
      "group": [
        "orthopaedicest",
        "orthopedicest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1447",
      "type": "consistency",
      "group": [
        "orthopaedics",
        "orthopedics"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1448",
      "type": "consistency",
      "group": [
        "orthopaedist",
        "orthopedist"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1449",
      "type": "consistency",
      "group": [
        "orthopaedists",
        "orthopedists"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1450",
      "type": "consistency",
      "group": [
        "ostracise",
        "ostracize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1451",
      "type": "consistency",
      "group": [
        "ostracised",
        "ostracized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1452",
      "type": "consistency",
      "group": [
        "ostracises",
        "ostracizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1453",
      "type": "consistency",
      "group": [
        "ostracising",
        "ostracizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1454",
      "type": "consistency",
      "group": [
        "outmaneuver",
        "outmanoeuvre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1455",
      "type": "consistency",
      "group": [
        "outmaneuvered",
        "outmanoeuvred"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1456",
      "type": "consistency",
      "group": [
        "outmaneuvering",
        "outmanoeuvring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1457",
      "type": "consistency",
      "group": [
        "outmaneuvers",
        "outmanoeuvres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1458",
      "type": "consistency",
      "group": [
        "overemphasise",
        "overemphasize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1459",
      "type": "consistency",
      "group": [
        "overemphasised",
        "overemphasized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1460",
      "type": "consistency",
      "group": [
        "overemphasises",
        "overemphasizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1461",
      "type": "consistency",
      "group": [
        "overemphasising",
        "overemphasizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1462",
      "type": "consistency",
      "group": [
        "oversize",
        "oversized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1463",
      "type": "consistency",
      "group": [
        "overspecialise",
        "overspecialize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1464",
      "type": "consistency",
      "group": [
        "overspecialised",
        "overspecialized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1465",
      "type": "consistency",
      "group": [
        "overspecialises",
        "overspecializes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1466",
      "type": "consistency",
      "group": [
        "overspecialising",
        "overspecializing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1467",
      "type": "consistency",
      "group": [
        "oxidise",
        "oxidize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1468",
      "type": "consistency",
      "group": [
        "oxidised",
        "oxidized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1469",
      "type": "consistency",
      "group": [
        "oxidiser",
        "oxidizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1470",
      "type": "consistency",
      "group": [
        "oxidisers",
        "oxidizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1471",
      "type": "consistency",
      "group": [
        "oxidises",
        "oxidizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1472",
      "type": "consistency",
      "group": [
        "oxidising",
        "oxidizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1473",
      "type": "consistency",
      "group": [
        "oxidisings",
        "oxidizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1474",
      "type": "consistency",
      "group": [
        "pajama",
        "pyjama"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1475",
      "type": "consistency",
      "group": [
        "pajamas",
        "pyjamas"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1476",
      "type": "consistency",
      "group": [
        "palaeontologist",
        "paleontologist"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1477",
      "type": "consistency",
      "group": [
        "palaeontologists",
        "paleontologists"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1478",
      "type": "consistency",
      "group": [
        "palaeontology",
        "paleontology"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1479",
      "type": "consistency",
      "group": [
        "paneled",
        "panelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1480",
      "type": "consistency",
      "group": [
        "paneling",
        "panelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1481",
      "type": "consistency",
      "group": [
        "panelings",
        "panellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1482",
      "type": "consistency",
      "group": [
        "panelist",
        "panellist"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1483",
      "type": "consistency",
      "group": [
        "panelists",
        "panellists"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1484",
      "type": "consistency",
      "group": [
        "paralyse",
        "paralyze"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1485",
      "type": "consistency",
      "group": [
        "paralysed",
        "paralyzed"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1486",
      "type": "consistency",
      "group": [
        "paralyses",
        "paralyzes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1487",
      "type": "consistency",
      "group": [
        "paralysing",
        "paralyzing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1488",
      "type": "consistency",
      "group": [
        "parceled",
        "parcelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1489",
      "type": "consistency",
      "group": [
        "parceling",
        "parcelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1490",
      "type": "consistency",
      "group": [
        "parenthesise",
        "parenthesize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1491",
      "type": "consistency",
      "group": [
        "parenthesised",
        "parenthesized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1492",
      "type": "consistency",
      "group": [
        "parenthesises",
        "parenthesizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1493",
      "type": "consistency",
      "group": [
        "parenthesising",
        "parenthesizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1494",
      "type": "consistency",
      "group": [
        "parlor",
        "parlour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1495",
      "type": "consistency",
      "group": [
        "parlors",
        "parlours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1496",
      "type": "consistency",
      "group": [
        "particularisation",
        "particularization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1497",
      "type": "consistency",
      "group": [
        "particularisations",
        "particularizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1498",
      "type": "consistency",
      "group": [
        "particularise",
        "particularize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1499",
      "type": "consistency",
      "group": [
        "particularised",
        "particularized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1500",
      "type": "consistency",
      "group": [
        "particularises",
        "particularizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1501",
      "type": "consistency",
      "group": [
        "particularising",
        "particularizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1502",
      "type": "consistency",
      "group": [
        "pasteurisation",
        "pasteurization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1503",
      "type": "consistency",
      "group": [
        "pasteurisations",
        "pasteurizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1504",
      "type": "consistency",
      "group": [
        "pasteurise",
        "pasteurize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1505",
      "type": "consistency",
      "group": [
        "pasteurised",
        "pasteurized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1506",
      "type": "consistency",
      "group": [
        "pasteurises",
        "pasteurizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1507",
      "type": "consistency",
      "group": [
        "pasteurising",
        "pasteurizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1508",
      "type": "consistency",
      "group": [
        "patinae",
        "patine"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1509",
      "type": "consistency",
      "group": [
        "patinaed",
        "patined"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1510",
      "type": "consistency",
      "group": [
        "patronise",
        "patronize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1511",
      "type": "consistency",
      "group": [
        "patronised",
        "patronized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1512",
      "type": "consistency",
      "group": [
        "patronises",
        "patronizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1513",
      "type": "consistency",
      "group": [
        "patronising",
        "patronizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1514",
      "type": "consistency",
      "group": [
        "patronisinglier",
        "patronizinglier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1515",
      "type": "consistency",
      "group": [
        "patronisingliest",
        "patronizingliest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1516",
      "type": "consistency",
      "group": [
        "patronisingly",
        "patronizingly"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1517",
      "type": "consistency",
      "group": [
        "patronisings",
        "patronizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1518",
      "type": "consistency",
      "group": [
        "pauperise",
        "pauperize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1519",
      "type": "consistency",
      "group": [
        "pauperised",
        "pauperized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1520",
      "type": "consistency",
      "group": [
        "pauperises",
        "pauperizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1521",
      "type": "consistency",
      "group": [
        "pauperising",
        "pauperizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1522",
      "type": "consistency",
      "group": [
        "pedaled",
        "pedalled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1523",
      "type": "consistency",
      "group": [
        "pedaler",
        "pedaller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1524",
      "type": "consistency",
      "group": [
        "pedalers",
        "pedallers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1525",
      "type": "consistency",
      "group": [
        "pedaling",
        "pedalling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1526",
      "type": "consistency",
      "group": [
        "pedestrianise",
        "pedestrianize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1527",
      "type": "consistency",
      "group": [
        "pedestrianised",
        "pedestrianized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1528",
      "type": "consistency",
      "group": [
        "pedestrianises",
        "pedestrianizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1529",
      "type": "consistency",
      "group": [
        "pedestrianising",
        "pedestrianizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1530",
      "type": "consistency",
      "group": [
        "paediatric",
        "pediatric"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1531",
      "type": "consistency",
      "group": [
        "paediatrician",
        "pediatrician"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1532",
      "type": "consistency",
      "group": [
        "paediatricians",
        "pediatricians"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1533",
      "type": "consistency",
      "group": [
        "paediatrics",
        "pediatrics"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1534",
      "type": "consistency",
      "group": [
        "peddler",
        "pedlar"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1535",
      "type": "consistency",
      "group": [
        "peddlers",
        "pedlars"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1536",
      "type": "consistency",
      "group": [
        "penalise",
        "penalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1537",
      "type": "consistency",
      "group": [
        "penalised",
        "penalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1538",
      "type": "consistency",
      "group": [
        "penalises",
        "penalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1539",
      "type": "consistency",
      "group": [
        "penalising",
        "penalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1540",
      "type": "consistency",
      "group": [
        "penciled",
        "pencilled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1541",
      "type": "consistency",
      "group": [
        "penciling",
        "pencilling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1542",
      "type": "consistency",
      "group": [
        "pencilings",
        "pencillings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1543",
      "type": "consistency",
      "group": [
        "periled",
        "perilled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1544",
      "type": "consistency",
      "group": [
        "periling",
        "perilling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1545",
      "type": "consistency",
      "group": [
        "personalise",
        "personalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1546",
      "type": "consistency",
      "group": [
        "personalised",
        "personalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1547",
      "type": "consistency",
      "group": [
        "personalises",
        "personalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1548",
      "type": "consistency",
      "group": [
        "personalising",
        "personalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1549",
      "type": "consistency",
      "group": [
        "philosophise",
        "philosophize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1550",
      "type": "consistency",
      "group": [
        "philosophised",
        "philosophized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1551",
      "type": "consistency",
      "group": [
        "philosophises",
        "philosophizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1552",
      "type": "consistency",
      "group": [
        "philosophising",
        "philosophizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1553",
      "type": "consistency",
      "group": [
        "philter",
        "philtre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1554",
      "type": "consistency",
      "group": [
        "philters",
        "philtres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1555",
      "type": "consistency",
      "group": [
        "phoneys",
        "phonies"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1556",
      "type": "consistency",
      "group": [
        "phoney",
        "phony"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1557",
      "type": "consistency",
      "group": [
        "plagiarise",
        "plagiarize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1558",
      "type": "consistency",
      "group": [
        "plagiarised",
        "plagiarized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1559",
      "type": "consistency",
      "group": [
        "plagiarises",
        "plagiarizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1560",
      "type": "consistency",
      "group": [
        "plagiarising",
        "plagiarizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1561",
      "type": "consistency",
      "group": [
        "plough",
        "plow"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1562",
      "type": "consistency",
      "group": [
        "ploughed",
        "plowed"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1563",
      "type": "consistency",
      "group": [
        "ploughing",
        "plowing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1564",
      "type": "consistency",
      "group": [
        "ploughman",
        "plowman"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1565",
      "type": "consistency",
      "group": [
        "ploughmen",
        "plowmen"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1566",
      "type": "consistency",
      "group": [
        "ploughs",
        "plows"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1567",
      "type": "consistency",
      "group": [
        "ploughshare",
        "plowshare"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1568",
      "type": "consistency",
      "group": [
        "ploughshares",
        "plowshares"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1569",
      "type": "consistency",
      "group": [
        "pluralise",
        "pluralize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1570",
      "type": "consistency",
      "group": [
        "pluralised",
        "pluralized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1571",
      "type": "consistency",
      "group": [
        "pluralises",
        "pluralizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1572",
      "type": "consistency",
      "group": [
        "pluralising",
        "pluralizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1573",
      "type": "consistency",
      "group": [
        "polarisation",
        "polarization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1574",
      "type": "consistency",
      "group": [
        "polarisations",
        "polarizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1575",
      "type": "consistency",
      "group": [
        "polarise",
        "polarize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1576",
      "type": "consistency",
      "group": [
        "polarised",
        "polarized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1577",
      "type": "consistency",
      "group": [
        "polarises",
        "polarizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1578",
      "type": "consistency",
      "group": [
        "polarising",
        "polarizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1579",
      "type": "consistency",
      "group": [
        "politicise",
        "politicize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1580",
      "type": "consistency",
      "group": [
        "politicised",
        "politicized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1581",
      "type": "consistency",
      "group": [
        "politicises",
        "politicizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1582",
      "type": "consistency",
      "group": [
        "politicising",
        "politicizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1583",
      "type": "consistency",
      "group": [
        "polymerisation",
        "polymerization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1584",
      "type": "consistency",
      "group": [
        "polymerisations",
        "polymerizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1585",
      "type": "consistency",
      "group": [
        "pommeled",
        "pommelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1586",
      "type": "consistency",
      "group": [
        "pommeling",
        "pommelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1587",
      "type": "consistency",
      "group": [
        "popularisation",
        "popularization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1588",
      "type": "consistency",
      "group": [
        "popularisations",
        "popularizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1589",
      "type": "consistency",
      "group": [
        "popularise",
        "popularize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1590",
      "type": "consistency",
      "group": [
        "popularised",
        "popularized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1591",
      "type": "consistency",
      "group": [
        "popularises",
        "popularizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1592",
      "type": "consistency",
      "group": [
        "popularising",
        "popularizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1593",
      "type": "consistency",
      "group": [
        "practice",
        "practise"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1594",
      "type": "consistency",
      "group": [
        "practiced",
        "practised"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1595",
      "type": "consistency",
      "group": [
        "practices",
        "practises"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1596",
      "type": "consistency",
      "group": [
        "practicing",
        "practising"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1597",
      "type": "consistency",
      "group": [
        "prejudgement",
        "prejudgment"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1598",
      "type": "consistency",
      "group": [
        "prejudgements",
        "prejudgments"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1599",
      "type": "consistency",
      "group": [
        "pressurisation",
        "pressurization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1600",
      "type": "consistency",
      "group": [
        "pressurisations",
        "pressurizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1601",
      "type": "consistency",
      "group": [
        "pressurise",
        "pressurize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1602",
      "type": "consistency",
      "group": [
        "pressurised",
        "pressurized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1603",
      "type": "consistency",
      "group": [
        "pressurises",
        "pressurizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1604",
      "type": "consistency",
      "group": [
        "pressurising",
        "pressurizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1605",
      "type": "consistency",
      "group": [
        "pretence",
        "pretense"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1606",
      "type": "consistency",
      "group": [
        "pretences",
        "pretenses"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1607",
      "type": "consistency",
      "group": [
        "preterit",
        "preterite"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1608",
      "type": "consistency",
      "group": [
        "preterites",
        "preterits"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1609",
      "type": "consistency",
      "group": [
        "prioritise",
        "prioritize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1610",
      "type": "consistency",
      "group": [
        "prioritised",
        "prioritized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1611",
      "type": "consistency",
      "group": [
        "prioritises",
        "prioritizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1612",
      "type": "consistency",
      "group": [
        "prioritising",
        "prioritizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1613",
      "type": "consistency",
      "group": [
        "prioritisings",
        "prioritizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1614",
      "type": "consistency",
      "group": [
        "prise",
        "prize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1615",
      "type": "consistency",
      "group": [
        "prised",
        "prized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1616",
      "type": "consistency",
      "group": [
        "priser",
        "prizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1617",
      "type": "consistency",
      "group": [
        "prisers",
        "prizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1618",
      "type": "consistency",
      "group": [
        "prises",
        "prizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1619",
      "type": "consistency",
      "group": [
        "prising",
        "prizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1620",
      "type": "consistency",
      "group": [
        "privatisation",
        "privatization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1621",
      "type": "consistency",
      "group": [
        "privatisations",
        "privatizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1622",
      "type": "consistency",
      "group": [
        "privatise",
        "privatize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1623",
      "type": "consistency",
      "group": [
        "privatised",
        "privatized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1624",
      "type": "consistency",
      "group": [
        "privatises",
        "privatizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1625",
      "type": "consistency",
      "group": [
        "privatising",
        "privatizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1626",
      "type": "consistency",
      "group": [
        "program",
        "programme"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1627",
      "type": "consistency",
      "group": [
        "programmes",
        "programs"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1628",
      "type": "consistency",
      "group": [
        "propagandise",
        "propagandize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1629",
      "type": "consistency",
      "group": [
        "propagandised",
        "propagandized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1630",
      "type": "consistency",
      "group": [
        "propagandises",
        "propagandizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1631",
      "type": "consistency",
      "group": [
        "propagandising",
        "propagandizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1632",
      "type": "consistency",
      "group": [
        "proselytise",
        "proselytize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1633",
      "type": "consistency",
      "group": [
        "proselytised",
        "proselytized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1634",
      "type": "consistency",
      "group": [
        "proselytises",
        "proselytizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1635",
      "type": "consistency",
      "group": [
        "proselytising",
        "proselytizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1636",
      "type": "consistency",
      "group": [
        "psychoanalyse",
        "psychoanalyze"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1637",
      "type": "consistency",
      "group": [
        "psychoanalysed",
        "psychoanalyzed"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1638",
      "type": "consistency",
      "group": [
        "psychoanalyses",
        "psychoanalyzes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1639",
      "type": "consistency",
      "group": [
        "psychoanalysing",
        "psychoanalyzing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1640",
      "type": "consistency",
      "group": [
        "publicise",
        "publicize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1641",
      "type": "consistency",
      "group": [
        "publicised",
        "publicized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1642",
      "type": "consistency",
      "group": [
        "publicises",
        "publicizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1643",
      "type": "consistency",
      "group": [
        "publicising",
        "publicizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1644",
      "type": "consistency",
      "group": [
        "pulverisation",
        "pulverization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1645",
      "type": "consistency",
      "group": [
        "pulverisations",
        "pulverizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1646",
      "type": "consistency",
      "group": [
        "pulverise",
        "pulverize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1647",
      "type": "consistency",
      "group": [
        "pulverised",
        "pulverized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1648",
      "type": "consistency",
      "group": [
        "pulverises",
        "pulverizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1649",
      "type": "consistency",
      "group": [
        "pulverising",
        "pulverizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1650",
      "type": "consistency",
      "group": [
        "pummeled",
        "pummelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1651",
      "type": "consistency",
      "group": [
        "pummeling",
        "pummelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1652",
      "type": "consistency",
      "group": [
        "pyorrhea",
        "pyorrhoea"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1653",
      "type": "consistency",
      "group": [
        "pyorrheas",
        "pyorrhoeas"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1654",
      "type": "consistency",
      "group": [
        "quarreled",
        "quarrelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1655",
      "type": "consistency",
      "group": [
        "quarreling",
        "quarrelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1656",
      "type": "consistency",
      "group": [
        "rancor",
        "rancour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1657",
      "type": "consistency",
      "group": [
        "rancors",
        "rancours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1658",
      "type": "consistency",
      "group": [
        "randomise",
        "randomize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1659",
      "type": "consistency",
      "group": [
        "randomised",
        "randomized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1660",
      "type": "consistency",
      "group": [
        "randomises",
        "randomizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1661",
      "type": "consistency",
      "group": [
        "randomising",
        "randomizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1662",
      "type": "consistency",
      "group": [
        "rationalisation",
        "rationalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1663",
      "type": "consistency",
      "group": [
        "rationalisations",
        "rationalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1664",
      "type": "consistency",
      "group": [
        "rationalise",
        "rationalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1665",
      "type": "consistency",
      "group": [
        "rationalised",
        "rationalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1666",
      "type": "consistency",
      "group": [
        "rationalises",
        "rationalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1667",
      "type": "consistency",
      "group": [
        "rationalising",
        "rationalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1668",
      "type": "consistency",
      "group": [
        "raveled",
        "ravelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1669",
      "type": "consistency",
      "group": [
        "raveling",
        "ravelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1670",
      "type": "consistency",
      "group": [
        "ravelings",
        "ravellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1671",
      "type": "consistency",
      "group": [
        "realisable",
        "realizable"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1672",
      "type": "consistency",
      "group": [
        "realisabler",
        "realizabler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1673",
      "type": "consistency",
      "group": [
        "realisables",
        "realizables"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1674",
      "type": "consistency",
      "group": [
        "realisablest",
        "realizablest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1675",
      "type": "consistency",
      "group": [
        "realisation",
        "realization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1676",
      "type": "consistency",
      "group": [
        "realisations",
        "realizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1677",
      "type": "consistency",
      "group": [
        "realise",
        "realize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1678",
      "type": "consistency",
      "group": [
        "realised",
        "realized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1679",
      "type": "consistency",
      "group": [
        "realises",
        "realizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1680",
      "type": "consistency",
      "group": [
        "realising",
        "realizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1681",
      "type": "consistency",
      "group": [
        "realisings",
        "realizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1682",
      "type": "consistency",
      "group": [
        "recognisable",
        "recognizable"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1683",
      "type": "consistency",
      "group": [
        "recognisabler",
        "recognizabler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1684",
      "type": "consistency",
      "group": [
        "recognisablest",
        "recognizablest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1685",
      "type": "consistency",
      "group": [
        "recognisably",
        "recognizably"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1686",
      "type": "consistency",
      "group": [
        "recognisance",
        "recognizance"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1687",
      "type": "consistency",
      "group": [
        "recognisances",
        "recognizances"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1688",
      "type": "consistency",
      "group": [
        "recognise",
        "recognize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1689",
      "type": "consistency",
      "group": [
        "recognised",
        "recognized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1690",
      "type": "consistency",
      "group": [
        "recogniser",
        "recognizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1691",
      "type": "consistency",
      "group": [
        "recognisers",
        "recognizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1692",
      "type": "consistency",
      "group": [
        "recognises",
        "recognizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1693",
      "type": "consistency",
      "group": [
        "recognising",
        "recognizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1694",
      "type": "consistency",
      "group": [
        "reconnoiter",
        "reconnoitre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1695",
      "type": "consistency",
      "group": [
        "reconnoiters",
        "reconnoitres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1696",
      "type": "consistency",
      "group": [
        "reconnoitered",
        "reconnoitred"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1697",
      "type": "consistency",
      "group": [
        "reconnoitering",
        "reconnoitring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1698",
      "type": "consistency",
      "group": [
        "reemphasise",
        "reemphasize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1699",
      "type": "consistency",
      "group": [
        "reemphasised",
        "reemphasized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1700",
      "type": "consistency",
      "group": [
        "reemphasises",
        "reemphasizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1701",
      "type": "consistency",
      "group": [
        "reemphasising",
        "reemphasizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1702",
      "type": "consistency",
      "group": [
        "refueled",
        "refuelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1703",
      "type": "consistency",
      "group": [
        "refueling",
        "refuelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1704",
      "type": "consistency",
      "group": [
        "regularise",
        "regularize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1705",
      "type": "consistency",
      "group": [
        "regularised",
        "regularized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1706",
      "type": "consistency",
      "group": [
        "regularises",
        "regularizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1707",
      "type": "consistency",
      "group": [
        "regularising",
        "regularizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1708",
      "type": "consistency",
      "group": [
        "reinitialise",
        "reinitialize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1709",
      "type": "consistency",
      "group": [
        "reinitialised",
        "reinitialized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1710",
      "type": "consistency",
      "group": [
        "reinitialises",
        "reinitializes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1711",
      "type": "consistency",
      "group": [
        "reinitialising",
        "reinitializing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1712",
      "type": "consistency",
      "group": [
        "relabeled",
        "relabelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1713",
      "type": "consistency",
      "group": [
        "relabeling",
        "relabelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1714",
      "type": "consistency",
      "group": [
        "remodeled",
        "remodelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1715",
      "type": "consistency",
      "group": [
        "remodeling",
        "remodelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1716",
      "type": "consistency",
      "group": [
        "reorganisation",
        "reorganization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1717",
      "type": "consistency",
      "group": [
        "reorganisations",
        "reorganizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1718",
      "type": "consistency",
      "group": [
        "reorganise",
        "reorganize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1719",
      "type": "consistency",
      "group": [
        "reorganised",
        "reorganized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1720",
      "type": "consistency",
      "group": [
        "reorganises",
        "reorganizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1721",
      "type": "consistency",
      "group": [
        "reorganising",
        "reorganizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1722",
      "type": "consistency",
      "group": [
        "reprised",
        "reprized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1723",
      "type": "consistency",
      "group": [
        "reveled",
        "revelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1724",
      "type": "consistency",
      "group": [
        "reveler",
        "reveller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1725",
      "type": "consistency",
      "group": [
        "revelers",
        "revellers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1726",
      "type": "consistency",
      "group": [
        "reveling",
        "revelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1727",
      "type": "consistency",
      "group": [
        "revelings",
        "revellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1728",
      "type": "consistency",
      "group": [
        "revitalisation",
        "revitalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1729",
      "type": "consistency",
      "group": [
        "revitalisations",
        "revitalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1730",
      "type": "consistency",
      "group": [
        "revitalise",
        "revitalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1731",
      "type": "consistency",
      "group": [
        "revitalised",
        "revitalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1732",
      "type": "consistency",
      "group": [
        "revitalises",
        "revitalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1733",
      "type": "consistency",
      "group": [
        "revitalising",
        "revitalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1734",
      "type": "consistency",
      "group": [
        "revolutionise",
        "revolutionize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1735",
      "type": "consistency",
      "group": [
        "revolutionised",
        "revolutionized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1736",
      "type": "consistency",
      "group": [
        "revolutionises",
        "revolutionizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1737",
      "type": "consistency",
      "group": [
        "revolutionising",
        "revolutionizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1738",
      "type": "consistency",
      "group": [
        "rhapsodise",
        "rhapsodize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1739",
      "type": "consistency",
      "group": [
        "rhapsodised",
        "rhapsodized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1740",
      "type": "consistency",
      "group": [
        "rhapsodises",
        "rhapsodizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1741",
      "type": "consistency",
      "group": [
        "rhapsodising",
        "rhapsodizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1742",
      "type": "consistency",
      "group": [
        "rigor",
        "rigour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1743",
      "type": "consistency",
      "group": [
        "rigors",
        "rigours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1744",
      "type": "consistency",
      "group": [
        "rivaled",
        "rivalled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1745",
      "type": "consistency",
      "group": [
        "rivaling",
        "rivalling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1746",
      "type": "consistency",
      "group": [
        "romania",
        "roumania"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1747",
      "type": "consistency",
      "group": [
        "romanias",
        "roumanias"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1748",
      "type": "consistency",
      "group": [
        "romanticise",
        "romanticize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1749",
      "type": "consistency",
      "group": [
        "romanticised",
        "romanticized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1750",
      "type": "consistency",
      "group": [
        "romanticises",
        "romanticizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1751",
      "type": "consistency",
      "group": [
        "romanticising",
        "romanticizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1752",
      "type": "consistency",
      "group": [
        "routinise",
        "routinize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1753",
      "type": "consistency",
      "group": [
        "routinised",
        "routinized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1754",
      "type": "consistency",
      "group": [
        "routinises",
        "routinizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1755",
      "type": "consistency",
      "group": [
        "routinising",
        "routinizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1756",
      "type": "consistency",
      "group": [
        "roweled",
        "rowelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1757",
      "type": "consistency",
      "group": [
        "roweling",
        "rowelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1758",
      "type": "consistency",
      "group": [
        "rubberise",
        "rubberize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1759",
      "type": "consistency",
      "group": [
        "rubberised",
        "rubberized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1760",
      "type": "consistency",
      "group": [
        "rubberises",
        "rubberizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1761",
      "type": "consistency",
      "group": [
        "rubberising",
        "rubberizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1762",
      "type": "consistency",
      "group": [
        "rouble",
        "ruble"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1763",
      "type": "consistency",
      "group": [
        "roubles",
        "rubles"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1764",
      "type": "consistency",
      "group": [
        "rumor",
        "rumour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1765",
      "type": "consistency",
      "group": [
        "rumored",
        "rumoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1766",
      "type": "consistency",
      "group": [
        "rumoring",
        "rumouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1767",
      "type": "consistency",
      "group": [
        "rumors",
        "rumours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1768",
      "type": "consistency",
      "group": [
        "saber",
        "sabre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1769",
      "type": "consistency",
      "group": [
        "sabers",
        "sabres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1770",
      "type": "consistency",
      "group": [
        "sabered",
        "sabred"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1771",
      "type": "consistency",
      "group": [
        "sabering",
        "sabring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1772",
      "type": "consistency",
      "group": [
        "sake",
        "saki"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1773",
      "type": "consistency",
      "group": [
        "sakes",
        "sakis"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1774",
      "type": "consistency",
      "group": [
        "salable",
        "saleable"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1775",
      "type": "consistency",
      "group": [
        "salabler",
        "saleabler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1776",
      "type": "consistency",
      "group": [
        "salablest",
        "saleablest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1777",
      "type": "consistency",
      "group": [
        "saltpeter",
        "saltpetre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1778",
      "type": "consistency",
      "group": [
        "saltpeters",
        "saltpetres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1779",
      "type": "consistency",
      "group": [
        "sanitise",
        "sanitize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1780",
      "type": "consistency",
      "group": [
        "sanitised",
        "sanitized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1781",
      "type": "consistency",
      "group": [
        "sanitises",
        "sanitizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1782",
      "type": "consistency",
      "group": [
        "sanitising",
        "sanitizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1783",
      "type": "consistency",
      "group": [
        "satirise",
        "satirize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1784",
      "type": "consistency",
      "group": [
        "satirised",
        "satirized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1785",
      "type": "consistency",
      "group": [
        "satirises",
        "satirizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1786",
      "type": "consistency",
      "group": [
        "satirising",
        "satirizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1787",
      "type": "consistency",
      "group": [
        "savior",
        "saviour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1788",
      "type": "consistency",
      "group": [
        "saviors",
        "saviours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1789",
      "type": "consistency",
      "group": [
        "savor",
        "savour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1790",
      "type": "consistency",
      "group": [
        "savored",
        "savoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1791",
      "type": "consistency",
      "group": [
        "savorier",
        "savourier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1792",
      "type": "consistency",
      "group": [
        "savories",
        "savouries"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1793",
      "type": "consistency",
      "group": [
        "savoriest",
        "savouriest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1794",
      "type": "consistency",
      "group": [
        "savoring",
        "savouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1795",
      "type": "consistency",
      "group": [
        "savors",
        "savours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1796",
      "type": "consistency",
      "group": [
        "savory",
        "savoury"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1797",
      "type": "consistency",
      "group": [
        "scandalise",
        "scandalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1798",
      "type": "consistency",
      "group": [
        "scandalised",
        "scandalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1799",
      "type": "consistency",
      "group": [
        "scandalises",
        "scandalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1800",
      "type": "consistency",
      "group": [
        "scandalising",
        "scandalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1801",
      "type": "consistency",
      "group": [
        "scepter",
        "sceptre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1802",
      "type": "consistency",
      "group": [
        "scepters",
        "sceptres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1803",
      "type": "consistency",
      "group": [
        "sceptic",
        "skeptic"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1804",
      "type": "consistency",
      "group": [
        "sceptical",
        "skeptical"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1805",
      "type": "consistency",
      "group": [
        "scepticaler",
        "skepticaler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1806",
      "type": "consistency",
      "group": [
        "scepticalest",
        "skepticalest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1807",
      "type": "consistency",
      "group": [
        "sceptically",
        "skeptically"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1808",
      "type": "consistency",
      "group": [
        "scepticer",
        "skepticer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1809",
      "type": "consistency",
      "group": [
        "scepticest",
        "skepticest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1810",
      "type": "consistency",
      "group": [
        "scepticism",
        "skepticism"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1811",
      "type": "consistency",
      "group": [
        "scepticisms",
        "skepticisms"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1812",
      "type": "consistency",
      "group": [
        "sceptics",
        "skeptics"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1813",
      "type": "consistency",
      "group": [
        "sceptered",
        "sceptred"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1814",
      "type": "consistency",
      "group": [
        "sceptering",
        "sceptring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1815",
      "type": "consistency",
      "group": [
        "scrutinise",
        "scrutinize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1816",
      "type": "consistency",
      "group": [
        "scrutinised",
        "scrutinized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1817",
      "type": "consistency",
      "group": [
        "scrutinises",
        "scrutinizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1818",
      "type": "consistency",
      "group": [
        "scrutinising",
        "scrutinizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1819",
      "type": "consistency",
      "group": [
        "secularisation",
        "secularization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1820",
      "type": "consistency",
      "group": [
        "secularisations",
        "secularizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1821",
      "type": "consistency",
      "group": [
        "secularise",
        "secularize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1822",
      "type": "consistency",
      "group": [
        "secularised",
        "secularized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1823",
      "type": "consistency",
      "group": [
        "secularises",
        "secularizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1824",
      "type": "consistency",
      "group": [
        "secularising",
        "secularizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1825",
      "type": "consistency",
      "group": [
        "sensitisation",
        "sensitization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1826",
      "type": "consistency",
      "group": [
        "sensitisations",
        "sensitizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1827",
      "type": "consistency",
      "group": [
        "sensitise",
        "sensitize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1828",
      "type": "consistency",
      "group": [
        "sensitised",
        "sensitized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1829",
      "type": "consistency",
      "group": [
        "sensitises",
        "sensitizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1830",
      "type": "consistency",
      "group": [
        "sensitising",
        "sensitizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1831",
      "type": "consistency",
      "group": [
        "sentimentalise",
        "sentimentalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1832",
      "type": "consistency",
      "group": [
        "sentimentalised",
        "sentimentalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1833",
      "type": "consistency",
      "group": [
        "sentimentalises",
        "sentimentalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1834",
      "type": "consistency",
      "group": [
        "sentimentalising",
        "sentimentalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1835",
      "type": "consistency",
      "group": [
        "septicaemia",
        "septicemia"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1836",
      "type": "consistency",
      "group": [
        "septicaemias",
        "septicemias"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1837",
      "type": "consistency",
      "group": [
        "sepulcher",
        "sepulchre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1838",
      "type": "consistency",
      "group": [
        "sepulchers",
        "sepulchres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1839",
      "type": "consistency",
      "group": [
        "sepulchered",
        "sepulchred"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1840",
      "type": "consistency",
      "group": [
        "sepulchering",
        "sepulchring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1841",
      "type": "consistency",
      "group": [
        "serialisation",
        "serialization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1842",
      "type": "consistency",
      "group": [
        "serialisations",
        "serializations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1843",
      "type": "consistency",
      "group": [
        "serialise",
        "serialize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1844",
      "type": "consistency",
      "group": [
        "serialised",
        "serialized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1845",
      "type": "consistency",
      "group": [
        "serialises",
        "serializes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1846",
      "type": "consistency",
      "group": [
        "serialising",
        "serializing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1847",
      "type": "consistency",
      "group": [
        "sermonise",
        "sermonize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1848",
      "type": "consistency",
      "group": [
        "sermonised",
        "sermonized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1849",
      "type": "consistency",
      "group": [
        "sermonises",
        "sermonizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1850",
      "type": "consistency",
      "group": [
        "sermonising",
        "sermonizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1851",
      "type": "consistency",
      "group": [
        "sheik",
        "sheikh"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1852",
      "type": "consistency",
      "group": [
        "sheikhs",
        "sheiks"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1853",
      "type": "consistency",
      "group": [
        "shoveled",
        "shovelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1854",
      "type": "consistency",
      "group": [
        "shoveling",
        "shovelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1855",
      "type": "consistency",
      "group": [
        "shriveled",
        "shrivelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1856",
      "type": "consistency",
      "group": [
        "shriveling",
        "shrivelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1857",
      "type": "consistency",
      "group": [
        "signaled",
        "signalled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1858",
      "type": "consistency",
      "group": [
        "signaler",
        "signaller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1859",
      "type": "consistency",
      "group": [
        "signalers",
        "signallers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1860",
      "type": "consistency",
      "group": [
        "signaling",
        "signalling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1861",
      "type": "consistency",
      "group": [
        "signalise",
        "signalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1862",
      "type": "consistency",
      "group": [
        "signalised",
        "signalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1863",
      "type": "consistency",
      "group": [
        "signalises",
        "signalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1864",
      "type": "consistency",
      "group": [
        "signalising",
        "signalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1865",
      "type": "consistency",
      "group": [
        "sizable",
        "sizeable"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1866",
      "type": "consistency",
      "group": [
        "skilful",
        "skillful"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1867",
      "type": "consistency",
      "group": [
        "skilfully",
        "skillfully"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1868",
      "type": "consistency",
      "group": [
        "slenderise",
        "slenderize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1869",
      "type": "consistency",
      "group": [
        "slenderised",
        "slenderized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1870",
      "type": "consistency",
      "group": [
        "slenderises",
        "slenderizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1871",
      "type": "consistency",
      "group": [
        "slenderising",
        "slenderizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1872",
      "type": "consistency",
      "group": [
        "slier",
        "slyer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1873",
      "type": "consistency",
      "group": [
        "sliest",
        "slyest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1874",
      "type": "consistency",
      "group": [
        "smolder",
        "smoulder"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1875",
      "type": "consistency",
      "group": [
        "smoldered",
        "smouldered"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1876",
      "type": "consistency",
      "group": [
        "smoldering",
        "smouldering"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1877",
      "type": "consistency",
      "group": [
        "smolders",
        "smoulders"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1878",
      "type": "consistency",
      "group": [
        "sniveled",
        "snivelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1879",
      "type": "consistency",
      "group": [
        "sniveling",
        "snivelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1880",
      "type": "consistency",
      "group": [
        "snivelings",
        "snivellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1881",
      "type": "consistency",
      "group": [
        "snorkeled",
        "snorkelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1882",
      "type": "consistency",
      "group": [
        "snorkeling",
        "snorkelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1883",
      "type": "consistency",
      "group": [
        "snowplough",
        "snowplow"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1884",
      "type": "consistency",
      "group": [
        "snowploughs",
        "snowplows"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1885",
      "type": "consistency",
      "group": [
        "socialisation",
        "socialization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1886",
      "type": "consistency",
      "group": [
        "socialisations",
        "socializations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1887",
      "type": "consistency",
      "group": [
        "socialise",
        "socialize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1888",
      "type": "consistency",
      "group": [
        "socialised",
        "socialized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1889",
      "type": "consistency",
      "group": [
        "socialises",
        "socializes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1890",
      "type": "consistency",
      "group": [
        "socialising",
        "socializing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1891",
      "type": "consistency",
      "group": [
        "solemnise",
        "solemnize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1892",
      "type": "consistency",
      "group": [
        "solemnised",
        "solemnized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1893",
      "type": "consistency",
      "group": [
        "solemnises",
        "solemnizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1894",
      "type": "consistency",
      "group": [
        "solemnising",
        "solemnizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1895",
      "type": "consistency",
      "group": [
        "soliloquise",
        "soliloquize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1896",
      "type": "consistency",
      "group": [
        "soliloquised",
        "soliloquized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1897",
      "type": "consistency",
      "group": [
        "soliloquises",
        "soliloquizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1898",
      "type": "consistency",
      "group": [
        "soliloquising",
        "soliloquizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1899",
      "type": "consistency",
      "group": [
        "soliloquisings",
        "soliloquizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1900",
      "type": "consistency",
      "group": [
        "somber",
        "sombre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1901",
      "type": "consistency",
      "group": [
        "somberly",
        "sombrely"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1902",
      "type": "consistency",
      "group": [
        "somberer",
        "sombrer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1903",
      "type": "consistency",
      "group": [
        "somberest",
        "sombrest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1904",
      "type": "consistency",
      "group": [
        "specialisation",
        "specialization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1905",
      "type": "consistency",
      "group": [
        "specialisations",
        "specializations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1906",
      "type": "consistency",
      "group": [
        "specialise",
        "specialize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1907",
      "type": "consistency",
      "group": [
        "specialised",
        "specialized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1908",
      "type": "consistency",
      "group": [
        "specialises",
        "specializes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1909",
      "type": "consistency",
      "group": [
        "specialising",
        "specializing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1910",
      "type": "consistency",
      "group": [
        "specialities",
        "specialties"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1911",
      "type": "consistency",
      "group": [
        "speciality",
        "specialty"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1912",
      "type": "consistency",
      "group": [
        "specter",
        "spectre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1913",
      "type": "consistency",
      "group": [
        "specters",
        "spectres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1914",
      "type": "consistency",
      "group": [
        "spiraled",
        "spiralled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1915",
      "type": "consistency",
      "group": [
        "spiraling",
        "spiralling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1916",
      "type": "consistency",
      "group": [
        "spiraea",
        "spirea"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1917",
      "type": "consistency",
      "group": [
        "spiraeas",
        "spireas"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1918",
      "type": "consistency",
      "group": [
        "splendor",
        "splendour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1919",
      "type": "consistency",
      "group": [
        "splendors",
        "splendours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1920",
      "type": "consistency",
      "group": [
        "squirreled",
        "squirrelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1921",
      "type": "consistency",
      "group": [
        "squirreling",
        "squirrelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1922",
      "type": "consistency",
      "group": [
        "stabilisation",
        "stabilization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1923",
      "type": "consistency",
      "group": [
        "stabilisations",
        "stabilizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1924",
      "type": "consistency",
      "group": [
        "stabilise",
        "stabilize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1925",
      "type": "consistency",
      "group": [
        "stabilised",
        "stabilized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1926",
      "type": "consistency",
      "group": [
        "stabiliser",
        "stabilizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1927",
      "type": "consistency",
      "group": [
        "stabilisers",
        "stabilizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1928",
      "type": "consistency",
      "group": [
        "stabilises",
        "stabilizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1929",
      "type": "consistency",
      "group": [
        "stabilising",
        "stabilizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1930",
      "type": "consistency",
      "group": [
        "standardisation",
        "standardization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1931",
      "type": "consistency",
      "group": [
        "standardisations",
        "standardizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1932",
      "type": "consistency",
      "group": [
        "standardise",
        "standardize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1933",
      "type": "consistency",
      "group": [
        "standardised",
        "standardized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1934",
      "type": "consistency",
      "group": [
        "standardises",
        "standardizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1935",
      "type": "consistency",
      "group": [
        "standardising",
        "standardizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1936",
      "type": "consistency",
      "group": [
        "stenciled",
        "stencilled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1937",
      "type": "consistency",
      "group": [
        "stenciling",
        "stencilling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1938",
      "type": "consistency",
      "group": [
        "sterilisation",
        "sterilization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1939",
      "type": "consistency",
      "group": [
        "sterilisations",
        "sterilizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1940",
      "type": "consistency",
      "group": [
        "sterilise",
        "sterilize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1941",
      "type": "consistency",
      "group": [
        "sterilised",
        "sterilized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1942",
      "type": "consistency",
      "group": [
        "steriliser",
        "sterilizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1943",
      "type": "consistency",
      "group": [
        "sterilisers",
        "sterilizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1944",
      "type": "consistency",
      "group": [
        "sterilises",
        "sterilizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1945",
      "type": "consistency",
      "group": [
        "sterilising",
        "sterilizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1946",
      "type": "consistency",
      "group": [
        "stigmatise",
        "stigmatize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1947",
      "type": "consistency",
      "group": [
        "stigmatised",
        "stigmatized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1948",
      "type": "consistency",
      "group": [
        "stigmatises",
        "stigmatizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1949",
      "type": "consistency",
      "group": [
        "stigmatising",
        "stigmatizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1950",
      "type": "consistency",
      "group": [
        "storeys",
        "stories"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1951",
      "type": "consistency",
      "group": [
        "storey",
        "story"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1952",
      "type": "consistency",
      "group": [
        "stylise",
        "stylize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1953",
      "type": "consistency",
      "group": [
        "stylised",
        "stylized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1954",
      "type": "consistency",
      "group": [
        "stylises",
        "stylizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1955",
      "type": "consistency",
      "group": [
        "stylising",
        "stylizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1956",
      "type": "consistency",
      "group": [
        "subsidisation",
        "subsidization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1957",
      "type": "consistency",
      "group": [
        "subsidisations",
        "subsidizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1958",
      "type": "consistency",
      "group": [
        "subsidise",
        "subsidize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1959",
      "type": "consistency",
      "group": [
        "subsidised",
        "subsidized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1960",
      "type": "consistency",
      "group": [
        "subsidises",
        "subsidizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1961",
      "type": "consistency",
      "group": [
        "subsidising",
        "subsidizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1962",
      "type": "consistency",
      "group": [
        "subtotaled",
        "subtotalled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1963",
      "type": "consistency",
      "group": [
        "subtotaling",
        "subtotalling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1964",
      "type": "consistency",
      "group": [
        "succor",
        "succour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1965",
      "type": "consistency",
      "group": [
        "succored",
        "succoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1966",
      "type": "consistency",
      "group": [
        "succoring",
        "succouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1967",
      "type": "consistency",
      "group": [
        "succors",
        "succours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1968",
      "type": "consistency",
      "group": [
        "sulfate",
        "sulphate"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1969",
      "type": "consistency",
      "group": [
        "sulfates",
        "sulphates"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1970",
      "type": "consistency",
      "group": [
        "sulfide",
        "sulphide"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1971",
      "type": "consistency",
      "group": [
        "sulfides",
        "sulphides"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1972",
      "type": "consistency",
      "group": [
        "sulfur",
        "sulphur"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1973",
      "type": "consistency",
      "group": [
        "sulfured",
        "sulphured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1974",
      "type": "consistency",
      "group": [
        "sulfuric",
        "sulphuric"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1975",
      "type": "consistency",
      "group": [
        "sulfuring",
        "sulphuring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1976",
      "type": "consistency",
      "group": [
        "sulfurous",
        "sulphurous"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1977",
      "type": "consistency",
      "group": [
        "sulfurs",
        "sulphurs"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1978",
      "type": "consistency",
      "group": [
        "summarise",
        "summarize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1979",
      "type": "consistency",
      "group": [
        "summarised",
        "summarized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1980",
      "type": "consistency",
      "group": [
        "summarises",
        "summarizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1981",
      "type": "consistency",
      "group": [
        "summarising",
        "summarizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1982",
      "type": "consistency",
      "group": [
        "sweepstake",
        "sweepstakes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1983",
      "type": "consistency",
      "group": [
        "swiveled",
        "swivelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1984",
      "type": "consistency",
      "group": [
        "swiveling",
        "swivelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1985",
      "type": "consistency",
      "group": [
        "symbolisation",
        "symbolization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1986",
      "type": "consistency",
      "group": [
        "symbolisations",
        "symbolizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1987",
      "type": "consistency",
      "group": [
        "symbolise",
        "symbolize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1988",
      "type": "consistency",
      "group": [
        "symbolised",
        "symbolized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1989",
      "type": "consistency",
      "group": [
        "symbolises",
        "symbolizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1990",
      "type": "consistency",
      "group": [
        "symbolising",
        "symbolizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1991",
      "type": "consistency",
      "group": [
        "sympathise",
        "sympathize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1992",
      "type": "consistency",
      "group": [
        "sympathised",
        "sympathized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1993",
      "type": "consistency",
      "group": [
        "sympathiser",
        "sympathizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1994",
      "type": "consistency",
      "group": [
        "sympathisers",
        "sympathizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1995",
      "type": "consistency",
      "group": [
        "sympathises",
        "sympathizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1996",
      "type": "consistency",
      "group": [
        "sympathising",
        "sympathizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1997",
      "type": "consistency",
      "group": [
        "sympathisings",
        "sympathizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1998",
      "type": "consistency",
      "group": [
        "synchronisation",
        "synchronization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-1999",
      "type": "consistency",
      "group": [
        "synchronisations",
        "synchronizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2000",
      "type": "consistency",
      "group": [
        "synchronise",
        "synchronize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2001",
      "type": "consistency",
      "group": [
        "synchronised",
        "synchronized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2002",
      "type": "consistency",
      "group": [
        "synchronises",
        "synchronizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2003",
      "type": "consistency",
      "group": [
        "synchronising",
        "synchronizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2004",
      "type": "consistency",
      "group": [
        "synopsise",
        "synopsize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2005",
      "type": "consistency",
      "group": [
        "synopsised",
        "synopsized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2006",
      "type": "consistency",
      "group": [
        "synopsises",
        "synopsizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2007",
      "type": "consistency",
      "group": [
        "synopsising",
        "synopsizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2008",
      "type": "consistency",
      "group": [
        "synthesise",
        "synthesize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2009",
      "type": "consistency",
      "group": [
        "synthesised",
        "synthesized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2010",
      "type": "consistency",
      "group": [
        "synthesises",
        "synthesizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2011",
      "type": "consistency",
      "group": [
        "synthesising",
        "synthesizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2012",
      "type": "consistency",
      "group": [
        "systematise",
        "systematize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2013",
      "type": "consistency",
      "group": [
        "systematised",
        "systematized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2014",
      "type": "consistency",
      "group": [
        "systematises",
        "systematizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2015",
      "type": "consistency",
      "group": [
        "systematising",
        "systematizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2016",
      "type": "consistency",
      "group": [
        "tantalise",
        "tantalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2017",
      "type": "consistency",
      "group": [
        "tantalised",
        "tantalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2018",
      "type": "consistency",
      "group": [
        "tantalises",
        "tantalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2019",
      "type": "consistency",
      "group": [
        "tantalising",
        "tantalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2020",
      "type": "consistency",
      "group": [
        "tantalisinglier",
        "tantalizinglier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2021",
      "type": "consistency",
      "group": [
        "tantalisinglies",
        "tantalizinglies"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2022",
      "type": "consistency",
      "group": [
        "tantalisingliest",
        "tantalizingliest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2023",
      "type": "consistency",
      "group": [
        "tantalisingly",
        "tantalizingly"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2024",
      "type": "consistency",
      "group": [
        "tantalisings",
        "tantalizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2025",
      "type": "consistency",
      "group": [
        "tasseled",
        "tasselled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2026",
      "type": "consistency",
      "group": [
        "tasseling",
        "tasselling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2027",
      "type": "consistency",
      "group": [
        "teetotaler",
        "teetotaller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2028",
      "type": "consistency",
      "group": [
        "teetotalers",
        "teetotallers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2029",
      "type": "consistency",
      "group": [
        "temporise",
        "temporize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2030",
      "type": "consistency",
      "group": [
        "temporised",
        "temporized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2031",
      "type": "consistency",
      "group": [
        "temporises",
        "temporizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2032",
      "type": "consistency",
      "group": [
        "temporising",
        "temporizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2033",
      "type": "consistency",
      "group": [
        "temporisings",
        "temporizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2034",
      "type": "consistency",
      "group": [
        "tenderise",
        "tenderize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2035",
      "type": "consistency",
      "group": [
        "tenderised",
        "tenderized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2036",
      "type": "consistency",
      "group": [
        "tenderiser",
        "tenderizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2037",
      "type": "consistency",
      "group": [
        "tenderisers",
        "tenderizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2038",
      "type": "consistency",
      "group": [
        "tenderises",
        "tenderizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2039",
      "type": "consistency",
      "group": [
        "tenderising",
        "tenderizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2040",
      "type": "consistency",
      "group": [
        "terrorise",
        "terrorize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2041",
      "type": "consistency",
      "group": [
        "terrorised",
        "terrorized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2042",
      "type": "consistency",
      "group": [
        "terrorises",
        "terrorizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2043",
      "type": "consistency",
      "group": [
        "terrorising",
        "terrorizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2044",
      "type": "consistency",
      "group": [
        "theater",
        "theatre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2045",
      "type": "consistency",
      "group": [
        "theaters",
        "theatres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2046",
      "type": "consistency",
      "group": [
        "theorise",
        "theorize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2047",
      "type": "consistency",
      "group": [
        "theorised",
        "theorized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2048",
      "type": "consistency",
      "group": [
        "theorises",
        "theorizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2049",
      "type": "consistency",
      "group": [
        "theorising",
        "theorizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2050",
      "type": "consistency",
      "group": [
        "thraldom",
        "thralldom"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2051",
      "type": "consistency",
      "group": [
        "thraldoms",
        "thralldoms"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2052",
      "type": "consistency",
      "group": [
        "throughway",
        "thruway"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2053",
      "type": "consistency",
      "group": [
        "throughways",
        "thruways"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2054",
      "type": "consistency",
      "group": [
        "tidbit",
        "titbit"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2055",
      "type": "consistency",
      "group": [
        "tidbits",
        "titbits"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2056",
      "type": "consistency",
      "group": [
        "timor",
        "timour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2057",
      "type": "consistency",
      "group": [
        "tinseled",
        "tinselled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2058",
      "type": "consistency",
      "group": [
        "tinseling",
        "tinselling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2059",
      "type": "consistency",
      "group": [
        "tire",
        "tyre"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2060",
      "type": "consistency",
      "group": [
        "tires",
        "tyres"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2061",
      "type": "consistency",
      "group": [
        "totaled",
        "totalled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2062",
      "type": "consistency",
      "group": [
        "totaling",
        "totalling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2063",
      "type": "consistency",
      "group": [
        "toweled",
        "towelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2064",
      "type": "consistency",
      "group": [
        "toweling",
        "towelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2065",
      "type": "consistency",
      "group": [
        "towelings",
        "towellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2066",
      "type": "consistency",
      "group": [
        "toxaemia",
        "toxemia"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2067",
      "type": "consistency",
      "group": [
        "toxaemias",
        "toxemias"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2068",
      "type": "consistency",
      "group": [
        "trammeled",
        "trammelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2069",
      "type": "consistency",
      "group": [
        "trammeling",
        "trammelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2070",
      "type": "consistency",
      "group": [
        "tranquilities",
        "tranquillities"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2071",
      "type": "consistency",
      "group": [
        "tranquility",
        "tranquillity"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2072",
      "type": "consistency",
      "group": [
        "tranquilize",
        "tranquillise"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2073",
      "type": "consistency",
      "group": [
        "tranquilized",
        "tranquillised"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2074",
      "type": "consistency",
      "group": [
        "tranquilizer",
        "tranquilliser"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2075",
      "type": "consistency",
      "group": [
        "tranquilizers",
        "tranquillisers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2076",
      "type": "consistency",
      "group": [
        "tranquilizes",
        "tranquillises"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2077",
      "type": "consistency",
      "group": [
        "tranquilizing",
        "tranquillising"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2078",
      "type": "consistency",
      "group": [
        "tranquilizings",
        "tranquillisings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2079",
      "type": "consistency",
      "group": [
        "traumatise",
        "traumatize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2080",
      "type": "consistency",
      "group": [
        "traumatised",
        "traumatized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2081",
      "type": "consistency",
      "group": [
        "traumatises",
        "traumatizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2082",
      "type": "consistency",
      "group": [
        "traumatising",
        "traumatizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2083",
      "type": "consistency",
      "group": [
        "traveled",
        "travelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2084",
      "type": "consistency",
      "group": [
        "traveler",
        "traveller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2085",
      "type": "consistency",
      "group": [
        "travelers",
        "travellers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2086",
      "type": "consistency",
      "group": [
        "traveling",
        "travelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2087",
      "type": "consistency",
      "group": [
        "travelings",
        "travellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2088",
      "type": "consistency",
      "group": [
        "trialed",
        "trialled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2089",
      "type": "consistency",
      "group": [
        "trialing",
        "trialling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2090",
      "type": "consistency",
      "group": [
        "tricolor",
        "tricolour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2091",
      "type": "consistency",
      "group": [
        "tricolors",
        "tricolours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2092",
      "type": "consistency",
      "group": [
        "trivialise",
        "trivialize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2093",
      "type": "consistency",
      "group": [
        "trivialised",
        "trivialized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2094",
      "type": "consistency",
      "group": [
        "trivialises",
        "trivializes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2095",
      "type": "consistency",
      "group": [
        "trivialising",
        "trivializing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2096",
      "type": "consistency",
      "group": [
        "troweled",
        "trowelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2097",
      "type": "consistency",
      "group": [
        "troweling",
        "trowelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2098",
      "type": "consistency",
      "group": [
        "tumbrel",
        "tumbril"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2099",
      "type": "consistency",
      "group": [
        "tumbrels",
        "tumbrils"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2100",
      "type": "consistency",
      "group": [
        "tumor",
        "tumour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2101",
      "type": "consistency",
      "group": [
        "tumors",
        "tumours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2102",
      "type": "consistency",
      "group": [
        "tunneled",
        "tunnelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2103",
      "type": "consistency",
      "group": [
        "tunneling",
        "tunnelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2104",
      "type": "consistency",
      "group": [
        "tunnelings",
        "tunnellings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2105",
      "type": "consistency",
      "group": [
        "tyrannise",
        "tyrannize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2106",
      "type": "consistency",
      "group": [
        "tyrannised",
        "tyrannized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2107",
      "type": "consistency",
      "group": [
        "tyrannises",
        "tyrannizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2108",
      "type": "consistency",
      "group": [
        "tyrannising",
        "tyrannizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2109",
      "type": "consistency",
      "group": [
        "tyrannisings",
        "tyrannizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2110",
      "type": "consistency",
      "group": [
        "unappetising",
        "unappetizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2111",
      "type": "consistency",
      "group": [
        "unappetisinger",
        "unappetizinger"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2112",
      "type": "consistency",
      "group": [
        "unappetisingest",
        "unappetizingest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2113",
      "type": "consistency",
      "group": [
        "unauthorised",
        "unauthorized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2114",
      "type": "consistency",
      "group": [
        "unauthorisedder",
        "unauthorizedder"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2115",
      "type": "consistency",
      "group": [
        "unauthoriseddest",
        "unauthorizeddest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2116",
      "type": "consistency",
      "group": [
        "uncivilised",
        "uncivilized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2117",
      "type": "consistency",
      "group": [
        "unequaled",
        "unequalled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2118",
      "type": "consistency",
      "group": [
        "unequaledder",
        "unequalledder"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2119",
      "type": "consistency",
      "group": [
        "unequaleddest",
        "unequalleddest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2120",
      "type": "consistency",
      "group": [
        "unfavorable",
        "unfavourable"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2121",
      "type": "consistency",
      "group": [
        "unfavorabler",
        "unfavourabler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2122",
      "type": "consistency",
      "group": [
        "unfavorables",
        "unfavourables"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2123",
      "type": "consistency",
      "group": [
        "unfavorablest",
        "unfavourablest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2124",
      "type": "consistency",
      "group": [
        "unfavorablier",
        "unfavourablier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2125",
      "type": "consistency",
      "group": [
        "unfavorabliest",
        "unfavourabliest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2126",
      "type": "consistency",
      "group": [
        "unfavorably",
        "unfavourably"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2127",
      "type": "consistency",
      "group": [
        "uninitialised",
        "uninitialized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2128",
      "type": "consistency",
      "group": [
        "unionisation",
        "unionization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2129",
      "type": "consistency",
      "group": [
        "unionisations",
        "unionizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2130",
      "type": "consistency",
      "group": [
        "unionise",
        "unionize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2131",
      "type": "consistency",
      "group": [
        "unionised",
        "unionized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2132",
      "type": "consistency",
      "group": [
        "unionises",
        "unionizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2133",
      "type": "consistency",
      "group": [
        "unionising",
        "unionizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2134",
      "type": "consistency",
      "group": [
        "unlabeled",
        "unlabelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2135",
      "type": "consistency",
      "group": [
        "unlabeledder",
        "unlabelledder"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2136",
      "type": "consistency",
      "group": [
        "unlabeleddest",
        "unlabelleddest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2137",
      "type": "consistency",
      "group": [
        "unorganised",
        "unorganized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2138",
      "type": "consistency",
      "group": [
        "unraveled",
        "unravelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2139",
      "type": "consistency",
      "group": [
        "unraveling",
        "unravelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2140",
      "type": "consistency",
      "group": [
        "unrealise",
        "unrealize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2141",
      "type": "consistency",
      "group": [
        "unrealised",
        "unrealized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2142",
      "type": "consistency",
      "group": [
        "unrealises",
        "unrealizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2143",
      "type": "consistency",
      "group": [
        "unrealising",
        "unrealizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2144",
      "type": "consistency",
      "group": [
        "unrealisings",
        "unrealizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2145",
      "type": "consistency",
      "group": [
        "unrecognisable",
        "unrecognizable"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2146",
      "type": "consistency",
      "group": [
        "unrecognisabler",
        "unrecognizabler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2147",
      "type": "consistency",
      "group": [
        "unrecognisablest",
        "unrecognizablest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2148",
      "type": "consistency",
      "group": [
        "unrecognised",
        "unrecognized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2149",
      "type": "consistency",
      "group": [
        "unrivaled",
        "unrivalled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2150",
      "type": "consistency",
      "group": [
        "unrivaledder",
        "unrivalledder"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2151",
      "type": "consistency",
      "group": [
        "unrivaleddest",
        "unrivalleddest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2152",
      "type": "consistency",
      "group": [
        "unsavorier",
        "unsavourier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2153",
      "type": "consistency",
      "group": [
        "unsavories",
        "unsavouries"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2154",
      "type": "consistency",
      "group": [
        "unsavoriest",
        "unsavouriest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2155",
      "type": "consistency",
      "group": [
        "unsavory",
        "unsavoury"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2156",
      "type": "consistency",
      "group": [
        "unshakable",
        "unshakeable"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2157",
      "type": "consistency",
      "group": [
        "updraft",
        "updraught"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2158",
      "type": "consistency",
      "group": [
        "updrafts",
        "updraughts"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2159",
      "type": "consistency",
      "group": [
        "urbanisation",
        "urbanization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2160",
      "type": "consistency",
      "group": [
        "urbanisations",
        "urbanizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2161",
      "type": "consistency",
      "group": [
        "urbanise",
        "urbanize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2162",
      "type": "consistency",
      "group": [
        "urbanised",
        "urbanized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2163",
      "type": "consistency",
      "group": [
        "urbanises",
        "urbanizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2164",
      "type": "consistency",
      "group": [
        "urbanising",
        "urbanizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2165",
      "type": "consistency",
      "group": [
        "utilisation",
        "utilization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2166",
      "type": "consistency",
      "group": [
        "utilisations",
        "utilizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2167",
      "type": "consistency",
      "group": [
        "utilise",
        "utilize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2168",
      "type": "consistency",
      "group": [
        "utilised",
        "utilized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2169",
      "type": "consistency",
      "group": [
        "utilises",
        "utilizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2170",
      "type": "consistency",
      "group": [
        "utilising",
        "utilizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2171",
      "type": "consistency",
      "group": [
        "valor",
        "valour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2172",
      "type": "consistency",
      "group": [
        "valors",
        "valours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2173",
      "type": "consistency",
      "group": [
        "vandalise",
        "vandalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2174",
      "type": "consistency",
      "group": [
        "vandalised",
        "vandalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2175",
      "type": "consistency",
      "group": [
        "vandalises",
        "vandalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2176",
      "type": "consistency",
      "group": [
        "vandalising",
        "vandalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2177",
      "type": "consistency",
      "group": [
        "vapor",
        "vapour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2178",
      "type": "consistency",
      "group": [
        "vapored",
        "vapoured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2179",
      "type": "consistency",
      "group": [
        "vaporing",
        "vapouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2180",
      "type": "consistency",
      "group": [
        "vaporings",
        "vapourings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2181",
      "type": "consistency",
      "group": [
        "vaporisation",
        "vaporization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2182",
      "type": "consistency",
      "group": [
        "vaporisations",
        "vaporizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2183",
      "type": "consistency",
      "group": [
        "vaporise",
        "vaporize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2184",
      "type": "consistency",
      "group": [
        "vaporised",
        "vaporized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2185",
      "type": "consistency",
      "group": [
        "vaporiser",
        "vaporizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2186",
      "type": "consistency",
      "group": [
        "vaporisers",
        "vaporizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2187",
      "type": "consistency",
      "group": [
        "vaporises",
        "vaporizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2188",
      "type": "consistency",
      "group": [
        "vaporising",
        "vaporizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2189",
      "type": "consistency",
      "group": [
        "vapors",
        "vapours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2190",
      "type": "consistency",
      "group": [
        "vaporware",
        "vapourware"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2191",
      "type": "consistency",
      "group": [
        "varicolored",
        "varicoloured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2192",
      "type": "consistency",
      "group": [
        "varicoloredder",
        "varicolouredder"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2193",
      "type": "consistency",
      "group": [
        "varicoloreddest",
        "varicoloureddest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2194",
      "type": "consistency",
      "group": [
        "varicoloreds",
        "varicoloureds"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2195",
      "type": "consistency",
      "group": [
        "verbalise",
        "verbalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2196",
      "type": "consistency",
      "group": [
        "verbalised",
        "verbalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2197",
      "type": "consistency",
      "group": [
        "verbalises",
        "verbalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2198",
      "type": "consistency",
      "group": [
        "verbalising",
        "verbalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2199",
      "type": "consistency",
      "group": [
        "victimisation",
        "victimization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2200",
      "type": "consistency",
      "group": [
        "victimisations",
        "victimizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2201",
      "type": "consistency",
      "group": [
        "victimise",
        "victimize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2202",
      "type": "consistency",
      "group": [
        "victimised",
        "victimized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2203",
      "type": "consistency",
      "group": [
        "victimises",
        "victimizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2204",
      "type": "consistency",
      "group": [
        "victimising",
        "victimizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2205",
      "type": "consistency",
      "group": [
        "victualed",
        "victualled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2206",
      "type": "consistency",
      "group": [
        "victualing",
        "victualling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2207",
      "type": "consistency",
      "group": [
        "vigor",
        "vigour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2208",
      "type": "consistency",
      "group": [
        "vigors",
        "vigours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2209",
      "type": "consistency",
      "group": [
        "visualisation",
        "visualization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2210",
      "type": "consistency",
      "group": [
        "visualisations",
        "visualizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2211",
      "type": "consistency",
      "group": [
        "visualise",
        "visualize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2212",
      "type": "consistency",
      "group": [
        "visualised",
        "visualized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2213",
      "type": "consistency",
      "group": [
        "visualises",
        "visualizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2214",
      "type": "consistency",
      "group": [
        "visualising",
        "visualizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2215",
      "type": "consistency",
      "group": [
        "vitalise",
        "vitalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2216",
      "type": "consistency",
      "group": [
        "vitalised",
        "vitalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2217",
      "type": "consistency",
      "group": [
        "vitalises",
        "vitalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2218",
      "type": "consistency",
      "group": [
        "vitalising",
        "vitalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2219",
      "type": "consistency",
      "group": [
        "vitalisings",
        "vitalizings"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2220",
      "type": "consistency",
      "group": [
        "vocalisation",
        "vocalization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2221",
      "type": "consistency",
      "group": [
        "vocalisations",
        "vocalizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2222",
      "type": "consistency",
      "group": [
        "vocalise",
        "vocalize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2223",
      "type": "consistency",
      "group": [
        "vocalised",
        "vocalized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2224",
      "type": "consistency",
      "group": [
        "vocalises",
        "vocalizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2225",
      "type": "consistency",
      "group": [
        "vocalising",
        "vocalizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2226",
      "type": "consistency",
      "group": [
        "vulcanisation",
        "vulcanization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2227",
      "type": "consistency",
      "group": [
        "vulcanisations",
        "vulcanizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2228",
      "type": "consistency",
      "group": [
        "vulcanise",
        "vulcanize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2229",
      "type": "consistency",
      "group": [
        "vulcanised",
        "vulcanized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2230",
      "type": "consistency",
      "group": [
        "vulcanises",
        "vulcanizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2231",
      "type": "consistency",
      "group": [
        "vulcanising",
        "vulcanizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2232",
      "type": "consistency",
      "group": [
        "vulgarisation",
        "vulgarization"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2233",
      "type": "consistency",
      "group": [
        "vulgarisations",
        "vulgarizations"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2234",
      "type": "consistency",
      "group": [
        "vulgarise",
        "vulgarize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2235",
      "type": "consistency",
      "group": [
        "vulgarised",
        "vulgarized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2236",
      "type": "consistency",
      "group": [
        "vulgarises",
        "vulgarizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2237",
      "type": "consistency",
      "group": [
        "vulgarising",
        "vulgarizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2238",
      "type": "consistency",
      "group": [
        "watercolor",
        "watercolour"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2239",
      "type": "consistency",
      "group": [
        "watercolored",
        "watercoloured"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2240",
      "type": "consistency",
      "group": [
        "watercoloring",
        "watercolouring"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2241",
      "type": "consistency",
      "group": [
        "watercolors",
        "watercolours"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2242",
      "type": "consistency",
      "group": [
        "weaseled",
        "weaselled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2243",
      "type": "consistency",
      "group": [
        "weaseling",
        "weaselling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2244",
      "type": "consistency",
      "group": [
        "weatherise",
        "weatherize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2245",
      "type": "consistency",
      "group": [
        "weatherised",
        "weatherized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2246",
      "type": "consistency",
      "group": [
        "weatherises",
        "weatherizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2247",
      "type": "consistency",
      "group": [
        "weatherising",
        "weatherizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2248",
      "type": "consistency",
      "group": [
        "westernise",
        "westernize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2249",
      "type": "consistency",
      "group": [
        "westernised",
        "westernized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2250",
      "type": "consistency",
      "group": [
        "westernises",
        "westernizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2251",
      "type": "consistency",
      "group": [
        "westernising",
        "westernizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2252",
      "type": "consistency",
      "group": [
        "whir",
        "whirr"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2253",
      "type": "consistency",
      "group": [
        "whirrs",
        "whirs"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2254",
      "type": "consistency",
      "group": [
        "whiskeys",
        "whiskies"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2255",
      "type": "consistency",
      "group": [
        "whiskey",
        "whisky"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2256",
      "type": "consistency",
      "group": [
        "whiz",
        "whizz"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2257",
      "type": "consistency",
      "group": [
        "wilful",
        "willful"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2258",
      "type": "consistency",
      "group": [
        "wilfuler",
        "willfuler"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2259",
      "type": "consistency",
      "group": [
        "wilfulest",
        "willfulest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2260",
      "type": "consistency",
      "group": [
        "wilfullier",
        "willfullier"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2261",
      "type": "consistency",
      "group": [
        "wilfulliest",
        "willfulliest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2262",
      "type": "consistency",
      "group": [
        "wilfully",
        "willfully"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2263",
      "type": "consistency",
      "group": [
        "wilfulness",
        "willfulness"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2264",
      "type": "consistency",
      "group": [
        "winterise",
        "winterize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2265",
      "type": "consistency",
      "group": [
        "winterised",
        "winterized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2266",
      "type": "consistency",
      "group": [
        "winterises",
        "winterizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2267",
      "type": "consistency",
      "group": [
        "winterising",
        "winterizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2268",
      "type": "consistency",
      "group": [
        "womanise",
        "womanize"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2269",
      "type": "consistency",
      "group": [
        "womanised",
        "womanized"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2270",
      "type": "consistency",
      "group": [
        "womaniser",
        "womanizer"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2271",
      "type": "consistency",
      "group": [
        "womanisers",
        "womanizers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2272",
      "type": "consistency",
      "group": [
        "womanises",
        "womanizes"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2273",
      "type": "consistency",
      "group": [
        "womanising",
        "womanizing"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2274",
      "type": "consistency",
      "group": [
        "woolen",
        "woollen"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2275",
      "type": "consistency",
      "group": [
        "woolenner",
        "woollenner"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2276",
      "type": "consistency",
      "group": [
        "woolennest",
        "woollennest"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2277",
      "type": "consistency",
      "group": [
        "woolens",
        "woollens"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2278",
      "type": "consistency",
      "group": [
        "worshiped",
        "worshipped"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2279",
      "type": "consistency",
      "group": [
        "worshiper",
        "worshipper"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2280",
      "type": "consistency",
      "group": [
        "worshipers",
        "worshippers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2281",
      "type": "consistency",
      "group": [
        "worshiping",
        "worshipping"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2282",
      "type": "consistency",
      "group": [
        "yodeled",
        "yodelled"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2283",
      "type": "consistency",
      "group": [
        "yodeler",
        "yodeller"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2284",
      "type": "consistency",
      "group": [
        "yodelers",
        "yodellers"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    },
    {
      "id": "consistency-us-uk-2285",
      "type": "consistency",
      "group": [
        "yodeling",
        "yodelling"
      ],
      "message": "Inconsistent US/UK spelling detected",
      "severity": "info"
    }
  ]
}
```