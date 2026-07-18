# Contributing to Chordination

Thank you for contributing! This guide explains how to add new chords or progressions.

---

## Getting Started

1. **Fork** the repository and create a new branch:
   ```bash
   git checkout -b add/chord-name
   ```
2. Copy the template to the appropriate directory (see below).
3. Fill in all sections of the template.
4. Open a pull request with a descriptive title.

---

## Directory Structure

Place your new file in the correct subdirectory:

| Content Type | Directory |
|--------------|-----------|
| Major chord  | `src/chords/major/` |
| Minor chord  | `src/chords/minor/` |
| Chord progression | `src/chords/progressions/` |

File names should use the format: `[Note]-[Quality].md` (e.g., `D-Major.md`, `B-Minor.md`).  
Progression files use Roman-numeral notation: `I-IV-V.md`, `ii-V-I.md`.

---

## Using the Template

Copy `src/templates/chord-template.md` to the target directory:

```bash
cp src/templates/chord-template.md src/chords/major/D-Major.md
```

Then fill in every section:

1. **Chord Name & Formula** — Full name, type, root, and interval formula.
2. **Fretboard Diagram** — ASCII diagram using the format described below.
3. **Finger Positions Table** — String, note, action, and finger number.
4. **Variations** — At least one alternative voicing (e.g., barre chord version).
5. **Music Theory Notes** — Key, scale, diatonic role, and characteristic sound.
6. **Mermaid Diagram** — Flowchart showing how this chord relates to others.
7. **Related Chords** — Links to related chord documentation.

---

## Fretboard Diagram Format

Use the following ASCII format consistently:

```
     E   A   D   G   B   e
     |   |   |   |   |   |
nut  _   _   _   _   _   _
     |   |   |   |   |   |
 1   |   |   |   |   |   |
     |   |   |   |   |   |
 2   |   |   |   |   |   |
     |   |   |   |   |   |
 3   |   |   |   |   |   |
```

- String order: **E (low) – A – D – G – B – e (high)** — left to right.
- `0` = open string (played, not fretted).
- `X` = muted string (do not play).
- `o` = fretted note (place finger here in diagram rows).
- Fret numbers appear on the left (nut = open position, 1 = first fret, etc.).

---

## Mermaid Diagrams

Use [Mermaid flowcharts](https://mermaid.js.org/) to show chord relationships:

```mermaid
flowchart LR
    NewChord["New Chord\n(role)"] --> Related["Related Chord"]
    Related --> NewChord
```

Mermaid code blocks are preserved and rendered in the HTML output.

---

## Building Locally

Install dependencies and run the build to verify your markdown converts correctly:

```bash
npm install
npm run build
```

Then open `dist/chords/major/D-Major.html` (or equivalent) in your browser.

---

## Style Guidelines

- Keep music theory notes accurate and concise.
- Provide at least **one open voicing** and **one barre chord voicing** per chord.
- Cross-link related chords and progression files using relative paths.
- Do not embed images — use ASCII diagrams and Mermaid only.

---

## Code of Conduct

Be respectful and constructive. Corrections and improvements to existing docs are always welcome.
