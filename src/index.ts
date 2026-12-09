/**
 * aviation-slot-telex-sdk
 * Clean-room, zero-dependency TypeScript/JavaScript parser, validator, and formatter
 * for standard aviation airport slot & schedule coordination telex messages
 * (SCR, SMA, SIR, SAQ, SHL, SAL, WCR, WMA, WSH, WIR, GCR).
 *
 * LICENSE: MIT
 * DISCLAIMER: Independent open-source developer library. Not affiliated with or endorsed
 * by IATA, ICAO, EUROCONTROL, or any airport/airline authority. Not certified for live
 * safety-critical flight dispatch without independent operational verification.
 */

export interface RunwayProfile {
  /** Numeric Pavement Classification / Rating value (e.g. 80 for PCN 80) */
  pcn?: number;
  /** Full ICAO pavement string e.g. '80/F/B/W/T' or '75/R/A/W/T' (enables Annex 14 5% flex / 10% rigid tolerance) */
  pcnRaw?: string;
  /** Usable runway length (TORA/LDA) in meters */
  length?: number;
  /** Runway width in meters */
  width?: number;
  /** Max commercial apron stand wingspan in meters */
  maxCommercialApronSpan?: number;
  /** Max general/business aviation apron stand wingspan in meters */
  maxGaApronSpan?: number;
  /** Optional GA apron pavement rating string (e.g. '65/R/A/W/T') */
  gaApronPcnRaw?: string;
  /** Runway designator label (e.g. 'RWY 09L/27R') */
  codeName?: string;
}

export interface AircraftMctRule {
  aircraft_type: string;
  mct: number;
  category?: string;
  acn?: number;
  minRunwayLength?: number;
  wingspan?: number;
}

export interface SlotEngineConfig {
  /** Default minimum turnaround time in minutes (default: 45) */
  mct?: number;
  /** Generic coordinated station code (default: 'AAA') */
  airportCode?: string;
  /** Optional custom aircraft MCT & performance rules */
  mctRules?: AircraftMctRule[];
  /** Optional airport runway & apron physical limits for infrastructure checks */
  runwayProfile?: RunwayProfile;
}

export type SlotMessageType =
  | 'SCR'
  | 'SMA'
  | 'SIR'
  | 'SAQ'
  | 'SHL'
  | 'SAL'
  | 'WSH'
  | 'WCR'
  | 'WMA'
  | 'WIR'
  | 'GCR'
  | 'UNKNOWN';

export interface ParsedSlotData {
  reg: string;
  season: string;
  acType: string;
  arrFlt: string;
  depFlt: string;
  actionCode: string;
  startDate: string;
  endDate: string;
  startDateObj: Date | null;
  endDateObj: Date | null;
  daysOfOp: string[];
  daysOfOpRaw: string;
  pax: string;
  org: string;
  sta: string;
  std: string;
  des: string;
  raw: string;
  arrSvc: string;
  depSvc: string;
  singleDate: string;
  msgType: SlotMessageType;
  siRemarks?: string;
  giSignature?: string;
  overMidnightIndicator?: number;
  messageRefId?: string;
  reytRefId?: string;
  rawOrgRoute?: string;
  rawDesRoute?: string;
  labels?: Record<string, string>;
}

export interface ParsedBatchSegment extends ParsedSlotData {
  flightNo: string;
  timeStart: string;
  timeEnd: string;
  rawLine: string;
}

export interface RiskLevel {
  level: 'CRITICAL' | 'TIGHT' | 'WARNING' | 'SAFE';
  color: string;
  label: string;
}

export interface SlotValidationReport {
  isValid: boolean;
  violations: string[];
  turnAround: number;
  risk: RiskLevel | null;
}

export interface ScheduleChronoValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export interface HistoricalSlotRecord {
  id: string;
  seasonId: string;
  flightNo: string;
  arrFlt: string;
  depFlt: string;
  org: string;
  des: string;
  startDate: string;
  endDate: string;
  daysOfOp: string;
  acType: string;
  seats: string;
  sta: string;
  std: string;
  arrSvc: string;
  depSvc: string;
  actionCode: string;
  rawText: string;
  returnedDate?: string;
}

export interface SlotMessageTypeInfo {
  code: string;
  nameEn: string;
  nameAr: string;
  airportLevel: 'L3' | 'L2' | 'L2/L3' | 'ALL';
  originRole: 'AIRLINE' | 'COORDINATOR' | 'BOTH';
  summaryEn: string;
  summaryAr: string;
}

export interface BuildTelexInput {
  msgType?: Exclude<SlotMessageType, 'UNKNOWN'>;
  referenceId?: string;
  season: string;
  headerDate: string;
  station: string;
  movements: Array<{
    actionCode: string;
    arrFlt?: string;
    depFlt?: string;
    startDate: string;
    endDate?: string;
    daysOfOp: string;
    seats: string | number;
    acType: string;
    org?: string;
    sta?: string;
    std?: string;
    overMidnight?: number;
    des?: string;
    serviceCode?: string;
  }>;
  siRemarks?: string;
  giSignature?: string;
}

/**
 * ICAO Annex 14 / ADM Part 3 pavement overload compatibility check:
 * - Rigid pavement (/R/): allows up to 10% occasional overload tolerance.
 * - Flexible pavement (/F/): allows up to 5% occasional overload tolerance.
 */
export function checkAcnPcnCompatibility(acn: number | undefined, pcnString: string | undefined): boolean {
  if (!acn || !pcnString || pcnString === '–' || pcnString === '-') return true;
  const pcn = parseFloat(pcnString);
  if (isNaN(pcn)) return true;
  const isRigid = /\/R\//i.test(pcnString);
  const maxRatio = isRigid ? 1.10 : 1.05;
  return acn <= pcn * maxRatio;
}

export const SLOT_MESSAGE_TYPES: Record<string, SlotMessageTypeInfo> = {
  SCR: {
    code: 'SCR',
    nameEn: 'Slot Clearance Request / Response',
    nameAr: 'طلب وتنسيق خانة زمنية (Slot Clearance Request)',
    airportLevel: 'L3',
    originRole: 'BOTH',
    summaryEn: 'Primary coordination message used to request, offer, confirm, modify, or cancel airport slots at Level 3 coordinated airports.',
    summaryAr: 'الرسالة القياسية لطلب أو تعديل أو تأكيد أو إلغاء الخانات الزمنية في المطارات المنسقة من المستوى الثالث.',
  },
  SMA: {
    code: 'SMA',
    nameEn: 'Schedule Movement Advice',
    nameAr: 'إشعار حركة وجدولة الرحلات (Schedule Movement Advice)',
    airportLevel: 'L2',
    originRole: 'AIRLINE',
    summaryEn: 'Advises schedule facilitators of planned movements and timetable changes at Level 2 facilitated airports.',
    summaryAr: 'إشعار يُرسل لميسّر الجداول في المطارات الميسّرة من المستوى الثاني لإبلاغه بالحركة المخططة.',
  },
  SIR: {
    code: 'SIR',
    nameEn: 'Schedule Information Request / Reply',
    nameAr: 'طلب استعلام عن جداول الخانات (Schedule Information Request)',
    airportLevel: 'L2/L3',
    originRole: 'BOTH',
    summaryEn: 'Read-only inquiry and response message to audit currently held slot records without modifying allocations.',
    summaryAr: 'رسالة استعلام ومطابقة للتحقق من الخانات المسجلة حالياً دون إجراء أي تعديل عليها.',
  },
  SAQ: {
    code: 'SAQ',
    nameEn: 'Slot Availability Query',
    nameAr: 'استعلام عن توفر السعة والخانات (Slot Availability Query)',
    airportLevel: 'L3',
    originRole: 'AIRLINE',
    summaryEn: 'Pre-request query checking open slot windows before submitting a formal clearance request.',
    summaryAr: 'استعلام مسبق لفحص الفترات الزمنية الشاغرة قبل إرسال طلب تخصيص رسمي.',
  },
  SHL: {
    code: 'SHL',
    nameEn: 'Slot Historical List',
    nameAr: 'قائمة الأسبقية التاريخية للخانات (Slot Historical List)',
    airportLevel: 'L3',
    originRole: 'COORDINATOR',
    summaryEn: 'Coordinator baseline statement listing historical slot series eligible for retention.',
    summaryAr: 'قائمة أساسية يصدرها منسق المطار بسلاسل الخانات التاريخية المستحقة للموسم القادم.',
  },
  SAL: {
    code: 'SAL',
    nameEn: 'Slot Initial Allocation List',
    nameAr: 'قائمة التخصيص الابتدائي للخانات (Slot Initial Allocation List)',
    airportLevel: 'L3',
    originRole: 'COORDINATOR',
    summaryEn: 'Initial seasonal allocation baseline issued after reviewing historical series and new submissions.',
    summaryAr: 'قائمة التوزيع الابتدائي للخانات الزمنية للموسم الجديد بعد مراجعة الطلبات الأولية.',
  },
  WCR: {
    code: 'WCR',
    nameEn: 'Waitlist Clearance Request',
    nameAr: 'طلب تحسين أو انتظار خانة زمنية (Waitlist Clearance Request)',
    airportLevel: 'L3',
    originRole: 'AIRLINE',
    summaryEn: 'Places or updates a pending slot request on the coordinator waitlist for timing improvement.',
    summaryAr: 'إدراج أو تحديث طلب على قائمة الانتظار للحصول على توقيت أفضل عند توفر سعة.',
  },
  WMA: {
    code: 'WMA',
    nameEn: 'Waitlist Movement Advice',
    nameAr: 'إشعار قائمة الانتظار للمطارات الميسّرة (Waitlist Movement Advice)',
    airportLevel: 'L2',
    originRole: 'COORDINATOR',
    summaryEn: 'Tracks pending schedule adjustments at Level 2 facilitated airports.',
    summaryAr: 'متابعة التعديلات المعلقة على الجداول في المطارات الميسّرة من المستوى الثاني.',
  },
  WSH: {
    code: 'WSH',
    nameEn: 'Waitlist Schedule History',
    nameAr: 'سجل تاريخ قائمة الانتظار (Waitlist Schedule History)',
    airportLevel: 'L2/L3',
    originRole: 'BOTH',
    summaryEn: 'Audit log of historical changes applied to waitlisted slot requests.',
    summaryAr: 'سجل تدقيق تاريخي للتغييرات السابقة على طلبات قائمة الانتظار.',
  },
  WIR: {
    code: 'WIR',
    nameEn: 'Waitlist Information Request',
    nameAr: 'استعلام عن حالة قائمة الانتظار (Waitlist Information Request)',
    airportLevel: 'L2/L3',
    originRole: 'AIRLINE',
    summaryEn: 'Queries the current status of waitlisted slot requests.',
    summaryAr: 'استفسار عن وضع وترتيب الطلبات المدرجة في قائمة الانتظار.',
  },
  GCR: {
    code: 'GCR',
    nameEn: 'General / Business Aviation Clearance Request',
    nameAr: 'طلب تصريح سلوت الطيران العام ورجال الأعمال (General Aviation Request)',
    airportLevel: 'L2/L3',
    originRole: 'BOTH',
    summaryEn: 'Coordination telex for business, general, diplomatic, or air-ambulance movements often identified by aircraft tail registration.',
    summaryAr: 'برقية تنسيق رحلات الطيران العام ورجال الأعمال والإسعاف الطائر باستخدام رقم تسجيل الطائرة أو رمز النداء.',
  },
};

export function getSlotMessageTypeInfo(codeRaw: string): SlotMessageTypeInfo {
  const code = (codeRaw || 'SCR').trim().toUpperCase();
  return (
    SLOT_MESSAGE_TYPES[code] || {
      code,
      nameEn: `Schedule Coordination Message (${code})`,
      nameAr: `رسالة تنسيق جدولة (${code})`,
      airportLevel: 'ALL',
      originRole: 'BOTH',
      summaryEn: `Standard aviation schedule/slot telex message (${code}).`,
      summaryAr: `برقية قياسية لتبادل بيانات الجدولة والخانات الزمنية (${code}).`,
    }
  );
}

/**
 * Nominal illustrative reference aircraft catalog (MCT, wingspan, runway length, nominal ACN).
 * Note: Real ICAO ACN/ACR values depend on MTOW, pavement type (Flexible/Rigid), and subgrade (A/B/C/D).
 * Supply airport- and aircraft-specific values via `SlotEngineConfig.mctRules` for real evaluations.
 */
export const ReferenceAircraftCatalog: Record<
  string,
  { mct: number; category: string; acn: number; minRunwayLength: number; wingspan: number }
> = {
  '319': { mct: 40, category: 'Narrow', acn: 38, minRunwayLength: 2000, wingspan: 35.8 },
  '320': { mct: 40, category: 'Narrow', acn: 39, minRunwayLength: 2100, wingspan: 35.8 },
  '32N': { mct: 40, category: 'Narrow', acn: 41, minRunwayLength: 2100, wingspan: 35.8 },
  '321': { mct: 45, category: 'Narrow', acn: 43, minRunwayLength: 2200, wingspan: 35.8 },
  '32Q': { mct: 45, category: 'Narrow', acn: 43, minRunwayLength: 2200, wingspan: 35.8 },
  '32X': { mct: 45, category: 'Narrow', acn: 47, minRunwayLength: 2300, wingspan: 35.8 },
  '223': { mct: 35, category: 'Narrow', acn: 33, minRunwayLength: 1900, wingspan: 35.1 },
  'BCS3': { mct: 35, category: 'Narrow', acn: 33, minRunwayLength: 1900, wingspan: 35.1 },
  '737': { mct: 40, category: 'Narrow', acn: 40, minRunwayLength: 2300, wingspan: 35.8 },
  '738': { mct: 40, category: 'Narrow', acn: 40, minRunwayLength: 2300, wingspan: 35.8 },
  '73H': { mct: 40, category: 'Narrow', acn: 40, minRunwayLength: 2300, wingspan: 35.8 },
  '73M': { mct: 40, category: 'Narrow', acn: 44, minRunwayLength: 2350, wingspan: 35.9 },
  '7M8': { mct: 40, category: 'Narrow', acn: 44, minRunwayLength: 2350, wingspan: 35.9 },
  '7M9': { mct: 45, category: 'Narrow', acn: 46, minRunwayLength: 2450, wingspan: 35.9 },
  'E90': { mct: 35, category: 'Regional', acn: 26, minRunwayLength: 1850, wingspan: 28.72 },
  'E190': { mct: 35, category: 'Regional', acn: 26, minRunwayLength: 1850, wingspan: 28.72 },
  'E95': { mct: 35, category: 'Regional', acn: 28, minRunwayLength: 1950, wingspan: 28.72 },
  'E195': { mct: 35, category: 'Regional', acn: 28, minRunwayLength: 1950, wingspan: 28.72 },
  'AT4': { mct: 25, category: 'Regional', acn: 11, minRunwayLength: 1200, wingspan: 24.57 },
  'AT7': { mct: 25, category: 'Regional', acn: 13, minRunwayLength: 1350, wingspan: 27.05 },
  'AT76': { mct: 25, category: 'Regional', acn: 13, minRunwayLength: 1350, wingspan: 27.05 },
  'CR9': { mct: 30, category: 'Regional', acn: 22, minRunwayLength: 1800, wingspan: 24.85 },
  'CRJ9': { mct: 30, category: 'Regional', acn: 22, minRunwayLength: 1800, wingspan: 24.85 },
  'DH8': { mct: 25, category: 'Regional', acn: 16, minRunwayLength: 1425, wingspan: 28.4 },
  'DH8D': { mct: 25, category: 'Regional', acn: 16, minRunwayLength: 1425, wingspan: 28.4 },
  '330': { mct: 60, category: 'Wide', acn: 65, minRunwayLength: 2500, wingspan: 60.3 },
  '332': { mct: 60, category: 'Wide', acn: 63, minRunwayLength: 2500, wingspan: 60.3 },
  '333': { mct: 60, category: 'Wide', acn: 65, minRunwayLength: 2500, wingspan: 60.3 },
  '359': { mct: 70, category: 'Wide', acn: 78, minRunwayLength: 2600, wingspan: 64.75 },
  '35K': { mct: 75, category: 'Wide', acn: 86, minRunwayLength: 2800, wingspan: 64.75 },
  '777': { mct: 75, category: 'Wide', acn: 85, minRunwayLength: 3200, wingspan: 64.8 },
  '772': { mct: 75, category: 'Wide', acn: 85, minRunwayLength: 3200, wingspan: 64.8 },
  '77W': { mct: 75, category: 'Wide', acn: 85, minRunwayLength: 3200, wingspan: 64.8 },
  '787': { mct: 70, category: 'Wide', acn: 72, minRunwayLength: 2600, wingspan: 60.1 },
  '788': { mct: 70, category: 'Wide', acn: 72, minRunwayLength: 2600, wingspan: 60.1 },
  '789': { mct: 70, category: 'Wide', acn: 76, minRunwayLength: 2800, wingspan: 60.1 },
  '744': { mct: 80, category: 'Wide', acn: 88, minRunwayLength: 3100, wingspan: 64.4 },
  '748': { mct: 85, category: 'Super Heavy', acn: 98, minRunwayLength: 3100, wingspan: 68.4 },
  '388': { mct: 85, category: 'Super Heavy', acn: 115, minRunwayLength: 3000, wingspan: 79.8 },
  'A380': { mct: 85, category: 'Super Heavy', acn: 115, minRunwayLength: 3000, wingspan: 79.8 },
  '77F': { mct: 50, category: 'Cargo', acn: 80, minRunwayLength: 2800, wingspan: 64.8 },
  '74F': { mct: 60, category: 'Cargo', acn: 90, minRunwayLength: 3100, wingspan: 64.4 },
  'GLF5': { mct: 30, category: 'Business', acn: 20, minRunwayLength: 1500, wingspan: 28.5 },
  'GLF6': { mct: 30, category: 'Business', acn: 24, minRunwayLength: 1800, wingspan: 30.35 },
  'G65': { mct: 30, category: 'Business', acn: 24, minRunwayLength: 1800, wingspan: 30.35 },
  'G650': { mct: 30, category: 'Business', acn: 24, minRunwayLength: 1800, wingspan: 30.35 },
  'GLEX': { mct: 35, category: 'Business', acn: 26, minRunwayLength: 1850, wingspan: 28.65 },
  'CL6': { mct: 30, category: 'Business', acn: 16, minRunwayLength: 1650, wingspan: 19.6 },
  'CL60': { mct: 30, category: 'Business', acn: 16, minRunwayLength: 1650, wingspan: 19.6 },
  'FA7X': { mct: 30, category: 'Business', acn: 22, minRunwayLength: 1750, wingspan: 26.2 },
  'FA8X': { mct: 30, category: 'Business', acn: 23, minRunwayLength: 1800, wingspan: 26.29 },
  'C56X': { mct: 25, category: 'Business', acn: 12, minRunwayLength: 1300, wingspan: 17.95 },
  'DEFAULT': { mct: 45, category: 'Standard', acn: 40, minRunwayLength: 2000, wingspan: 36.0 },
};

export const AirportCongestionMultipliers: Record<string, { multiplier: number; congestion: string }> = {
  LHR: { multiplier: 1.5, congestion: 'High' },
  JFK: { multiplier: 1.4, congestion: 'High' },
  DXB: { multiplier: 1.2, congestion: 'Medium' },
  FRA: { multiplier: 1.25, congestion: 'Medium' },
  DEFAULT: { multiplier: 1.0, congestion: 'Normal' },
};

export class AviationSlotEngine {
  readonly MCT_MINUTES: number;
  readonly airportCode: string;
  readonly mctRules: AircraftMctRule[] | null;
  readonly runwayProfile?: RunwayProfile;

  constructor(config: SlotEngineConfig = {}) {
    this.MCT_MINUTES = config.mct || 45;
    this.airportCode = (config.airportCode || 'AAA').toUpperCase();
    this.mctRules = config.mctRules || null;
    this.runwayProfile = config.runwayProfile;
  }

  getMctForAircraft(acType: string): {
    mct: number;
    category: string;
    acn: number;
    minRunwayLength: number;
    wingspan: number;
  } {
    const typeUpper = (acType || 'DEFAULT').trim().toUpperCase();
    const acKey =
      (typeUpper in ReferenceAircraftCatalog && typeUpper !== 'DEFAULT' ? typeUpper : '') ||
      Object.keys(ReferenceAircraftCatalog)
        .filter((k) => k !== 'DEFAULT')
        .sort((a, b) => b.length - a.length)
        .find((k) => typeUpper.includes(k.toUpperCase())) ||
      'DEFAULT';
    const acProfile = ReferenceAircraftCatalog[acKey];

    if (this.mctRules && this.mctRules.length > 0) {
      const match = this.mctRules.find((r) => {
        const ruleType = (r.aircraft_type || '').toUpperCase();
        return ruleType && ruleType !== 'DEFAULT' && (typeUpper.includes(ruleType) || ruleType.includes(typeUpper));
      });
      if (match) {
        return {
          mct: match.mct,
          category: match.category || acProfile.category,
          acn: match.acn ?? acProfile.acn,
          minRunwayLength: match.minRunwayLength ?? acProfile.minRunwayLength,
          wingspan: match.wingspan ?? acProfile.wingspan,
        };
      }
    }
    return { ...acProfile };
  }

  static isNonMovementLine(trimmed: string): boolean {
    if (!trimmed) return true;
    if (/^(SCR|SMA|SIR|SAQ|SHL|SAL|WSH|WCR|WMA|WIR|GCR|SI|GI|REYT)\b/i.test(trimmed)) return true;
    if (trimmed.startsWith('/')) return true;
    if (/^[SW]\d{2}$/i.test(trimmed)) return true;
    if (/^\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)(?:\d{2})?$/i.test(trimmed)) return true;
    if (/^[A-Z]{3,4}$/i.test(trimmed)) return true;
    return false;
  }

  private _isShortSirLine(trimmed: string): boolean {
    if (AviationSlotEngine.isNonMovementLine(trimmed)) return false;
    return /^[QH]\s*(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))[A-Z0-9-]{2,8}(?:\s+(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))[A-Z0-9-]{2,8})?\s+\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)/i.test(
      trimmed
    );
  }

  parse(rawText: string): ParsedSlotData {
    const txt = (rawText || '').toUpperCase().replace(/\r/g, '');
    const lines = txt.split('\n');

    let dataLine = '';
    for (const line of lines) {
      const trimmed = line.trim();
      if ((trimmed.length > 20 || this._isShortSirLine(trimmed)) && !AviationSlotEngine.isNonMovementLine(trimmed)) {
        dataLine = trimmed;
        break;
      }
    }
    if (!dataLine) {
      dataLine =
        lines.find((l) => {
          const t = l.trim();
          return /^[NCDRKYBVMLIXHUOTWPAZFSQ]/i.test(t) && !AviationSlotEngine.isNonMovementLine(t);
        }) || '';
    }
    return this.parseLine(dataLine, txt);
  }

  private _normalizeDaysMaskInLine(rawLine: string): string {
    if (!rawLine) return '';
    // If line already has a contiguous 7-digit days mask after a date token, keep untouched
    if (/\b\d{2}[A-Z]{3}\s*(?:\d{2}[A-Z]{3})?\s+\d{7}\b/.test(rawLine)) return rawLine;
    // Handle SSIM space-padded 7-char days-of-op masks (e.g. "25OCT27MAR 1 3 5   180320" or "25OCT27MAR  2 4 6  180320")
    return rawLine.replace(
      /(\b\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)(?:\s*\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))? )([0-7._ -]{7})(?=\s+(?:\d{3}[A-Z0-9]{3,4}|[A-Z0-9]{3,4}\d{3})\b)/,
      (full, prefix: string, mask: string) => {
        if (!/[1-7]/.test(mask)) return full;
        const normalized = mask.replace(/[ ._ -]/g, '0');
        return `${prefix}${normalized}`;
      }
    );
  }

  parseLine(line: string, rawTextForHeader: string): ParsedSlotData {
    const txt = (rawTextForHeader || '').toUpperCase().replace(/\r/g, '');
    const lineTxt = this._normalizeDaysMaskInLine((line || '').toUpperCase().trim());

    const msgTypeMatch = txt.match(/^(SCR|SMA|SIR|SAQ|SHL|SAL|WSH|WCR|WMA|WIR|GCR)\b/m);
    const msgType: SlotMessageType = msgTypeMatch ? (msgTypeMatch[1].toUpperCase() as SlotMessageType) : 'UNKNOWN';

    const siLines = Array.from(txt.matchAll(/^\s*SI\s+(.+)$/gm))
      .map((m) => m[1].trim())
      .filter(Boolean);
    const siRemarks = siLines.join(' | ');

    const giLines = Array.from(txt.matchAll(/^\s*GI\s+(.+)$/gm))
      .map((m) => m[1].trim())
      .filter(Boolean);
    const giSignature = giLines.join(' | ');

    const refMatch = txt.match(/^\s*\/(?!REG\b|SI\b|GI\b)([^\n\r]+)$/im);
    const reytMatch = txt.match(/^\s*REYT[\s/]?([^\n\r]+)$/im);
    const messageRefId = refMatch ? refMatch[1].trim() : '';
    const reytRefId = reytMatch ? reytMatch[1].trim() : '';

    const patterns = {
      reg: /^[ \t]*(?:\/?REG(?:ISTRATION)?|SI\s+REG)[.: \t]+([A-Z0-9-]{3,8})(?=[ \t\r\n]|$)/im,
      season: /\b([SW]\d{2})\b/i,
      acType: /(?:A\/C|TYPE|EQPT)[\s:/-]*([A-Z0-9-]{3,6})/i,
      gaType: /\b(GLF\d|G650?|GLEX|GL7T|C\d{3}[A-Z]?|F2TH|CL\d{1,2}|FA\d{1,2}X|E\d{3}[A-Z]?|BBJ|ACJ|B7\d{2}|A3\d{2})\b/i,
      sirActionLine:
        /^([QH])\s*(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))([A-Z0-9-]{2,8})\b(?:\s+(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))([A-Z0-9-]{2,8})\b)?/i,
      actionLine:
        /^([NCDRKYBVMLIXHUOTWPAZFSQ])\s*(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))([A-Z0-9-]{3,8})\b(?:\s+(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))([A-Z0-9-]{3,8})\b)?/i,
      altFlights: /\b([A-Z0-9-]{3,8})(?:\s+(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))([A-Z0-9-]{3,8}))?\b/i,
      dates: /\b(\d{2}[A-Z]{3})\s*(\d{2}[A-Z]{3})?\s+(\d{7})\b/i,
      singleDate: /\b(\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))\b/i,
      svcCode:
        /(?:[A-Z]{3,6}\d{4}\s+\d{4}[A-Z0-9]*[A-Z]{3,6}|\d{4}[A-Z]{3,6}\s+[A-Z]{3,6}\d{4}|[A-Z]{3,6}\d{4}|\d{4}[A-Z]{3,6})\s+([A-Z]{1,2})\b/i,
    };

    let reg = this._match(txt, patterns.reg, 1, 'TBA');
    let season = this._match(txt, patterns.season, 1, '');
    const singleDate = this._match(txt, patterns.singleDate, 1, '');

    if (AviationSlotEngine.isNonMovementLine(lineTxt)) {
      if (!season && singleDate) season = this._inferSeasonFromDate(singleDate);
      else if (!season) season = 'TBA';
      return {
        reg,
        season,
        acType: '',
        arrFlt: '',
        depFlt: '',
        startDate: '',
        endDate: '',
        startDateObj: null,
        endDateObj: null,
        daysOfOpRaw: '',
        daysOfOp: [],
        singleDate,
        org: '',
        sta: '',
        std: '',
        des: '',
        arrSvc: '',
        depSvc: '',
        actionCode: '',
        raw: lineTxt,
        pax: '',
        msgType,
        siRemarks,
        giSignature,
        overMidnightIndicator: 0,
        messageRefId,
        reytRefId,
        rawOrgRoute: '',
        rawDesRoute: '',
        labels: {},
      };
    }

    const datesMatch = lineTxt.match(patterns.dates) || txt.match(patterns.dates);
    let startDate = '';
    let endDate = '';
    let daysRaw = '';

    if (datesMatch) {
      startDate = datesMatch[1];
      endDate = datesMatch[2] || datesMatch[1];
      daysRaw = datesMatch[3];
    } else {
      const queryDatesMatch = lineTxt.match(/\b(\d{2}[A-Z]{3})\s*(\d{2}[A-Z]{3})?\b/i);
      if (queryDatesMatch) {
        startDate = queryDatesMatch[1];
        endDate = queryDatesMatch[2] || queryDatesMatch[1];
        const isSirQueryLine = msgType === 'SIR' || this._isShortSirLine(lineTxt);
        daysRaw = isSirQueryLine ? '' : '1234567';
      }
    }

    if (!season && (startDate || singleDate)) {
      season = this._inferSeasonFromDate(startDate || singleDate);
    } else if (!season) {
      season = 'TBA';
    }

    const sirMatch = msgType === 'SIR' || /^[QH]/i.test(lineTxt) ? lineTxt.match(patterns.sirActionLine) : null;
    const actionMatch = sirMatch || lineTxt.match(patterns.actionLine);
    const altFlightsMatch = lineTxt.match(patterns.altFlights);
    let actionCode = 'N';
    let flt1 = '';
    let flt2 = '';
    if (actionMatch) {
      actionCode = actionMatch[1].toUpperCase();
      flt1 = actionMatch[2] || '';
      flt2 = actionMatch[3] || '';
    } else if (altFlightsMatch) {
      flt1 = altFlightsMatch[1] || '';
      flt2 = altFlightsMatch[2] || '';
    }

    const timesData = this._parseTimesAndAirports(lineTxt, flt1, flt2);

    const isSirNoTimes = (msgType === 'SIR' || actionCode === 'Q' || actionCode === 'H') && !timesData.sta && !timesData.std;
    const acConfig = this._parseAircraftConfig(lineTxt);
    const explicitType = this._match(txt, patterns.acType, 1, '');
    const gaTypeMatch = this._match(lineTxt, patterns.gaType, 1, '');
    const finalType = explicitType || acConfig.acType || gaTypeMatch || (isSirNoTimes ? '' : 'UNKNOWN');

    const svcMatchStr = lineTxt.match(patterns.svcCode);
    const rawSvc = svcMatchStr ? svcMatchStr[1] : '';
    let arrSvc = '';
    let depSvc = '';
    if (rawSvc) {
      if (timesData.arrFlt && timesData.depFlt) {
        arrSvc = rawSvc[0] || 'J';
        depSvc = rawSvc[1] || rawSvc[0] || 'J';
      } else if (timesData.arrFlt) {
        arrSvc = rawSvc[0] || 'J';
      } else {
        depSvc = rawSvc[0] || 'J';
      }
    } else {
      arrSvc = !isSirNoTimes && timesData.arrFlt ? 'J' : '';
      depSvc = !isSirNoTimes && timesData.depFlt ? 'J' : '';
    }

    const startDateObj = this._parseSsimDate(startDate, season);
    const endDateObj = this._parseSsimDate(endDate, season);

    const labels: Record<string, string> = {};
    const labelRegex = /\/([A-Z]{2})\.([A-Z0-9.-]+)/g;
    let labelMatch: RegExpExecArray | null;
    while ((labelMatch = labelRegex.exec(lineTxt)) !== null) {
      labels[labelMatch[1]] = labelMatch[2];
    }

    // Automatic tail registration inference for General / Business Aviation (GCR) lines
    // where aircraft registration (e.g. N900ZZ, G-ABCD, D-AXXX) is used as movement identifier.
    const primaryId = timesData.arrFlt || timesData.depFlt || flt1 || '';
    if (reg === 'TBA' && primaryId) {
      const isHyphenReg = /^[A-Z0-9]{1,2}-[A-Z0-9]{2,5}$/.test(primaryId);
      const isGcrOrGa = msgType === 'GCR' || ['D', 'N', 'I', 'V', 'E', 'U'].includes(arrSvc || depSvc);
      const looksLikeBareReg = /^(?:[A-Z]{5,6}|N\d{1,5}[A-Z]{0,2})$/.test(primaryId);
      if (isHyphenReg || (isGcrOrGa && (looksLikeBareReg || !/\d{3,4}$/.test(primaryId)))) {
        reg = primaryId;
      }
    }

    return {
      reg,
      season,
      acType: finalType,
      arrFlt: timesData.arrFlt,
      depFlt: timesData.depFlt,
      startDate,
      endDate,
      startDateObj,
      endDateObj,
      daysOfOpRaw: daysRaw,
      daysOfOp: this._formatDays(daysRaw),
      singleDate: singleDate || (timesData.sta ? startDate : ''),
      org: timesData.org,
      sta: timesData.sta,
      std: timesData.std,
      des: timesData.des,
      arrSvc,
      depSvc,
      actionCode,
      raw: lineTxt,
      pax: acConfig.pax,
      msgType,
      siRemarks,
      giSignature,
      overMidnightIndicator: timesData.overMidnight,
      messageRefId,
      reytRefId,
      rawOrgRoute: timesData.rawOrgRoute,
      rawDesRoute: timesData.rawDesRoute,
      labels,
    };
  }

  private _parseTimesAndAirports(line: string, flt1: string, flt2: string) {
    let arrFlt = '';
    let depFlt = '';
    let org = '';
    let sta = '';
    let std = '';
    let des = '';
    let rawOrgRoute = '';
    let rawDesRoute = '';
    let overMidnight = 0;

    const tokens = line.split(/\s+/);
    const daysIndex = tokens.findIndex((t) => /^[0-7. _-]{7}$/.test(t));

    const searchLine =
      daysIndex !== -1 && tokens.length > daysIndex + 2
        ? tokens.slice(daysIndex + 2).join(' ')
        : tokens.slice(2).join(' ');

    const blocks = searchLine.match(/\b(?:\d{4}[a-zA-Z0-9]?[A-Z]{3,6}|[A-Z]{3,6}\d{4}[a-zA-Z0-9]?)\b/gi);

    if (blocks && blocks.length >= 2) {
      const parseBlock = (b: string) => {
        const digits = b.match(/\d{4}/);
        const letters = b.match(/[A-Z]{3,6}/i);
        const omMatch = b.match(/^\d{4}(\d)[A-Z]{3,6}$/i) || b.match(/^[A-Z]{3,6}\d{4}(\d)$/i);
        const overMidnightVal = omMatch ? parseInt(omMatch[1], 10) : 0;
        return {
          time: digits ? digits[0] : '',
          apt: letters ? letters[0].toUpperCase() : '',
          overMidnight: overMidnightVal,
        };
      };

      const arrBlock = parseBlock(blocks[0]);
      const depBlock = parseBlock(blocks[1]);

      arrFlt = flt1;
      depFlt = flt2 || flt1;
      sta = arrBlock.time;
      rawOrgRoute = arrBlock.apt;
      org = arrBlock.apt.slice(-3);
      rawDesRoute = depBlock.apt;
      des = depBlock.apt.slice(0, 3);
      std = depBlock.time;
      overMidnight = depBlock.overMidnight || arrBlock.overMidnight || 0;
    } else if (blocks && blocks.length === 1) {
      const digits = blocks[0].match(/\d{4}/);
      const letters = blocks[0].match(/[A-Z]{3,6}/i);
      const time = digits ? digits[0] : '';
      const apt = letters ? letters[0].toUpperCase() : '';
      const omMatch = blocks[0].match(/^\d{4}(\d)[A-Z]{3,6}$/i) || blocks[0].match(/^[A-Z]{3,6}\d{4}(\d)$/i);
      overMidnight = omMatch ? parseInt(omMatch[1], 10) : 0;

      if (/^\d/.test(blocks[0])) {
        depFlt = flt1;
        std = time;
        rawDesRoute = apt;
        des = apt.length === 6 ? apt.slice(0, 3) : apt;
      } else {
        arrFlt = flt1;
        sta = time;
        rawOrgRoute = apt;
        org = apt.length === 6 ? apt.slice(-3) : apt;
      }
    } else if ((flt1 || flt2) && this._isShortSirLine(line)) {
      arrFlt = flt1;
      depFlt = flt2;
    }

    return { arrFlt, depFlt, org, sta, std, des, overMidnight, rawOrgRoute, rawDesRoute };
  }

  private _parseAircraftConfig(line: string) {
    const tokens = line.split(/\s+/);
    const daysIndex = tokens.findIndex((t) => /^[0-7. _-]{7}$/.test(t));
    if (daysIndex !== -1 && tokens[daysIndex + 1]) {
      const configToken = tokens[daysIndex + 1].toUpperCase();
      if (configToken.length >= 5 && configToken.length <= 7) {
        const matchSeatsFirst = configToken.match(/^(\d{3})([A-Z0-9]{3,4})$/);
        const matchTypeFirst = configToken.match(/^([A-Z0-9]{3,4})(\d{3})$/);
        if (matchSeatsFirst) return { pax: matchSeatsFirst[1], acType: matchSeatsFirst[2] };
        if (matchTypeFirst) return { pax: matchTypeFirst[2], acType: matchTypeFirst[1] };
      }
    }
    return { pax: '', acType: '' };
  }

  validateTimeSyntax(t: string): string | null {
    if (!t || t.length !== 4) return null;
    const h = parseInt(t.slice(0, 2), 10);
    const m = parseInt(t.slice(2), 10);
    if (isNaN(h) || isNaN(m) || h < 0 || h > 23 || m < 0 || m > 59) {
      return `Format Error: Invalid time "${t}" (Hours must be 00-23, Minutes 00-59)`;
    }
    return null;
  }

  validateInfrastructure(acType: string, customRunway?: RunwayProfile, options?: { isGaOrVip?: boolean }): string[] {
    const warnings: string[] = [];
    const runway = customRunway || this.runwayProfile;

    if (!runway || (runway.pcn === undefined && runway.length === undefined && runway.width === undefined)) {
      warnings.push(
        'Missing Infrastructure Data: Runway limits for this airport are not configured. Manual verification required.'
      );
      return warnings;
    }

    const acProfile = this.getMctForAircraft(acType);
    const acn = acProfile.acn ?? 40;
    const minLength = acProfile.minRunwayLength ?? 2000;
    const wingspan = acProfile.wingspan ?? 36.0;
    const isGa = Boolean(options?.isGaOrVip);

    if (runway.pcnRaw) {
      if (!checkAcnPcnCompatibility(acn, runway.pcnRaw)) {
        warnings.push(
          `PCN Violation: Aircraft ${acType} ACN (${acn}) exceeds ${runway.codeName || 'Runway'} PCN (${runway.pcnRaw} including ICAO Annex 14 tolerance)`
        );
      }
    } else if (runway.pcn !== undefined && acn > runway.pcn) {
      warnings.push(`PCN Violation: Aircraft ${acType} ACN (${acn}) exceeds Runway PCN (${runway.pcn})`);
    }

    if (runway.length !== undefined && minLength > runway.length) {
      warnings.push(
        `Runway Length Violation: Aircraft ${acType} required length (${minLength}m) exceeds Runway length (${runway.length}m)`
      );
    }

    if (runway.width !== undefined) {
      const requiredWidth = wingspan > 65.0 ? 60 : wingspan > 36.0 ? 45 : 30;
      if (runway.width < requiredWidth) {
        warnings.push(
          `Wingspan/Width Violation: Aircraft ${acType} wingspan (${wingspan}m) requires min runway width ${requiredWidth}m (Runway width is ${runway.width}m)`
        );
      }
    }

    if (isGa && (runway.maxGaApronSpan !== undefined || runway.gaApronPcnRaw)) {
      if (runway.maxGaApronSpan !== undefined && wingspan > runway.maxGaApronSpan) {
        warnings.push(
          `GA Apron Stand Violation: Aircraft ${acType} wingspan (${wingspan}m) exceeds GA Apron max span (${runway.maxGaApronSpan}m)`
        );
      }
      if (runway.gaApronPcnRaw && !checkAcnPcnCompatibility(acn, runway.gaApronPcnRaw)) {
        warnings.push(
          `GA Apron PCN Violation: Aircraft ${acType} ACN (${acn}) exceeds GA Apron PCN (${runway.gaApronPcnRaw})`
        );
      }
    } else if (runway.maxCommercialApronSpan !== undefined && wingspan > runway.maxCommercialApronSpan) {
      warnings.push(
        `Apron Stand Violation: Aircraft ${acType} wingspan (${wingspan}m) exceeds Commercial Apron max stand span (${runway.maxCommercialApronSpan}m)`
      );
    }

    return warnings;
  }

  validate(slotData: Partial<ParsedSlotData>): SlotValidationReport {
    const violations: string[] = [];
    let risk: RiskLevel | null = null;

    if (slotData.sta) {
      const err = this.validateTimeSyntax(slotData.sta);
      if (err) violations.push(err);
    }
    if (slotData.std) {
      const err = this.validateTimeSyntax(slotData.std);
      if (err) violations.push(err);
    }

    const isSirQuery =
      (slotData.msgType === 'SIR' || slotData.actionCode === 'Q' || slotData.actionCode === 'H') &&
      !slotData.acType &&
      !slotData.sta &&
      !slotData.std;
    if (!isSirQuery) {
      const isGaOrVip =
        slotData.msgType === 'GCR' ||
        ['D', 'N', 'I', 'V', 'E', 'U'].includes((slotData.arrSvc || slotData.depSvc || '').toUpperCase());
      const infraWarnings = this.validateInfrastructure(slotData.acType || 'DEFAULT', undefined, { isGaOrVip });
      infraWarnings.forEach((w) => violations.push(w));
    }

    if (slotData.sta && slotData.std) {
      const staMin = parseInt(slotData.sta.slice(0, 2), 10) * 60 + parseInt(slotData.sta.slice(2), 10);
      const stdMin = parseInt(slotData.std.slice(0, 2), 10) * 60 + parseInt(slotData.std.slice(2), 10);
      const om = slotData.overMidnightIndicator || 0;
      if (stdMin < staMin && om === 0) {
        violations.push(
          `CHRONOLOGICAL_ERROR: Departure time (${slotData.std}) is scheduled before arrival time (${slotData.sta}) without an over-midnight indicator.`
        );
      }
    }

    if (slotData.startDate && /^\d{1,2}[A-Z]{3}$/i.test(slotData.startDate.trim())) {
      if (!parseChronoDate(slotData.startDate, slotData.season)) {
        violations.push(`INVALID_CALENDAR_DATE: Start date "${slotData.startDate}" is not a valid calendar date.`);
      }
    }
    if (
      slotData.endDate &&
      slotData.endDate !== slotData.startDate &&
      /^\d{1,2}[A-Z]{3}$/i.test(slotData.endDate.trim())
    ) {
      if (!parseChronoDate(slotData.endDate, slotData.season)) {
        violations.push(`INVALID_CALENDAR_DATE: End date "${slotData.endDate}" is not a valid calendar date.`);
      }
    }

    const turnAround = this._calculateTurnaround(
      slotData.sta || '',
      slotData.std || '',
      slotData.overMidnightIndicator || 0
    );

    if (slotData.sta && slotData.std) {
      if (turnAround < 0) {
        risk = { level: 'CRITICAL', color: '#EF4444', label: 'Chronological Violation' };
      } else {
        const acProfile = this.getMctForAircraft(slotData.acType || 'DEFAULT');
        if (turnAround < acProfile.mct) {
          violations.push(
            `MCT_VIOLATION: Required ${acProfile.mct}m for ${slotData.acType || 'DEFAULT'}, Found ${turnAround}m`
          );
        }
        risk = this._evaluateRisk(turnAround, slotData.acType || 'DEFAULT', slotData.des || this.airportCode);
      }
    }

    if (!slotData.arrFlt && !slotData.depFlt) {
      violations.push('MISSING_FLIGHT_NUMBERS');
    }

    return {
      isValid: violations.filter((v) => !v.startsWith('Missing Infrastructure Data')).length === 0,
      violations,
      turnAround,
      risk,
    };
  }

  parseMessage(rawText: string): {
    totalSegments: number;
    data: ParsedBatchSegment[];
    validation: string[];
  } {
    const lines = (rawText || '').toUpperCase().split(/\r?\n/);
    const segments: ParsedBatchSegment[] = [];
    const headerData = this.parse(rawText);

    for (const line of lines) {
      const trimmed = line.trim();
      if (AviationSlotEngine.isNonMovementLine(trimmed)) continue;
      if (trimmed.length < 20 && !this._isShortSirLine(trimmed)) continue;
      const parsed = this.parseLine(line, rawText);
      if (!parsed.arrFlt && !parsed.depFlt) continue;

      const flightNo =
        parsed.arrFlt && parsed.depFlt && parsed.arrFlt !== parsed.depFlt
          ? `${parsed.arrFlt} / ${parsed.depFlt}`
          : parsed.arrFlt || parsed.depFlt || 'UNKNOWN';

      segments.push({
        ...headerData,
        ...parsed,
        flightNo,
        timeStart: parsed.sta || '',
        timeEnd: parsed.std || '',
        rawLine: line.trim(),
      });
    }

    return {
      totalSegments: segments.length,
      data: segments,
      validation: this.validateBatch(segments),
    };
  }

  validateBatch(segments: ParsedBatchSegment[]): string[] {
    const errors: string[] = [];
    const cleanTime = (t: string) => {
      if (!t || t.length !== 4) return null;
      const h = parseInt(t.slice(0, 2), 10);
      const m = parseInt(t.slice(2), 10);
      if (isNaN(h) || isNaN(m) || h < 0 || h > 23 || m < 0 || m > 59) return null;
      return h * 60 + m;
    };
    const getCarrierCode = (flt: string) => {
      const m = (flt || '').trim().match(/^([A-Z0-9]{2,3})/i);
      return m ? m[1].toUpperCase() : '';
    };

    for (const seg of segments) {
      if (seg.sta) {
        const err = this.validateTimeSyntax(seg.sta);
        if (err) errors.push(`Flight ${seg.flightNo}: ${err}`);
      }
      if (seg.std) {
        const err = this.validateTimeSyntax(seg.std);
        if (err) errors.push(`Flight ${seg.flightNo}: ${err}`);
      }
      if (seg.startDate && /^\d{1,2}[A-Z]{3}$/i.test(seg.startDate.trim()) && !seg.startDateObj) {
        errors.push(`Flight ${seg.flightNo}: Invalid Calendar Date "${seg.startDate}" does not exist.`);
      }
      if (
        seg.endDate &&
        seg.endDate !== seg.startDate &&
        /^\d{1,2}[A-Z]{3}$/i.test(seg.endDate.trim()) &&
        !seg.endDateObj
      ) {
        errors.push(`Flight ${seg.flightNo}: Invalid Calendar Date "${seg.endDate}" does not exist.`);
      }

      const isSirQuery =
        (seg.msgType === 'SIR' || seg.actionCode === 'Q' || seg.actionCode === 'H') &&
        !seg.acType &&
        !seg.sta &&
        !seg.std;
      if (!isSirQuery) {
        const isGaOrVip =
          seg.msgType === 'GCR' ||
          ['D', 'N', 'I', 'V', 'E', 'U'].includes((seg.arrSvc || seg.depSvc || '').toUpperCase());
        const infraWarnings = this.validateInfrastructure(seg.acType || 'DEFAULT', undefined, { isGaOrVip });
        for (const w of infraWarnings) {
          if (!w.includes('Missing Infrastructure Data')) {
            errors.push(`Flight ${seg.flightNo}: ${w}`);
          }
        }
      }

      if (seg.sta && seg.std) {
        const acProfile = this.getMctForAircraft(seg.acType || 'DEFAULT');
        const staMin = cleanTime(seg.sta);
        const stdMin = cleanTime(seg.std);
        if (staMin !== null && stdMin !== null) {
          let turnAround = stdMin - staMin;
          const om = seg.overMidnightIndicator || 0;
          if (om > 0) turnAround += om * 24 * 60;
          else if (turnAround < 0) {
            errors.push(
              `Chronological Error: Flight ${seg.flightNo} departure (${seg.std}) precedes arrival (${seg.sta}) without over-midnight indicator.`
            );
            continue;
          }
          if (turnAround < acProfile.mct) {
            errors.push(
              `MCT Violation: Flight ${seg.flightNo} Turnaround (${turnAround}m) is below MCT (${acProfile.mct}m for ${seg.acType})`
            );
          }
        }
      }
    }

    // Split overnight turnaround check across consecutive arrival-only / departure-only lines
    // Requires matching carrier, compatible aircraft/registration, and either +1 calendar day overnight
    // or explicit same-aircraft linkage (identical tail registration or consecutive flight numbers).
    const getFlightDigits = (flt: string): number | null => {
      const m = (flt || '').trim().match(/(\d{1,4})$/);
      return m ? parseInt(m[1], 10) : null;
    };
    for (let i = 0; i < segments.length - 1; i++) {
      const arr = segments[i];
      const dep = segments[i + 1];
      const arrCarrier = getCarrierCode(arr.arrFlt || arr.depFlt || arr.flightNo);
      const depCarrier = getCarrierCode(dep.arrFlt || dep.depFlt || dep.flightNo);
      if (arrCarrier && arrCarrier === depCarrier && arr.sta && !arr.std && !dep.sta && dep.std) {
        // Different known aircraft types cannot be the same physical airframe turnaround
        if (
          arr.acType &&
          dep.acType &&
          arr.acType !== 'UNKNOWN' &&
          dep.acType !== 'UNKNOWN' &&
          arr.acType !== dep.acType
        ) {
          continue;
        }
        // Different explicit tail registrations cannot be the same aircraft
        if (arr.reg && dep.reg && arr.reg !== 'TBA' && dep.reg !== 'TBA' && arr.reg !== dep.reg) {
          continue;
        }

        const sameReg = Boolean(arr.reg && arr.reg !== 'TBA' && arr.reg === dep.reg);
        const arrNum = getFlightDigits(arr.arrFlt || arr.flightNo);
        const depNum = getFlightDigits(dep.depFlt || dep.flightNo);
        const isConsecutiveFlightPair = arrNum !== null && depNum !== null && Math.abs(depNum - arrNum) === 1;

        let calendarDayGap: number | null = null;
        if (arr.startDateObj && dep.startDateObj) {
          calendarDayGap = Math.round((dep.startDateObj.getTime() - arr.startDateObj.getTime()) / 86400000);
          // Only treat as split-overnight if day gap is +1, OR same-day with explicit aircraft/flight-pair linkage
          if (calendarDayGap !== 1 && !(calendarDayGap === 0 && (sameReg || isConsecutiveFlightPair))) {
            continue;
          }
        } else if (!sameReg && !isConsecutiveFlightPair) {
          continue;
        }

        const acType = arr.acType || dep.acType || 'DEFAULT';
        const requiredMct = this.getMctForAircraft(acType).mct;
        const staMin = cleanTime(arr.sta);
        const stdMin = cleanTime(dep.std);
        if (staMin !== null && stdMin !== null) {
          let turnAround = 0;
          if (arr.startDateObj && dep.startDateObj) {
            const diffMs =
              dep.startDateObj.getTime() + stdMin * 60000 - (arr.startDateObj.getTime() + staMin * 60000);
            turnAround = Math.round(diffMs / 60000);
            if (turnAround < 0) continue;
          } else {
            let dayDiff = 0;
            const arrDay = arr.daysOfOpRaw ? arr.daysOfOpRaw.indexOf('1') : -1;
            const depDay = dep.daysOfOpRaw ? dep.daysOfOpRaw.indexOf('1') : -1;
            if (arrDay !== -1 && depDay !== -1) {
              dayDiff = depDay - arrDay;
              if (dayDiff < 0) dayDiff += 7;
            }
            turnAround = stdMin - staMin + dayDiff * 1440;
            if (turnAround < 0 && dayDiff === 0) turnAround += 1440;
          }
          if (turnAround < requiredMct) {
            errors.push(
              `Batch Violation: Split Overnight ${arr.flightNo} -> ${dep.flightNo} Ground Time (${turnAround}m) is below MCT (${requiredMct}m for ${acType})`
            );
          }
        }
      }
    }

    return errors;
  }

  private _calculateTurnaround(sta: string, std: string, overMidnight = 0): number {
    if (!sta || !std || sta.length !== 4 || std.length !== 4) return 0;
    const staMin = parseInt(sta.slice(0, 2), 10) * 60 + parseInt(sta.slice(2), 10);
    const stdMin = parseInt(std.slice(0, 2), 10) * 60 + parseInt(std.slice(2), 10);
    let turnAround = stdMin - staMin;
    if (overMidnight > 0) turnAround += overMidnight * 1440;
    return turnAround;
  }

  private _evaluateRisk(turnAround: number, acType: string, airportCode: string): RiskLevel {
    const acProfile = this.getMctForAircraft(acType);
    const aptProfile = AirportCongestionMultipliers[airportCode] || AirportCongestionMultipliers.DEFAULT;
    const effectiveMct = Math.round(acProfile.mct * aptProfile.multiplier);
    const slack = turnAround - effectiveMct;

    if (turnAround < effectiveMct) return { level: 'CRITICAL', color: '#EF4444', label: 'Violation' };
    if (slack <= 15) return { level: 'TIGHT', color: '#F59E0B', label: 'Tight / High Risk' };
    if (slack <= 30) return { level: 'WARNING', color: '#FBBF24', label: 'Medium Risk' };
    return { level: 'SAFE', color: '#10B981', label: 'Safe / Optimized' };
  }

  private _formatDays(daysString: string): string[] {
    if (!daysString) return [];
    const daysMap = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return daysString
      .split('')
      .map((d, i) => (d !== '0' && d !== ' ' && d !== '_' && d !== '.' ? daysMap[i] : null))
      .filter(Boolean) as string[];
  }

  private _match(text: string, regex: RegExp, group: number, defaultValue = ''): string {
    const match = text.match(regex);
    return match ? match[group] : defaultValue;
  }

  private _parseSsimDate(dateStr: string, season: string): Date | null {
    if (!dateStr || dateStr.length < 5) return null;
    const monthMap: Record<string, number> = {
      JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5,
      JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11,
    };
    const day = parseInt(dateStr.slice(0, 2), 10);
    const month = dateStr.slice(2, 5).toUpperCase();
    if (!(month in monthMap) || isNaN(day)) return null;

    let year = new Date().getUTCFullYear();
    if (season && /^[SW]\d{2}$/.test(season)) {
      year = 2000 + parseInt(season.slice(1), 10);
      if (season.toUpperCase().startsWith('W') && ['JAN', 'FEB', 'MAR'].includes(month)) {
        year += 1;
      }
    }
    const candidate = new Date(Date.UTC(year, monthMap[month], day));
    if (
      candidate.getUTCFullYear() !== year ||
      candidate.getUTCMonth() !== monthMap[month] ||
      candidate.getUTCDate() !== day
    ) {
      return null;
    }
    return candidate;
  }

  private _inferSeasonFromDate(dateStr: string): string {
    if (!dateStr || dateStr.length < 5) return 'TBA';
    const month = dateStr.slice(2, 5).toUpperCase();
    const currentYear = new Date().getUTCFullYear();
    const shortYear = currentYear.toString().slice(-2);
    if (['APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT'].includes(month)) {
      return `S${shortYear}`;
    }
    if (['JAN', 'FEB', 'MAR'].includes(month)) {
      return `W${(currentYear - 1).toString().slice(-2)}`;
    }
    return `W${shortYear}`;
  }
}

export function parseChronoDate(dateStr: string, season = ''): Date | null {
  if (!dateStr) return null;
  const cleaned = dateStr.trim().toUpperCase();
  const match = cleaned.match(/^(\d{1,2})([A-Z]{3})$/);
  if (match) {
    const day = parseInt(match[1], 10);
    const monthStr = match[2];
    const months: Record<string, number> = {
      JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5,
      JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11,
    };
    const month = months[monthStr];
    if (!isNaN(day) && month !== undefined) {
      let year = new Date().getUTCFullYear();
      if (season && /^[SW]\d{2}$/.test(season)) {
        year = 2000 + parseInt(season.slice(1), 10);
        if (season.toUpperCase().startsWith('W') && ['JAN', 'FEB', 'MAR'].includes(monthStr)) {
          year += 1;
        }
      }
      const candidate = new Date(Date.UTC(year, month, day));
      if (
        candidate.getUTCFullYear() !== year ||
        candidate.getUTCMonth() !== month ||
        candidate.getUTCDate() !== day
      ) {
        return null;
      }
      return candidate;
    }
  }
  const parsed = Date.parse(dateStr);
  return isNaN(parsed) ? null : new Date(parsed);
}

export const SlotScheduleValidator = {
  validate(data: Partial<ParsedSlotData>): ScheduleChronoValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];
    const isSirQuery =
      (data.msgType || '').toUpperCase() === 'SIR' ||
      (data.actionCode || '').toUpperCase() === 'Q' ||
      (data.actionCode || '').toUpperCase() === 'H';

    if (!data.arrFlt && !data.depFlt && !(data.msgType === 'GCR' && data.reg && data.reg !== 'TBA')) {
      errors.push('Missing Flight Number');
    }
    if (!isSirQuery && !data.acType) errors.push('Missing Aircraft Type');
    if (!isSirQuery && !data.sta && !data.std) errors.push('Must provide either STA or STD');

    if (data.startDate && data.endDate) {
      const start = parseChronoDate(data.startDate, data.season);
      const end = parseChronoDate(data.endDate, data.season);
      if (!start && /^\d{1,2}[A-Z]{3}$/i.test(data.startDate.trim())) {
        errors.push(`Invalid Calendar Date: "${data.startDate}" does not exist.`);
      }
      if (!end && data.endDate !== data.startDate && /^\d{1,2}[A-Z]{3}$/i.test(data.endDate.trim())) {
        errors.push(`Invalid Calendar Date: "${data.endDate}" does not exist.`);
      }
      if (start && end) {
        if ((start.getUTCMonth() === 10 || start.getUTCMonth() === 11) && end.getUTCMonth() <= 2) {
          end.setUTCFullYear(start.getUTCFullYear() + 1);
        }
        if (end < start) {
          errors.push('End Date cannot be before Start Date (Date Chronology Violation)');
        }

        const daysRaw = data.daysOfOpRaw || '';
        if (end >= start && daysRaw.length === 7) {
          const activeJsDays = new Set<number>();
          for (let i = 0; i < 7; i++) {
            const ch = daysRaw[i];
            if (ch && ch !== '0' && ch !== ' ' && ch !== '_' && ch !== '.') {
              const ssimDay = i + 1;
              activeJsDays.add(ssimDay === 7 ? 0 : ssimDay);
            }
          }
          if (activeJsDays.size > 0) {
            let matched = false;
            const spanDays = Math.min(1000, Math.round((end.getTime() - start.getTime()) / 86400000) + 1);
            const probe = new Date(start.getTime());
            for (let d = 0; d < spanDays; d++) {
              if (activeJsDays.has(probe.getUTCDay())) {
                matched = true;
                break;
              }
              probe.setUTCDate(probe.getUTCDate() + 1);
            }
            if (!matched) {
              if (data.startDate === data.endDate) {
                warnings.push(
                  `Single-day movement on ${data.startDate} does not match weekday mask '${daysRaw}'; explicit date takes precedence.`
                );
              } else {
                errors.push('Days of Operation do not overlap with Start/End Date range.');
              }
            }
          }
        }
      }
    }

    return { isValid: errors.length === 0, errors, warnings };
  },
};

export class HistoricalShlParser {
  static resolveMessageHeaderIsoDate(rawText: string, seasonId: string): string | undefined {
    const lines = (rawText || '').toUpperCase().replace(/\r/g, '').split('\n').map((l) => l.trim()).filter(Boolean);
    const seasonMatch = seasonId.toUpperCase().match(/([SW])(\d{2})/) || rawText.toUpperCase().match(/\b([SW])(\d{2})\b/);
    const seasonType = seasonMatch ? seasonMatch[1] : 'S';
    const seasonYr = seasonMatch ? 2000 + parseInt(seasonMatch[2], 10) : new Date().getUTCFullYear();
    const months: Record<string, number> = {
      JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6,
      JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12,
    };

    for (let i = 0; i < Math.min(lines.length, 6); i++) {
      const m = lines[i].match(/^(\d{2})(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)(\d{2})?$/);
      if (m) {
        const dd = m[1];
        const mon = months[m[2]];
        let yyyy = m[3] ? 2000 + parseInt(m[3], 10) : seasonYr;
        if (!m[3]) {
          if (seasonType === 'S' && mon >= 11) yyyy = seasonYr - 1;
          if (seasonType === 'W' && mon <= 3) yyyy = seasonYr + 1;
        }
        return `${yyyy}-${String(mon).padStart(2, '0')}-${dd}`;
      }
    }
    return undefined;
  }

  static parse(rawText: string, seasonId: string): HistoricalSlotRecord[] {
    const engine = new AviationSlotEngine();
    const batch = engine.parseMessage(rawText);
    const headerIsoDate = this.resolveMessageHeaderIsoDate(rawText, seasonId);

    return batch.data.map((seg, idx) => {
      const act = (seg.actionCode || 'N').toUpperCase();
      return {
        id: `${seasonId}-slot-${idx + 1}`,
        seasonId,
        flightNo: seg.flightNo || 'UNKNOWN',
        arrFlt: seg.arrFlt || '',
        depFlt: seg.depFlt || '',
        org: seg.org || '',
        des: seg.des || '',
        startDate: seg.startDate || '',
        endDate: seg.endDate || '',
        daysOfOp: seg.daysOfOpRaw || '0000000',
        acType: seg.acType || '320',
        seats: seg.pax || '180',
        sta: seg.sta || '',
        std: seg.std || '',
        arrSvc: seg.arrSvc || 'J',
        depSvc: seg.depSvc || 'J',
        actionCode: act,
        rawText: seg.rawLine || '',
        returnedDate: act === 'D' || act === 'X' ? headerIsoDate : undefined,
      };
    });
  }
}

/**
 * Serialize structured JSON schedule requests into a clean standard telex message.
 */
export function formatSlotTelex(input: BuildTelexInput): string {
  const out: string[] = [];
  out.push((input.msgType || 'SCR').toUpperCase());
  if (input.referenceId) {
    const ref = input.referenceId.trim().replace(/^\/+/, '');
    if (ref) out.push(`/${ref.toUpperCase()}`);
  }
  out.push(input.season.trim().toUpperCase());
  out.push(input.headerDate.trim().toUpperCase());
  out.push(input.station.trim().toUpperCase());

  for (const m of input.movements) {
    const act = (m.actionCode || 'N').trim().toUpperCase();
    const flts = [m.arrFlt, m.depFlt].filter(Boolean).map((f) => f!.trim().toUpperCase());
    const fltToken = flts.length === 2 ? `${act}${flts[0]} ${flts[1]}` : `${act}${flts[0] || 'XX100'}`;
    const dates = `${m.startDate.trim().toUpperCase()}${(m.endDate || m.startDate).trim().toUpperCase()}`;
    const seats = String(m.seats ?? '180').padStart(3, '0');
    const cfg = `${seats}${m.acType.trim().toUpperCase()}`;
    const times: string[] = [];
    if (m.org && m.sta) times.push(`${m.org.trim().toUpperCase()}${m.sta.trim()}`);
    if (m.std && m.des) {
      const om = m.overMidnight && m.overMidnight > 0 ? String(m.overMidnight) : '';
      times.push(`${m.std.trim()}${om}${m.des.trim().toUpperCase()}`);
    }
    const svc = (m.serviceCode || (m.org && m.des ? 'JJ' : 'J')).trim().toUpperCase();
    out.push([fltToken, dates, m.daysOfOp.trim(), cfg, ...times, svc].join(' '));
  }

  if (input.siRemarks?.trim()) out.push(`SI ${input.siRemarks.trim().toUpperCase()}`);
  if (input.giSignature?.trim()) out.push(`GI ${input.giSignature.trim().toUpperCase()}`);
  return out.join('\n');
}
