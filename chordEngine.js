generateVoicings(root, q, { maxFret = 15, count = 5, allowInversion = false, stringCount = 0 } = {}) {
    const spec = this.spellChord(root, q);
    const requiredRel = this.getRequiredIntervals(spec.quality);
    const windows = [
      [0, 4],
      [3, 7],
      [5, 9],
      [8, 12],
      [10, maxFret]
    ];

    const candidates = this.buildSeedCandidates(spec, requiredRel, maxFret, allowInversion, stringCount);
    for (const [winStart, winEnd] of windows) {
      const best = this.searchWindow(spec, requiredRel, winStart, winEnd, maxFret, allowInversion, stringCount);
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
