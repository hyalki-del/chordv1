export const ROOTS = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
export const STANDARD_TUNING_MIDI = [40, 45, 50, 55, 59, 64]; // E2 A2 D3 G3 B3 E4

const ROOT_PC = {
  C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4,
  F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9,
  "A#": 10, Bb: 10, B: 11
};

const PC_SHARP = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const PC_FLAT  = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

export const QUALITIES = [
  // Triads & Basics
  { q: "",         cat: "Triads & Basics", name: "Major",               intervals: [0, 4, 7],              labels: { 0: "R", 4: "3", 7: "5" } },
  { q: "5",        cat: "Triads & Basics", name: "Fifth (Power)",       intervals: [0, 7],                 labels: { 0: "R", 7: "5" } },
  { q: "sus4",     cat: "Triads & Basics", name: "Suspended 4th",       intervals: [0, 5, 7],              labels: { 0: "R", 5: "4", 7: "5" } },
  { q: "sus2",     cat: "Triads & Basics", name: "Suspended 2nd",       intervals: [0, 2, 7],              labels: { 0: "R", 2: "2", 7: "5" } },
  { q: "add9",     cat: "Triads & Basics", name: "Added 9th",           intervals: [0, 4, 7, 2],           labels: { 0: "R", 4: "3", 7: "5", 2: "9" } },
  { q: "6",        cat: "Triads & Basics", name: "Sixth",               intervals: [0, 4, 7, 9],           labels: { 0: "R", 4: "3", 7: "5", 9: "6" } },
  { q: "6/9",      cat: "Triads & Basics", name: "Sixth / Add 9",       intervals: [0, 4, 7, 9, 2],        labels: { 0: "R", 4: "3", 7: "5", 9: "6", 2: "9" } },

  // Major Extensions
  { q: "maj7",     cat: "Major Extensions", name: "Major 7th",          intervals: [0, 4, 7, 11],          labels: { 0: "R", 4: "3", 7: "5", 11: "7" } },
  { q: "maj9",     cat: "Major Extensions", name: "Major 9th",          intervals: [0, 4, 7, 11, 2],       labels: { 0: "R", 4: "3", 7: "5", 11: "7", 2: "9" } },
  { q: "maj7#11",  cat: "Major Extensions", name: "Major 7th #11",      intervals: [0, 4, 7, 11, 6],       labels: { 0: "R", 4: "3", 7: "5", 11: "7", 6: "#11" } },
  { q: "maj13",    cat: "Major Extensions", name: "Major 13th",         intervals: [0, 4, 7, 11, 2, 9],    labels: { 0: "R", 4: "3", 7: "5", 11: "7", 2: "9", 9: "13" } },

  // Minor & Extensions
  { q: "m",        cat: "Minor & Extensions", name: "Minor",            intervals: [0, 3, 7],              labels: { 0: "R", 3: "b3", 7: "5" } },
  { q: "m(add9)",  cat: "Minor & Extensions", name: "Minor Add 9",      intervals: [0, 3, 7, 2],           labels: { 0: "R", 3: "b3", 7: "5", 2: "9" } },
  { q: "m6",       cat: "Minor & Extensions", name: "Minor 6th",        intervals: [0, 3, 7, 9],           labels: { 0: "R", 3: "b3", 7: "5", 9: "6" } },
  { q: "mb6",      cat: "Minor & Extensions", name: "Minor b6",         intervals: [0, 3, 7, 8],           labels: { 0: "R", 3: "b3", 7: "5", 8: "b6" } },
  { q: "m6/9",     cat: "Minor & Extensions", name: "Minor 6/9",        intervals: [0, 3, 7, 9, 2],        labels: { 0: "R", 3: "b3", 7: "5", 9: "6", 2: "9" } },
  { q: "m7",       cat: "Minor & Extensions", name: "Minor 7th",        intervals: [0, 3, 7, 10],          labels: { 0: "R", 3: "b3", 7: "5", 10: "b7" } },
  { q: "m7b5",     cat: "Minor & Extensions", name: "Minor 7th b5",     intervals: [0, 3, 6, 10],          labels: { 0: "R", 3: "b3", 6: "b5", 10: "b7" } },
  { q: "m(maj7)",  cat: "Minor & Extensions", name: "Minor / Major 7",  intervals: [0, 3, 7, 11],          labels: { 0: "R", 3: "b3", 7: "5", 11: "7" } },
  { q: "m9",       cat: "Minor & Extensions", name: "Minor 9th",        intervals: [0, 3, 7, 10, 2],       labels: { 0: "R", 3: "b3", 7: "5", 10: "b7", 2: "9" } },
  { q: "m9b5",     cat: "Minor & Extensions", name: "Minor 9th b5",     intervals: [0, 3, 6, 10, 2],       labels: { 0: "R", 3: "b3", 6: "b5", 10: "b7", 2: "9" } },
  { q: "m9(maj7)", cat: "Minor & Extensions", name: "Minor 9 / Maj 7",  intervals: [0, 3, 7, 11, 2],       labels: { 0: "R", 3: "b3", 7: "5", 11: "7", 2: "9" } },
  { q: "m11",      cat: "Minor & Extensions", name: "Minor 11th",       intervals: [0, 3, 7, 10, 2, 5],    labels: { 0: "R", 3: "b3", 7: "5", 10: "b7", 2: "9", 5: "11" } },
  { q: "m13",      cat: "Minor & Extensions", name: "Minor 13th",       intervals: [0, 3, 7, 10, 2, 5, 9], labels: { 0: "R", 3: "b3", 7: "5", 10: "b7", 2: "9", 5: "11", 9: "13" } },

  // Dominant & Altered
  { q: "7",        cat: "Dominant & Altered", name: "Dominant 7th",     intervals: [0, 4, 7, 10],          labels: { 0: "R", 4: "3", 7: "5", 10: "b7" } },
  { q: "7sus4",    cat: "Dominant & Altered", name: "7th Sus 4",        intervals: [0, 5, 7, 10],          labels: { 0: "R", 5: "4", 7: "5", 10: "b7" } },
  { q: "7b5",      cat: "Dominant & Altered", name: "7th b5",           intervals: [0, 4, 6, 10],          labels: { 0: "R", 4: "3", 6: "b5", 10: "b7" } },
  { q: "9",        cat: "Dominant & Altered", name: "Ninth",            intervals: [0, 4, 7, 10, 2],       labels: { 0: "R", 4: "3", 7: "5", 10: "b7", 2: "9" } },
  { q: "9sus4",    cat: "Dominant & Altered", name: "9th Sus 4",        intervals: [0, 5, 7, 10, 2],       labels: { 0: "R", 5: "4", 7: "5", 10: "b7", 2: "9" } },
  { q: "9b5",      cat: "Dominant & Altered", name: "9th b5",           intervals: [0, 4, 6, 10, 2],       labels: { 0: "R", 4: "3", 6: "b5", 10: "b7", 2: "9" } },
  { q: "7b9",      cat: "Dominant & Altered", name: "7th b9",           intervals: [0, 4, 7, 10, 1],       labels: { 0: "R", 4: "3", 7: "5", 10: "b7", 1: "b9" } },
  { q: "7#9",      cat: "Dominant & Altered", name: "7th #9",           intervals: [0, 4, 7, 10, 3],       labels: { 0: "R", 4: "3", 7: "5", 10: "b7", 3: "#9" } },
  { q: "7b5(#9)",  cat: "Dominant & Altered", name: "7th b5 #9",        intervals: [0, 4, 6, 10, 3],       labels: { 0: "R", 4: "3", 6: "b5", 10: "b7", 3: "#9" } },
  { q: "11",       cat: "Dominant & Altered", name: "Eleventh",         intervals: [0, 7, 10, 2, 5],       labels: { 0: "R", 7: "5", 10: "b7", 2: "9", 5: "11" } },
  { q: "7#11",     cat: "Dominant & Altered", name: "7th #11",          intervals: [0, 4, 7, 10, 6],       labels: { 0: "R", 4: "3", 7: "5", 10: "b7", 6: "#11" } },
  { q: "13",       cat: "Dominant & Altered", name: "Thirteenth",       intervals: [0, 4, 7, 10, 2, 9],    labels: { 0: "R", 4: "3", 7: "5", 10: "b7", 2: "9", 9: "13" } },
  { q: "13sus4",   cat: "Dominant & Altered", name: "13th Sus 4",       intervals: [0, 5, 7, 10, 2, 9],    labels: { 0: "R", 5: "4", 7: "5", 10: "b7", 2: "9", 9: "13" } },

  // Augmented & Diminished
  { q: "+",        cat: "Aug & Dim", name: "Augmented",               intervals: [0, 4, 8],              labels: { 0: "R", 4: "3", 8: "#5" } },
  { q: "+7",       cat: "Aug & Dim", name: "Augmented 7th",           intervals: [0, 4, 8, 10],          labels: { 0: "R", 4: "3", 8: "#5", 10: "b7" } },
  { q: "+9",       cat: "Aug & Dim", name: "Augmented 9th",           intervals: [0, 4, 8, 10, 2],       labels: { 0: "R", 4: "3", 8: "#5", 10: "b7", 2: "9" } },
  { q: "+7b9",     cat: "Aug & Dim", name: "Augmented 7th b9",        intervals: [0, 4, 8, 10, 1],       labels: { 0: "R", 4: "3", 8: "#5", 10: "b7", 1: "b9" } },
  { q: "+7#9",     cat: "Aug & Dim", name: "Augmented 7th #9",        intervals: [0, 4, 8, 10, 3],       labels: { 0: "R", 4: "3", 8: "#5", 10: "b7", 3: "#9" } },
  { q: "dim",      cat: "Aug & Dim", name: "Diminished",              intervals: [0, 3, 6],              labels: { 0: "R", 3: "b3", 6: "b5" } },
  { q: "dim7",     cat: "Aug & Dim", name: "Diminished 7th",          intervals: [0, 3, 6, 9],           labels: { 0: "R", 3: "b3", 6: "b5", 9: "bb7" } }
];

const SEED_SHAPES = {
  "": [
    { anchorString: 0, frets: [0, 2, 2, 1, 0, 0] },
    { anchorString: 1, frets: [-1, 0, 2, 2, 2, 0] },
    { anchorString: 2, frets: [-1, -1, 0, 2, 3, 2] }
  ],
  "5": [
    { anchorString: 0, frets: [0, 2, 2, -1, -1, -1] },
    { anchorString: 1, frets: [-1, 0, 2, 2, -1, -1] }
  ],
  "sus2": [
    { anchorString: 1, frets: [-1, 0, 2, 2, 0, 0] },
    { anchorString: 2, frets: [-1, -1, 0, 2, 3, 0] }
  ],
  "sus4": [
    { anchorString: 0, frets: [0, 2, 2, 2, 0, 0] },
    { anchorString: 1, frets: [-1, 0, 2, 2, 3, 0] }
  ],
  "maj7": [
    { anchorString: 1, frets: [-1, 3, 2, 0, 0, 0] },
    { anchorString: 0, frets: [1, -1, 2, 2, 1, -1] }
  ],
  "m": [
    { anchorString: 0, frets: [0, 2, 2, 0, 0, 0] },
    { anchorString: 1, frets: [-1, 0, 2, 2, 1, 0] },
    { anchorString: 2, frets: [-1, -1, 0, 2, 3, 1] }
  ],
  "m7": [
    { anchorString: 0, frets: [0, 2, 0, 0, 0, 0] },
    { anchorString: 1, frets: [-1, 0, 2, 0, 1, 0] }
  ],
  "7": [
    { anchorString: 0, frets: [0, 2, 0, 1, 0, 0] },
    { anchorString: 1, frets: [-1, 0, 2, 0, 2, 0] }
  ],
  "m7b5": [
    { anchorString: 1, frets: [-1, 0, 1, 0, 1, -1] },
    { anchorString: 0, frets: [0, 1, 0, 0, -1, -1] }
  ],
  "dim7": [
    { anchorString: 1, frets: [-1, 0, 1, 2, 1, -1] }
  ],
  "9": [
    { anchorString: 1, frets: [-1, 3, 2, 3, 3, -1] }
  ],
  "m9": [
    { anchorString: 1, frets: [-1, 3, 1, 3, 3, -1] }
  ],
  "6": [
    { anchorString: 0, frets: [0, 2, 2, 1, 2, 0] },
    { anchorString: 1, frets: [-1, 0, 2, 2, 2, 2] },
    { anchorString: 2, frets: [-1, -1, 0, 2, 0, 2] }
  ],
  "6/9": [
    { anchorString: 1, frets: [-1, 0, 2, 2, 2, 2] },
    { anchorString: 2, frets: [-1, -1, 0, 2, 0, 0] }
  ]
};

export function parseFretsList(value) {
  if (Array.isArray(value)) {
    return value.map(v => {
      if (v === null || v === undefined || v === "") return -1;
      if (typeof v === "string") {
        const s = v.trim().toLowerCase();
        if (s === "x" || s === "-1" || s === "") return -1;
        const n = Number(s);
        return Number.isFinite(n) ? n : -1;
      }
      const n = Number(v);
      return Number.isFinite(n) ? n : -1;
    });
  }
  if (typeof value !== "string" || !value.trim()) return [];
  return value
    .split(/[\s,]+/)
    .map(part => part.trim())
    .filter(Boolean)
    .map(part => {
      const lower = part.toLowerCase();
      if (lower === "x" || lower === "-1") return -1;
      const n = Number(part);
      return Number.isFinite(n) ? n : -1;
    });
}

export class ChordEngine {
  constructor(tuningMidi = STANDARD_TUNING_MIDI) {
    if (!Array.isArray(tuningMidi) || tuningMidi.length !== 6) {
      throw new Error("tuningMidi must contain exactly 6 strings.");
    }
    this.tuningMidi = [...tuningMidi];
    this.tuningPc = this.tuningMidi.map(m => ((m % 12) + 12) % 12);
    this.qualityMap = new Map(QUALITIES.map(item => [item.q, item]));
  }

  getQuality(q) {
    return this.qualityMap.get(q) || QUALITIES[0];
  }

  parseBassRoot(bass) {
    if (!bass || typeof bass !== "string") return null;
    const cleaned = bass.trim().replace(/^\/+/, "");
    return Object.prototype.hasOwnProperty.call(ROOT_PC, cleaned) ? cleaned : null;
  }

  spellChord(root, q, bass = null) {
    const rootPc = ROOT_PC[root] ?? 0;
    const quality = this.getQuality(q);
    const bassRoot = this.parseBassRoot(bass);
    const bassPc = bassRoot ? ROOT_PC[bassRoot] : null;
    const useFlats =
      root.includes("b") ||
      (bassRoot && bassRoot.includes("b")) ||
      root === "F" ||
      bassRoot === "F" ||
      q.includes("b") ||
      q === "dim" ||
      q === "dim7";
    const names = useFlats ? PC_FLAT : PC_SHARP;
    const targetPcs = new Set(quality.intervals.map(i => (rootPc + i) % 12));
    if (bassPc !== null) targetPcs.add(bassPc);

    return {
      symbol: `${root}${quality.q}${bassRoot ? `/${bassRoot}` : ""}`,
      root,
      rootPc,
      bass: bassRoot,
      bassPc,
      quality,
      targetPcs,
      pcNames: names,
      notes: quality.intervals.map(i => names[(rootPc + i) % 12])
    };
  }

  getRequiredIntervals(quality) {
    const req = new Set([0]);
    for (const iv of quality.intervals) {
      if ([1, 3, 4, 6, 8, 10, 11].includes(iv)) {
        req.add(iv);
      }
    }
    return req;
  }

  buildSeedCandidates(spec, requiredRel, maxFret, allowInversion, stringCount = 0) {
    const shapes = SEED_SHAPES[spec.quality.q] || [];
    const seeded = [];
    const effectiveAllowInversion = allowInversion || spec.bassPc !== null;

    for (const shape of shapes) {
      const s = shape.anchorString;
      const baseFret = shape.frets[s];
      if (baseFret < 0) continue;

      const basePc = (this.tuningPc[s] + baseFret) % 12;
      const semitoneShift = (spec.rootPc - basePc + 12) % 12;

      for (const octaveShift of [0, 12]) {
        const shift = semitoneShift + octaveShift;
        if (shift === 0 && baseFret === 0 && spec.rootPc !== basePc) continue;

        const transposed = shape.frets.map(f => (f < 0 ? -1 : f + shift));
        if (transposed.some(f => f > maxFret)) continue;

        const scored = this.scoreVoicing(transposed, spec, requiredRel, effectiveAllowInversion, stringCount);
        if (scored) {
          seeded.push({ ...scored, score: scored.score + 7 });
        }
      }
    }

    return seeded;
  }

  generateVoicings(root, q, { maxFret = 15, count = 5, allowInversion = false, stringCount = 0, bass = null } = {}) {
    const spec = this.spellChord(root, q, bass);
    const requiredRel = this.getRequiredIntervals(spec.quality);
    const effectiveAllowInversion = allowInversion || spec.bassPc !== null;
    const windows = [
      [0, 4],
      [3, 7],
      [5, 9],
      [8, 12],
      [10, maxFret]
    ];

    const candidates = this.buildSeedCandidates(spec, requiredRel, maxFret, effectiveAllowInversion, stringCount);
    for (const [winStart, winEnd] of windows) {
      const best = this.searchWindow(spec, requiredRel, winStart, winEnd, maxFret, effectiveAllowInversion, stringCount);
      if (best) candidates.push(best);
    }

    if (candidates.length < count) {
      for (const [winStart, winEnd] of windows) {
        const relaxed = this.searchWindow(spec, requiredRel, winStart, winEnd, maxFret, true, stringCount);
        if (relaxed) candidates.push({ ...relaxed, score: relaxed.score - 20 });
      }
    }

    const seen = new Set();
    const unique = [];
    for (const c of candidates.sort((a, b) => b.score - a.score)) {
      const key = c.frets.join(",");
      if (seen.has(key)) continue;
      seen.add(key);
      unique.push(this.enrichVoicing(c, spec, requiredRel));
      if (unique.length >= count) break;
    }
    return unique;
  }

  searchWindow(spec, requiredRel, winStart, winEnd, maxFret, allowInversion, stringCount = 0) {
    const optionsPerString = this.tuningPc.map((tPc) => {
      const opts = [-1];
      if (winStart === 0 && spec.targetPcs.has(tPc)) opts.push(0);
      for (let f = Math.max(1, winStart); f <= Math.min(maxFret, winEnd); f++) {
        if (spec.targetPcs.has((tPc + f) % 12)) opts.push(f);
      }
      return opts;
    });

    const bassSeeds = [
      ...optionsPerString[0].filter(f => f >= 0).map(f => ({ s: 0, f })),
      ...optionsPerString[1].filter(f => f >= 0).map(f => ({ s: 1, f })),
      ...optionsPerString[2].filter(f => f >= 0).map(f => ({ s: 2, f })),
      { s: 3, f: -1 }
    ];

    let best = null;
    for (const seed of bassSeeds) {
      const picks = Array(6).fill(-1);
      if (seed.f >= 0) picks[seed.s] = seed.f;
      for (let s = 0; s < 6; s++) {
        if (s === seed.s) continue;
        const pool = optionsPerString[s];
        picks[s] = pool[pool.length - 1] ?? -1;
      }

      const variants = [
        picks,
        picks.map((f, i) => (i === 5 && winStart > 4 ? -1 : f)),
        picks.map((f, i) => (i === 0 && seed.s >= 1 ? -1 : f)),
        picks.map((f, i) => (i < 2 && stringCount === 4 ? -1 : f)),
        picks.map((f, i) => (i < 1 && stringCount === 5 ? -1 : f)),
        picks.map((f, i) => (i < 2 && seed.s === 2 ? -1 : f))
      ];

      for (const v of variants) {
        const scored = this.scoreVoicing(v, spec, requiredRel, allowInversion, stringCount);
        if (scored && (!best || scored.score > best.score)) best = scored;
      }
    }
    return best;
  }

  analyzeBarre(frets, sounding) {
    const fretted = sounding.filter(n => n.f > 0);
    if (fretted.length < 2) {
      return { barre: null, conflictPenalty: 0, hardConflict: false };
    }

    const minFret = Math.min(...fretted.map(n => n.f));
    const atMin = fretted.filter(n => n.f === minFret).map(n => n.s);
    if (atMin.length < 2) {
      return { barre: null, conflictPenalty: 0, hardConflict: false };
    }

    const fromString = Math.min(...atMin);
    const toString = Math.max(...atMin);
    const barre = { fret: minFret, fromString, toString };

    let conflictPenalty = 0;
    let hardConflict = false;

    // Penalize muted strings inside a barre span
    for (let s = fromString; s <= toString; s++) {
      if (frets[s] < 0) conflictPenalty += 10;
    }

    // Penalize stacked notes on the highest fret when a barre is already active
    const maxFret = Math.max(...fretted.map(n => n.f));
    const atMaxCount = fretted.filter(n => n.f === maxFret).length;
    if (maxFret > minFret && atMaxCount >= 3 && (toString - fromString) >= 1) {
      conflictPenalty += 14;
    }

    // Penalize wide multi-fret spreads above a barre
    const higherFrets = fretted.filter(n => n.f > minFret).map(n => n.f);
    const distinctHigher = new Set(higherFrets);
    if (distinctHigher.size >= 3 && Math.max(...higherFrets) - minFret >= 3) {
      conflictPenalty += 12;
    }

    // Penalize/reject dense 4+ note barres with multiple distinct higher frets
    const countsByFret = new Map();
    for (const n of fretted) {
      countsByFret.set(n.f, (countsByFret.get(n.f) || 0) + 1);
    }
    if ((countsByFret.get(minFret) || 0) >= 4 && distinctHigher.size >= 2) {
      conflictPenalty += 14;
      hardConflict = true;
    }

    return { barre, conflictPenalty, hardConflict };
  }

  scoreVoicing(frets, spec, requiredRel, allowInversion, stringCount = 0) {
    const sounding = [];
    for (let s = 0; s < 6; s++) {
      const f = frets[s];
      if (f >= 0) {
        const pc = (this.tuningPc[s] + f) % 12;
        const rel = (pc - spec.rootPc + 12) % 12;
        sounding.push({ s, f, pc, rel, midi: this.tuningMidi[s] + f });
      }
    }
    if (sounding.length < 2) return null;

    const fretted = sounding.filter(n => n.f > 0).map(n => n.f);
    const span = fretted.length ? Math.max(...fretted) - Math.min(...fretted) : 0;
    if (span > 4) return null;

    const maxFret = fretted.length ? Math.max(...fretted) : 0;
    const openCount = sounding.filter(n => n.f === 0).length;
    const presentPcs = new Set(sounding.map(n => n.pc));
    const presentRel = new Set(sounding.map(n => n.rel));

    // Strong 4- and 5-string compact preference from human edit logs
    const stringWeight =
      sounding.length === 4 || sounding.length === 5
        ? sounding.length * 6.5
        : sounding.length * 4 - (openCount === 0 ? 6 : 0);

    let score = stringWeight - span * 4.0;

    // Steeper high-fret fatigue penalties (frets 10+ and 12-15)
    if (maxFret > 9) score -= (maxFret - 9) * 3.5;
    if (maxFret > 12) score -= (maxFret - 12) * 6.5;

    if (presentPcs.has(spec.rootPc)) score += 8;

    const bass = sounding[0];
    if (spec.bassPc !== null) {
      score += bass.pc === spec.bassPc ? 24 : -28;
    } else if (bass.pc === spec.rootPc) {
      score += 10;
    } else if (!allowInversion) {
      score -= 12;
    }

    for (const r of requiredRel) {
      score += presentRel.has(r) ? 7 : -14;
    }

    let interiorMutes = 0;
    const first = sounding[0].s;
    const last = sounding[sounding.length - 1].s;
    for (let s = first + 1; s < last; s++) {
      if (frets[s] < 0) interiorMutes++;
    }
    score -= interiorMutes * 2.5;

    const { conflictPenalty, hardConflict } = this.analyzeBarre(frets, sounding);
    if (hardConflict && !allowInversion) return null;
    score -= conflictPenalty;

    if (stringCount > 0) {
      const diff = Math.abs(sounding.length - stringCount);
      score += diff === 0 ? 18 : -diff * 7;
    }

    return { frets: [...frets], sounding, span, score };
  }

  enrichVoicing(candidate, spec, requiredRel) {
    const presentRel = new Set(candidate.sounding.map(n => n.rel));
    const missingRequired = [...requiredRel]
      .filter(r => !presentRel.has(r))
      .sort((a, b) => a - b)
      .map(r => spec.quality.labels[r] || String(r));

    const frettedNotes = candidate.sounding.filter(n => n.f > 0);
    const minFret = frettedNotes.length ? Math.min(...frettedNotes.map(n => n.f)) : 0;
    const maxFret = frettedNotes.length ? Math.max(...frettedNotes.map(n => n.f)) : 0;
    const baseFret = minFret <= 2 ? 1 : minFret;

    const fingers = candidate.frets.map(f => {
      if (f <= 0) return 0;
      return Math.min(4, Math.max(1, (f - baseFret) + 1));
    });

    const { barre } = this.analyzeBarre(candidate.frets, candidate.sounding);

    const category =
      candidate.sounding.some(n => n.f === 0) ? "Open" :
      barre ? "Barre" :
      candidate.sounding.length <= 4 ? "Shell / Adjacent" : "Voicing";

    const bassNote = candidate.sounding[0];
    const bassPcName = spec.pcNames[bassNote.pc];
    const slashMatch = spec.bassPc === null ? true : bassNote.pc === spec.bassPc;

    return {
      frets: candidate.frets,
      fingers,
      barre,
      baseFret,
      minFret,
      maxFret,
      category,
      score: candidate.score,
      missingRequired,
      bassNote: bassPcName,
      slashMatch,
      notes: candidate.frets.map((f, s) =>
        f < 0 ? "X" : spec.pcNames[(this.tuningPc[s] + f) % 12]
      )
    };
  }

  buildVoicingFromFrets(root, q, frets, meta = {}) {
    const spec = this.spellChord(root, q, meta.bass || null);
    const requiredRel = this.getRequiredIntervals(spec.quality);
    const normalized = Array.from({ length: 6 }, (_, s) => {
      const val = Number(frets?.[s]);
      return Number.isFinite(val) ? val : -1;
    });

    const sounding = [];
    for (let s = 0; s < 6; s++) {
      const f = normalized[s];
      if (f >= 0) {
        const pc = (this.tuningPc[s] + f) % 12;
        const rel = (pc - spec.rootPc + 12) % 12;
        sounding.push({ s, f, pc, rel, midi: this.tuningMidi[s] + f });
      }
    }

    const base = sounding.length
      ? this.enrichVoicing({ frets: normalized, sounding, score: 0 }, spec, requiredRel)
      : {
          frets: normalized,
          fingers: Array(6).fill(0),
          barre: null,
          baseFret: 1,
          minFret: 0,
          maxFret: 0,
          category: "Muted",
          score: -999,
          missingRequired: [...requiredRel].map(r => spec.quality.labels[r] || String(r)),
          bassNote: "X",
          slashMatch: spec.bassPc === null,
          notes: Array(6).fill("X")
        };

    return {
      ...base,
      category: meta.category || base.category,
      status: meta.status || "edited",
      customReason: meta.reason || ""
    };
  }
}
