PROJECT: chordv1 (GitHub Pages static app, vanilla ES modules)
FILE STRUCTURE:
  chordv1/
    ├── index.html      (UI, settings, notebook, inline fretboard edit mode, Sheet POST/GET)
    ├── chordEngine.js  (ES module: voicing solver, scoring, seeds, overrides)
    └── style.css       (theme variables, layouts, modals, fretboard styling)
  apps-script/
    └── Code.gs         (Google Apps Script Web App -> Google Sheets tab "EditedChords")

BACKEND: Google Apps Script Web App (Code.gs) -> Google Sheets tab "EditedChords"
ENDPOINT: https://script.google.com/macros/s/AKfycbx1a6rSOpreIo0O14HL1lXgNiNmHSU4jRQUGiRWC9Y5rDF3I8TpFOqTyyqA4DqbLAxO/exec
  - POST: Content-Type text/plain;charset=utf-8 (avoid CORS preflight)
  - GET: pull rows

STORAGE KEYS:
  - chordv1_settings_v1
  - chordv1_notebook_v1
  - chordv1_edited_chords_v1

SCHEMA:
  - timestamp, tuning/tuning_midi, symbol, root, quality, bass, frets, fingers,
    barre (fret, fromString, toString), status (edited|approved|rejected), reason, source_id/id

UI / EDITOR RULES:
  - Settings toggle: Voicing Editor (on/off).
  - When on: active chord frame shows edit button (pencil icon) to enter interactive fretboard edit mode.
  - Edit mode: all chord tones on fretboard shown dimmed; selected voicing highlighted; clicking toggles/highlights chord-tone positions (spec.targetPcs locked by default).

CONSTRAINT:
  - Keep chordEngine.js UNCHANGED for now (do not inject Sheet rows or override engine in production).
  - Use Google Sheets as an append-only edit log (keep local retry queue + optional before/after frets).

NEXT SESSION GOAL:
  1. Confirm any index.html / Code.gs logging tweaks while keeping chordEngine.js untouched.
  2. Paste/upload exported CSV or JSON from EditedChords (direct Sheet access may be unavailable) and optimize ChordEngine scoring, window search, and seed shapes.
