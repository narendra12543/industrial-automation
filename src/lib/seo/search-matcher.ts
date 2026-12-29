import {
  KEYWORD_FAMILIES,
  KEYWORD_PREFIXES,
  KEYWORD_SUFFIXES,
  PRIORITY_CASES,
  GEOGRAPHY_DATA,
  type FamilyDefinition,
  type KeywordData,
  type GeographyData,
  type PriorityCase,
} from "./keyword-data";

export const norm = (s: string): string =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s.,/_–—‑-]+/gu, " ")
    .trim();

export interface TermMatch {
  family: number;
  term: string;
  isTypoAlias: boolean;
}

export interface PriorityHit {
  id: string;
  intent: string;
}

export interface RawRecognition {
  matches: TermMatch[];
  intent: string;
  near: boolean;
  locationIds: number[];
  priorityHits: PriorityHit[];
}

export interface ResolvedSearchResult {
  query: string;
  normalizedQuery: string;
  matched: boolean;
  nearMe: boolean;
  intent: string;
  locationLabels: string[];
  hasMidcLocation: boolean;
  familyIds: number[];
  familyNames: string[];
  priorityCaseIds: string[];
  priorityIntents: string[];
  exactSlugs: string[];
  alternativeSlugs: string[];
  onHold: boolean;
  selectionQuestion: string | null;
  quoteInputs: string | null;
  honestNote: string | null;
  matchedTerms: string[];
  matchKind: "exact" | "alternative" | "confirmation" | "hold" | "none";
}

export function attachPriorityTerms(
  base: KeywordData,
  cases: PriorityCase[],
  normalizer: (s: string) => string
) {
  const byTerm = new Map<string, PriorityHit[]>();
  const families: FamilyDefinition[] = base.families.map((f) => ({
    ...f,
    terms: [...f.terms],
  }));

  for (const p of cases) {
    const family = families.find((f) => f.id === p.family);
    if (!family) {
      throw new Error("Missing group " + p.family);
    }
    const key = p.family + "|" + normalizer(p.alias);
    if (!family.terms.includes(p.alias)) {
      family.terms.push(p.alias);
    }
    if (!byTerm.has(key)) {
      byTerm.set(key, []);
    }
    byTerm.get(key)!.push({ id: p.id, intent: p.intent });
  }

  return { data: { ...base, families }, byTerm };
}

export function buildMatcher(
  data: KeywordData,
  geography: GeographyData,
  priorityByTerm?: Map<string, PriorityHit[]>
) {
  const terms = new Map<string, TermMatch[]>();
  const places = new Map<string, number[]>();

  function add<T>(index: Map<string, T[]>, word: string, item: T) {
    const k = norm(word);
    if (!k) return;
    if (!index.has(k)) index.set(k, []);
    index.get(k)!.push(item);
  }

  geography.locations.forEach((name, id) => add(places, name, id));

  for (const f of data.families) {
    for (const term of f.terms) {
      add(terms, term, { family: f.id, term, isTypoAlias: false });
    }
    for (const [typo, term] of f.privateAliases) {
      add(terms, typo, { family: f.id, term, isTypoAlias: true });
    }
  }

  const suffix = data.suffixes.map(norm).sort((a, b) => b.length - a.length);
  const prefix = data.prefixes.map(norm).sort((a, b) => b.length - a.length);

  // Controlled singular/plural helper (never blindly strips arbitrary trailing 's')
  const controlledPluralMap: [string, string][] = [
    ["gates", "gate"],
    ["doors", "door"],
    ["shutters", "shutter"],
    ["motors", "motor"],
    ["barriers", "barrier"],
    ["bollards", "bollard"],
    ["levelers", "leveler"],
    ["levellers", "leveller"],
    ["shelters", "shelter"],
    ["conveyors", "conveyor"],
    ["racks", "rack"],
    ["turnstiles", "turnstile"],
    ["systems", "system"],
    ["operators", "operator"],
    ["actuators", "actuator"],
  ];

  function tryTerm(candidate: string): TermMatch[] | null {
    if (terms.has(candidate)) return terms.get(candidate)!;
    // Controlled singularization of trailing domain noun only
    for (const [plural, singular] of controlledPluralMap) {
      if (candidate === plural || candidate.endsWith(" " + plural)) {
        const s = candidate.slice(0, -plural.length) + singular;
        if (terms.has(s)) return terms.get(s)!;
      }
      if (candidate === singular || candidate.endsWith(" " + singular)) {
        const p = candidate.slice(0, -singular.length) + plural;
        if (terms.has(p)) return terms.get(p)!;
      }
    }
    return null;
  }

  function lookup(q: string): { matches: TermMatch[]; intent: string } | null {
    const directHit = tryTerm(q);
    if (directHit) return { matches: directHit, intent: "direct" };
    for (const i of suffix) {
      if (!q.endsWith(" " + i)) continue;
      const t = q.slice(0, -i.length - 1).trim();
      const hit = tryTerm(t);
      if (hit) return { matches: hit, intent: i };
    }
    for (const i of prefix) {
      if (!q.startsWith(i + " ")) continue;
      const t = q.slice(i.length + 1).trim();
      const hit = tryTerm(t);
      if (hit) return { matches: hit, intent: i };
    }
    // Support combined prefix + suffix forms like "price of ... installation"
    for (const p of prefix) {
      if (!q.startsWith(p + " ")) continue;
      const afterP = q.slice(p.length + 1).trim();
      for (const s of suffix) {
        if (!afterP.endsWith(" " + s)) continue;
        const t = afterP.slice(0, -s.length - 1).trim();
        const hit = tryTerm(t);
        if (hit) return { matches: hit, intent: `${p} | ${s}` };
      }
    }
    return null;
  }

  function attachHits(matches: TermMatch[]): PriorityHit[] {
    if (!priorityByTerm) return [];
    const seen = new Set<string>();
    const hits: PriorityHit[] = [];
    for (const m of matches) {
      const key = m.family + "|" + norm(m.term);
      const list = priorityByTerm.get(key);
      if (!list) continue;
      for (const h of list) {
        const hk = `${h.id}|${h.intent}`;
        if (!seen.has(hk)) {
          seen.add(hk);
          hits.push(h);
        }
      }
    }
    return hits;
  }

  return function recognize(raw: string): RawRecognition | null {
    if (typeof raw !== "string" || raw.length > 512) return null;
    const q = norm(raw);
    if (!q) return null;

    const near = q.endsWith(" near me");
    const core = near ? q.slice(0, -8).trim() : q;
    const direct = lookup(core);
    if (direct) {
      return {
        ...direct,
        near,
        locationIds: [],
        priorityHits: attachHits(direct.matches),
      };
    }
    if (near) return null;

    // Trailing location (e.g. "... in Chakan MIDC", "... Pune")
    for (let j = q.indexOf(" "); j >= 0; j = q.indexOf(" ", j + 1)) {
      const ids = places.get(q.slice(j + 1));
      if (!ids) continue;
      const baseQ = q.slice(0, j).replace(/ (in|at|for)$/u, "").trim();
      const r = lookup(baseQ);
      if (r) {
        return {
          ...r,
          near: false,
          locationIds: ids,
          priorityHits: attachHits(r.matches),
        };
      }
    }

    // Leading location (e.g. "Pune sliding gate motor supplier")
    for (let j = q.lastIndexOf(" "); j > 0; j = q.lastIndexOf(" ", j - 1)) {
      const ids = places.get(q.slice(0, j));
      if (!ids) continue;
      const r = lookup(q.slice(j + 1));
      if (r) {
        return {
          ...r,
          near: false,
          locationIds: ids,
          priorityHits: attachHits(r.matches),
        };
      }
    }

    return null;
  };
}

let cachedRecognizer: ((raw: string) => RawRecognition | null) | null = null;
let cachedFamiliesMap: Map<number, FamilyDefinition> | null = null;
let cachedPriorityMap: Map<string, PriorityCase> | null = null;
let cachedMidcSet: Set<number> | null = null;

function ensureInitialized() {
  if (cachedRecognizer && cachedFamiliesMap && cachedPriorityMap && cachedMidcSet) {
    return;
  }
  const base: KeywordData = {
    suffixes: KEYWORD_SUFFIXES,
    prefixes: KEYWORD_PREFIXES,
    families: KEYWORD_FAMILIES,
  };
  const attached = attachPriorityTerms(base, PRIORITY_CASES, norm);
  cachedRecognizer = buildMatcher(attached.data, GEOGRAPHY_DATA, attached.byTerm);
  cachedFamiliesMap = new Map(attached.data.families.map((f) => [f.id, f]));
  cachedPriorityMap = new Map(PRIORITY_CASES.map((p) => [p.id, p]));
  cachedMidcSet = new Set(GEOGRAPHY_DATA.midcIndexes);
}

// Conveyor subtype guard: keep flat, horizontal, incline, and cleated distinct.
// Never map Roller, Chain, Z-type, Sidewall, Vertical, or Zero-Pressure conveyors to belt conveyor SKUs.
function narrowConveyorSlugs(matchedNormTerms: string[], baseSlugs: string[]): { exact: string[]; alt: string[]; note?: string } {
  const joined = matchedNormTerms.join(" ");
  const isNonBelt = /\b(roller|chain|vertical|z type|sidewall|zero pressure|accumulation)\b/.test(joined);
  if (isNonBelt) {
    return {
      exact: [],
      alt: [],
      note: "Roller, chain, vertical, and specialty conveyors are distinct from Aven's flat, horizontal, incline, and cleated belt conveyor pages. Confirm availability directly via enquiry.",
    };
  }
  const hasFlat = /\bflat\b/.test(joined);
  const hasHorizontal = /\bhorizontal\b|\bstraight\b/.test(joined);
  const hasIncline = /\binclin(e|ed)\b/.test(joined);
  const hasCleated = /\bcleat(ed)?\b/.test(joined);

  if (!hasFlat && !hasHorizontal && !hasIncline && !hasCleated) {
    return { exact: baseSlugs, alt: [] };
  }
  const narrowed: string[] = [];
  if (hasFlat) narrowed.push("flat-belt-conveyors");
  if (hasHorizontal) narrowed.push("horizontal-belt-conveyor");
  if (hasIncline) narrowed.push("incline-belt-conveyor");
  if (hasCleated) narrowed.push("cleated-belt-conveyor");
  return { exact: narrowed, alt: [] };
}

// Loading bay accessory guard: never map dock bumpers, wheel chocks, ramps, restraints, or lift tables to Hydraulic Dock Leveler.
function narrowLoadingBaySlugs(matchedNormTerms: string[], baseSlugs: string[]): { exact: string[]; alt: string[]; note?: string } {
  const joined = matchedNormTerms.join(" ");
  const isAccessoryOrOther = /\b(bumper|chock|restraint|safety barrier|yard ramp|loading ramp|lift table)\b/.test(joined);
  if (isAccessoryOrOther) {
    return {
      exact: [],
      alt: [],
      note: "Dock bumpers, wheel chocks, mobile yard ramps, vehicle restraints, and lift tables are separate from a hydraulic dock leveler. Confirm scope and availability directly via enquiry.",
    };
  }
  return { exact: baseSlugs, alt: [] };
}

// Glass door guard: distinguish motor/operator-only requests from complete glass door requests.
function narrowGlassDoorSlugs(matchedNormTerms: string[]): { exact: string[]; alt: string[]; note?: string } {
  const joined = matchedNormTerms.join(" ");
  const isOperatorOrMotor = /\b(motor|operator|drive|replacement|sensor sliding door motor)\b/.test(joined);
  if (isOperatorOrMotor) {
    return { exact: ["glass-sliding-door"], alt: [] };
  }
  return {
    exact: [],
    alt: ["glass-sliding-door"],
    note: "Aven's glass-sliding-door page covers the automatic glass sliding door motor/operator only — confirm separately via enquiry if complete glass panels and framing are required.",
  };
}

// Gate motor subtype guard: keep swing motor and sliding motor strictly separate.
function narrowMotorSlugs(matchedNormTerms: string[], baseSlugs: string[]): string[] {
  const joined = matchedNormTerms.join(" ");
  const hasSwing = /\bswing\b/.test(joined);
  const hasSliding = /\bsliding\b/.test(joined);
  if (hasSwing && !hasSliding) return ["swing-gate-motor"];
  if (hasSliding && !hasSwing) return ["sliding-gate-motor"];
  return baseSlugs;
}

// Shutter subtype guard: NEVER return motor-only SKU as an exact match for assembled shutter (and vice versa).
function narrowShutterSlugs(matchedNormTerms: string[]): { exact: string[]; alt: string[] } {
  const joined = matchedNormTerms.join(" ");
  const isMotorOnly =
    /\b(motor|drive|replacement)\b/.test(joined) &&
    !/\bmotoriz(ed|ation)\b|\bmotoris(ed|ation)\b|\bconversion\b/.test(joined);
  if (isMotorOnly) {
    return { exact: ["rolling-shutter-motor"], alt: ["motorized-rolling-shutter"] };
  }
  return { exact: ["motorized-rolling-shutter"], alt: ["rolling-shutter-motor"] };
}

// Boom barrier subtype guard: keep advertising boom and folding boom distinct.
function narrowBoomSlugs(matchedNormTerms: string[], baseSlugs: string[]): string[] {
  const joined = matchedNormTerms.join(" ");
  const hasAdv = /\badvertising\b|\bbranding\b/.test(joined);
  const hasFold = /\bfolding\b|\barticulated\b|\bbasement\b/.test(joined);
  if (hasAdv && !hasFold) return ["advertising-boom"];
  if (hasFold && !hasAdv) return ["folding-boom"];
  return baseSlugs;
}

/**
 * Resolves a customer query using the Aven 28-family dictionary, Q01–Q09 priority cases,
 * typo aliases, intent suffixes/prefixes, and industrial geography dictionary.
 * Always runs deterministically and never fabricates unsupported routes.
 */
export function resolveProductSearch(rawQuery: string): ResolvedSearchResult {
  ensureInitialized();
  const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
  const normalizedQuery = norm(query);

  if (!normalizedQuery) {
    return {
      query,
      normalizedQuery,
      matched: false,
      nearMe: false,
      intent: "none",
      locationLabels: [],
      hasMidcLocation: false,
      familyIds: [],
      familyNames: [],
      priorityCaseIds: [],
      priorityIntents: [],
      exactSlugs: [],
      alternativeSlugs: [],
      onHold: false,
      selectionQuestion: null,
      quoteInputs: null,
      honestNote: null,
      matchedTerms: [],
      matchKind: "none",
    };
  }

  const recognition = cachedRecognizer!(query);
  if (!recognition || recognition.matches.length === 0) {
    return {
      query,
      normalizedQuery,
      matched: false,
      nearMe: false,
      intent: "direct",
      locationLabels: [],
      hasMidcLocation: false,
      familyIds: [],
      familyNames: [],
      priorityCaseIds: [],
      priorityIntents: [],
      exactSlugs: [],
      alternativeSlugs: [],
      onHold: false,
      selectionQuestion: null,
      quoteInputs: null,
      honestNote: null,
      matchedTerms: [],
      matchKind: "none",
    };
  }

  const locationLabels = Array.from(
    new Set(recognition.locationIds.map((id) => GEOGRAPHY_DATA.locations[id]).filter(Boolean))
  );
  const hasMidcLocation = recognition.locationIds.some((id) => cachedMidcSet!.has(id));

  const familyIds = Array.from(new Set(recognition.matches.map((m) => m.family)));
  const familyDefs = familyIds
    .map((id) => cachedFamiliesMap!.get(id))
    .filter((f): f is FamilyDefinition => Boolean(f));

  const matchedTerms = Array.from(new Set(recognition.matches.map((m) => m.term)));
  const matchedNormTerms = matchedTerms.map(norm);

  const exactSet = new Set<string>();
  const altSet = new Set<string>();
  let onHold = false;
  let guardNote: string | null = null;

  // Priority cases take precedence for intent & exact/alternative scoping
  const priorityCaseIds = recognition.priorityHits.map((h) => h.id);
  const priorityIntents = Array.from(new Set(recognition.priorityHits.map((h) => h.intent)));

  if (recognition.priorityHits.length > 0) {
    for (const h of recognition.priorityHits) {
      const pCase = cachedPriorityMap!.get(h.id);
      if (!pCase) continue;
      pCase.exactSlugs.forEach((s) => exactSet.add(s));
      pCase.alternativeSlugs.forEach((s) => {
        if (!exactSet.has(s)) altSet.add(s);
      });
    }
  } else {
    for (const f of familyDefs) {
      if (f.onHold) onHold = true;
      let slugs = [...f.activeSlugs];
      let extraAlt: string[] = [];

      if (f.id === 27) {
        const res = narrowConveyorSlugs(matchedNormTerms, slugs);
        slugs = res.exact;
        extraAlt = res.alt;
        if (res.note) guardNote = res.note;
      } else if (f.id === 20) {
        const res = narrowLoadingBaySlugs(matchedNormTerms, slugs);
        slugs = res.exact;
        extraAlt = res.alt;
        if (res.note) guardNote = res.note;
      } else if (f.id === 21) {
        const res = narrowGlassDoorSlugs(matchedNormTerms);
        slugs = res.exact;
        extraAlt = res.alt;
        if (res.note) guardNote = res.note;
      } else if (f.id === 7) {
        slugs = narrowMotorSlugs(matchedNormTerms, slugs);
      } else if (f.id === 8) {
        const res = narrowShutterSlugs(matchedNormTerms);
        slugs = res.exact;
        extraAlt = res.alt;
      } else if (f.id === 23) {
        slugs = narrowBoomSlugs(matchedNormTerms, slugs);
      }

      slugs.forEach((s) => exactSet.add(s));
      [...extraAlt, ...(f.alternativeSlugs ?? [])].forEach((s) => {
        if (!exactSet.has(s)) altSet.add(s);
      });
    }
  }

  const exactSlugs = Array.from(exactSet);
  const alternativeSlugs = Array.from(altSet).filter((s) => !exactSet.has(s));

  const primaryPriority =
    recognition.priorityHits.length > 0
      ? cachedPriorityMap!.get(recognition.priorityHits[0].id) ?? null
      : null;
  const primaryFamily = familyDefs[0] ?? null;

  const selectionQuestion = primaryFamily?.selectionQuestion ?? null;
  const quoteInputs = primaryPriority?.quoteInputs ?? primaryFamily?.quoteInputs ?? null;
  let honestNote = guardNote ?? primaryPriority?.honestNote ?? primaryFamily?.scopeNote ?? null;

  // Distinguish unverified service/AMC/repair/dealer intent cleanly
  if (/\b(amc|annual maintenance|repair|servicing|dealer|distributor)\b/i.test(recognition.intent)) {
    const svcNote =
      "Service, repair, AMC, or dealer availability is confirmed case-by-case via enquiry — please share your product model, location, and requirement.";
    honestNote = honestNote ? `${honestNote} ${svcNote}` : svcNote;
  }

  if (recognition.near && !honestNote) {
    honestNote =
      "Near-me availability and site-visit scope are confirmed via enquiry based on your exact PIN code or industrial area.";
  }

  let matchKind: ResolvedSearchResult["matchKind"] = "none";
  if (onHold) {
    matchKind = "hold";
  } else if (exactSlugs.length > 0) {
    matchKind = "exact";
  } else if (alternativeSlugs.length > 0) {
    matchKind = "alternative";
  } else {
    matchKind = "confirmation";
  }

  return {
    query,
    normalizedQuery,
    matched: true,
    nearMe: recognition.near,
    intent: recognition.intent,
    locationLabels,
    hasMidcLocation,
    familyIds,
    familyNames: familyDefs.map((f) => f.family),
    priorityCaseIds,
    priorityIntents,
    exactSlugs,
    alternativeSlugs,
    onHold,
    selectionQuestion,
    quoteInputs,
    honestNote,
    matchedTerms,
    matchKind,
  };
}
