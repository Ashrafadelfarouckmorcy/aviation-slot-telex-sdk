import {
  AviationSlotEngine,
  SlotScheduleValidator,
  HistoricalShlParser,
  checkAcnPcnCompatibility,
  formatSlotTelex,
  getSlotMessageTypeInfo,
} from '../dist/slot-telex-sdk.mjs';

function assert(cond, name, detail = '') {
  if (!cond) {
    throw new Error(`[TEST_FAILED] ${name}${detail ? ' — ' + detail : ''}`);
  }
}

let passed = 0;

const engine = new AviationSlotEngine({
  mct: 45,
  airportCode: 'AAA',
  runwayProfile: {
    pcn: 80,
    pcnRaw: '80/F/B/W/T',
    length: 3400,
    width: 45,
    maxCommercialApronSpan: 65.0,
    maxGaApronSpan: 75.0,
    gaApronPcnRaw: '65/R/A/W/T',
    codeName: 'RWY 09/27',
  },
});

// 1. Standard SCR Turnaround + Header/Footer Isolation
{
  const msg = [
    'SCR',
    '/REF-W26-SYNTH-001',
    'W26',
    '15OCT',
    'AAA',
    'NXX101 XX102 25OCT27MAR 1234567 180320 LHR0800 0910LHR JJ',
    'SI SYNTHETIC SEASONAL SERIES REQUEST',
    'GI BRGDS DEMO AIRLINE SLOT DESK',
  ].join('\n');
  const batch = engine.parseMessage(msg);
  const head = engine.parse(msg);
  assert(batch.totalSegments === 1, 'Suite 01: segment count', String(batch.totalSegments));
  assert(head.arrFlt === 'XX101' && head.depFlt === 'XX102', 'Suite 01: flight numbers');
  assert(head.org === 'LHR' && head.des === 'LHR', 'Suite 01: station codes');
  assert(head.messageRefId === 'REF-W26-SYNTH-001', 'Suite 01: reference ID');
  assert(head.siRemarks === 'SYNTHETIC SEASONAL SERIES REQUEST', 'Suite 01: SI isolation');
  assert(head.giSignature === 'BRGDS DEMO AIRLINE SLOT DESK', 'Suite 01: GI isolation');
  assert(batch.validation.length === 0, 'Suite 01: zero violations');
  passed++;
}

// 2. GCR Business Aviation Tail Registration Inference
{
  const gcr = [
    'GCR',
    'W26',
    '18NOV',
    'AAA',
    'NN900ZZ N900ZZ 10DEC10DEC 0003000 000G65 LBG1000 1400LBG DD',
    'NG-DEMO G-DEMO 12DEC12DEC 0000060 000CL6 ZRH0900 1300ZRH DD',
    'SI REQUEST GA APRON PARKING',
    'GI BRGDS DEMO FBO OPS',
  ].join('\n');
  const batch = engine.parseMessage(gcr);
  assert(batch.totalSegments === 2, 'Suite 02: GCR 2 movements');
  assert(batch.data[0].reg === 'N900ZZ' && batch.data[1].reg === 'G-DEMO', 'Suite 02: tail registration inference');
  assert(batch.validation.length === 0, 'Suite 02: GCR valid');
  passed++;
}

// 3. Over-Midnight (+1) Turnaround Chronology
{
  const msg = [
    'SCR',
    'W26',
    '15OCT',
    'AAA',
    'NXX301 XX302 01NOV20MAR 1234567 186321 FRA2330 00451FRA JJ',
  ].join('\n');
  const head = engine.parse(msg);
  const val = engine.validate(head);
  assert(head.overMidnightIndicator === 1, 'Suite 03: overMidnightIndicator === 1');
  assert(val.turnAround === 75 && val.isValid, 'Suite 03: 75m turnaround valid');
  passed++;
}

// 4. Missing Over-Midnight Chronological Error Detection
{
  const msg = [
    'SCR',
    'W26',
    '15OCT',
    'AAA',
    'NXX303 XX304 01NOV20MAR 1234567 180320 FRA2330 0045FRA JJ',
  ].join('\n');
  const batch = engine.parseMessage(msg);
  assert(batch.validation.some((e) => e.includes('Chronological Error')), 'Suite 04: catches missing +1 indicator');
  passed++;
}

// 5. MCT & Super-Heavy A380 Infrastructure Rejection (ACN 115 vs PCN 80/F + 79.8m Span + 30m Turn)
{
  const msg = [
    'SCR',
    'W26',
    '15OCT',
    'AAA',
    'NZZ901 ZZ902 01DEC20DEC 1000500 510388 JFK1100 1130JFK JJ',
  ].join('\n');
  const batch = engine.parseMessage(msg);
  assert(batch.validation.some((e) => e.includes('PCN Violation')), 'Suite 05: catches A380 PCN overload');
  assert(batch.validation.some((e) => e.includes('Apron Stand Violation')), 'Suite 05: catches A380 wingspan');
  assert(batch.validation.some((e) => e.includes('MCT Violation')), 'Suite 05: catches 30m < 85m MCT');
  passed++;
}

// 6. SIR Short Query Line Parsing (Zero Phantom Errors)
{
  const sir = ['SIR', 'W26', '20NOV', 'AAA', 'QXX 25OCT27MAR', 'GI BRGDS PLANNING'].join('\n');
  const batch = engine.parseMessage(sir);
  assert(batch.totalSegments === 1, 'Suite 06: SIR 1 query segment');
  assert(batch.data[0].actionCode === 'Q', 'Suite 06: action code Q');
  assert(batch.validation.length === 0, 'Suite 06: zero infrastructure errors on query');
  passed++;
}

// 7. Single-Leg Arrival vs Single-Leg Departure Disambiguation
{
  const single = [
    'SCR',
    'W26',
    '15OCT',
    'AAA',
    'NXX501 10DEC10DEC 0003000 180320 AMS2215 J',
    'NXX502 11DEC11DEC 0000400 180320 0630AMS J',
  ].join('\n');
  const batch = engine.parseMessage(single);
  assert(batch.totalSegments === 2, 'Suite 07: 2 single-leg movements');
  assert(batch.data[0].sta === '2215' && !batch.data[0].std, 'Suite 07: leg 1 is arrival');
  assert(batch.data[1].std === '0630' && !batch.data[1].sta, 'Suite 07: leg 2 is departure');
  assert(batch.validation.length === 0, 'Suite 07: split overnight 495m valid');
  passed++;
}

// 8. Split Overnight MCT Violation Detection across Consecutive Lines
{
  const badSplit = [
    'SCR',
    'W26',
    '15OCT',
    'AAA',
    'NXX601 10DEC10DEC 0003000 180320 AMS2350 J',
    'NXX602 11DEC11DEC 0000400 180320 0015AMS J',
  ].join('\n');
  const batch = engine.parseMessage(badSplit);
  assert(batch.validation.some((e) => e.includes('Split Overnight')), 'Suite 08: catches 25m split overnight < 40m MCT');
  passed++;
}

// 9. Winter Season Chronology Wrap (NOV -> MAR next year)
{
  const parsed = engine.parse('SCR\nW26\n15OCT\nAAA\nNXX101 XX102 15NOV20MAR 1234567 180320 LHR0800 0910LHR JJ');
  const sched = SlotScheduleValidator.validate(parsed);
  assert(sched.isValid && sched.errors.length === 0, 'Suite 09: winter season wrap NOV -> MAR valid');
  passed++;
}

// 10. Historical SHL Parser & Return Date Resolution
{
  const shl = [
    'SHL',
    'S26',
    '12JAN',
    'AAA',
    'HXX701 XX702 29MAR24OCT 1234567 180320 CDG0700 0805CDG JJ',
    'DXX703 XX704 29MAR24OCT 0000067 180320 CDG1200 1305CDG JJ',
  ].join('\n');
  const records = HistoricalShlParser.parse(shl, 'S26');
  assert(records.length === 2, 'Suite 10: SHL 2 records');
  assert(records[0].actionCode === 'H' && !records[0].returnedDate, 'Suite 10: H record kept');
  assert(records[1].actionCode === 'D' && records[1].returnedDate === '2026-01-12', 'Suite 10: D return date resolved');
  passed++;
}

// 11. ICAO Annex 14 Pavement Rigid (10%) vs Flexible (5%) Tolerance Math
{
  assert(checkAcnPcnCompatibility(84, '80/F/B/W/T') === true, 'Suite 11: 84 <= 80 * 1.05 (84) flexible');
  assert(checkAcnPcnCompatibility(86, '80/F/B/W/T') === false, 'Suite 11: 86 > 84 flexible');
  assert(checkAcnPcnCompatibility(87, '80/R/A/W/T') === true, 'Suite 11: 87 <= 80 * 1.10 (88) rigid');
  passed++;
}

// 12. Round-Trip Telex Serializer (formatSlotTelex -> parseMessage)
{
  const built = formatSlotTelex({
    msgType: 'SCR',
    referenceId: 'REF-BUILD-99',
    season: 'S26',
    headerDate: '01FEB',
    station: 'BBB',
    movements: [
      {
        actionCode: 'N',
        arrFlt: 'YY111',
        depFlt: 'YY112',
        startDate: '29MAR',
        endDate: '24OCT',
        daysOfOp: '1234567',
        seats: 180,
        acType: '320',
        org: 'MAD',
        sta: '1000',
        std: '1100',
        des: 'MAD',
      },
    ],
    siRemarks: 'GENERATED BY SDK',
    giSignature: 'BRGDS DEMO',
  });
  const reparsed = engine.parseMessage(built);
  const info = getSlotMessageTypeInfo('SCR');
  assert(reparsed.totalSegments === 1 && reparsed.data[0].arrFlt === 'YY111', 'Suite 12: round-trip serializer');
  assert(info.airportLevel === 'L3', 'Suite 12: metadata lookup');
  passed++;
}

console.log(`ALL_SYNTHETIC_UNIT_TESTS_PASSED (${passed}/12 suites)`);
