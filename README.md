# Chordination

A markdown-first documentation repository for guitar chord progressions — covering major, minor, and common progression patterns for standard six-string guitar.

## Features

- ASCII fretboard diagrams for all documented chords
- Mermaid diagrams showing chord relationships and progression flows
- Music theory notes for each chord and progression
- Templated format for easy contribution
- Node.js build system that converts markdown to styled HTML

## Repository Structure

```
chordination/
├── src/
│   ├── chords/
│   │   ├── major/          # Major chord documentation
│   │   ├── minor/          # Minor chord documentation
│   │   └── progressions/   # Common chord progressions
│   └── templates/          # Chord documentation template
├── build/                  # Build tooling (markdown → HTML)
├── dist/                   # Generated HTML output (git-tracked via .gitkeep)
└── docs/                   # Contributing guidelines
```

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later

### Build

Install dependencies and run the build from the repository root:

```bash
npm install
npm run build
```

The generated HTML files are written to `dist/`, preserving the `src/` directory structure.

### Browse Docs

Open any file in `dist/` in a browser. Mermaid diagrams will render automatically.

## Chords Documented

### Major Chords
| Chord | File |
|-------|------|
| C Major | [src/chords/major/C-Major.md](src/chords/major/C-Major.md) |
| G Major | [src/chords/major/G-Major.md](src/chords/major/G-Major.md) |

### Minor Chords
| Chord | File |
|-------|------|
| A Minor | [src/chords/minor/A-Minor.md](src/chords/minor/A-Minor.md) |
| E Minor | [src/chords/minor/E-Minor.md](src/chords/minor/E-Minor.md) |

### Progressions
| Progression | File |
|-------------|------|
| I – IV – V | [src/chords/progressions/I-IV-V.md](src/chords/progressions/I-IV-V.md) |
| I – V – vi – IV | [src/chords/progressions/I-V-vi-IV.md](src/chords/progressions/I-V-vi-IV.md) |
| vi – IV – I – V | [src/chords/progressions/vi-IV-I-V.md](src/chords/progressions/vi-IV-I-V.md) |

## Contributing

See [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines on adding new chords or progressions.

## License

MIT
