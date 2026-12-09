"use strict";
var SlotTelexSDK = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.ts
  var index_exports = {};
  __export(index_exports, {
    AirportCongestionMultipliers: () => AirportCongestionMultipliers,
    AviationSlotEngine: () => AviationSlotEngine,
    HistoricalShlParser: () => HistoricalShlParser,
    ReferenceAircraftCatalog: () => ReferenceAircraftCatalog,
    SLOT_MESSAGE_TYPES: () => SLOT_MESSAGE_TYPES,
    SlotScheduleValidator: () => SlotScheduleValidator,
    checkAcnPcnCompatibility: () => checkAcnPcnCompatibility,
    formatSlotTelex: () => formatSlotTelex,
    getSlotMessageTypeInfo: () => getSlotMessageTypeInfo,
    parseChronoDate: () => parseChronoDate
  });
  function checkAcnPcnCompatibility(acn, pcnString) {
    if (!acn || !pcnString || pcnString === "\u2013" || pcnString === "-") return true;
    const pcn = parseFloat(pcnString);
    if (isNaN(pcn)) return true;
    const isRigid = /\/R\//i.test(pcnString);
    const maxRatio = isRigid ? 1.1 : 1.05;
    return acn <= pcn * maxRatio;
  }
  var SLOT_MESSAGE_TYPES = {
    SCR: {
      code: "SCR",
      nameEn: "Slot Clearance Request / Response",
      nameAr: "\u0637\u0644\u0628 \u0648\u062A\u0646\u0633\u064A\u0642 \u062E\u0627\u0646\u0629 \u0632\u0645\u0646\u064A\u0629 (Slot Clearance Request)",
      airportLevel: "L3",
      originRole: "BOTH",
      summaryEn: "Primary coordination message used to request, offer, confirm, modify, or cancel airport slots at Level 3 coordinated airports.",
      summaryAr: "\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0642\u064A\u0627\u0633\u064A\u0629 \u0644\u0637\u0644\u0628 \u0623\u0648 \u062A\u0639\u062F\u064A\u0644 \u0623\u0648 \u062A\u0623\u0643\u064A\u062F \u0623\u0648 \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062E\u0627\u0646\u0627\u062A \u0627\u0644\u0632\u0645\u0646\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u0633\u0642\u0629 \u0645\u0646 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062B\u0627\u0644\u062B."
    },
    SMA: {
      code: "SMA",
      nameEn: "Schedule Movement Advice",
      nameAr: "\u0625\u0634\u0639\u0627\u0631 \u062D\u0631\u0643\u0629 \u0648\u062C\u062F\u0648\u0644\u0629 \u0627\u0644\u0631\u062D\u0644\u0627\u062A (Schedule Movement Advice)",
      airportLevel: "L2",
      originRole: "AIRLINE",
      summaryEn: "Advises schedule facilitators of planned movements and timetable changes at Level 2 facilitated airports.",
      summaryAr: "\u0625\u0634\u0639\u0627\u0631 \u064A\u064F\u0631\u0633\u0644 \u0644\u0645\u064A\u0633\u0651\u0631 \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0641\u064A \u0627\u0644\u0645\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u064A\u0633\u0651\u0631\u0629 \u0645\u0646 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062B\u0627\u0646\u064A \u0644\u0625\u0628\u0644\u0627\u063A\u0647 \u0628\u0627\u0644\u062D\u0631\u0643\u0629 \u0627\u0644\u0645\u062E\u0637\u0637\u0629."
    },
    SIR: {
      code: "SIR",
      nameEn: "Schedule Information Request / Reply",
      nameAr: "\u0637\u0644\u0628 \u0627\u0633\u062A\u0639\u0644\u0627\u0645 \u0639\u0646 \u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u062E\u0627\u0646\u0627\u062A (Schedule Information Request)",
      airportLevel: "L2/L3",
      originRole: "BOTH",
      summaryEn: "Read-only inquiry and response message to audit currently held slot records without modifying allocations.",
      summaryAr: "\u0631\u0633\u0627\u0644\u0629 \u0627\u0633\u062A\u0639\u0644\u0627\u0645 \u0648\u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062E\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0633\u062C\u0644\u0629 \u062D\u0627\u0644\u064A\u0627\u064B \u062F\u0648\u0646 \u0625\u062C\u0631\u0627\u0621 \u0623\u064A \u062A\u0639\u062F\u064A\u0644 \u0639\u0644\u064A\u0647\u0627."
    },
    SAQ: {
      code: "SAQ",
      nameEn: "Slot Availability Query",
      nameAr: "\u0627\u0633\u062A\u0639\u0644\u0627\u0645 \u0639\u0646 \u062A\u0648\u0641\u0631 \u0627\u0644\u0633\u0639\u0629 \u0648\u0627\u0644\u062E\u0627\u0646\u0627\u062A (Slot Availability Query)",
      airportLevel: "L3",
      originRole: "AIRLINE",
      summaryEn: "Pre-request query checking open slot windows before submitting a formal clearance request.",
      summaryAr: "\u0627\u0633\u062A\u0639\u0644\u0627\u0645 \u0645\u0633\u0628\u0642 \u0644\u0641\u062D\u0635 \u0627\u0644\u0641\u062A\u0631\u0627\u062A \u0627\u0644\u0632\u0645\u0646\u064A\u0629 \u0627\u0644\u0634\u0627\u063A\u0631\u0629 \u0642\u0628\u0644 \u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u062A\u062E\u0635\u064A\u0635 \u0631\u0633\u0645\u064A."
    },
    SHL: {
      code: "SHL",
      nameEn: "Slot Historical List",
      nameAr: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0623\u0633\u0628\u0642\u064A\u0629 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A\u0629 \u0644\u0644\u062E\u0627\u0646\u0627\u062A (Slot Historical List)",
      airportLevel: "L3",
      originRole: "COORDINATOR",
      summaryEn: "Coordinator baseline statement listing historical slot series eligible for retention.",
      summaryAr: "\u0642\u0627\u0626\u0645\u0629 \u0623\u0633\u0627\u0633\u064A\u0629 \u064A\u0635\u062F\u0631\u0647\u0627 \u0645\u0646\u0633\u0642 \u0627\u0644\u0645\u0637\u0627\u0631 \u0628\u0633\u0644\u0627\u0633\u0644 \u0627\u0644\u062E\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A\u0629 \u0627\u0644\u0645\u0633\u062A\u062D\u0642\u0629 \u0644\u0644\u0645\u0648\u0633\u0645 \u0627\u0644\u0642\u0627\u062F\u0645."
    },
    SAL: {
      code: "SAL",
      nameEn: "Slot Initial Allocation List",
      nameAr: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u062E\u0635\u064A\u0635 \u0627\u0644\u0627\u0628\u062A\u062F\u0627\u0626\u064A \u0644\u0644\u062E\u0627\u0646\u0627\u062A (Slot Initial Allocation List)",
      airportLevel: "L3",
      originRole: "COORDINATOR",
      summaryEn: "Initial seasonal allocation baseline issued after reviewing historical series and new submissions.",
      summaryAr: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0648\u0632\u064A\u0639 \u0627\u0644\u0627\u0628\u062A\u062F\u0627\u0626\u064A \u0644\u0644\u062E\u0627\u0646\u0627\u062A \u0627\u0644\u0632\u0645\u0646\u064A\u0629 \u0644\u0644\u0645\u0648\u0633\u0645 \u0627\u0644\u062C\u062F\u064A\u062F \u0628\u0639\u062F \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0623\u0648\u0644\u064A\u0629."
    },
    WCR: {
      code: "WCR",
      nameEn: "Waitlist Clearance Request",
      nameAr: "\u0637\u0644\u0628 \u062A\u062D\u0633\u064A\u0646 \u0623\u0648 \u0627\u0646\u062A\u0638\u0627\u0631 \u062E\u0627\u0646\u0629 \u0632\u0645\u0646\u064A\u0629 (Waitlist Clearance Request)",
      airportLevel: "L3",
      originRole: "AIRLINE",
      summaryEn: "Places or updates a pending slot request on the coordinator waitlist for timing improvement.",
      summaryAr: "\u0625\u062F\u0631\u0627\u062C \u0623\u0648 \u062A\u062D\u062F\u064A\u062B \u0637\u0644\u0628 \u0639\u0644\u0649 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u062A\u0648\u0642\u064A\u062A \u0623\u0641\u0636\u0644 \u0639\u0646\u062F \u062A\u0648\u0641\u0631 \u0633\u0639\u0629."
    },
    WMA: {
      code: "WMA",
      nameEn: "Waitlist Movement Advice",
      nameAr: "\u0625\u0634\u0639\u0627\u0631 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631 \u0644\u0644\u0645\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u064A\u0633\u0651\u0631\u0629 (Waitlist Movement Advice)",
      airportLevel: "L2",
      originRole: "COORDINATOR",
      summaryEn: "Tracks pending schedule adjustments at Level 2 facilitated airports.",
      summaryAr: "\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0627\u0644\u0645\u0639\u0644\u0642\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0641\u064A \u0627\u0644\u0645\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u064A\u0633\u0651\u0631\u0629 \u0645\u0646 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062B\u0627\u0646\u064A."
    },
    WSH: {
      code: "WSH",
      nameEn: "Waitlist Schedule History",
      nameAr: "\u0633\u062C\u0644 \u062A\u0627\u0631\u064A\u062E \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631 (Waitlist Schedule History)",
      airportLevel: "L2/L3",
      originRole: "BOTH",
      summaryEn: "Audit log of historical changes applied to waitlisted slot requests.",
      summaryAr: "\u0633\u062C\u0644 \u062A\u062F\u0642\u064A\u0642 \u062A\u0627\u0631\u064A\u062E\u064A \u0644\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0627\u0644\u0633\u0627\u0628\u0642\u0629 \u0639\u0644\u0649 \u0637\u0644\u0628\u0627\u062A \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631."
    },
    WIR: {
      code: "WIR",
      nameEn: "Waitlist Information Request",
      nameAr: "\u0627\u0633\u062A\u0639\u0644\u0627\u0645 \u0639\u0646 \u062D\u0627\u0644\u0629 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631 (Waitlist Information Request)",
      airportLevel: "L2/L3",
      originRole: "AIRLINE",
      summaryEn: "Queries the current status of waitlisted slot requests.",
      summaryAr: "\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0648\u0636\u0639 \u0648\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u062C\u0629 \u0641\u064A \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631."
    },
    GCR: {
      code: "GCR",
      nameEn: "General / Business Aviation Clearance Request",
      nameAr: "\u0637\u0644\u0628 \u062A\u0635\u0631\u064A\u062D \u0633\u0644\u0648\u062A \u0627\u0644\u0637\u064A\u0631\u0627\u0646 \u0627\u0644\u0639\u0627\u0645 \u0648\u0631\u062C\u0627\u0644 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 (General Aviation Request)",
      airportLevel: "L2/L3",
      originRole: "BOTH",
      summaryEn: "Coordination telex for business, general, diplomatic, or air-ambulance movements often identified by aircraft tail registration.",
      summaryAr: "\u0628\u0631\u0642\u064A\u0629 \u062A\u0646\u0633\u064A\u0642 \u0631\u062D\u0644\u0627\u062A \u0627\u0644\u0637\u064A\u0631\u0627\u0646 \u0627\u0644\u0639\u0627\u0645 \u0648\u0631\u062C\u0627\u0644 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0648\u0627\u0644\u0625\u0633\u0639\u0627\u0641 \u0627\u0644\u0637\u0627\u0626\u0631 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0631\u0642\u0645 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0637\u0627\u0626\u0631\u0629 \u0623\u0648 \u0631\u0645\u0632 \u0627\u0644\u0646\u062F\u0627\u0621."
    }
  };
  function getSlotMessageTypeInfo(codeRaw) {
    const code = (codeRaw || "SCR").trim().toUpperCase();
    return SLOT_MESSAGE_TYPES[code] || {
      code,
      nameEn: `Schedule Coordination Message (${code})`,
      nameAr: `\u0631\u0633\u0627\u0644\u0629 \u062A\u0646\u0633\u064A\u0642 \u062C\u062F\u0648\u0644\u0629 (${code})`,
      airportLevel: "ALL",
      originRole: "BOTH",
      summaryEn: `Standard aviation schedule/slot telex message (${code}).`,
      summaryAr: `\u0628\u0631\u0642\u064A\u0629 \u0642\u064A\u0627\u0633\u064A\u0629 \u0644\u062A\u0628\u0627\u062F\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062C\u062F\u0648\u0644\u0629 \u0648\u0627\u0644\u062E\u0627\u0646\u0627\u062A \u0627\u0644\u0632\u0645\u0646\u064A\u0629 (${code}).`
    };
  }
  var ReferenceAircraftCatalog = {
    "319": { mct: 40, category: "Narrow", acn: 38, minRunwayLength: 2e3, wingspan: 35.8 },
    "320": { mct: 40, category: "Narrow", acn: 39, minRunwayLength: 2100, wingspan: 35.8 },
    "32N": { mct: 40, category: "Narrow", acn: 41, minRunwayLength: 2100, wingspan: 35.8 },
    "321": { mct: 45, category: "Narrow", acn: 43, minRunwayLength: 2200, wingspan: 35.8 },
    "32Q": { mct: 45, category: "Narrow", acn: 43, minRunwayLength: 2200, wingspan: 35.8 },
    "32X": { mct: 45, category: "Narrow", acn: 47, minRunwayLength: 2300, wingspan: 35.8 },
    "223": { mct: 35, category: "Narrow", acn: 33, minRunwayLength: 1900, wingspan: 35.1 },
    "BCS3": { mct: 35, category: "Narrow", acn: 33, minRunwayLength: 1900, wingspan: 35.1 },
    "737": { mct: 40, category: "Narrow", acn: 40, minRunwayLength: 2300, wingspan: 35.8 },
    "738": { mct: 40, category: "Narrow", acn: 40, minRunwayLength: 2300, wingspan: 35.8 },
    "73H": { mct: 40, category: "Narrow", acn: 40, minRunwayLength: 2300, wingspan: 35.8 },
    "73M": { mct: 40, category: "Narrow", acn: 44, minRunwayLength: 2350, wingspan: 35.9 },
    "7M8": { mct: 40, category: "Narrow", acn: 44, minRunwayLength: 2350, wingspan: 35.9 },
    "7M9": { mct: 45, category: "Narrow", acn: 46, minRunwayLength: 2450, wingspan: 35.9 },
    "E90": { mct: 35, category: "Regional", acn: 26, minRunwayLength: 1850, wingspan: 28.72 },
    "E190": { mct: 35, category: "Regional", acn: 26, minRunwayLength: 1850, wingspan: 28.72 },
    "E95": { mct: 35, category: "Regional", acn: 28, minRunwayLength: 1950, wingspan: 28.72 },
    "E195": { mct: 35, category: "Regional", acn: 28, minRunwayLength: 1950, wingspan: 28.72 },
    "AT4": { mct: 25, category: "Regional", acn: 11, minRunwayLength: 1200, wingspan: 24.57 },
    "AT7": { mct: 25, category: "Regional", acn: 13, minRunwayLength: 1350, wingspan: 27.05 },
    "AT76": { mct: 25, category: "Regional", acn: 13, minRunwayLength: 1350, wingspan: 27.05 },
    "CR9": { mct: 30, category: "Regional", acn: 22, minRunwayLength: 1800, wingspan: 24.85 },
    "CRJ9": { mct: 30, category: "Regional", acn: 22, minRunwayLength: 1800, wingspan: 24.85 },
    "DH8": { mct: 25, category: "Regional", acn: 16, minRunwayLength: 1425, wingspan: 28.4 },
    "DH8D": { mct: 25, category: "Regional", acn: 16, minRunwayLength: 1425, wingspan: 28.4 },
    "330": { mct: 60, category: "Wide", acn: 65, minRunwayLength: 2500, wingspan: 60.3 },
    "332": { mct: 60, category: "Wide", acn: 63, minRunwayLength: 2500, wingspan: 60.3 },
    "333": { mct: 60, category: "Wide", acn: 65, minRunwayLength: 2500, wingspan: 60.3 },
    "359": { mct: 70, category: "Wide", acn: 78, minRunwayLength: 2600, wingspan: 64.75 },
    "35K": { mct: 75, category: "Wide", acn: 86, minRunwayLength: 2800, wingspan: 64.75 },
    "777": { mct: 75, category: "Wide", acn: 85, minRunwayLength: 3200, wingspan: 64.8 },
    "772": { mct: 75, category: "Wide", acn: 85, minRunwayLength: 3200, wingspan: 64.8 },
    "77W": { mct: 75, category: "Wide", acn: 85, minRunwayLength: 3200, wingspan: 64.8 },
    "787": { mct: 70, category: "Wide", acn: 72, minRunwayLength: 2600, wingspan: 60.1 },
    "788": { mct: 70, category: "Wide", acn: 72, minRunwayLength: 2600, wingspan: 60.1 },
    "789": { mct: 70, category: "Wide", acn: 76, minRunwayLength: 2800, wingspan: 60.1 },
    "744": { mct: 80, category: "Wide", acn: 88, minRunwayLength: 3100, wingspan: 64.4 },
    "748": { mct: 85, category: "Super Heavy", acn: 98, minRunwayLength: 3100, wingspan: 68.4 },
    "388": { mct: 85, category: "Super Heavy", acn: 115, minRunwayLength: 3e3, wingspan: 79.8 },
    "A380": { mct: 85, category: "Super Heavy", acn: 115, minRunwayLength: 3e3, wingspan: 79.8 },
    "77F": { mct: 50, category: "Cargo", acn: 80, minRunwayLength: 2800, wingspan: 64.8 },
    "74F": { mct: 60, category: "Cargo", acn: 90, minRunwayLength: 3100, wingspan: 64.4 },
    "GLF5": { mct: 30, category: "Business", acn: 20, minRunwayLength: 1500, wingspan: 28.5 },
    "GLF6": { mct: 30, category: "Business", acn: 24, minRunwayLength: 1800, wingspan: 30.35 },
    "G65": { mct: 30, category: "Business", acn: 24, minRunwayLength: 1800, wingspan: 30.35 },
    "G650": { mct: 30, category: "Business", acn: 24, minRunwayLength: 1800, wingspan: 30.35 },
    "GLEX": { mct: 35, category: "Business", acn: 26, minRunwayLength: 1850, wingspan: 28.65 },
    "CL6": { mct: 30, category: "Business", acn: 16, minRunwayLength: 1650, wingspan: 19.6 },
    "CL60": { mct: 30, category: "Business", acn: 16, minRunwayLength: 1650, wingspan: 19.6 },
    "FA7X": { mct: 30, category: "Business", acn: 22, minRunwayLength: 1750, wingspan: 26.2 },
    "FA8X": { mct: 30, category: "Business", acn: 23, minRunwayLength: 1800, wingspan: 26.29 },
    "C56X": { mct: 25, category: "Business", acn: 12, minRunwayLength: 1300, wingspan: 17.95 },
    "DEFAULT": { mct: 45, category: "Standard", acn: 40, minRunwayLength: 2e3, wingspan: 36 }
  };
  var AirportCongestionMultipliers = {
    LHR: { multiplier: 1.5, congestion: "High" },
    JFK: { multiplier: 1.4, congestion: "High" },
    DXB: { multiplier: 1.2, congestion: "Medium" },
    FRA: { multiplier: 1.25, congestion: "Medium" },
    DEFAULT: { multiplier: 1, congestion: "Normal" }
  };
  var AviationSlotEngine = class _AviationSlotEngine {
    constructor(config = {}) {
      this.MCT_MINUTES = config.mct || 45;
      this.airportCode = (config.airportCode || "AAA").toUpperCase();
      this.mctRules = config.mctRules || null;
      this.runwayProfile = config.runwayProfile;
    }
    getMctForAircraft(acType) {
      const typeUpper = (acType || "DEFAULT").trim().toUpperCase();
      const acKey = (typeUpper in ReferenceAircraftCatalog && typeUpper !== "DEFAULT" ? typeUpper : "") || Object.keys(ReferenceAircraftCatalog).filter((k) => k !== "DEFAULT").sort((a, b) => b.length - a.length).find((k) => typeUpper.includes(k.toUpperCase())) || "DEFAULT";
      const acProfile = ReferenceAircraftCatalog[acKey];
      if (this.mctRules && this.mctRules.length > 0) {
        const match = this.mctRules.find((r) => {
          const ruleType = (r.aircraft_type || "").toUpperCase();
          return ruleType && ruleType !== "DEFAULT" && (typeUpper.includes(ruleType) || ruleType.includes(typeUpper));
        });
        if (match) {
          return {
            mct: match.mct,
            category: match.category || acProfile.category,
            acn: match.acn ?? acProfile.acn,
            minRunwayLength: match.minRunwayLength ?? acProfile.minRunwayLength,
            wingspan: match.wingspan ?? acProfile.wingspan
          };
        }
      }
      return { ...acProfile };
    }
    static isNonMovementLine(trimmed) {
      if (!trimmed) return true;
      if (/^(SCR|SMA|SIR|SAQ|SHL|SAL|WSH|WCR|WMA|WIR|GCR|SI|GI|REYT)\b/i.test(trimmed)) return true;
      if (trimmed.startsWith("/")) return true;
      if (/^[SW]\d{2}$/i.test(trimmed)) return true;
      if (/^\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)(?:\d{2})?$/i.test(trimmed)) return true;
      if (/^[A-Z]{3,4}$/i.test(trimmed)) return true;
      return false;
    }
    _isShortSirLine(trimmed) {
      if (_AviationSlotEngine.isNonMovementLine(trimmed)) return false;
      return /^[QH]\s*(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))[A-Z0-9-]{2,8}(?:\s+(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))[A-Z0-9-]{2,8})?\s+\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)/i.test(
        trimmed
      );
    }
    parse(rawText) {
      const txt = (rawText || "").toUpperCase().replace(/\r/g, "");
      const lines = txt.split("\n");
      let dataLine = "";
      for (const line of lines) {
        const trimmed = line.trim();
        if ((trimmed.length > 20 || this._isShortSirLine(trimmed)) && !_AviationSlotEngine.isNonMovementLine(trimmed)) {
          dataLine = trimmed;
          break;
        }
      }
      if (!dataLine) {
        dataLine = lines.find((l) => {
          const t = l.trim();
          return /^[NCDRKYBVMLIXHUOTWPAZFSQ]/i.test(t) && !_AviationSlotEngine.isNonMovementLine(t);
        }) || "";
      }
      return this.parseLine(dataLine, txt);
    }
    _normalizeDaysMaskInLine(rawLine) {
      if (!rawLine) return "";
      if (/\b\d{2}[A-Z]{3}\s*(?:\d{2}[A-Z]{3})?\s+\d{7}\b/.test(rawLine)) return rawLine;
      return rawLine.replace(
        /(\b\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)(?:\s*\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))? )([0-7._ -]{7})(?=\s+(?:\d{3}[A-Z0-9]{3,4}|[A-Z0-9]{3,4}\d{3})\b)/,
        (full, prefix, mask) => {
          if (!/[1-7]/.test(mask)) return full;
          const normalized = mask.replace(/[ ._ -]/g, "0");
          return `${prefix}${normalized}`;
        }
      );
    }
    parseLine(line, rawTextForHeader) {
      const txt = (rawTextForHeader || "").toUpperCase().replace(/\r/g, "");
      const lineTxt = this._normalizeDaysMaskInLine((line || "").toUpperCase().trim());
      const msgTypeMatch = txt.match(/^(SCR|SMA|SIR|SAQ|SHL|SAL|WSH|WCR|WMA|WIR|GCR)\b/m);
      const msgType = msgTypeMatch ? msgTypeMatch[1].toUpperCase() : "UNKNOWN";
      const siLines = Array.from(txt.matchAll(/^\s*SI\s+(.+)$/gm)).map((m) => m[1].trim()).filter(Boolean);
      const siRemarks = siLines.join(" | ");
      const giLines = Array.from(txt.matchAll(/^\s*GI\s+(.+)$/gm)).map((m) => m[1].trim()).filter(Boolean);
      const giSignature = giLines.join(" | ");
      const refMatch = txt.match(/^\s*\/(?!REG\b|SI\b|GI\b)([^\n\r]+)$/im);
      const reytMatch = txt.match(/^\s*REYT[\s/]?([^\n\r]+)$/im);
      const messageRefId = refMatch ? refMatch[1].trim() : "";
      const reytRefId = reytMatch ? reytMatch[1].trim() : "";
      const patterns = {
        reg: /^[ \t]*(?:\/?REG(?:ISTRATION)?|SI\s+REG)[.: \t]+([A-Z0-9-]{3,8})(?=[ \t\r\n]|$)/im,
        season: /\b([SW]\d{2})\b/i,
        acType: /(?:A\/C|TYPE|EQPT)[\s:/-]*([A-Z0-9-]{3,6})/i,
        gaType: /\b(GLF\d|G650?|GLEX|GL7T|C\d{3}[A-Z]?|F2TH|CL\d{1,2}|FA\d{1,2}X|E\d{3}[A-Z]?|BBJ|ACJ|B7\d{2}|A3\d{2})\b/i,
        sirActionLine: /^([QH])\s*(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))([A-Z0-9-]{2,8})\b(?:\s+(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))([A-Z0-9-]{2,8})\b)?/i,
        actionLine: /^([NCDRKYBVMLIXHUOTWPAZFSQ])\s*(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))([A-Z0-9-]{3,8})\b(?:\s+(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))([A-Z0-9-]{3,8})\b)?/i,
        altFlights: /\b([A-Z0-9-]{3,8})(?:\s+(?!\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))([A-Z0-9-]{3,8}))?\b/i,
        dates: /\b(\d{2}[A-Z]{3})\s*(\d{2}[A-Z]{3})?\s+(\d{7})\b/i,
        singleDate: /\b(\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))\b/i,
        svcCode: /(?:[A-Z]{3,6}\d{4}\s+\d{4}[A-Z0-9]*[A-Z]{3,6}|\d{4}[A-Z]{3,6}\s+[A-Z]{3,6}\d{4}|[A-Z]{3,6}\d{4}|\d{4}[A-Z]{3,6})\s+([A-Z]{1,2})\b/i
      };
      let reg = this._match(txt, patterns.reg, 1, "TBA");
      let season = this._match(txt, patterns.season, 1, "");
      const singleDate = this._match(txt, patterns.singleDate, 1, "");
      if (_AviationSlotEngine.isNonMovementLine(lineTxt)) {
        if (!season && singleDate) season = this._inferSeasonFromDate(singleDate);
        else if (!season) season = "TBA";
        return {
          reg,
          season,
          acType: "",
          arrFlt: "",
          depFlt: "",
          startDate: "",
          endDate: "",
          startDateObj: null,
          endDateObj: null,
          daysOfOpRaw: "",
          daysOfOp: [],
          singleDate,
          org: "",
          sta: "",
          std: "",
          des: "",
          arrSvc: "",
          depSvc: "",
          actionCode: "",
          raw: lineTxt,
          pax: "",
          msgType,
          siRemarks,
          giSignature,
          overMidnightIndicator: 0,
          messageRefId,
          reytRefId,
          rawOrgRoute: "",
          rawDesRoute: "",
          labels: {}
        };
      }
      const datesMatch = lineTxt.match(patterns.dates) || txt.match(patterns.dates);
      let startDate = "";
      let endDate = "";
      let daysRaw = "";
      if (datesMatch) {
        startDate = datesMatch[1];
        endDate = datesMatch[2] || datesMatch[1];
        daysRaw = datesMatch[3];
      } else {
        const queryDatesMatch = lineTxt.match(/\b(\d{2}[A-Z]{3})\s*(\d{2}[A-Z]{3})?\b/i);
        if (queryDatesMatch) {
          startDate = queryDatesMatch[1];
          endDate = queryDatesMatch[2] || queryDatesMatch[1];
          const isSirQueryLine = msgType === "SIR" || this._isShortSirLine(lineTxt);
          daysRaw = isSirQueryLine ? "" : "1234567";
        }
      }
      if (!season && (startDate || singleDate)) {
        season = this._inferSeasonFromDate(startDate || singleDate);
      } else if (!season) {
        season = "TBA";
      }
      const sirMatch = msgType === "SIR" || /^[QH]/i.test(lineTxt) ? lineTxt.match(patterns.sirActionLine) : null;
      const actionMatch = sirMatch || lineTxt.match(patterns.actionLine);
      const altFlightsMatch = lineTxt.match(patterns.altFlights);
      let actionCode = "N";
      let flt1 = "";
      let flt2 = "";
      if (actionMatch) {
        actionCode = actionMatch[1].toUpperCase();
        flt1 = actionMatch[2] || "";
        flt2 = actionMatch[3] || "";
      } else if (altFlightsMatch) {
        flt1 = altFlightsMatch[1] || "";
        flt2 = altFlightsMatch[2] || "";
      }
      const timesData = this._parseTimesAndAirports(lineTxt, flt1, flt2);
      const isSirNoTimes = (msgType === "SIR" || actionCode === "Q" || actionCode === "H") && !timesData.sta && !timesData.std;
      const acConfig = this._parseAircraftConfig(lineTxt);
      const explicitType = this._match(txt, patterns.acType, 1, "");
      const gaTypeMatch = this._match(lineTxt, patterns.gaType, 1, "");
      const finalType = explicitType || acConfig.acType || gaTypeMatch || (isSirNoTimes ? "" : "UNKNOWN");
      const svcMatchStr = lineTxt.match(patterns.svcCode);
      const rawSvc = svcMatchStr ? svcMatchStr[1] : "";
      let arrSvc = "";
      let depSvc = "";
      if (rawSvc) {
        if (timesData.arrFlt && timesData.depFlt) {
          arrSvc = rawSvc[0] || "J";
          depSvc = rawSvc[1] || rawSvc[0] || "J";
        } else if (timesData.arrFlt) {
          arrSvc = rawSvc[0] || "J";
        } else {
          depSvc = rawSvc[0] || "J";
        }
      } else {
        arrSvc = !isSirNoTimes && timesData.arrFlt ? "J" : "";
        depSvc = !isSirNoTimes && timesData.depFlt ? "J" : "";
      }
      const startDateObj = this._parseSsimDate(startDate, season);
      const endDateObj = this._parseSsimDate(endDate, season);
      const labels = {};
      const labelRegex = /\/([A-Z]{2})\.([A-Z0-9.-]+)/g;
      let labelMatch;
      while ((labelMatch = labelRegex.exec(lineTxt)) !== null) {
        labels[labelMatch[1]] = labelMatch[2];
      }
      const primaryId = timesData.arrFlt || timesData.depFlt || flt1 || "";
      if (reg === "TBA" && primaryId) {
        const isHyphenReg = /^[A-Z0-9]{1,2}-[A-Z0-9]{2,5}$/.test(primaryId);
        const isGcrOrGa = msgType === "GCR" || ["D", "N", "I", "V", "E", "U"].includes(arrSvc || depSvc);
        const looksLikeBareReg = /^(?:[A-Z]{5,6}|N\d{1,5}[A-Z]{0,2})$/.test(primaryId);
        if (isHyphenReg || isGcrOrGa && (looksLikeBareReg || !/\d{3,4}$/.test(primaryId))) {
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
        singleDate: singleDate || (timesData.sta ? startDate : ""),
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
        labels
      };
    }
    _parseTimesAndAirports(line, flt1, flt2) {
      let arrFlt = "";
      let depFlt = "";
      let org = "";
      let sta = "";
      let std = "";
      let des = "";
      let rawOrgRoute = "";
      let rawDesRoute = "";
      let overMidnight = 0;
      const tokens = line.split(/\s+/);
      const daysIndex = tokens.findIndex((t) => /^[0-7. _-]{7}$/.test(t));
      const searchLine = daysIndex !== -1 && tokens.length > daysIndex + 2 ? tokens.slice(daysIndex + 2).join(" ") : tokens.slice(2).join(" ");
      const blocks = searchLine.match(/\b(?:\d{4}[a-zA-Z0-9]?[A-Z]{3,6}|[A-Z]{3,6}\d{4}[a-zA-Z0-9]?)\b/gi);
      if (blocks && blocks.length >= 2) {
        const parseBlock = (b) => {
          const digits = b.match(/\d{4}/);
          const letters = b.match(/[A-Z]{3,6}/i);
          const omMatch = b.match(/^\d{4}(\d)[A-Z]{3,6}$/i) || b.match(/^[A-Z]{3,6}\d{4}(\d)$/i);
          const overMidnightVal = omMatch ? parseInt(omMatch[1], 10) : 0;
          return {
            time: digits ? digits[0] : "",
            apt: letters ? letters[0].toUpperCase() : "",
            overMidnight: overMidnightVal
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
        const time = digits ? digits[0] : "";
        const apt = letters ? letters[0].toUpperCase() : "";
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
    _parseAircraftConfig(line) {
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
      return { pax: "", acType: "" };
    }
    validateTimeSyntax(t) {
      if (!t || t.length !== 4) return null;
      const h = parseInt(t.slice(0, 2), 10);
      const m = parseInt(t.slice(2), 10);
      if (isNaN(h) || isNaN(m) || h < 0 || h > 23 || m < 0 || m > 59) {
        return `Format Error: Invalid time "${t}" (Hours must be 00-23, Minutes 00-59)`;
      }
      return null;
    }
    validateInfrastructure(acType, customRunway, options) {
      const warnings = [];
      const runway = customRunway || this.runwayProfile;
      if (!runway || runway.pcn === void 0 && runway.length === void 0 && runway.width === void 0) {
        warnings.push(
          "Missing Infrastructure Data: Runway limits for this airport are not configured. Manual verification required."
        );
        return warnings;
      }
      const acProfile = this.getMctForAircraft(acType);
      const acn = acProfile.acn ?? 40;
      const minLength = acProfile.minRunwayLength ?? 2e3;
      const wingspan = acProfile.wingspan ?? 36;
      const isGa = Boolean(options?.isGaOrVip);
      if (runway.pcnRaw) {
        if (!checkAcnPcnCompatibility(acn, runway.pcnRaw)) {
          warnings.push(
            `PCN Violation: Aircraft ${acType} ACN (${acn}) exceeds ${runway.codeName || "Runway"} PCN (${runway.pcnRaw} including ICAO Annex 14 tolerance)`
          );
        }
      } else if (runway.pcn !== void 0 && acn > runway.pcn) {
        warnings.push(`PCN Violation: Aircraft ${acType} ACN (${acn}) exceeds Runway PCN (${runway.pcn})`);
      }
      if (runway.length !== void 0 && minLength > runway.length) {
        warnings.push(
          `Runway Length Violation: Aircraft ${acType} required length (${minLength}m) exceeds Runway length (${runway.length}m)`
        );
      }
      if (runway.width !== void 0) {
        const requiredWidth = wingspan > 65 ? 60 : wingspan > 36 ? 45 : 30;
        if (runway.width < requiredWidth) {
          warnings.push(
            `Wingspan/Width Violation: Aircraft ${acType} wingspan (${wingspan}m) requires min runway width ${requiredWidth}m (Runway width is ${runway.width}m)`
          );
        }
      }
      if (isGa && (runway.maxGaApronSpan !== void 0 || runway.gaApronPcnRaw)) {
        if (runway.maxGaApronSpan !== void 0 && wingspan > runway.maxGaApronSpan) {
          warnings.push(
            `GA Apron Stand Violation: Aircraft ${acType} wingspan (${wingspan}m) exceeds GA Apron max span (${runway.maxGaApronSpan}m)`
          );
        }
        if (runway.gaApronPcnRaw && !checkAcnPcnCompatibility(acn, runway.gaApronPcnRaw)) {
          warnings.push(
            `GA Apron PCN Violation: Aircraft ${acType} ACN (${acn}) exceeds GA Apron PCN (${runway.gaApronPcnRaw})`
          );
        }
      } else if (runway.maxCommercialApronSpan !== void 0 && wingspan > runway.maxCommercialApronSpan) {
        warnings.push(
          `Apron Stand Violation: Aircraft ${acType} wingspan (${wingspan}m) exceeds Commercial Apron max stand span (${runway.maxCommercialApronSpan}m)`
        );
      }
      return warnings;
    }
    validate(slotData) {
      const violations = [];
      let risk = null;
      if (slotData.sta) {
        const err = this.validateTimeSyntax(slotData.sta);
        if (err) violations.push(err);
      }
      if (slotData.std) {
        const err = this.validateTimeSyntax(slotData.std);
        if (err) violations.push(err);
      }
      const isSirQuery = (slotData.msgType === "SIR" || slotData.actionCode === "Q" || slotData.actionCode === "H") && !slotData.acType && !slotData.sta && !slotData.std;
      if (!isSirQuery) {
        const isGaOrVip = slotData.msgType === "GCR" || ["D", "N", "I", "V", "E", "U"].includes((slotData.arrSvc || slotData.depSvc || "").toUpperCase());
        const infraWarnings = this.validateInfrastructure(slotData.acType || "DEFAULT", void 0, { isGaOrVip });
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
      if (slotData.endDate && slotData.endDate !== slotData.startDate && /^\d{1,2}[A-Z]{3}$/i.test(slotData.endDate.trim())) {
        if (!parseChronoDate(slotData.endDate, slotData.season)) {
          violations.push(`INVALID_CALENDAR_DATE: End date "${slotData.endDate}" is not a valid calendar date.`);
        }
      }
      const turnAround = this._calculateTurnaround(
        slotData.sta || "",
        slotData.std || "",
        slotData.overMidnightIndicator || 0
      );
      if (slotData.sta && slotData.std) {
        if (turnAround < 0) {
          risk = { level: "CRITICAL", color: "#EF4444", label: "Chronological Violation" };
        } else {
          const acProfile = this.getMctForAircraft(slotData.acType || "DEFAULT");
          if (turnAround < acProfile.mct) {
            violations.push(
              `MCT_VIOLATION: Required ${acProfile.mct}m for ${slotData.acType || "DEFAULT"}, Found ${turnAround}m`
            );
          }
          risk = this._evaluateRisk(turnAround, slotData.acType || "DEFAULT", slotData.des || this.airportCode);
        }
      }
      if (!slotData.arrFlt && !slotData.depFlt) {
        violations.push("MISSING_FLIGHT_NUMBERS");
      }
      return {
        isValid: violations.filter((v) => !v.startsWith("Missing Infrastructure Data")).length === 0,
        violations,
        turnAround,
        risk
      };
    }
    parseMessage(rawText) {
      const lines = (rawText || "").toUpperCase().split(/\r?\n/);
      const segments = [];
      const headerData = this.parse(rawText);
      for (const line of lines) {
        const trimmed = line.trim();
        if (_AviationSlotEngine.isNonMovementLine(trimmed)) continue;
        if (trimmed.length < 20 && !this._isShortSirLine(trimmed)) continue;
        const parsed = this.parseLine(line, rawText);
        if (!parsed.arrFlt && !parsed.depFlt) continue;
        const flightNo = parsed.arrFlt && parsed.depFlt && parsed.arrFlt !== parsed.depFlt ? `${parsed.arrFlt} / ${parsed.depFlt}` : parsed.arrFlt || parsed.depFlt || "UNKNOWN";
        segments.push({
          ...headerData,
          ...parsed,
          flightNo,
          timeStart: parsed.sta || "",
          timeEnd: parsed.std || "",
          rawLine: line.trim()
        });
      }
      return {
        totalSegments: segments.length,
        data: segments,
        validation: this.validateBatch(segments)
      };
    }
    validateBatch(segments) {
      const errors = [];
      const cleanTime = (t) => {
        if (!t || t.length !== 4) return null;
        const h = parseInt(t.slice(0, 2), 10);
        const m = parseInt(t.slice(2), 10);
        if (isNaN(h) || isNaN(m) || h < 0 || h > 23 || m < 0 || m > 59) return null;
        return h * 60 + m;
      };
      const getCarrierCode = (flt) => {
        const m = (flt || "").trim().match(/^([A-Z0-9]{2,3})/i);
        return m ? m[1].toUpperCase() : "";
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
        if (seg.endDate && seg.endDate !== seg.startDate && /^\d{1,2}[A-Z]{3}$/i.test(seg.endDate.trim()) && !seg.endDateObj) {
          errors.push(`Flight ${seg.flightNo}: Invalid Calendar Date "${seg.endDate}" does not exist.`);
        }
        const isSirQuery = (seg.msgType === "SIR" || seg.actionCode === "Q" || seg.actionCode === "H") && !seg.acType && !seg.sta && !seg.std;
        if (!isSirQuery) {
          const isGaOrVip = seg.msgType === "GCR" || ["D", "N", "I", "V", "E", "U"].includes((seg.arrSvc || seg.depSvc || "").toUpperCase());
          const infraWarnings = this.validateInfrastructure(seg.acType || "DEFAULT", void 0, { isGaOrVip });
          for (const w of infraWarnings) {
            if (!w.includes("Missing Infrastructure Data")) {
              errors.push(`Flight ${seg.flightNo}: ${w}`);
            }
          }
        }
        if (seg.sta && seg.std) {
          const acProfile = this.getMctForAircraft(seg.acType || "DEFAULT");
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
      const getFlightDigits = (flt) => {
        const m = (flt || "").trim().match(/(\d{1,4})$/);
        return m ? parseInt(m[1], 10) : null;
      };
      for (let i = 0; i < segments.length - 1; i++) {
        const arr = segments[i];
        const dep = segments[i + 1];
        const arrCarrier = getCarrierCode(arr.arrFlt || arr.depFlt || arr.flightNo);
        const depCarrier = getCarrierCode(dep.arrFlt || dep.depFlt || dep.flightNo);
        if (arrCarrier && arrCarrier === depCarrier && arr.sta && !arr.std && !dep.sta && dep.std) {
          if (arr.acType && dep.acType && arr.acType !== "UNKNOWN" && dep.acType !== "UNKNOWN" && arr.acType !== dep.acType) {
            continue;
          }
          if (arr.reg && dep.reg && arr.reg !== "TBA" && dep.reg !== "TBA" && arr.reg !== dep.reg) {
            continue;
          }
          const sameReg = Boolean(arr.reg && arr.reg !== "TBA" && arr.reg === dep.reg);
          const arrNum = getFlightDigits(arr.arrFlt || arr.flightNo);
          const depNum = getFlightDigits(dep.depFlt || dep.flightNo);
          const isConsecutiveFlightPair = arrNum !== null && depNum !== null && Math.abs(depNum - arrNum) === 1;
          let calendarDayGap = null;
          if (arr.startDateObj && dep.startDateObj) {
            calendarDayGap = Math.round((dep.startDateObj.getTime() - arr.startDateObj.getTime()) / 864e5);
            if (calendarDayGap !== 1 && !(calendarDayGap === 0 && (sameReg || isConsecutiveFlightPair))) {
              continue;
            }
          } else if (!sameReg && !isConsecutiveFlightPair) {
            continue;
          }
          const acType = arr.acType || dep.acType || "DEFAULT";
          const requiredMct = this.getMctForAircraft(acType).mct;
          const staMin = cleanTime(arr.sta);
          const stdMin = cleanTime(dep.std);
          if (staMin !== null && stdMin !== null) {
            let turnAround = 0;
            if (arr.startDateObj && dep.startDateObj) {
              const diffMs = dep.startDateObj.getTime() + stdMin * 6e4 - (arr.startDateObj.getTime() + staMin * 6e4);
              turnAround = Math.round(diffMs / 6e4);
              if (turnAround < 0) continue;
            } else {
              let dayDiff = 0;
              const arrDay = arr.daysOfOpRaw ? arr.daysOfOpRaw.indexOf("1") : -1;
              const depDay = dep.daysOfOpRaw ? dep.daysOfOpRaw.indexOf("1") : -1;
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
    _calculateTurnaround(sta, std, overMidnight = 0) {
      if (!sta || !std || sta.length !== 4 || std.length !== 4) return 0;
      const staMin = parseInt(sta.slice(0, 2), 10) * 60 + parseInt(sta.slice(2), 10);
      const stdMin = parseInt(std.slice(0, 2), 10) * 60 + parseInt(std.slice(2), 10);
      let turnAround = stdMin - staMin;
      if (overMidnight > 0) turnAround += overMidnight * 1440;
      return turnAround;
    }
    _evaluateRisk(turnAround, acType, airportCode) {
      const acProfile = this.getMctForAircraft(acType);
      const aptProfile = AirportCongestionMultipliers[airportCode] || AirportCongestionMultipliers.DEFAULT;
      const effectiveMct = Math.round(acProfile.mct * aptProfile.multiplier);
      const slack = turnAround - effectiveMct;
      if (turnAround < effectiveMct) return { level: "CRITICAL", color: "#EF4444", label: "Violation" };
      if (slack <= 15) return { level: "TIGHT", color: "#F59E0B", label: "Tight / High Risk" };
      if (slack <= 30) return { level: "WARNING", color: "#FBBF24", label: "Medium Risk" };
      return { level: "SAFE", color: "#10B981", label: "Safe / Optimized" };
    }
    _formatDays(daysString) {
      if (!daysString) return [];
      const daysMap = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      return daysString.split("").map((d, i) => d !== "0" && d !== " " && d !== "_" && d !== "." ? daysMap[i] : null).filter(Boolean);
    }
    _match(text, regex, group, defaultValue = "") {
      const match = text.match(regex);
      return match ? match[group] : defaultValue;
    }
    _parseSsimDate(dateStr, season) {
      if (!dateStr || dateStr.length < 5) return null;
      const monthMap = {
        JAN: 0,
        FEB: 1,
        MAR: 2,
        APR: 3,
        MAY: 4,
        JUN: 5,
        JUL: 6,
        AUG: 7,
        SEP: 8,
        OCT: 9,
        NOV: 10,
        DEC: 11
      };
      const day = parseInt(dateStr.slice(0, 2), 10);
      const month = dateStr.slice(2, 5).toUpperCase();
      if (!(month in monthMap) || isNaN(day)) return null;
      let year = (/* @__PURE__ */ new Date()).getUTCFullYear();
      if (season && /^[SW]\d{2}$/.test(season)) {
        year = 2e3 + parseInt(season.slice(1), 10);
        if (season.toUpperCase().startsWith("W") && ["JAN", "FEB", "MAR"].includes(month)) {
          year += 1;
        }
      }
      const candidate = new Date(Date.UTC(year, monthMap[month], day));
      if (candidate.getUTCFullYear() !== year || candidate.getUTCMonth() !== monthMap[month] || candidate.getUTCDate() !== day) {
        return null;
      }
      return candidate;
    }
    _inferSeasonFromDate(dateStr) {
      if (!dateStr || dateStr.length < 5) return "TBA";
      const month = dateStr.slice(2, 5).toUpperCase();
      const currentYear = (/* @__PURE__ */ new Date()).getUTCFullYear();
      const shortYear = currentYear.toString().slice(-2);
      if (["APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT"].includes(month)) {
        return `S${shortYear}`;
      }
      if (["JAN", "FEB", "MAR"].includes(month)) {
        return `W${(currentYear - 1).toString().slice(-2)}`;
      }
      return `W${shortYear}`;
    }
  };
  function parseChronoDate(dateStr, season = "") {
    if (!dateStr) return null;
    const cleaned = dateStr.trim().toUpperCase();
    const match = cleaned.match(/^(\d{1,2})([A-Z]{3})$/);
    if (match) {
      const day = parseInt(match[1], 10);
      const monthStr = match[2];
      const months = {
        JAN: 0,
        FEB: 1,
        MAR: 2,
        APR: 3,
        MAY: 4,
        JUN: 5,
        JUL: 6,
        AUG: 7,
        SEP: 8,
        OCT: 9,
        NOV: 10,
        DEC: 11
      };
      const month = months[monthStr];
      if (!isNaN(day) && month !== void 0) {
        let year = (/* @__PURE__ */ new Date()).getUTCFullYear();
        if (season && /^[SW]\d{2}$/.test(season)) {
          year = 2e3 + parseInt(season.slice(1), 10);
          if (season.toUpperCase().startsWith("W") && ["JAN", "FEB", "MAR"].includes(monthStr)) {
            year += 1;
          }
        }
        const candidate = new Date(Date.UTC(year, month, day));
        if (candidate.getUTCFullYear() !== year || candidate.getUTCMonth() !== month || candidate.getUTCDate() !== day) {
          return null;
        }
        return candidate;
      }
    }
    const parsed = Date.parse(dateStr);
    return isNaN(parsed) ? null : new Date(parsed);
  }
  var SlotScheduleValidator = {
    validate(data) {
      const errors = [];
      const warnings = [];
      const isSirQuery = (data.msgType || "").toUpperCase() === "SIR" || (data.actionCode || "").toUpperCase() === "Q" || (data.actionCode || "").toUpperCase() === "H";
      if (!data.arrFlt && !data.depFlt && !(data.msgType === "GCR" && data.reg && data.reg !== "TBA")) {
        errors.push("Missing Flight Number");
      }
      if (!isSirQuery && !data.acType) errors.push("Missing Aircraft Type");
      if (!isSirQuery && !data.sta && !data.std) errors.push("Must provide either STA or STD");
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
            errors.push("End Date cannot be before Start Date (Date Chronology Violation)");
          }
          const daysRaw = data.daysOfOpRaw || "";
          if (end >= start && daysRaw.length === 7) {
            const activeJsDays = /* @__PURE__ */ new Set();
            for (let i = 0; i < 7; i++) {
              const ch = daysRaw[i];
              if (ch && ch !== "0" && ch !== " " && ch !== "_" && ch !== ".") {
                const ssimDay = i + 1;
                activeJsDays.add(ssimDay === 7 ? 0 : ssimDay);
              }
            }
            if (activeJsDays.size > 0) {
              let matched = false;
              const spanDays = Math.min(1e3, Math.round((end.getTime() - start.getTime()) / 864e5) + 1);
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
                  errors.push("Days of Operation do not overlap with Start/End Date range.");
                }
              }
            }
          }
        }
      }
      return { isValid: errors.length === 0, errors, warnings };
    }
  };
  var HistoricalShlParser = class {
    static resolveMessageHeaderIsoDate(rawText, seasonId) {
      const lines = (rawText || "").toUpperCase().replace(/\r/g, "").split("\n").map((l) => l.trim()).filter(Boolean);
      const seasonMatch = seasonId.toUpperCase().match(/([SW])(\d{2})/) || rawText.toUpperCase().match(/\b([SW])(\d{2})\b/);
      const seasonType = seasonMatch ? seasonMatch[1] : "S";
      const seasonYr = seasonMatch ? 2e3 + parseInt(seasonMatch[2], 10) : (/* @__PURE__ */ new Date()).getUTCFullYear();
      const months = {
        JAN: 1,
        FEB: 2,
        MAR: 3,
        APR: 4,
        MAY: 5,
        JUN: 6,
        JUL: 7,
        AUG: 8,
        SEP: 9,
        OCT: 10,
        NOV: 11,
        DEC: 12
      };
      for (let i = 0; i < Math.min(lines.length, 6); i++) {
        const m = lines[i].match(/^(\d{2})(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)(\d{2})?$/);
        if (m) {
          const dd = m[1];
          const mon = months[m[2]];
          let yyyy = m[3] ? 2e3 + parseInt(m[3], 10) : seasonYr;
          if (!m[3]) {
            if (seasonType === "S" && mon >= 11) yyyy = seasonYr - 1;
            if (seasonType === "W" && mon <= 3) yyyy = seasonYr + 1;
          }
          return `${yyyy}-${String(mon).padStart(2, "0")}-${dd}`;
        }
      }
      return void 0;
    }
    static parse(rawText, seasonId) {
      const engine = new AviationSlotEngine();
      const batch = engine.parseMessage(rawText);
      const headerIsoDate = this.resolveMessageHeaderIsoDate(rawText, seasonId);
      return batch.data.map((seg, idx) => {
        const act = (seg.actionCode || "N").toUpperCase();
        return {
          id: `${seasonId}-slot-${idx + 1}`,
          seasonId,
          flightNo: seg.flightNo || "UNKNOWN",
          arrFlt: seg.arrFlt || "",
          depFlt: seg.depFlt || "",
          org: seg.org || "",
          des: seg.des || "",
          startDate: seg.startDate || "",
          endDate: seg.endDate || "",
          daysOfOp: seg.daysOfOpRaw || "0000000",
          acType: seg.acType || "320",
          seats: seg.pax || "180",
          sta: seg.sta || "",
          std: seg.std || "",
          arrSvc: seg.arrSvc || "J",
          depSvc: seg.depSvc || "J",
          actionCode: act,
          rawText: seg.rawLine || "",
          returnedDate: act === "D" || act === "X" ? headerIsoDate : void 0
        };
      });
    }
  };
  function formatSlotTelex(input) {
    const out = [];
    out.push((input.msgType || "SCR").toUpperCase());
    if (input.referenceId) {
      const ref = input.referenceId.trim().replace(/^\/+/, "");
      if (ref) out.push(`/${ref.toUpperCase()}`);
    }
    out.push(input.season.trim().toUpperCase());
    out.push(input.headerDate.trim().toUpperCase());
    out.push(input.station.trim().toUpperCase());
    for (const m of input.movements) {
      const act = (m.actionCode || "N").trim().toUpperCase();
      const flts = [m.arrFlt, m.depFlt].filter(Boolean).map((f) => f.trim().toUpperCase());
      const fltToken = flts.length === 2 ? `${act}${flts[0]} ${flts[1]}` : `${act}${flts[0] || "XX100"}`;
      const dates = `${m.startDate.trim().toUpperCase()}${(m.endDate || m.startDate).trim().toUpperCase()}`;
      const seats = String(m.seats ?? "180").padStart(3, "0");
      const cfg = `${seats}${m.acType.trim().toUpperCase()}`;
      const times = [];
      if (m.org && m.sta) times.push(`${m.org.trim().toUpperCase()}${m.sta.trim()}`);
      if (m.std && m.des) {
        const om = m.overMidnight && m.overMidnight > 0 ? String(m.overMidnight) : "";
        times.push(`${m.std.trim()}${om}${m.des.trim().toUpperCase()}`);
      }
      const svc = (m.serviceCode || (m.org && m.des ? "JJ" : "J")).trim().toUpperCase();
      out.push([fltToken, dates, m.daysOfOp.trim(), cfg, ...times, svc].join(" "));
    }
    if (input.siRemarks?.trim()) out.push(`SI ${input.siRemarks.trim().toUpperCase()}`);
    if (input.giSignature?.trim()) out.push(`GI ${input.giSignature.trim().toUpperCase()}`);
    return out.join("\n");
  }
  return __toCommonJS(index_exports);
})();
