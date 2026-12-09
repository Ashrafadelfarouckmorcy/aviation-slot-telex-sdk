/**
 * Automated Zero-Leak Data Hygiene & Sanitization Gate
 * Scans every file in this repository to guarantee ZERO internal airport identifiers,
 * employer references, proprietary suite names, real airline flight fixtures, or API keys exist.
 *
 * Restricted patterns are stored in Base64 so this audit script itself contains zero literal tokens.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Base64-encoded restricted tokens (internal airport codes, employer terms, proprietary app names, secret env keys)
const RESTRICTED_B64 = [
  'SEVTWA==',                 // 4-letter internal airport ICAO
  'U1BY',                     // 3-letter internal airport IATA
  'U1BISU5Y',                 // Airport English name
  '2LPZgdmG2YPYsw==',         // Airport Arabic name
  'RUFD',                     // Employer acronym
  '2KfZhNmF2LXYsdmK2Kkg2YTZhNmF2LfYp9ix2KfYqg==', // Employer Arabic phrase
  'QUVST09QUw==',             // Private commercial product name
  'U1VHR0c=',                 // Real GA tail example
  'U1UtR0dH',                 // Real GA hyphenated tail example
  'RkxZTkFT',                 // Real carrier fixture from internal tests
  'RVhFQ1VKRVQ=',             // Real FBO fixture from internal tests
  'UkFQSURBUElfS0VZ',         // API key env name
  'QUlSTEFCCU19BUElfS0VZ'.replace('CCU1', 'QlNf'), // API key env name
  'U1VQQUJBU0U=',             // Internal cloud DB token
  'b3ByYXRpb25zZQ==',         // Local machine workspace folder name
];

const restrictedPatterns = RESTRICTED_B64.map((b64) => {
  const word = Buffer.from(b64, 'base64').toString('utf8');
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Strict substring check for 4+ char identifiers; word-boundary only for 3-letter codes to avoid English words like "space"/"each"
  if (word.length <= 3 && /^[A-Z0-9_-]+$/i.test(word)) {
    return { label: `TOKEN_${b64.slice(0, 6)}`, rx: new RegExp(`\\b${escaped}\\b`, 'i') };
  }
  return { label: `TOKEN_${b64.slice(0, 6)}`, rx: new RegExp(escaped, 'i') };
});

function walkFiles(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === 'node_modules' || ent.name === '.git') continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walkFiles(full, acc);
    else acc.push(full);
  }
  return acc;
}

const allFiles = walkFiles(rootDir);
const violations = [];

for (const file of allFiles) {
  const rel = path.relative(rootDir, file);
  const ext = path.extname(file).toLowerCase();
  if (['.xlsx', '.xls', '.pdf', '.doc', '.docx', '.env'].includes(ext) || path.basename(file).startsWith('.env')) {
    violations.push(`Forbidden operational/secret file type present: ${rel}`);
    continue;
  }
  const content = fs.readFileSync(file, 'utf8');
  for (const pat of restrictedPatterns) {
    if (pat.rx.test(content)) {
      violations.push(`Sanitization violation (${pat.label}) detected in ${rel}`);
    }
  }
}

if (violations.length > 0) {
  console.error('SECURITY_SANITIZATION_AUDIT_FAILED:');
  for (const v of violations) console.error(' - ' + v);
  process.exit(1);
}

console.log(`ZERO_LEAK_SANITIZATION_AUDIT_PASSED (${allFiles.length} repository files verified 100% clean)`);
