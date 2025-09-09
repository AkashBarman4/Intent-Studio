# IntentStudio

A lightweight React prototype to express an intent and preview solver-style plans across chains with a simple, compact UI. Focus on outcome, not execution.

## Preview

- Compose Intent is a compact card under 500px with a single-row control bar for Action, From chain, To chain, Slippage, and Privacy.
- Green outlined i buttons give quick tips without clutter.
- Dropdowns are tall and readable with visible arrows.
- Plans show steps, fee in bps, latency in seconds, and a score.

Add screenshots later:
- public/preview-top.png
- public/preview-plan.png

## Features

- Compose intent in one compact row
  - Action, From chain, To chain, Slippage, Privacy in a single line
  - Green outlined inline info buttons beside each control
  - Tall, readable selects with native arrows visible
- Plan preview
  - Same-chain swap, bridge then swap, or aggregated orchestration
  - Scores by fee bps, latency, privacy match, and preference
- History
  - Save the selected plan with the current intent to local storage
  - Load and delete saved items quickly
- No TypeScript, no Tailwind, no SDKs added
- Vite + React for fast iteration

## Tech stack

- React 18 + Vite
- Local state + localStorage
- Plain CSS

## Project structure

- src/App.jsx - Shell, panels, state wiring
- src/components/IntentForm.jsx - Compose Intent UI and compact row
- src/components/PlanPreview.jsx - Plan generation and scoring
- src/components/IntentHistory.jsx - Saved plans and quick load
- src/data/solvers.js - Chains, mock solvers, scoring helper
- src/styles.css - Global palette and layout

## Quickstart

Requirements
- Node 18+
- npm

Install and run
- npm i
- npm run dev
- Open the local URL from the terminal

Build
- npm run build
- Serve dist with any static host

## Usage

1) Compose intent
- Set Action, From chain, To chain, Slippage bps, Privacy in the top compact row
- Use the small green i buttons when a tip is needed
- Fill assets, amounts, fees, deadline, preference, and notes

2) Generate and select a plan
- Review fee bps, latency, privacy match, and score
- Select the plan

3) Save to history
- Use Add to history from the plan panel
- Load saved items from the History panel to continue where you left off

## Customize

- Chains - edit CHAINS in src/data/solvers.js
- Solvers - edit SOLVERS in src/data/solvers.js
- Scoring - tune scorePlan in src/data/solvers.js
- UI theme - tweak variables in src/styles.css
- Compact row layout - adjust widths and gaps in IntentForm.jsx

## Design notes

- Compose card target height under 500px
- Single-row top bar with horizontal scroll if screen is narrow
- Selects use extra right padding and taller height for arrow and text clarity
- Info popovers are small overlays to keep the surface clean

## Known tips

- If a plan does not appear, relax max fee bps or change privacy
- Add to history requires a selected plan
- For very narrow screens, scroll the top row sideways

## Scripts

- dev - start the app
- build - build to dist
- preview - preview the production build

## License

MIT

## Credits

Inspired by intent-centric UX where users state goals and solvers compose valid outcomes.