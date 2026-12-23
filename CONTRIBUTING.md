# Contributing

Thank you for your interest in contributing to **Tirumala Sri Venkateswara Swamy Temple — 3D Digital Twin**!

## Development Workflow

1. Fork the repository and clone it locally.
2. Install dependencies:
   ```bash
   npm ci
   ```
3. Create a branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
4. Start the local dev server:
   ```bash
   npm run dev
   ```
5. Verify TypeScript checks and production build before opening a PR:
   ```bash
   npm run build
   ```
6. Open a pull request using the PR template.

## Architectural Accuracy Guidelines

- Document any geometry or dimension changes in `docs/ARCHITECTURAL_REFERENCE.md`.
- Classify additions accurately as `VERIFIED`, `ESTIMATED`, or `INTERPRETIVE`.
- Respect TTD photography restrictions: do not claim restricted interior areas as exact photogrammetric reconstructions, and keep the *Interpretive Visualization* labeling intact.
