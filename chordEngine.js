// chordEngine.js
// Book-first guitar chord engine for Hal Leonard's Picture Chord Encyclopedia (ISBN 0-7935-8491-4).

export const STANDARD_TUNING = Object.freeze(["E2", "A2", "D3", "G3", "B3", "E4"]);
export const STANDARD_TUNING_PC = Object.freeze([4, 9, 2, 7, 11, 4]); // E, A, D, G, B, E

export const ROOTS = Object.freeze([
  "C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"
]);

export const QUALITIES = Object.freeze([
  // Triads & Basics
  { id: "", label: "Major", intervals: [0, 4, 7], category: "Triads & Basics" },
  { id: "5", label: "Fifth (Power)", intervals: [0, 7], category: "Triads & Basics" },
  { id: "sus4", label: "Suspended 4th", intervals: [0, 5, 7], category: "Triads & Basics" },
  { id: "sus2", label: "Suspended 2nd", intervals: [0, 2, 7], category: "Triads & Basics" },
  { id: "add9", label: "Add 9", intervals: [0, 4, 7, 14], category: "Triads & Basics" },
  { id: "6", label: "Sixth", intervals: [0, 4, 7, 9], category: "Triads & Basics" },
  { id: "6/9", label: "6/9", intervals: [0, 4, 7, 9, 14], category: "Triads & Basics" },

  // Major Extensions
  { id: "maj7", label: "Major 7th", intervals: [0, 4, 7, 11], category: "Major Extensions" },
  { id: "maj9", label: "Major 9th", intervals: [0, 4, 7, 11, 14], category: "Major Extensions" },
  { id: "maj7#11", label: "Major 7th #11", intervals: [0, 4, 7, 11, 18], category: "Major Extensions" },
  { id: "maj13", label: "Major 13th", intervals: [0, 4, 7, 11, 14, 21], category: "Major Extensions" },

  // Minor & Extensions
  { id: "m", label: "Minor", intervals: [0, 3, 7], category: "Minor & Extensions" },
  { id: "m(add9)", label: "Minor Add 9", intervals: [0, 3, 7, 14], category: "Minor & Extensions" },
  { id: "m6", label: "Minor 6th", intervals: [0, 3, 7, 9], category: "Minor & Extensions" },
  { id: "mb6", label: "Minor b6", intervals: [0, 3, 7, 8], category: "Minor & Extensions" },
  { id: "m6/9", label: "Minor 6/9", intervals: [0, 3, 7, 9, 14], category: "Minor & Extensions" },
  { id: "m7", label: "Minor 7th", intervals: [0, 3, 7, 10], category: "Minor & Extensions" },
  { id: "m7b5", label: "Minor 7b5", intervals: [0, 3, 6, 10], category: "Minor & Extensions" },
  { id: "m(maj7)", label: "Minor (maj7)", intervals: [0, 3, 7, 11], category: "Minor & Extensions" },
  { id: "m9", label: "Minor 9th", intervals: [0, 3, 7, 10, 14], category: "Minor & Extensions" },
  { id: "m9b5", label: "Minor 9b5", intervals: [0, 3, 6, 10, 14], category: "Minor & Extensions" },
  { id: "m9(maj7)", label: "Minor 9 (maj7)", intervals: [0, 3, 7, 11, 14], category: "Minor & Extensions" },
  { id: "m11", label: "Minor 11th", intervals: [0, 3, 7, 10, 14, 17], category: "Minor & Extensions" },
  { id: "m13", label: "Minor 13th", intervals: [0, 3, 7, 10, 14, 17, 21], category: "Minor & Extensions" },

  // Dominant & Altered
  { id: "7", label: "Dominant 7th", intervals: [0, 4, 7, 10], category: "Dominant & Altered" },
  { id: "7sus4", label: "7sus4", intervals: [0, 5, 7, 10], category: "Dominant & Altered" },
  { id: "7b5", label: "7b5", intervals: [0, 4, 6, 10], category: "Dominant & Altered" },
  { id: "9", label: "9th", intervals: [0, 4, 7, 10, 14], category: "Dominant & Altered" },
  { id: "9sus4", label: "9sus4", intervals: [0, 5, 7, 10, 14], category: "Dominant & Altered" },
  { id: "9b5", label: "9b5", intervals: [0, 4, 6, 10, 14], category: "Dominant & Altered" },
  { id: "7b9", label: "7b9", intervals: [0, 4, 7, 10, 13], category: "Dominant & Altered" },
  { id: "7#9", label: "7#9", intervals: [0, 4, 7, 10, 15], category: "Dominant & Altered" },
  { id: "7b5(#9)", label: "7b5(#9)", intervals: [0, 4, 6, 10, 15], category: "Dominant & Altered" },
  { id: "11", label: "11th", intervals: [0, 7, 10, 14, 17], category: "Dominant & Altered" },
  { id: "7#11", label: "7#11", intervals: [0, 4, 7, 10, 18], category: "Dominant & Altered" },
  { id: "13", label: "13th", intervals: [0, 4, 7, 10, 14, 21], category: "Dominant & Altered" },
  { id: "13sus4", label: "13sus4", intervals: [0, 5, 7, 10, 14, 21], category: "Dominant & Altered" },

  // Augmented & Diminished
  { id: "+", label: "Augmented", intervals: [0, 4, 8], category: "Augmented & Diminished" },
  { id: "+7", label: "Augmented 7th", intervals: [0, 4, 8, 10], category: "Augmented & Diminished" },
  { id: "+9", label: "Augmented 9th", intervals: [0, 4, 8, 10, 14], category: "Augmented & Diminished" },
  { id: "+7b9", label: "Augmented 7b9", intervals: [0, 4, 8, 10, 13], category: "Augmented & Diminished" },
  { id: "+7#9", label: "Augmented 7#9", intervals: [0, 4, 8, 10, 15], category: "Augmented & Diminished" },
  { id: "dim", label: "Diminished", intervals: [0, 3, 6], category: "Augmented & Diminished" },
  { id: "dim7", label: "Diminished 7th", intervals: [0, 3, 6, 9], category: "Augmented & Diminished" }
]);

const PC_SHARP = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const PC_FLAT = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const ROOT_TO_PC = {
  C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5,
  "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11
};

export const BOOK_VOICINGS = Object.freeze({
  "C:": [
    { frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0], baseFret: 1, archetype: "Open", pageRef: "p. 1", tuning: "standard" },
    { frets: [8, 10, 10, 9, 8, 8], fingers: [1, 3, 4, 2, 1, 1], barres: [{ fret: 8, fromString: 0, toString: 5, finger: 1 }], baseFret: 8, archetype: "Barre", pageRef: "p. 1", tuning: "standard" },
    { frets: [-1, -1, 10, 12, 13, 12], fingers: [0, 0, 1, 2, 4, 3], baseFret: 10, archetype: "Adjacent-Set", pageRef: "p. 1", tuning: "standard" },
    { frets: [8, -1, 10, 12, -1, -1], fingers: [1, 0, 2, 3, 0, 0], baseFret: 8, archetype: "Broken-Set", pageRef: "p. 1", tuning: "standard" }
  ],
  "C:5": [
    { frets: [-1, 3, 5, -1, -1, -1], fingers: [0, 1, 3, 0, 0, 0], baseFret: 3, archetype: "Broken-Set", pageRef: "p. 1", tuning: "standard" },
    { frets: [8, 10, -1, -1, -1, -1], fingers: [1, 3, 0, 0, 0, 0], baseFret: 8, archetype: "Broken-Set", pageRef: "p. 1", tuning: "standard" },
    { frets: [-1, -1, 10, 12, -1, -1], fingers: [0, 0, 1, 3, 0, 0], baseFret: 10, archetype: "Adjacent-Set", pageRef: "p. 1", tuning: "standard" }
  ]
});

const QUALITY_MAP = new Map(QUALITIES.map((q) => [q.id, q]));

export function getQuality(qualityId) {
  const key = typeof qualityId === "string" ? qualityId : "";
  return QUALITY_MAP.get(key) ?? QUALITY_MAP.get("");
}

export function rootPitchClass(root) {
  return ROOT_TO_PC[root] ?? 0;
}

export function shouldUseFlats(root, qualityId = "") {
  const qId = typeof qualityId === "string" ? qualityId : "";
  if (typeof root === "string" && (root.includes("b") || root === "F")) return true;
  if (qId.includes("b") || qId === "dim7") return true;
  return false;
}

export function pitchClassToName(pc, preferFlats = false) {
  const norm = ((pc % 12) + 12) % 12;
  return preferFlats ? PC_FLAT[norm] : PC_SHARP[norm];
}

export function spellChord(root, qualityId) {
  const q = getQuality(qualityId);
  const basePc = rootPitchClass(root);
  const preferFlats = shouldUseFlats(root, q.id);
  const pcs = q.intervals.map((iv) => (basePc + iv) % 12);
  const notes = pcs.map((pc) => pitchClassToName(pc, preferFlats));
  return { root, qualityId: q.id, intervals: q.intervals, pcs, notes, preferFlats };
}

export function voicingPitchClasses(frets, tuningPc = STANDARD_TUNING_PC) {
  if (!Array.isArray(frets) || frets.length !== 6) return [];
  return frets.map((fret, idx) => {
    if (typeof fret !== "number" || fret < 0) return null;
    return (tuningPc[idx] + fret) % 12;
  });
}

export function auditVoicing(root, qualityId, frets, tuningPc = STANDARD_TUNING_PC) {
  const expected = new Set(spellChord(root, qualityId).pcs);
  const pcs = voicingPitchClasses(frets, tuningPc);
  const sounding = pcs.filter((pc) => pc !== null);
  const unexpectedPcs = sounding.filter((pc) => !expected.has(pc));
  const presentPcs = new Set(sounding);
  const missingPcs = [...expected].filter((pc) => !presentPcs.has(pc));
  const rootPc = rootPitchClass(root);
  const bassPc = sounding[0] ?? null;

  return {
    valid: sounding.length > 0 && unexpectedPcs.length === 0,
    rootMatchBass: bassPc === rootPc,
    pcs,
    unexpectedPcs,
    missingPcs
  };
}

function estimateFingers(frets, baseFret) {
  return frets.map((f) => {
    if (typeof f !== "number" || f <= 0) return 0;
    return Math.min(4, Math.max(1, f - baseFret + 1));
  });
}

function inferBaseFret(frets) {
  const positive = frets.filter((f) => typeof f === "number" && f > 0);
  if (positive.length === 0) return 1;
  const minF = Math.min(...positive);
  const maxF = Math.max(...positive);
  return maxF <= 4 ? 1 : minF;
}

export function enrichVoicing(voicing, root, qualityId, source, tuning = "standard") {
  const rawFrets = Array.isArray(voicing?.frets) ? voicing.frets : [];
  const frets = rawFrets.length === 6 ? [...rawFrets] : [-1, -1, -1, -1, -1, -1];
  const baseFret = Number.isFinite(voicing?.baseFret) ? voicing.baseFret : inferBaseFret(frets);
  const fingers = Array.isArray(voicing?.fingers) && voicing.fingers.length === 6
    ? [...voicing.fingers]
    : estimateFingers(frets, baseFret);

  const isBook = source === "book";
  const audit = tuning === "standard" ? auditVoicing(root, qualityId, frets) : null;

  return {
    ...voicing,
    frets,
    fingers,
    baseFret,
    barres: Array.isArray(voicing?.barres) ? voicing.barres : [],
    tuning,
    source,
    sourceLabel: isBook ? "Book" : "Generated · Unverified",
    verified: isBook,
    pageRef: isBook ? (voicing?.pageRef ?? null) : null,
    audit
  };
}

export class ChordEngine {
  constructor(bookVoicings = BOOK_VOICINGS) {
    this.bookVoicings = bookVoicings && typeof bookVoicings === "object" ? bookVoicings : {};
  }

  getBookVoicings(root, qualityId, tuning = "standard") {
    if (tuning !== "standard") return [];
    const qId = typeof qualityId === "string" ? qualityId : "";
    const key = `${root}:${qId}`;
    const raw = this.bookVoicings[key];
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((entry) => entry && (entry.tuning ?? "standard") === "standard")
      .map((entry) => enrichVoicing(entry, root, qId, "book", "standard"));
  }

  generateFallbackVoicings(root, qualityId, count = 5, tuning = "standard") {
    if (tuning !== "standard") return [];
    const q = getQuality(qualityId);
    const rootPc = rootPitchClass(root);
    const targetPcs = new Set(q.intervals.map((iv) => (rootPc + iv) % 12));
    const results = [];

    // Pass 1: root-bass shapes; Pass 2: any valid inversion if needed to reach count.
    for (const requireRootBass of [true, false]) {
      for (let anchor = 1; anchor <= 12 && results.length < count; anchor++) {
        const frets = STANDARD_TUNING_PC.map((openPc, strIdx) => {
          if (strIdx === 0 && q.intervals.length > 3 && requireRootBass) return -1;
          for (let offset = 0; offset <= 4; offset++) {
            const fret = anchor - 1 + offset;
            if (fret < 0 || fret > 17) continue;
            const pc = (openPc + fret) % 12;
            if (targetPcs.has(pc)) return fret;
          }
          return -1;
        });

        const bassIdx = frets.findIndex((f) => typeof f === "number" && f >= 0);
        if (bassIdx < 0) continue;

        const soundingCount = frets.filter((f) => f >= 0).length;
        if (soundingCount < Math.min(2, q.intervals.length)) continue;

        const bassPc = (STANDARD_TUNING_PC[bassIdx] + frets[bassIdx]) % 12;
        if (requireRootBass && bassPc !== rootPc) continue;

        const signature = frets.join(",");
        if (results.some((r) => r.frets.join(",") === signature)) continue;

        results.push(
          enrichVoicing(
            { frets, archetype: "Fallback", pageRef: null },
            root,
            q.id,
            "generated",
            tuning
          )
        );
      }
    }

    return results;
  }

  resolveVoicings(root, qualityId, { maxCount = 5, tuning = "standard" } = {}) {
    const qId = typeof qualityId === "string" ? qualityId : "";
    const bookEntries =
      typeof this.getBookVoicings === "function"
        ? this.getBookVoicings(root, qId, tuning)
        : [];

    const safeBook = Array.isArray(bookEntries) ? bookEntries.slice(0, maxCount) : [];
    const remaining = Math.max(0, maxCount - safeBook.length);
    if (remaining === 0) return safeBook;

    const existingSignatures = new Set(safeBook.map((v) => v.frets.join(",")));
    const generated = this.generateFallbackVoicings(root, qId, maxCount * 3, tuning)
      .filter((v) => !existingSignatures.has(v.frets.join(",")))
      .slice(0, remaining);

    return [...safeBook, ...generated];
  }
}
