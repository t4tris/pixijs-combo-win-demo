# Handoff — PixiJS Combo Win Demo

> Last updated: 2026-05-06  
> Framework: PixiJS v8.18.1 (CDN, no bundler)

---

## What is this?

A mobile-screen prototype of a lottery/slot "combo win" animation.
A 3×3 prize grid is displayed inside a phone frame. Clicking "Buy" (or auto-play every 6.8 s) triggers a diagonal lightning strike across tiles 0-4-8, with branches, electric arcs, sparks, corona discharges, bloom glow, screen shake, chromatic aberration, and vignette.

---

## How to run

```bash
# serve static files (any HTTP server works)
npx serve .
# or
python3 -m http.server 4173
# then open http://localhost:3000 (or :4173)
```

The only entry point is `index.html` → `src/main.js`.

---

## File map

```
Slot/
├── index.html              — HTML shell (phone frame + notes sidebar)
├── src/
│   ├── main.js             — ALL code (~1320 lines): config, PixiJS app, scene, lightning, combo
│   └── styles.css          — page layout, phone frame, responsive breakpoints
├── public/assets/
│   ├── backgrounds/        — bg images (bg 1.png, game_board_bg.png)
│   ├── sprites/            — prize icons (cat, crane, fan, jackpot, ramen, empty, score)
│   └── ui/                 — buttons & icons (Auto, Buy, Balance, Back, Burger)
├── emitter.json            — UNUSED (leftover from old particle emitter)
├── package.json            — only devDep: playwright (no tests yet)
└── handoff.md              — this file
```

---

## Architecture (`src/main.js`)

### Tuning header (lines 21-185)
All adjustable values with inline comments. Sections:

| Section | Purpose |
|---|---|
| `Layout` | canvas size, tile size, grid position, win path |
| `ASSET_SRC` | texture file paths |
| `LIGHTNING_CFG` | bolt geometry, branches, wobble, arcs, corona, glow |
| `COMBO_TIMING` | animation phase durations (sec) |
| `SPARKS_CFG` | particle pool, burst count, speed, gravity |
| `POST_CFG` | chromatic aberration, shake, vignette, contrast, saturation |
| `ANIM` | idle tile pulse |
| `palette` | all colors (0xRRGGBB) |
| `text` | PixiJS TextStyle objects |
| `AUTO_LOOP_INTERVAL` | seconds between auto-replays |

### App setup (lines 187-220)
- `Application.init()`: 392×852, WebGL, no autoDensity, manual CSS resize
- `loadTextures()` via `Assets.load()`
- `resizeCanvas()` sets `app.canvas.style.width/height` to match `.phone-frame`

### Scene builder (lines ~230-320)
- `buildScene()` orchestrates all draw functions
- Backdrop: bg image + tint overlay + skyline silhouette + rain lines
- Status bar, system header (LOTTO logo), nav bar (back/menu/balance)
- Hero prize (cat icon), board (3×3 tiles), buttons (auto + buy), home indicator

### Lightning layer tree (lines ~440-600)
Nested containers with explicit blend modes and z-ordering:

```
lightningRoot (zIndex: 20, initially invisible)
├── bloomSprite (half-res RT + BlurFilter + additive blend)
├── bloomLayer (additive blend)
│   ├── glowOuter  (BlurFilter 14)
│   ├── glowMid    (BlurFilter 7)
│   ├── glowInner  (BlurFilter 3)
│   └── glowHot    (BlurFilter 1.5)
├── coreLayer
│   ├── lightningCore
│   ├── branchesLayer (per-frame Graphics)
│   ├── arcsLayer (additive, pooled Graphics)
│   ├── coronaGfx (additive)
│   └── sparkContainer (ParticleContainer, 500-cap, additive)
└── filters: [gradingFilter, vignetteFilter, caFilter]
```

### Lightning geometry (lines ~890-970)
- `generateLightningShape(seed)` → `{ mainPath, branches[], subBranches[] }`
- `generateMainPath(rng)` — diagonal path with fractal `subdividePath()` (2 levels)
- `generateBranches(rng)` — 8 branches at random points with angle spread
- `generateSubBranches(rng)` — shorter sub-branches from branch midpoints
- All driven by `mulberry32(seed)` deterministic RNG

### Renderer (lines ~980-1030)
- `renderAllLightning()` — called every frame during combo
- 4 glow layers with color-temperature lerp: cyan→violet→pink→white
- Wobble via `wobblePoints()` — sinusoidal per-point displacement
- Branches/subbranches with progress-window fade-in/fade-out
- Corona: 30 small zigzag spikes pulsing at 38 Hz
- Bloom: glow layers rendered to half-res RT → blur → additive composite

### Electric arcs (lines ~1040-1070)
- `spawnArc(a, b)` — pooled, up to 16 active
- Zigzag path between two bolt points, 5-6 segments, fast fade-out (0.04-0.14 s)

### Particle sparks (lines ~1100-1140)
- `spawnSparks(point, count, intensity)` — ParticleContainer-backed
- Burst: 80 sparks on impact phase
- Stream: 40/sec during hold phase
- Physics: velocity + gravity + alpha decay, 4 random colors

### Combo controller (lines ~680-860)
5-phase cinematic timeline:
1. **anticipation** (0.08 s) — tiles prepare, lightning hidden
2. **strikeRise** (0.12 s) — bolt grows from start to end
3. **impact** (0.08 s) — shake peak, chromatic aberration, spark burst
4. **hold** (0.6 s) — steady lightning, arcs, corona, particle stream
5. **decay** (0.4 s) — fade-out, shake relaxes

Post-processing during combo:
- `gradingFilter`: contrast ×1.15, saturation ×1.25
- `vignetteFilter`: edge darkening ×0.35
- `caFilter`: RGB split (chromatic aberration) — 1-6 px on impact
- Screen shake: sin/cos oscillation, 6 px max amplitude at 30 Hz

### Utility functions (lines ~1170-end)
`lerp`, `lerpColor`, `clamp`, `easeOutCubic`, `easeOutQuint`, `cover`, `contain`, `mulberry32`, `pointOnPath`, `drawCat`, `drawGamepadCross/Dots`, `iconButton`, `tag`, `label`, etc.

---

## Known issues & notes

1. **WebGL2 fallback**: on systems with `AllowWebgl2:false`, PixiJS falls back to WebGL1. Custom GLSL filters (CA + vignette) are wrapped in try/catch — if they fail, only `ColorMatrixFilter` remains. Lightning core animation works regardless.
2. **`autoDensity: false`** — CSS sizing is manual (`resizeCanvas()`). Do NOT set `autoDensity: true` or `resizeTo` — they change internal renderer resolution and break layout.
3. **`emitter.json`** is dead — the old particle system was replaced by `ParticleContainer`-based sparks.
4. **No tests** — Playwright is in `package.json` devDeps but no test files exist.
5. **Single-file** — all ~1320 lines in `src/main.js`. Consider splitting into modules for larger edits.

---

## Quick tuning examples

| Desired effect | Change |
|---|---|
| More jagged lightning | `LIGHTNING_CFG.jitterAmplitude: 20` |
| Faster bolt | `COMBO_TIMING.strikeRise: 0.06` |
| Fewer sparks | `SPARKS_CFG.burstCount: 40` |
| Disable vignette | `POST_CFG.vignetteIntensity: 0` |
| Stronger shake | `POST_CFG.shakeMaxAmp: 10` |
| More branches | `LIGHTNING_CFG.branches.count: 12` |
| Longer animation | `COMBO_TIMING.hold: 1.0` |
