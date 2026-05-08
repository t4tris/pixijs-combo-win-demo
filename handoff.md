# Handoff — PixiJS Combo Win Demo

> Last updated: 2026-05-08  
> Framework: PixiJS v8.18.1 (CDN, no bundler)  
> Lines: `main.js` ~1050, `dashboard.js` ~600, `presets.json` 9 variants

---

## What is this?

A mobile-screen prototype of a lottery/slot "combo win" animation.
A 3×3 prize grid is displayed inside a phone frame. Clicking **Купить билет** (Buy) or **Auto** triggers a diagonal lightning strike across tiles 0-4-8, with branches, electric arcs, sparks, corona discharges, bloom glow, chromatic aberration, and vignette.

Layout aligned to Figma design (392×852 Game Play frame). Auto-loop interval: 3.4 s.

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
├── index.html              — HTML shell (phone frame, notes sidebar)
├── config.json             — Startup tuning values
├── presets.json            — 9 preset variants (complete config snapshots)
├── vercel.json             — Vercel static deployment config
├── src/
│   ├── main.js             — PixiJS app (~1050 lines): setup, scene, lightning, combo
│   ├── dashboard.js        — Live tuning dashboard: sliders, color pickers, presets (add/delete/save), mutate, help tooltips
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

### Config (`config.json` + `presets.json`)

**`config.json`** — startup defaults loaded via `loadConfig()`:

| Section | Purpose |
|---------|---------|
| `LIGHTNING_CFG` | Bolt geometry, branches, wobble, arcs, corona, glow |
| `COMBO_TIMING` | Animation phase durations (sec) |
| `SPARKS_CFG` | Spark pool, burst, speed, gravity, h-accel, scale decay, spread/angle, color lerp |
| `POST_CFG` | Chromatic aberration, vignette, contrast, tile jitter |
| `ANIM` | Idle tile pulse |
| `palette` | All colors as hex strings (`"#4ff3f3"`), parsed to number at load |

**`presets.json`** — 9 lightning "personalities", each a full snapshot of all config sections. Click a preset button → deep-assigns all values into `window.__CONFIG` → dashboard UI syncs automatically.

**Layout constants** (`WIDTH`, `HEIGHT`, `TILE`, `GAP`, `BOARD_X`, `BOARD_Y`, `WIN_PATH`) and **asset paths** (`ASSET_SRC`) remain in `main.js` — they are structural, not tuning.

**Palette conversion:** JSON hex strings `"#4ff3f3"` ↔ runtime numbers `0x4ff3f3`. Save button handles the reverse conversion.

### App setup (main.js: ~70-110)

- `loadConfig()` fetches `config.json`, parses palette/color hex→number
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
│   ├── glowOuter  (BlurFilter)
│   ├── glowMid    (BlurFilter)
│   ├── glowInner  (BlurFilter)
│   └── glowHot    (BlurFilter)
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
- 4 glow layers with **time-based color cycling**: `tColor0 = (time × cycleCount × 1.5) % 1`. Color continuously shifts throughout the entire combo (not just during rise/impact). With `cycleCount: 2`, ~2 full color cycles visible over the hold phase.
- Wobble via `wobblePoints()` — sinusoidal per-point displacement
- Branches/subbranches with progress-window fade-in/fade-out
- Corona: 30 small zigzag spikes pulsing at 38 Hz

### Electric arcs (main.js: ~880-910)

- `spawnArc(a, b)` — pooled, up to 16 active
- Zigzag path between two bolt points, 5-6 segments, fast fade-out (0.04-0.14 s)

### Particle sparks (main.js: ~990-1050)

Replaced `ParticleContainer` with regular `Container<Sprite>` — enables per-frame scale and alpha updates:

| Feature | Detail |
|---------|--------|
| **Direction** | `sparkAngle: 0.785` rad (along bolt), spread via `spreadAngle: 1.4` rad |
| **Scale decay** | Shrink to 15-35% of original size with easing (`scaleDecayMin`/`Max`) |
| **Color lerp** | Color transition over lifetime with easing (`colorStart`/`End`) |
| **Horizontal accel** | Sideways drift (`horizontalAccel`) |
| **Alpha fade** | `1 - easeOutCubic(t)` |
| Container | `Container` with blendMode "add", up to 500 Sprites |

Burst: 80 sparks on impact. Stream: ~40/sec during hold.

### Combo controller (main.js: ~560-700)

5-phase cinematic timeline:

1. **anticipation** (0.064 s) — tiles prepare, lightning hidden
2. **strikeRise** (0.096 s) — bolt grows from start to end
3. **impact** (0.064 s) — chromatic aberration peak, spark burst, tile shake
4. **hold** (0.48 s) — steady lightning, arcs, corona, particle stream
5. **decay** (0.32 s) — fade-out

Post-processing during combo:
- `gradingFilter`: contrast ×1.15, saturation ×1.25
- `vignetteFilter`: edge darkening ×0.35
- `caFilter`: RGB split (chromatic aberration)
- Tile shake: strong oscillation (sin ×2.5, offset 2.8/2.0 px)

**Auto-loop:** triggers every **3.4 seconds** when idle.

### Utility functions

`lerp`, `lerpColor`, `clamp`, `easeOutCubic`, `easeOutQuint`, `cover`, `contain`, `mulberry32`, `pointOnPath`, `drawCat`, `drawGamepadCross/Dots`, `iconButton`, `tag`, `label`, `deepAssign`, etc.

---

## Tuning Dashboard (`src/dashboard.js`)

Always-visible panel (top-right, 280px, scrollable). **Sticky header** with Save button and 9 preset buttons. 11 collapsible sections:

| Section | Parameters |
|---------|-----------|
| Lightning Geometry | Jitter, vertical multiplier, fractal depth, segments |
| Branches | Count, alpha, width, angles, length, sub-branch params |
| Wobble | Base & impact frequency/amplitude |
| Electric Arcs | Pool size, spawn rate, segments, jitter, lifetime |
| Corona Discharge | Count, length, alpha, pulse frequency |
| Glow Layers | Blur strengths, quality, color cycle count, **Outer/Mid/Inner/Core colors** |
| Combo Timing | All 5 phase durations + tile delay |
| Particle Sparks | Pool, burst, stream, speed, gravity, h-accel, spread, angle, scale decay, color lerp |
| Post-Processing | CA, vignette, contrast, saturation, tile jitter |
| Idle Animation | Glow pulse & scale oscillation |

**Save button:** Serializes all `window.__CONFIG` values (colors → hex strings), downloads as `config.json`.

**Save presets button:** Downloads the current presets array as `presets.json`.

**Preset management:** 9 built-in buttons + `+` button to save current config as a new `"Custom N"` preset. Hovering any preset reveals a `×` to delete it (with confirmation). All preset mutations update the in-memory array and re-render the UI immediately. Built on `serializeConfig()`, `downloadJSON()`, and `renderPresets()`.

**Help tooltips:** Each parameter row has a small `?` icon. Hovering it shows a Russian-language description of what the parameter controls. Descriptions stored in the `HELP_TEXT` map (~74 entries).

**🔄 Mutate:** Random perturbation tool in the sticky header. Two sliders:
- **Mutations** (1–100, default 10) — how many numeric parameters to change per click
- **Strength** (0.05–2.0, default 0.4) — max deviation multiplier

Algorithm: `collectNumericPaths()` recursively walks `window.__CONFIG` (excluding `palette`, `colorStart`/`colorEnd`, and arrays like `angleRange`), collecting numeric leaf paths. Each click picks N random paths and applies multiplicative jitter: `value × (1 ± random × strength)`. Integers are rounded, floats truncated to 3 decimal places. All values clamped to each slider's original `[min, max]` range from CONTROLS. **Bound-stuck prevention:** symmetric recovery at both extremes — when near min (\(\le\) min + 2% of range) or near max (\(\ge\) max \(\times\) 0.98), an additive jump proportional to `range × strength` pushes the value away from the edge. Result synced via `syncDashboard()`.

---

## Presets (`presets.json`)

9 lightning "personalities" — each a full config snapshot:

| # | Name | Palette | Character |
|---|------|---------|-----------|
| 1 | **Default** | Cyan/Violet/Pink | Balanced, the reference look |
| 2 | **Wild Arc** | Cyan/Violet/Pink | Chaotic branches, dense arcs, high jitter |
| 3 | **Photon Burst** | White | Supernova flash, blinding bloom, minimal branches |
| 4 | **Spark Storm** | Neon Cyan/Magenta | Firework vortex — 200-spark burst, zero gravity, 360° spread |
| 5 | **Molten Core** | Orange/Red | Volcanic magma, heavy gravity sparks, slow rolling hold |
| 6 | **Pink Storm** | Pink/Magenta | Pink-dominant, dense sparks, bright corona |
| 7 | **Cyber Grid** | Cyan/Blue | Sharp cyan arcs, fast corona, desaturated post |
| 8 | **Void Surge** | Black/Violet | Abyss palette, piercing white core, eerie slow build |
| 9 | **Zeus Fury** | Gold/Amber | Divine thunderbolt — thick branches, massive bloom, slow power build |

Presets are applied via `deepAssign()` which recursively merges nested objects (branches, wobble, arcs, corona, glow, idle). After application, `syncDashboard()` updates all UI inputs to reflect the new values.

---

## Known issues & notes

1. **WebGL2 fallback**: on systems with `AllowWebgl2:false`, custom GLSL filters (CA + vignette) are wrapped in try/catch. Falls back to `ColorMatrixFilter` only.
2. **`autoDensity: false`** — CSS sizing is manual via `resizeCanvas()`. Do NOT set `autoDensity: true` or `resizeTo`.
3. **`emitter.json`** — reference only. Effects (scale decay, color lerp, horizontal accel) were ported to the Sprite-based spark system.
4. **`ParticleContainer` limitations** — v8.18.1 doesn't properly initialize dynamic `scale`/`alpha` buffers at `addParticle`. Replaced with `Container<Sprite>` for spark rendering.
5. **No tests** — Playwright is in `package.json` devDeps but no test files exist.
6. **Config persistence** — edit `config.json` for defaults, use dashboard → Save button to export current state.
7. **Preset colors** — presets with non-standard palettes (Molten Core orange, Zeus gold) change UI colors when applied. Re-select Default/Spark Storm to restore.
8. **Screen shake removed** — `shakeMaxAmp` and `shakeFreq` have been removed from config, presets, dashboard, and rendering code. Post-processing now focuses on CA, vignette, and color grading only.
