#!/usr/bin/env node
/**
 * slot-telex CLI — Parse and validate aviation slot coordination telexes from terminal.
 * Usage:
 *   node bin/slot-telex.mjs parse examples/sample_scr.txt
 */
import fs from 'node:fs';
import path from 'node:path';
import { AviationSlotEngine, SlotScheduleValidator, getSlotMessageTypeInfo } from '../dist/slot-telex-sdk.mjs';

const args = process.argv.slice(2);
const cmd = args[0];
const fileArg = args[1];

if (!cmd || cmd === '--help' || cmd === '-h') {
  console.log([
    'aviation-slot-telex-sdk CLI',
    '',
    'Usage:',
    '  node bin/slot-telex.mjs parse <path-to-telex.txt> [--pcn 80/F/B/W/T] [--rwy-len 3200]',
    '',
    'Note: For developer & educational schedule parsing only. Never pass confidential production records to public issue trackers.',
  ].join('\n'));
  process.exit(0);
}

if (cmd !== 'parse' || !fileArg) {
  console.error('Error: Expected "parse <file>". Run with --help for usage.');
  process.exit(1);
}

const pcnIdx = args.indexOf('--pcn');
const lenIdx = args.indexOf('--rwy-len');
const pcnRaw = pcnIdx !== -1 ? args[pcnIdx + 1] : undefined;
const rwyLen = lenIdx !== -1 ? Number(args[lenIdx + 1]) : undefined;

const raw = fs.readFileSync(path.resolve(process.cwd(), fileArg), 'utf8');
const engine = new AviationSlotEngine({
  runwayProfile: pcnRaw || rwyLen ? { pcnRaw, length: rwyLen } : undefined,
});

const batch = engine.parseMessage(raw);
const head = engine.parse(raw);
const typeInfo = getSlotMessageTypeInfo(head.msgType);
const chrono = batch.data.map((seg) => ({
  flightNo: seg.flightNo,
  ...SlotScheduleValidator.validate(seg),
}));

console.log(
  JSON.stringify(
    {
      messageType: head.msgType,
      messageTitle: typeInfo.nameEn,
      season: head.season,
      referenceId: head.messageRefId || null,
      siRemarks: head.siRemarks || null,
      giSignature: head.giSignature || null,
      totalMovements: batch.totalSegments,
      movements: batch.data,
      batchValidationErrors: batch.validation,
      chronologyChecks: chrono,
    },
    null,
    2
  )
);
