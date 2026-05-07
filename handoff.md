# Handoff — PixiJS Combo Win Demo

> Last updated: 2026-05-07  
> Framework: PixiJS v8.18.1 (CDN, no bundler)  
> Lines: `main.js` ~1070, `dashboard.js` ~274, `config.json` ~120

---

## What is this?

A mobile-screen prototype of a lottery/slot "combo win" animation.
A 3×3 prize grid is displayed inside a phone frame. Clicking **Купить билет** (Buy) or **Auto** triggers a diagonal lightning strike across tiles 0-4-8, with branches, electric arcs, sparks, corona discharges, bloom glow, chromatic aberration, and vignette.

Layout aligned to Figma design (392×852 Game Play frame).

---

## How to run

```bash
npm run serve
# or
npx serve .
# or
python -m http.server 4173
# then open http://localhost:4173
```

Entry point: `index.html` → `src/main.js` + `src/dashboard.js`.

---

## File map

```
Slot/
├── index.html              — HTML shell (phone frame, notes sidebar, dashboard)
├── config.json             — ALL tuning values (loaded at startup)
├── vercel.json             — Vercel static deployment config
├── src/
│   ├── main.js             — PixiJS app (~1070 lines): app setup, scene, lightning, combo
│   ├── dashboard.js        — Live tuning dashboard: sliders, color pickers, save button
│   └── styles.css          — Page layout, phone frame, dashboard, responsive breakpoints
├── public/assets/
│   ├── backgrounds/        — bg 1.png, game_board_bg.png
│   ├── sprites/            — Prize icons (cat, crane, fan, jackpot, ramen, empty, score)
│   └── ui/                 — Buttons & icons (Auto, Buy, Back, Burger, Balance)
├── emitter.json            — Reference only (old particle config, effects ported)
├── package.json            — devDep: playwright; script: "serve"
├── handoff.md              — this file
└── README.md               — user-facing docs
```

---

## Architecture

### Config (`config.json`)

All tuning values live in `config.json`, loaded at startup via `loadConfig()`:

| Section | Purpose |
|---------|---------|
| `LIGHTNING_CFG` | Bolt geometry, branches, wobble, arcs, corona, glow |
| `COMBO_TIMING` | Animation phase durations (sec) |
| `SPARKS_CFG` | Spark pool, burst count, speed, gravity, scale decay, color lerp |
| `POST_CFG` | Chromatic aberration, shake, vignette, contrast, tile jitter |
| `ANIM` | Idle tile pulse |
| `palette` | All colors as hex strings (`"#4ff3f3"`), parsed to number at load |

**Layout constants** (`WIDTH`, `HEIGHT`, `TILE`, `GAP`, `BOARD_X`, `BOARD_Y`, `WIN_PATH`) and **asset paths** (`ASSET_SRC`) remain in `main.js` — they are structural, not tuning.

**Palette conversion:** JSON hex strings `"#4ff3f3"` ↔ runtime numbers `0x4ff3f3`. Save button handles the reverse conversion.

### App setup (main.js: ~70-110)

- `loadConfig()` fetches `config.json`, parses palette hex→number
- `Application.init()`: 392×852, WebGL, `autoDensity: false`, manual CSS resize
- `loadTextures()` via `Assets.load()`
- `resizeCanvas()` sets `app.canvas.style.width/height` to match `.phone-frame`

### Scene builder (main.js: ~215-310)

- `buildScene()` orchestrates: backdrop, status bar, system header, nav bar, hero prize, board, buttons, home indicator
- Layout matches Figma design (BOARD_Y=306, boardBg 376×418, heroPrize 110×110)

### Lightning layer tree (main.js: ~400-500)

```
lightningRoot (zIndex: 20, initially invisible)
├── bloomSprite (RT + BlurFilter + additive blend)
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
│   └── sparkContainer (Container<Sprite>, additive, 500-cap)
└── filters: [gradingFilter, vignetteFilter, caFilter]
```

**Bloom fix:** `bloomRT` uses full logical size (392×852) at `resolution: 0.5` — prevents clipping of the lower half of the glow.

### Lightning geometry (main.js: ~730-780)

- `generateLightningShape(seed)` → `{ mainPath, branches[], subBranches[] }`
- `generateMainPath(rng)` — diagonal path with fractal `subdividePath()` (2 levels)
- `generateBranches(rng)` — 8 branches at random points with angle spread
- `generateSubBranches(rng)` — shorter sub-branches from branch midpoints
- All driven by `mulberry32(seed)` deterministic RNG
- **Vertical multiplier:** `verticalJitterMult: 1.5` amplifies Y-axis jitter relative to X

### Renderer (main.js: ~800-870)

- `renderAllLightning()` — called every frame during combo
- 4 glow layers with **double color cycle** (`cycleCount: 2`): cyan→pink→cyan→pink
- Wobble via `wobblePoints()` — sinusoidal per-point displacement
- Branches/subbranches with progress-window fade-in/fade-out
- Branches visibility boosted: alpha 0.85, width 3.5px
- Corona: 30 small zigzag spikes pulsing at 38 Hz

### Electric arcs (main.js: ~880-910)

- `spawnArc(a, b)` — pooled, up to 16 active
- Zigzag path between two bolt points, 5-6 segments, fast fade-out (0.04-0.14 s)

### Particle sparks (main.js: ~940-1020)

Replaced `ParticleContainer` with regular `Container<Sprite>` — enables per-frame scale and alpha updates that ParticleContainer couldn't support:

| Feature | Detail |
|---------|--------|
| **Scale decay** | Shrink to 15-35% of original size with easing (`scaleDecayMin`/`Max`) |
| **Color lerp** | Cyan (#4ff3f3) → pink (#ff39d4) over lifetime with easing (`colorStart`/`End`) |
| **Horizontal accel** | Sideways drift ±18 px/s² (`horizontalAccel`) |
| **Alpha fade** | `1 - easeOutCubic(t)` |
| Container | `Container` with blendMode "add", up to 500 Sprites |

Burst: 80 sparks on impact. Stream: ~40/sec during hold.

### Combo controller (main.js: ~560-700)

5-phase cinematic timeline (×0.8 speedup from original):

1. **anticipation** (0.064 s) — tiles prepare, lightning hidden
2. **strikeRise** (0.096 s) — bolt grows from start to end
3. **impact** (0.064 s) — chromatic aberration peak, spark burst, tile shake
4. **hold** (0.48 s) — steady lightning, arcs, corona, particle stream
5. **decay** (0.32 s) — fade-out

Post-processing during combo:
- `gradingFilter`: contrast ×1.15, saturation ×1.25
- `vignetteFilter`: edge darkening ×0.35
- `caFilter`: RGB split (chromatic aberration)
- Screen shake: **disabled** (`shakeMaxAmp: 0`)
- Tile shake: strong oscillation (sin ×2.5, offset 2.8/2.0 px)

### Utility functions (main.js: ~1030-end)

`lerp`, `lerpColor`, `clamp`, `easeOutCubic`, `easeOutQuint`, `cover`, `contain`, `mulberry32`, `pointOnPath`, `drawCat`, `drawGamepadCross/Dots`, `iconButton`, `tag`, `label`, etc.

---

## Tuning Dashboard (`src/dashboard.js`)

Always-visible panel (top-right, 280px, scrollable). 12 collapsible sections with sliders, number inputs, and color pickers:

| Section | Parameters |
|---------|-----------|
| Lightning Geometry | Jitter, vertical multiplier, fractal depth, segments |
| Branches | Count, alpha, width, angles, length, sub-branch params |
| Wobble | Base & impact frequency/amplitude |
| Electric Arcs | Pool size, spawn rate, segments, jitter, lifetime |
| Corona Discharge | Count, length, alpha, pulse frequency |
| Glow Layers | Blur strengths, quality, color cycle count |
| Combo Timing | All 5 phase durations + tile delay |
| Particle Sparks | Pool, burst, stream, speed, gravity, h-accel, scale decay, color lerp |
| Post-Processing | CA, shake, vignette, contrast, saturation, tile jitter |
| Idle Animation | Glow pulse & scale oscillation |
| Palette | 12 colors (hex pickers) |

**Save button:** Serializes all `window.__CONFIG` values (palette numbers → hex strings), downloads as `config.json`. Replace the root `config.json` to persist settings.

---

## Known issues & notes

1. **WebGL2 fallback**: on systems with `AllowWebgl2:false`, custom GLSL filters (CA + vignette) are wrapped in try/catch. Falls back to `ColorMatrixFilter` only.
2. **`autoDensity: false`** — CSS sizing is manual (`resizeCanvas()`). Do NOT set `autoDensity: true` or `resizeTo`.
3. **`emitter.json`** — reference only. Effects (scale decay, color lerp, horizontal accel) were ported to the Sprite-based spark system.
4. **`ParticleContainer` limitations** — v8.18.1 doesn't properly initialize dynamic `scale`/`alpha` buffers at `addParticle`. Replaced with `Container<Sprite>` for spark rendering.
5. **No tests** — Playwright is in `package.json` devDeps but no test files exist.
6. **Config persistence** — edit `config.json` for defaults, use dashboard → Save button to export current state.
