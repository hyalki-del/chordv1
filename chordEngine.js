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
    { anchorString: 1, frets: [-1, 0, 2, 2, 2, 0] }
  ],
  "maj7": [
    { anchorString: 1, frets: [-1, 3, 2, 0, 0, 0] },
    { anchorString: 0, frets: [1, -1, 2, 2, 1, -1] }
  ],
  "m": [
    { anchorString: 0, frets: [0, 2, 2, 0, 0, 0] },
    { anchorString: 1, frets: [-1, 0, 2, 2, 1, 0] }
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
    { anchorString: 1, frets: [-1, 0, 2, 2, 2, 2] }
  ]
};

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
          seeded.push({ ...scored, score: scored.score + 6 });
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
      { s: 2, f: -1 }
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
        picks.map((f, i) => (i === 0 && seed.s === 1 ? -1 : f)),
        picks.map((f, i) => (i < 2 && stringCount === 4 ? -1 : f)),
        picks.map((f, i) => (i < 1 && stringCount === 5 ? -1 : f))
      ];

      for (const v of variants) {
        const scored = this.scoreVoicing(v, spec, requiredRel, allowInversion, stringCount);
        if (scored && (!best || scored.score > best.score)) best = scored;
      }
    }
    return best;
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

    const presentPcs = new Set(sounding.map(n => n.pc));
    const presentRel = new Set(sounding.map(n => n.rel));

    let score = sounding.length * 4 - span * 3;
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
    score -= interiorMutes * 2;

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

    const barredStrings = minFret > 0
      ? frettedNotes.filter(n => n.f === minFret).map(n => n.s)
      : [];
    const barre = barredStrings.length >= 2
      ? { fret: minFret, fromString: barredStrings[0], toString: barredStrings[barredStrings.length - 1] }
      : null;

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
}
```[cite: 1]

### `style.css`

```css
:root {
  --bg: #0b0c0f;
  --panel: rgba(24, 26, 32, 0.84);
  --elevated: rgba(34, 37, 46, 0.94);
  --border: rgba(255, 255, 255, 0.12);
  --text: #f5f5f7;
  --muted: #98989f;
  --accent: #d1d5db;
  --accent-ink: #111827;
  --select-border: rgba(229, 231, 235, 0.78);
  --select-glow: rgba(229, 231, 235, 0.16);
  --pill-bg: rgba(255, 255, 255, 0.07);
  --fret-bg: #14171d;
  --fret-line: #3a3f4b;
  --nut-color: #f5f5f7;
  --shadow: 0 14px 34px rgba(0, 0, 0, 0.36);
  --backdrop: rgba(0, 0, 0, 0.52);
  --root: #ff6b4a;
  --third: #30d158;
  --fifth: #64d2ff;
  --ext: #ffd60a;
}

body[data-theme="light"] {
  --bg: #f5f5f7;
  --panel: rgba(255, 255, 255, 0.88);
  --elevated: #ffffff;
  --border: rgba(0, 0, 0, 0.1);
  --text: #1d1d1f;
  --muted: #6e6e73;
  --accent: #d4d4d8;
  --accent-ink: #18181b;
  --select-border: rgba(113, 113, 122, 0.58);
  --select-glow: rgba(161, 161, 170, 0.22);
  --pill-bg: rgba(0, 0, 0, 0.05);
  --fret-bg: #eef0f4;
  --fret-line: #c7cbd4;
  --nut-color: #1d1d1f;
  --shadow: 0 12px 28px rgba(0, 0, 0, 0.08);
  --backdrop: rgba(15, 23, 42, 0.28);
  --root: #e65100;
  --third: #1b8f3a;
  --fifth: #0077b6;
  --ext: #b58900;
}

body[data-theme="fancy"] {
  --bg: #0c0918;
  --panel: rgba(27, 21, 51, 0.68);
  --elevated: rgba(41, 31, 74, 0.88);
  --border: rgba(216, 180, 254, 0.24);
  --text: #faf7ff;
  --muted: #b8aed1;
  --accent: #e5e7eb;
  --accent-ink: #111827;
  --select-border: rgba(243, 244, 246, 0.78);
  --select-glow: rgba(229, 231, 235, 0.18);
  --pill-bg: rgba(255, 255, 255, 0.09);
  --fret-bg: rgba(16, 12, 32, 0.88);
  --fret-line: rgba(196, 181, 253, 0.26);
  --nut-color: #f3e8ff;
  --shadow: 0 18px 44px rgba(88, 28, 135, 0.35);
  --backdrop: rgba(9, 5, 20, 0.62);
  --root: #ff5e7e;
  --third: #34d399;
  --fifth: #38bdf8;
  --ext: #fbbf24;
}

body[data-theme="fancy"]::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(circle at 15% 12%, rgba(191, 90, 242, 0.28), transparent 42%),
    radial-gradient(circle at 82% 18%, rgba(56, 189, 248, 0.22), transparent 45%),
    radial-gradient(circle at 50% 95%, rgba(255, 94, 126, 0.16), transparent 50%);
}

* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
  display: grid;
  grid-template-columns: 1fr 310px;
  min-height: 100vh;
  transition: grid-template-columns 0.22s ease, background 0.25s ease, color 0.25s ease;
}

body.menu-collapsed {
  grid-template-columns: 1fr 0px;
}

main {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 1260px;
  min-width: 0;
}

aside {
  background: var(--panel);
  backdrop-filter: blur(22px) saturate(160%);
  -webkit-backdrop-filter: blur(22px) saturate(160%);
  border-left: 1px solid var(--border);
  padding: 18px;
  overflow-y: auto;
  max-height: 100vh;
  position: sticky;
  top: 0;
}

body.menu-collapsed aside {
  padding: 0;
  border-left: 0;
  overflow: hidden;
}

h1 {
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

input[type="search"],
select,
button {
  background: var(--pill-bg);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.16s ease, border-color 0.16s ease, transform 0.12s ease;
}

button:active {
  transform: scale(0.98);
}

input[type="search"] {
  width: 100%;
  margin-bottom: 12px;
  cursor: text;
}

.roots {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-bottom: 14px;
}

.cat-title {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--muted);
  margin: 14px 0 6px;
  font-weight: 600;
}

.chord-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

button.active {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: var(--select-border);
  font-weight: 600;
}

.header-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.subtitle {
  color: var(--muted);
  font-size: 14px;
  margin-top: 4px;
}

.scale-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  font-size: 13px;
  color: var(--muted);
}

.scale-label {
  color: var(--text);
  font-weight: 600;
  margin-right: 2px;
}

.scale-note {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--pill-bg);
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}

.scale-note.in-chord {
  color: #0b0c0f;
  font-weight: 700;
  border-color: transparent;
}

.added-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 999px;
  border: 1px solid rgba(255, 214, 10, 0.45);
  background: rgba(255, 214, 10, 0.14);
  color: var(--ext);
  font-size: 12px;
  font-weight: 600;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.notebook-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.notebook-count {
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  background: var(--accent);
  color: var(--accent-ink);
}

.card {
  background: var(--panel);
  backdrop-filter: blur(20px) saturate(150%);
  -webkit-backdrop-filter: blur(20px) saturate(150%);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 16px;
  box-shadow: var(--shadow);
}

.card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 13px;
  color: var(--muted);
}

.voicing-strip {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 14px;
  align-items: stretch;
}

.voicing-frame {
  position: relative;
  background: var(--panel);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 12px;
  text-align: left;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  opacity: 0.52;
  grid-column: span 1;
  transition: opacity 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease;
}

.voicing-frame:hover {
  opacity: 0.88;
  transform: translateY(-1px);
}

.voicing-frame.active {
  opacity: 1;
  grid-column: span 2;
  padding: 16px;
  border-color: var(--select-border);
  box-shadow: 0 0 0 1px var(--select-border), var(--shadow);
  background: linear-gradient(180deg, var(--select-glow), var(--panel) 45%);
}

.frame-add-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2;
  width: 28px;
  height: 28px;
  padding: 0;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  line-height: 1;
  background: var(--elevated);
  border: 1px solid var(--select-border);
  color: var(--text);
  box-shadow: var(--shadow);
}

.frame-add-btn:hover {
  background: var(--accent);
  color: var(--accent-ink);
}

.frame-add-btn.added {
  background: var(--third);
  border-color: transparent;
  color: #0b0c0f;
  font-weight: 700;
}

.frame-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--muted);
  font-weight: 600;
}

.voicing-frame.active .frame-head {
  font-size: 13px;
  color: var(--text);
  padding-right: 34px;
}

.frame-badge {
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(229, 231, 235, 0.2);
  color: var(--accent);
  border: 1px solid var(--select-border);
  font-size: 11px;
  font-weight: 700;
}

.frame-meta {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}

svg {
  width: 100%;
  height: auto;
  display: block;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: var(--backdrop);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.modal-backdrop.open {
  display: flex;
}

.modal {
  width: min(440px, 100%);
  background: var(--elevated);
  backdrop-filter: blur(28px) saturate(180%);
  -webkit-backdrop-filter: blur(28px) saturate(180%);
  border: 1px solid var(--border);
  border-radius: 22px;
  padding: 20px;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.modal--wide {
  width: min(760px, 100%);
  max-height: 85vh;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.close-btn {
  border-radius: 999px;
  padding: 5px 11px;
  font-size: 12px;
}

.settings-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.settings-label {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted);
}

.seg-control {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border-radius: 12px;
  background: var(--pill-bg);
  border: 1px solid var(--border);
}

.seg-control button {
  border: 0;
  background: transparent;
  border-radius: 9px;
  padding: 7px 8px;
  font-size: 12px;
}

.seg-control button.active {
  background: var(--accent);
  color: var(--accent-ink);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
}

.notebook-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  align-items: center;
}

.notebook-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 12px;
  overflow-y: auto;
  padding-right: 2px;
}

.notebook-item {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.notebook-item-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;
}

.notebook-item-actions {
  display: flex;
  gap: 6px;
}

.notebook-item-actions button {
  padding: 4px 8px;
  font-size: 11px;
}

.notebook-empty {
  color: var(--muted);
  font-size: 13px;
  padding: 18px 4px;
}

@media (max-width: 1050px) {
  .voicing-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (max-width: 900px) {
  body, body.menu-collapsed { grid-template-columns: 1fr; }
  aside {
    position: static;
    max-height: 420px;
    border-left: 0;
    border-top: 1px solid var(--border);
  }
  body.menu-collapsed aside { display: none; }
}

@media (max-width: 620px) {
  .voicing-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .voicing-frame.active { grid-column: span 2; }
}
```[cite: 4]

### `index.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Chord Atlas — chordv1</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body data-theme="dark">
  <main>
    <div class="header-row">
      <div>
        <h2 id="chord-title" style="margin:0; letter-spacing:-0.02em;">C · C Major</h2>
        <div id="chord-formula" class="subtitle">0-4-7 · C E G</div>
        <div id="scale-row" class="scale-row"></div>
      </div>
      <div class="controls">
        <select id="overlay" aria-label="Label overlay">
          <option value="notes">Notes</option>
          <option value="intervals">Intervals</option>
          <option value="fingers">Fingers</option>
        </select>
        <select id="bass-select" aria-label="Slash bass note">
          <option value="">Bass: Root</option>
        </select>
        <button id="toggle-all-tones" type="button">All Tones</button>
        <button id="strum-btn" type="button">Strum</button>
        <button id="open-notebook" class="notebook-btn" type="button" aria-haspopup="dialog">
          <span>Notebook</span>
          <span id="notebook-count" class="notebook-count">0</span>
        </button>
        <button id="open-settings" type="button" aria-haspopup="dialog">Settings</button>
        <button id="toggle-menu" type="button" aria-expanded="true">Hide Menu</button>
      </div>
    </div>

    <section id="voicing-strip" class="voicing-strip" aria-label="Chord frames"></section>

    <section class="card">
      <div class="card-head">
        <span>Full Fretboard (E2–E4)</span>
        <span>Root · 3rd · 5th · Ext</span>
      </div>
      <svg id="fretboard" viewBox="0 0 980 235"></svg>
    </section>
  </main>

  <aside id="right-menu" aria-label="Chord selector menu">
    <h1>Chord Atlas</h1>
    <input id="search" type="search" placeholder="Filter qualities (e.g. m7b5, 9, dim)..." />
    <div id="roots" class="roots"></div>
    <div id="categories"></div>
  </aside>

  <div id="notebook-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="notebook-title">
    <div class="modal modal--wide">
      <div class="modal-header">
        <h3 id="notebook-title">Chord Notebook</h3>
        <button id="close-notebook" class="close-btn" type="button">Done</button>
      </div>

      <div class="notebook-toolbar">
        <div id="notebook-format-seg" class="seg-control">
          <button type="button" data-format="frames" class="active">Diagram Frames</button>
          <button type="button" data-format="text">Plain Text Tabs</button>
        </div>
        <div class="controls">
          <button id="print-notebook" type="button">Print Window</button>
          <button id="clear-notebook" type="button">Clear All</button>
        </div>
      </div>

      <div id="notebook-list" class="notebook-list"></div>
    </div>
  </div>

  <div id="settings-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="settings-title">
    <div class="modal">
      <div class="modal-header">
        <h3 id="settings-title">Settings</h3>
        <button id="close-settings" class="close-btn" type="button">Done</button>
      </div>

      <div class="settings-group">
        <span class="settings-label">Active Strings</span>
        <div id="strum-strings-seg" class="seg-control">
          <button type="button" data-strings="0">Any</button>
          <button type="button" data-strings="6">6-String</button>
          <button type="button" data-strings="5">5-String</button>
          <button type="button" data-strings="4">4-String</button>
        </div>
      </div>

      <div class="settings-group">
        <span class="settings-label">Strum Speed</span>
        <div id="strum-speed-seg" class="seg-control">
          <button type="button" data-speed="slow">Slow</button>
          <button type="button" data-speed="medium">Medium</button>
          <button type="button" data-speed="fast">Fast</button>
        </div>
      </div>

      <div class="settings-group">
        <span class="settings-label">Appearance</span>
        <div id="theme-seg" class="seg-control">
          <button type="button" data-theme="light">Light</button>
          <button type="button" data-theme="dark">Dark</button>
          <button type="button" data-theme="fancy">Fancy</button>
        </div>
      </div>
    </div>
  </div>

  <script type="module">
    import { ChordEngine, ROOTS, QUALITIES } from "./chordEngine.js";

    const STORAGE_KEY = "chordv1_settings_v1";
    const NOTEBOOK_KEY = "chordv1_notebook_v1";
    const STRUM_DELAY_MS = { slow: 110, medium: 55, fast: 24 };

    const engine = new ChordEngine();
    const ROOT_PC = {
      C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4,
      F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9,
      "A#": 10, Bb: 10, B: 11
    };
    const PC_NAMES = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
    const OPEN_MIDI = engine.tuningMidi;

    const INTERVAL_NAMES = {
      0: "root", 1: "minor 2nd", 2: "major 2nd", 3: "minor 3rd", 4: "major 3rd",
      5: "perfect 4th", 6: "diminished 5th", 7: "perfect 5th", 8: "augmented 5th",
      9: "major 6th", 10: "minor 7th", 11: "major 7th"
    };

    const SCALE_PROFILES = {
      "": { name: "Major", intervals: [0, 2, 4, 5, 7, 9, 11] },
      "maj7": { name: "Major", intervals: [0, 2, 4, 5, 7, 9, 11] },
      "maj9": { name: "Major", intervals: [0, 2, 4, 5, 7, 9, 11] },
      "maj13": { name: "Major", intervals: [0, 2, 4, 5, 7, 9, 11] },
      "maj7#11": { name: "Lydian", intervals: [0, 2, 4, 6, 7, 9, 11] },
      "m": { name: "Natural Minor", intervals: [0, 2, 3, 5, 7, 8, 10] },
      "m6": { name: "Natural Minor", intervals: [0, 2, 3, 5, 7, 8, 10] },
      "m7": { name: "Natural Minor", intervals: [0, 2, 3, 5, 7, 8, 10] },
      "m7b5": { name: "Locrian", intervals: [0, 1, 3, 5, 6, 8, 10] },
      "m(maj7)": { name: "Melodic Minor", intervals: [0, 2, 3, 5, 7, 9, 11] },
      "7": { name: "Mixolydian", intervals: [0, 2, 4, 5, 7, 9, 10] },
      "9": { name: "Mixolydian", intervals: [0, 2, 4, 5, 7, 9, 10] },
      "13": { name: "Mixolydian", intervals: [0, 2, 4, 5, 7, 9, 10] },
      "dim": { name: "Whole-Half Dim", intervals: [0, 2, 3, 5, 6, 8, 9, 11] },
      "dim7": { name: "Whole-Half Dim", intervals: [0, 2, 3, 5, 6, 8, 9, 11] }
    };

    const CATEGORIES = QUALITIES.reduce((acc, item) => {
      (acc[item.cat] ??= []).push(item);
      return acc;
    }, {});

    function loadSavedSettings() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      } catch {
        return {};
      }
    }

    function loadNotebook() {
      try {
        const parsed = JSON.parse(localStorage.getItem(NOTEBOOK_KEY) || "[]");
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }

    const saved = loadSavedSettings();
    const state = {
      root: "C",
      bass: "",
      qualityObj: QUALITIES[0],
      voicingIdx: 0,
      overlay: "notes",
      showAllTones: false,
      filter: "",
      menuCollapsed: false,
      strumStrings: Number(saved.strumStrings) || 0,
      strumSpeed: ["slow", "medium", "fast"].includes(saved.strumSpeed) ? saved.strumSpeed : "medium",
      theme: ["light", "dark", "fancy"].includes(saved.theme) ? saved.theme : "dark"
    };

    let notebook = loadNotebook();
    let notebookPrintFormat = "frames";
    let audioCtx;

    function saveSettings() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          strumStrings: state.strumStrings,
          strumSpeed: state.strumSpeed,
          theme: state.theme
        }));
      } catch {}
    }

    function saveNotebook() {
      try {
        localStorage.setItem(NOTEBOOK_KEY, JSON.stringify(notebook));
      } catch {}
      updateNotebookBadge();
    }

    function updateNotebookBadge() {
      const el = document.getElementById("notebook-count");
      if (el) el.textContent = String(notebook.length);
    }

    function applyTheme() {
      document.body.dataset.theme = state.theme;
      document.querySelectorAll("#theme-seg button").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.theme === state.theme);
      });
      document.querySelectorAll("#strum-speed-seg button").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.speed === state.strumSpeed);
      });
      document.querySelectorAll("#strum-strings-seg button").forEach(btn => {
        btn.classList.toggle("active", Number(btn.dataset.strings) === state.strumStrings);
      });
    }

    function scopeVoicingToStrings(voicing, stringCount) {
      if (!stringCount || stringCount >= 6) return voicing;

      const hiddenCount = 6 - stringCount;
      const scopedFrets = voicing.frets.map((f, s) => (s < hiddenCount ? -1 : f));
      const scopedFingers = voicing.fingers.map((fg, s) => (s < hiddenCount ? 0 : fg));
      const scopedNotes = voicing.notes.map((n, s) => (s < hiddenCount ? "X" : n));
      const scopedBarre =
        voicing.barre && voicing.barre.toString >= hiddenCount
          ? {
              ...voicing.barre,
              fromString: Math.max(voicing.barre.fromString, hiddenCount)
            }
          : null;

      return {
        ...voicing,
        frets: scopedFrets,
        fingers: scopedFingers,
        notes: scopedNotes,
        barre: scopedBarre
      };
    }

    function getVoicings() {
      const raw = engine.generateVoicings(state.root, state.qualityObj.q, {
        count: 5,
        stringCount: state.strumStrings,
        bass: state.bass || null
      });
      return raw.map(v => scopeVoicingToStrings(v, state.strumStrings));
    }

    function toneColor(pc, rootPc) {
      const rel = (pc - rootPc + 12) % 12;
      if (rel === 0) return "var(--root)";
      if (rel === 4 || rel === 3) return "var(--third)";
      if (rel === 7 || rel === 6 || rel === 8) return "var(--fifth)";
      return "var(--ext)";
    }

    function renderScaleRow(spec) {
      const row = document.getElementById("scale-row");
      const profile = SCALE_PROFILES[spec.quality.q] || SCALE_PROFILES[""];
      const scaleRelSet = new Set(profile.intervals);

      const scaleNotesHtml = profile.intervals.map(iv => {
        const pc = (spec.rootPc + iv) % 12;
        const noteName = spec.pcNames[pc];
        const inChord = spec.targetPcs.has(pc);
        const bg = inChord ? `background:${toneColor(pc, spec.rootPc)};` : "";
        return `<span class="scale-note${inChord ? " in-chord" : ""}" style="${bg}">${noteName}</span>`;
      }).join("");

      const addedHtml = spec.quality.intervals
        .filter(iv => !scaleRelSet.has(iv))
        .map(iv => {
          const pc = (spec.rootPc + iv) % 12;
          const noteName = spec.pcNames[pc];
          const desc = INTERVAL_NAMES[iv] || spec.quality.labels[iv] || `${iv}st`;
          return `<span class="added-pill">+ ${desc} [${noteName}] added</span>`;
        }).join("");

      row.innerHTML = `<span class="scale-label">${spec.root} ${profile.name}:</span>${scaleNotesHtml}${addedHtml}`;
    }

    function buildBoxSvgMarkup(voicing, { isActive = false } = {}) {
      const hiddenCount = state.strumStrings && state.strumStrings < 6 ? 6 - state.strumStrings : 0;
      const baseFret = voicing.baseFret;
      const padX = 28, padY = 34, cols = 5, rows = 5, gapX = 34, gapY = 33;
      let out = `<line x1="${padX}" y1="${padY}" x2="${padX + cols * gapX}" y2="${padY}" stroke="${baseFret === 1 ? "var(--nut-color)" : "var(--fret-line)"}" stroke-width="${baseFret === 1 ? 5 : 2}" />`;
      for (let r = 1; r <= rows; r++) {
        out += `<line x1="${padX}" y1="${padY + r * gapY}" x2="${padX + cols * gapX}" y2="${padY + r * gapY}" stroke="var(--border)" stroke-width="1.5" />`;
      }
      for (let c = 0; c <= cols; c++) {
        const strOpacity = c < hiddenCount ? 0.25 : 1;
        out += `<line x1="${padX + c * gapX}" y1="${padY}" x2="${padX + c * gapX}" y2="${padY + rows * gapY}" stroke="var(--fret-line)" stroke-width="1.5" opacity="${strOpacity}" />`;
      }

      if (voicing.barre) {
        const row = voicing.barre.fret - baseFret + 1;
        if (row >= 1 && row <= rows) {
          const x1 = padX + voicing.barre.fromString * gapX - 11;
          const x2 = padX + voicing.barre.toString * gapX + 11;
          const cy = padY + (row - 0.5) * gapY;
          out += `<rect x="${x1}" y="${cy - 11}" width="${x2 - x1}" height="22" rx="11" fill="rgba(255,214,10,0.22)" stroke="var(--ext)" stroke-width="1.5" />`;
        }
      }

      voicing.frets.forEach((f, s) => {
        const x = padX + s * gapX;
        const dimmed = s < hiddenCount;
        if (f < 0) {
          out += `<text x="${x}" y="20" text-anchor="middle" fill="var(--muted)" font-size="13" opacity="${dimmed ? 0.35 : 1}">X</text>`;
        } else if (f === 0) {
          out += `<circle cx="${x}" cy="16" r="5" fill="none" stroke="var(--nut-color)" stroke-width="1.8" opacity="${dimmed ? 0.35 : 1}" />`;
        } else {
          const row = f - baseFret + 1;
          if (row >= 1 && row <= rows) {
            const pc = (engine.tuningPc[s] + f) % 12;
            const fill = toneColor(pc, ROOT_PC[state.root]);
            const cy = padY + (row - 0.5) * gapY;
            const label = !isActive
              ? ((voicing.fingers && voicing.fingers[s]) || f)
              : state.overlay === "fingers"
                ? ((voicing.fingers && voicing.fingers[s]) || "")
                : state.overlay === "intervals"
                  ? (state.qualityObj.labels[(pc - ROOT_PC[state.root] + 12) % 12] || PC_NAMES[pc])
                  : PC_NAMES[pc];
            out += `<circle cx="${x}" cy="${cy}" r="11" fill="${fill}" opacity="${dimmed ? 0.25 : 1}" />`;
            out += `<text x="${x}" y="${cy + 4}" text-anchor="middle" fill="#0b0c0f" font-size="10" font-weight="700" opacity="${dimmed ? 0.35 : 1}">${label}</text>`;
          }
        }
      });
      return out;
    }

    function renderSidebar() {
      const rootsEl = document.getElementById("roots");
      rootsEl.innerHTML = "";
      ROOTS.forEach(r => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = r;
        if (r === state.root) b.classList.add("active");
        b.onclick = () => { state.root = r; render(); };
        rootsEl.appendChild(b);
      });

      const catsEl = document.getElementById("categories");
      catsEl.innerHTML = "";
      const qFilter = state.filter.trim().toLowerCase();
      Object.entries(CATEGORIES).forEach(([cat, items]) => {
        const filtered = items.filter(i =>
          (state.root + i.q).toLowerCase().includes(qFilter) ||
          i.name.toLowerCase().includes(qFilter)
        );
        if (!filtered.length) return;
        const wrap = document.createElement("div");
        wrap.innerHTML = `<div class="cat-title">${cat}</div>`;
        const pills = document.createElement("div");
        pills.className = "chord-pills";
        filtered.forEach(item => {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = state.root + item.q;
          if (item.q === state.qualityObj.q) b.classList.add("active");
          b.onclick = () => { state.qualityObj = item; state.voicingIdx = 0; render(); };
          pills.appendChild(b);
        });
        wrap.appendChild(pills);
        catsEl.appendChild(wrap);
      });
    }

    function addVoicingToNotebook(voicing, spec) {
      notebook.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        symbol: spec.symbol,
        name: `${spec.root} ${spec.quality.name}`,
        category: voicing.category,
        baseFret: voicing.baseFret,
        frets: [...voicing.frets],
        fingers: [...(voicing.fingers || [])],
        barre: voicing.barre ? { ...voicing.barre } : null,
        notes: [...(voicing.notes || [])],
        tuningMidi: [...engine.tuningMidi]
      });
      saveNotebook();
      if (notebookModal.classList.contains("open")) renderNotebookModal();
    }

    function renderVoicingFrames(voicings) {
      const strip = document.getElementById("voicing-strip");
      strip.innerHTML = "";

      voicings.forEach((v, idx) => {
        const isActive = idx === state.voicingIdx;
        const soundingCount = v.frets.filter(f => f >= 0).length;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `voicing-frame${isActive ? " active" : ""}`;
        btn.setAttribute("aria-pressed", String(isActive));

        const fretSummary = v.frets.map(f => (f < 0 ? "x" : String(f))).join("-");
        btn.innerHTML = `
          <div class="frame-head">
            <span>${v.category} · ${soundingCount}-str</span>
            ${isActive ? `<span class="frame-badge">Selected</span>` : `<span>${v.baseFret === 1 ? "Nut" : `${v.baseFret}fr`}</span>`}
          </div>
          <svg viewBox="0 0 230 225">${buildBoxSvgMarkup(v, { isActive })}</svg>
          <div class="frame-meta">
            <span>${fretSummary}</span>
            <span>${v.baseFret === 1 ? "Nut" : `${v.baseFret}fr`}</span>
          </div>
        `;

        if (isActive) {
          const addBtn = document.createElement("button");
          addBtn.type = "button";
          addBtn.className = "frame-add-btn";
          addBtn.textContent = "+";
          addBtn.title = "Add to notebook";
          addBtn.setAttribute("aria-label", "Add to notebook");
          addBtn.onclick = ev => {
            ev.stopPropagation();
            const spec = engine.spellChord(state.root, state.qualityObj.q, state.bass || null);
            addVoicingToNotebook(v, spec);
            addBtn.textContent = "✓";
            addBtn.classList.add("added");
            setTimeout(() => {
              addBtn.textContent = "+";
              addBtn.classList.remove("added");
            }, 900);
          };
          btn.appendChild(addBtn);
        }

        btn.onclick = () => { state.voicingIdx = idx; render(); };
        strip.appendChild(btn);
      });
    }

    function renderFretboard(voicing) {
      const svg = document.getElementById("fretboard");
      const hiddenCount = state.strumStrings && state.strumStrings < 6 ? 6 - state.strumStrings : 0;
      const fretsCount = 15;
      const startX = 64, endX = 956, topY = 34, bottomY = 214;
      const fretW = (endX - startX) / fretsCount;
      const strGap = (bottomY - topY) / 5;
      const spec = engine.spellChord(state.root, state.qualityObj.q, state.bass || null);
      const rootPc = spec.rootPc;

      let out = `<rect x="${startX}" y="${topY}" width="${endX - startX}" height="${bottomY - topY}" rx="6" fill="var(--fret-bg)" stroke="var(--border)" />`;
      [3, 5, 7, 9, 12, 15].forEach(fr => {
        const x = startX + (fr - 0.5) * fretW;
        out += `<text x="${x}" y="20" text-anchor="middle" fill="var(--muted)" font-size="11">${fr}</text>`;
        if (fr === 12) {
          out += `<circle cx="${x}" cy="${topY + strGap * 1.5}" r="5" fill="var(--fret-line)" opacity="0.5" />`;
          out += `<circle cx="${x}" cy="${topY + strGap * 3.5}" r="5" fill="var(--fret-line)" opacity="0.5" />`;
        } else {
          out += `<circle cx="${x}" cy="${(topY + bottomY) / 2}" r="5" fill="var(--fret-line)" opacity="0.5" />`;
        }
      });
      for (let f = 0; f <= fretsCount; f++) {
        const x = startX + f * fretW;
        out += `<line x1="${x}" y1="${topY}" x2="${x}" y2="${bottomY}" stroke="${f === 0 ? "var(--nut-color)" : "var(--fret-line)"}" stroke-width="${f === 0 ? 5 : 2}" />`;
      }
      for (let s = 0; s < 6; s++) {
        const visualRow = 5 - s;
        const y = topY + visualRow * strGap;
        const dimmed = s < hiddenCount;
        out += `<line x1="${startX}" y1="${y}" x2="${endX}" y2="${y}" stroke="var(--muted)" stroke-opacity="${dimmed ? 0.22 : 0.7}" stroke-width="${1 + s * 0.35}" />`;
        const f = voicing.frets[s];
        if (f < 0) {
          out += `<text x="38" y="${y + 4}" text-anchor="middle" fill="var(--muted)" font-size="12" font-weight="700" opacity="${dimmed ? 0.35 : 1}">X</text>`;
        } else if (f === 0) {
          const pc = engine.tuningPc[s];
          out += `<circle cx="38" cy="${y}" r="11" fill="${toneColor(pc, rootPc)}" opacity="${dimmed ? 0.25 : 1}" />`;
          out += `<text x="38" y="${y + 4}" text-anchor="middle" fill="#0b0c0f" font-size="10" font-weight="700">${PC_NAMES[pc]}</text>`;
        }
      }
      for (let s = 0; s < 6; s++) {
        const visualRow = 5 - s;
        const y = topY + visualRow * strGap;
        const dimmed = s < hiddenCount;
        const activeFret = voicing.frets[s];
        for (let f = 1; f <= fretsCount; f++) {
          const pc = (engine.tuningPc[s] + f) % 12;
          const isSelected = activeFret === f;
          if (!isSelected && !(state.showAllTones && spec.targetPcs.has(pc))) continue;
          const x = startX + (f - 0.5) * fretW;
          const rel = (pc - rootPc + 12) % 12;
          const fill = toneColor(pc, rootPc);
          const opacity = dimmed ? 0.14 : (isSelected ? 1 : 0.28);
          let label = PC_NAMES[pc];
          if (state.overlay === "intervals") label = state.qualityObj.labels[rel] || PC_NAMES[pc];
          if (state.overlay === "fingers") label = isSelected && voicing.fingers[s] ? voicing.fingers[s] : PC_NAMES[pc];
          out += `<circle cx="${x}" cy="${y}" r="12" fill="${fill}" opacity="${opacity}" stroke="${isSelected && !dimmed ? "#fff" : "none"}" stroke-width="1.5" />`;
          out += `<text x="${x}" y="${y + 4}" text-anchor="middle" fill="#0b0c0f" font-size="10" font-weight="800" opacity="${dimmed ? 0.35 : (isSelected ? 1 : 0.9)}">${label}</text>`;
        }
      }
      svg.innerHTML = out;
    }

    function voicingToPlainTextTab(entry) {
      const stringNames = ["e", "B", "G", "D", "A", "E"];
      const fretsHighToLow = [...entry.frets].reverse();
      const lines = fretsHighToLow.map((f, idx) => {
        const fretStr = f < 0 ? "x" : String(f);
        return `${stringNames[idx]}|--${fretStr.padStart(2, "-")}--|`;
      });
      return `${entry.symbol} (${entry.frets.map(f => (f < 0 ? "x" : f)).join("-")})\n` + lines.join("\n");
    }

    function renderNotebookModal() {
      const listEl = document.getElementById("notebook-list");
      if (!notebook.length) {
        listEl.innerHTML = `<div class="notebook-empty">No chords saved yet. Select a chord frame and click the circled + button.</div>`;
        return;
      }

      listEl.innerHTML = "";
      notebook.forEach((entry, idx) => {
        const card = document.createElement("div");
        card.className = "notebook-item";
        const pseudoVoicing = {
          baseFret: entry.baseFret || 1,
          frets: entry.frets,
          fingers: entry.fingers || [],
          barre: entry.barre || null
        };
        card.innerHTML = `
          <div class="notebook-item-head">
            <span>${idx + 1}. ${entry.symbol}</span>
            <span style="color:var(--muted);font-size:11px;">${entry.category || ""}</span>
          </div>
          <svg viewBox="0 0 230 225">${buildBoxSvgMarkup(pseudoVoicing, { isActive: false })}</svg>
          <div class="notebook-item-actions">
            <button type="button" data-action="strum" data-idx="${idx}">Strum</button>
            <button type="button" data-action="remove" data-idx="${idx}">Remove</button>
          </div>
        `;
        listEl.appendChild(card);
      });
    }

    function openPrintableNotebook() {
      if (!notebook.length) return;
      const win = window.open("", "_blank", "noopener,noreferrer,width=900,height=700");
      if (!win) return;

      const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

      const bodyHtml = notebookPrintFormat === "text"
        ? `<pre style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;line-height:1.45;white-space:pre-wrap;">${esc(notebook.map(voicingToPlainTextTab).join("\n\n"))}</pre>`
        : `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px;">${
            notebook.map((entry, i) => {
              const v = { baseFret: entry.baseFret || 1, frets: entry.frets, fingers: entry.fingers || [], barre: entry.barre || null };
              const svg = buildBoxSvgMarkup(v, { isActive: false })
                .replaceAll("var(--nut-color)", "#111")
                .replaceAll("var(--fret-line)", "#444")
                .replaceAll("var(--border)", "#888")
                .replaceAll("var(--muted)", "#555")
                .replaceAll("var(--root)", "#d9480f")
                .replaceAll("var(--third)", "#2b8a3e")
                .replaceAll("var(--fifth)", "#1971c2")
                .replaceAll("var(--ext)", "#e67700");
              return `
                <div style="border:1px solid #ccc;border-radius:10px;padding:10px;break-inside:avoid;">
                  <div style="font-weight:700;margin-bottom:6px;">${i + 1}. ${esc(entry.symbol)}</div>
                  <svg viewBox="0 0 230 225" style="width:100%;height:auto;display:block;">${svg}</svg>
                  <div style="font-size:12px;color:#444;margin-top:4px;">${esc(entry.frets.map(f => (f < 0 ? "x" : f)).join("-"))}</div>
                </div>`;
            }).join("")
          }</div>`;

      win.document.write(`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Chord Notebook — Print</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; margin: 24px; color: #111; }
    h1 { font-size: 20px; margin: 0 0 16px; }
    @media print { .no-print { display: none; } }
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom:16px;">
    <button onclick="window.print()">Print / Save PDF</button>
  </div>
  <h1>Chord Notebook (${notebook.length})</h1>
  ${bodyHtml}
</body>
</html>`);
      win.document.close();
    }

    function strum(voicing) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx ??= new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const stepSec = (STRUM_DELAY_MS[state.strumSpeed] ?? 55) / 1000;
      const playableIndices = voicing.frets
        .map((f, s) => (f >= 0 ? s : -1))
        .filter(s => s >= 0);

      playableIndices.forEach((s, i) => {
        const midi = OPEN_MIDI[s] + voicing.frets[s];
        const freq = 440 * Math.pow(2, (midi - 69) / 12);
        const t = audioCtx.currentTime + i * stepSec;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.exponentialRampToValueAtTime(0.14, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + 1.1);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + 1.15);
      });
    }

    function render() {
      applyTheme();
      renderSidebar();
      const voicings = getVoicings();
      if (state.voicingIdx >= voicings.length) state.voicingIdx = 0;
      const current = voicings[state.voicingIdx] || voicings[0];
      const spec = engine.spellChord(state.root, state.qualityObj.q, state.bass || null);
      const bassWarn = current && spec.bassPc !== null && !current.slashMatch
        ? ` · bass mismatch (got ${current.bassNote})`
        : "";
      const missingNote = current?.missingRequired?.length ? ` · missing: ${current.missingRequired.join(", ")}` : "";

      document.getElementById("chord-title").textContent = `${spec.symbol} · ${state.root} ${state.qualityObj.name}`;
      document.getElementById("chord-formula").textContent = `${state.qualityObj.intervals.join("-")} · ${spec.notes.join(" ")}${missingNote}${bassWarn}`;
      renderScaleRow(spec);

      if (current) {
        renderVoicingFrames(voicings);
        renderFretboard(current);
      }
    }

    const modal = document.getElementById("settings-modal");
    const notebookModal = document.getElementById("notebook-modal");

    document.getElementById("open-settings").addEventListener("click", () => modal.classList.add("open"));
    document.getElementById("close-settings").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("open"); });

    document.getElementById("open-notebook").addEventListener("click", () => {
      renderNotebookModal();
      notebookModal.classList.add("open");
    });
    document.getElementById("close-notebook").addEventListener("click", () => notebookModal.classList.remove("open"));
    notebookModal.addEventListener("click", e => { if (e.target === notebookModal) notebookModal.classList.remove("open"); });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        modal.classList.remove("open");
        notebookModal.classList.remove("open");
      }
    });

    document.getElementById("notebook-format-seg").addEventListener("click", e => {
      const btn = e.target.closest("button[data-format]");
      if (!btn) return;
      notebookPrintFormat = btn.dataset.format;
      document.querySelectorAll("#notebook-format-seg button").forEach(b => {
        b.classList.toggle("active", b.dataset.format === notebookPrintFormat);
      });
    });

    document.getElementById("notebook-list").addEventListener("click", e => {
      const btn = e.target.closest("button[data-action]");
      if (!btn) return;
      const idx = Number(btn.dataset.idx);
      const entry = notebook[idx];
      if (!entry) return;
      if (btn.dataset.action === "remove") {
        notebook.splice(idx, 1);
        saveNotebook();
        renderNotebookModal();
      } else if (btn.dataset.action === "strum") {
        strum({ frets: entry.frets });
      }
    });

    document.getElementById("clear-notebook").addEventListener("click", () => {
      notebook = [];
      saveNotebook();
      renderNotebookModal();
    });

    document.getElementById("print-notebook").addEventListener("click", openPrintableNotebook);

    const bassSelect = document.getElementById("bass-select");
    ROOTS.forEach(r => {
      const opt = document.createElement("option");
      opt.value = r;
      opt.textContent = `/ ${r}`;
      bassSelect.appendChild(opt);
    });
    bassSelect.addEventListener("change", e => {
      state.bass = e.target.value;
      state.voicingIdx = 0;
      render();
    });

    document.getElementById("strum-strings-seg").addEventListener("click", e => {
      const btn = e.target.closest("button[data-strings]");
      if (!btn) return;
      state.strumStrings = Number(btn.dataset.strings);
      state.voicingIdx = 0;
      saveSettings();
      render();
    });

    document.getElementById("strum-speed-seg").addEventListener("click", e => {
      const btn = e.target.closest("button[data-speed]");
      if (!btn) return;
      state.strumSpeed = btn.dataset.speed;
      saveSettings();
      applyTheme();
    });

    document.getElementById("theme-seg").addEventListener("click", e => {
      const btn = e.target.closest("button[data-theme]");
      if (!btn) return;
      state.theme = btn.dataset.theme;
      saveSettings();
      applyTheme();
    });

    document.getElementById("search").addEventListener("input", e => { state.filter = e.target.value; renderSidebar(); });
    document.getElementById("overlay").addEventListener("change", e => { state.overlay = e.target.value; render(); });
    document.getElementById("toggle-all-tones").addEventListener("click", e => {
      state.showAllTones = !state.showAllTones;
      e.target.classList.toggle("active", state.showAllTones);
      render();
    });
    document.getElementById("strum-btn").addEventListener("click", () => {
      const voicings = getVoicings();
      if (voicings[state.voicingIdx]) strum(voicings[state.voicingIdx]);
    });
    document.getElementById("toggle-menu").addEventListener("click", e => {
      state.menuCollapsed = !state.menuCollapsed;
      document.body.classList.toggle("menu-collapsed", state.menuCollapsed);
      e.currentTarget.textContent = state.menuCollapsed ? "Show Menu" : "Hide Menu";
      e.currentTarget.setAttribute("aria-expanded", String(!state.menuCollapsed));
    });

    updateNotebookBadge();
    render();
  </script>
</body>
</html>
```[cite: 2]
