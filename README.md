# aviation-slot-telex-sdk ✈️

**Zero-dependency, clean-room TypeScript / JavaScript parser, validator, CLI, and interactive playground for standard aviation airport slot & schedule coordination telexes (`SCR`, `SMA`, `SIR`, `SAQ`, `SHL`, `SAL`, `WCR`, `WMA`, `WSH`, `WIR`, `GCR`).**

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-sky.svg)](./package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue.svg)](./tsconfig.json)

> **Legal & Operational Disclaimer:** This repository is an independent clean-room open-source developer library containing **100% synthetic test fixtures**. It is **not** affiliated with or endorsed by IATA, ICAO, EUROCONTROL, or any aviation authority/employer, and is **not** certified for live safety-critical dispatch. Read [NOTICE_AND_DISCLAIMER.md](./NOTICE_AND_DISCLAIMER.md) for full details.

---

## Why This Library Exists

Most open-source aviation repositories on GitHub focus on ADS-B flight tracking or METAR weather decoding, leaving a major gap in **Airport Slot Coordination & Schedule Planning (`Ground Ops / Slot Desk`)**.

`aviation-slot-telex-sdk` bridges that gap with a deterministic, zero-dependency engine that runs identically in **Node.js**, **TypeScript backends**, **CLI pipelines**, and **offline browser apps**:

- **Multi-Message Telex Parsing:** Parses turnaround (`arr + dep`), single-leg arrival, single-leg departure, and short query lines across `SCR`, `SMA`, `SIR`, `SAQ`, `SHL`, `SAL`, `WCR`, `WMA`, `WSH`, `WIR`, and General/Business Aviation `GCR` messages.
- **Strict Header & Footer Isolation:** Cleanly separates `/REF` IDs, `REYT` references, `SI` supplementary remarks, and `GI` signatures so free-text footers never create phantom movements.
- **Over-Midnight & Split-Overnight Chronology:** Handles `+1` / `+2` midnight indicators, winter-season year-wrap (`NOV/DEC` → `JAN/FEB/MAR`), and consecutive arrival/departure split-overnight ground-time checks.
- **Configurable Aerodrome Infrastructure Validation:** Optional per-airport `RunwayProfile` checks for Minimum Turnaround Time (`MCT`), runway length/width, wingspan limits, and `ACN/PCN` pavement overload tolerances (`10%` rigid `/R/`, `5%` flexible `/F/`). Built-in catalog ACN figures are nominal illustrative references; pass exact station/aircraft ACN/ACR rules via `mctRules` for real evaluations.
- **Telex Serializer (`formatSlotTelex`):** Generates clean formatted coordination telexes from structured JSON objects.
- **Interactive Browser Playground (`demo/index.html`):** Ready for 1-click **GitHub Pages** hosting with zero server setup.

---

## Repository Contents (What Is Included)

```text
aviation-slot-telex-sdk/
├── src/index.ts                         # Pure TypeScript SDK source (zero dependencies)
├── dist/slot-telex-sdk.mjs              # Pre-built ES Module bundle
├── dist/slot-telex-sdk.cjs              # Pre-built CommonJS bundle
├── bin/slot-telex.mjs                   # Command-Line Interface (CLI)
├── demo/index.html                      # Standalone Interactive Live Playground (GitHub Pages ready)
├── examples/sample_scr.txt              # Synthetic sample SCR coordination telex
├── tests/run_tests.mjs                  # 18 automated synthetic unit test suites
├── tests/security_sanitization_audit.mjs# Automated zero-leak data hygiene gate
├── NOTICE_AND_DISCLAIMER.md             # Legal, trademark & operational safety disclaimers (EN/AR)
├── SECURITY.md                          # Public issue data-hygiene policy
└── LICENSE                              # MIT License
```

---

## Quick Start (JavaScript / TypeScript)

```ts
import {
  AviationSlotEngine,
  SlotScheduleValidator,
  HistoricalShlParser,
  formatSlotTelex,
} from './dist/slot-telex-sdk.mjs';

const engine = new AviationSlotEngine({
  airportCode: 'AAA',
  runwayProfile: {
    pcnRaw: '80/F/B/W/T',
    length: 3200,
    width: 45,
    maxCommercialApronSpan: 65.0,
  },
});

const rawTelex = `
SCR
/REF-W26-DEMO-001
W26
15OCT
AAA
NXX101 XX102 25OCT27MAR 1234567 180320 LHR0815 0925LHR JJ
SI DEMO SYNTHETIC SCHEDULE REQUEST
GI BRGDS SAMPLE AIRLINE SLOT DESK
`;

const result = engine.parseMessage(rawTelex);
console.log(result.totalSegments); // 1
console.log(result.data[0]);
// {
//   flightNo: 'XX101 / XX102',
//   actionCode: 'N',
//   season: 'W26',
//   startDate: '25OCT',
//   endDate: '27MAR',
//   daysOfOp: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
//   acType: '320',
//   pax: '180',
//   org: 'LHR', sta: '0815',
//   std: '0925', des: 'LHR',
//   arrSvc: 'J', depSvc: 'J', ...
// }
```

---

## Command-Line Usage (CLI)

```bash
node ./bin/slot-telex.mjs parse ./examples/sample_scr.txt --pcn 80/F/B/W/T --rwy-len 3200
```

---

## Live Interactive Demo (GitHub Pages)

Try it live in your browser: https://ashrafadelfarouckmorcy.github.io/aviation-slot-telex-sdk/demo/

Or open [`demo/index.html`](./demo/index.html) directly offline in any modern browser.

---

## Running Tests & Data-Hygiene Verification

```bash
npm test
```

---

## نبذة بالعربية

مكتبة برمجية مفتوحة المصدر (`TypeScript / JavaScript`) خالية من أي اعتماديات خارجية (`Zero-Dependency`) لتفكيك وفحص وإنشاء برقيات تنسيق الخانات الزمنية للمطارات (`SCR, SMA, SIR, SAQ, SHL, SAL, GCR`) مع أداة سطر أوامر `CLI` وصفحة تجربة تفاعلية مستقلة `demo/index.html` جاهزة للنشر عبر `GitHub Pages`. جميع الأمثلة والاختبارات افتراضية ومجردة بنسبة 100% ومحمية بترخيص `MIT` وإخلاء المسؤولية المرفق في [`NOTICE_AND_DISCLAIMER.md`](./NOTICE_AND_DISCLAIMER.md).
