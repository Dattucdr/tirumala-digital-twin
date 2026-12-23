# Tirumala Sri Venkateswara Swamy Temple — 3D Digital Twin

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)](https://tirumala-dattatreya.netlify.app)
[![Built with Antigravity](https://img.shields.io/badge/Built%20with-Google%20Antigravity-4285F4?style=flat-square)](https://github.com/Dattucdr/tirumala-digital-twin)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.170-000000?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

An interactive 3D architectural digital twin of the **Tirumala Sri Venkateswara Swamy Temple**, modeled in real-world meter scale (`1 ft = 0.3048 m`) with **Three.js**, **React**, and **TypeScript**. Includes a guided Darshan tour, time-of-day lighting presets, eye-level walk mode, animated devotee queues, and a documented architectural source ledger that clearly separates **verified measurements**, **estimated proportions**, and **interpretive reconstructions** of restricted interiors.

> **Live Demo:** https://tirumala-dattatreya.netlify.app

## Built with Google Antigravity

I built this project using **Google Antigravity** (agentic AI development workflow) — covering the architectural reference database, procedural 3D modeling engine, interactive React HUD, Netlify deployment, and repository setup.

## Features

- **Source-Backed Architectural Modeling:** Grounded in [docs/ARCHITECTURAL_REFERENCE.md](docs/ARCHITECTURAL_REFERENCE.md), tagging every structure as `VERIFIED`, `ESTIMATED`, or `INTERPRETIVE`.
- **Full Precinct & Sacred Sequence:**
  - Exterior context: Seshachalam Hills horizon, Four Mada Streets, Swami Pushkarini & Neerata Mandapam, Sri Bhu Varahaswamy Temple silhouette, Akhilandam, Vaikuntam Queue Complex approach, and the *Maha Prakaram* enclosure (`126.5 m × 80.2 m`).
  - *Sapta Dwaras* (Seven Doors): Distinguishes the 3 major gateways (*Mahadwaram*, *Vendi Vakili*, *Bangaru Vakili*) from the 4 inner ritual hall thresholds (*Snapana Mandapam*, *Ramulavari Meda*, *Sayana Mandapam*, *Kulasekhara Padi*).
  - Courtyards & sub-shrines: *Sampangi Pradakshinam*, *Vimana Pradakshinam*, *Tirumamani Mandapam*, *Garbhagriha*, and the 3-tiered golden *Ananda Nilayam Vimana*.
- **Guided Darshan Tour & Camera Modes:** Curated viewpoint dock with narration, auto-tour playback, orbit mode, and eye-level walk mode (`WASD` / Arrow keys + `Shift` to sprint).
- **Dynamic Time-of-Day Lighting:** *Suprabhatam Dawn*, *Morning Daylight*, *Golden Hour*, and *Night Deepam Darshan* presets.
- **Interactive Overlays:** Toggleable devotee queue crowd, projected 3D Seven-Door markers, and a collapsible Reference drawer (`Architecture` & `7 Doors Guide` tabs).

> **Respectful Visualization Note:** TTD strictly prohibits photography and videography inside the inner temple complex. Restricted interior spaces are explicitly marked as *Interpretive Visualization* grounded in published textual descriptions rather than unauthorized photography.

## Tech Stack

- **3D Rendering:** Three.js `^0.170.0` (procedural geometry & PBR materials)
- **UI Framework:** React `^18.3.1`, TypeScript `^5.6.3`, `lucide-react` `^0.468.0`
- **Build Tool:** Vite `^6.0.1`
- **Hosting:** Netlify (`npm run build` → `dist` via `netlify.toml`)
- **CI:** GitHub Actions (`npm ci` + `tsc --noEmit && vite build`)

## Project Structure

```text
tirumala-digital-twin/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/
│       └── ci.yml
├── docs/
│   └── ARCHITECTURAL_REFERENCE.md   # Coordinate system, sources & confidence ledger
├── src/
│   ├── data/
│   │   └── templeData.ts            # Structured metrics, metadata & camera stops
│   ├── engine/
│   │   ├── architecture/
│   │   │   ├── courtyards.ts
│   │   │   ├── exterior.ts
│   │   │   ├── helpers.ts
│   │   │   └── sanctum.ts
│   │   ├── crowd/
│   │   │   └── devotees.ts
│   │   ├── materials.ts
│   │   └── sceneManager.ts
│   ├── App.tsx                      # HUD, tour controls & reference inspector
│   ├── main.tsx
│   └── styles.css
├── .editorconfig
├── .gitattributes
├── .gitignore
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
├── index.html
├── netlify.toml
├── package-lock.json
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

```bash
git clone https://github.com/Dattucdr/tirumala-digital-twin.git
cd tirumala-digital-twin
npm install
npm run dev
```

Open `http://localhost:5173`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on port `5173` |
| `npm run build` | Type-check (`tsc --noEmit`) and build production bundle into `dist/` |
| `npm run preview` | Preview production build locally on port `4173` |

## Controls

- **Drag:** Look / orbit camera
- **Scroll:** Zoom in / out
- **`WASD` / Arrow keys:** Walk in eye-level exploration mode (`Shift` to sprint)
- **Top HUD:** Switch time-of-day lighting, toggle devotee queue, toggle Seven-Door markers, switch Orbit / Walk mode, and open the **Reference** drawer
- **Bottom Dock:** Step between viewpoints or toggle the guided auto-tour

## Deployment

Deployed on **Netlify** using [netlify.toml](netlify.toml) (`command = "npm run build"`, `publish = "dist"`, SPA fallback redirect to `/index.html`):

- Production URL: https://tirumala-dattatreya.netlify.app

## Contributing

Please see [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Architectural edits should update [docs/ARCHITECTURAL_REFERENCE.md](docs/ARCHITECTURAL_REFERENCE.md) with sources and confidence levels.

## Security

Please see [SECURITY.md](SECURITY.md) for responsible disclosure details.

## License

Licensed under the [MIT License](LICENSE). Copyright (c) 2026 Dattatreya.
