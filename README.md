# PixiJS Combo Win Demo

Mobile-screen prototype of a lottery/slot "combo win" animation powered by PixiJS v8. Layout aligned to Figma design (392×852).

A 3×3 prize grid is displayed inside a phone frame. Clicking **Купить билет** (Buy) or **Auto** triggers a diagonal lightning strike across tiles 0-4-8, with branches, electric arcs, sparks, corona discharges, bloom glow, chromatic aberration, and vignette.

## Quick Start

```bash
npm run serve
# or
npx serve .
# or
python -m http.server 4173
```

Open `http://localhost:4173`.

## Project Structure

```
Slot/
├── index.html              # HTML shell (phone frame + notes)
├── config.json             # Startup tuning defaults
├── presets.json            # 9 lightning preset variants
├── vercel.json             # Vercel static deployment
├── src/
│   ├── main.js             # PixiJS app (~1050 lines): setup, scene, lightning, combo
│   ├── dashboard.js        # Live tuning panel: sliders, colors, presets, Mutate, help tooltips
│   └── styles.css          # Page layout, phone frame, dashboard
├── public/assets/
│   ├── backgrounds/        # bg 1.png, game_board_bg.png
│   ├── sprites/            # Prize icons (cat, crane, fan, jackpot, ramen, score)
│   └── ui/                 # Buttons & icons (Auto, Buy, Back, Burger, Balance)
├── handoff.md              # Detailed architecture reference
└── emitter.json            # Reference (effects ported to spark system)
```

## Config (`config.json` + `presets.json`)

All tuning values live in JSON files, loaded at startup. Colors stored as hex strings (`"#4ff3f3"`).

**Workflow:**
1. Edit `config.json` → restart → new defaults
2. Tune live via dashboard sliders/color pickers — every parameter has a `?` tooltip
3. Click a **preset** → instantly switches to a pre-configured lightning style
4. Click **+** → save current config as a new preset (auto-named `"Custom N"`)
5. Hover a preset → click `×` to delete it
6. Click **💾 Save config.json** → downloads current state
7. Click **💾 Save presets.json** → downloads the full presets array

## 🔄 Mutate

Random perturbation tool in the sticky header. Two sliders control intensity:

| Control | Range | Default | Meaning |
|---------|-------|---------|---------|
| **Mutations** | 1–100 | 10 | How many parameters to change per click |
| **Strength** | 0.05–2.0 | 0.4 | Max deviation multiplier |

Each click picks random numeric parameters from the config and applies multiplicative jitter (`value × (1 ± random × strength)`). Values are clamped to slider ranges. Bound-stuck prevention pushes values away from extremes. Palette and color values are excluded.

## Presets

9 lightning "personalities" — one click to completely change the aesthetic:

| Preset | Palette | Character |
|--------|---------|-----------|
| **Default** | Cyan/Violet/Pink | Balanced reference look |
| **Wild Arc** | Cyan/Violet/Pink | Chaotic branches, dense electric arcs |
| **Photon Burst** | White | Supernova flash, blinding bloom |
| **Spark Storm** | Neon Cyan/Magenta | Firework vortex — 360° spark explosion |
| **Molten Core** | Orange/Red | Volcanic magma, heavy gravity sparks |
| **Pink Storm** | Pink/Magenta | Pink-dominant, dense spark rain |
| **Cyber Grid** | Cyan/Blue | Sharp cyan arcs, sci-fi aesthetic |
| **Void Surge** | Black/Violet | Dark abyss, piercing white core |
| **Zeus Fury** | Gold/Amber | Divine thunderbolt, massive bloom |

## Tuning Dashboard

Always-visible panel (top-right, 280px). **Sticky header** with Save buttons, 9 preset buttons, `+` to add current config as preset, `×` on hover to delete, and 🔄 Mutate controls. 11 collapsible sections, each parameter with a `?` tooltip describing its effect.

| Section | Key parameters |
|---------|---------------|
| Lightning Geometry | Jitter, vertical multiplier, fractal depth, segments |
| Branches | Count, alpha, width, angles, sub-branch params |
| Wobble | Base & impact frequency/amplitude |
| Electric Arcs | Pool size, spawn rate, segments, lifetime |
| Corona Discharge | Count, length, alpha, pulse frequency |
| Glow Layers | Blur strengths, quality, cycle count, glow colors |
| Combo Timing | All 5 animation phase durations |
| Particle Sparks | Pool, burst, stream, speed, gravity, spread, angle, scale decay, color lerp |
| Post-Processing | CA, vignette, contrast, saturation, tile jitter |
| Idle Animation | Glow pulse & scale oscillation |

Changes apply instantly — every value is read from `window.__CONFIG` on each render frame. Preset changes also sync the dashboard UI to match.

## Spark Effects

Ported from `emitter.json`:

- **Direction** — sparks fly along the bolt (45°), configurable via `sparkAngle` + `spreadAngle` (up to 360°)
- **Scale decay** — sparks shrink to 15-35% of original size over lifetime
- **Color lerp** — cyan → pink (or custom) with easing over lifetime
- **Horizontal scatter** — sideways drift for organic chaos
- **Zero gravity mode** — sparks float in all directions (Spark Storm preset)

## Glow Color Cycling

Time-based color cycling runs continuously through all animation phases:
`tColor0 = (elapsed × cycleCount × 1.5) % 1`

With `cycleCount: 2`, ~2 full color transitions visible over the hold phase. Outer/Mid/Inner/Core glow colors independently configurable.

## Animation Phases

1. **anticipation** (0.064 s) — tiles prepare, lightning hidden
2. **strikeRise** (0.096 s) — bolt grows from start to end
3. **impact** (0.064 s) — chromatic aberration peak, spark burst, tile shake
4. **hold** (0.48 s) — steady lightning, arcs, corona, particle stream, color cycling
5. **decay** (0.32 s) — fade-out

Auto-loop triggers every **3.4 s** when idle.

## Tech Stack

- [PixiJS v8.18.1](https://pixijs.com/) (CDN, no bundler)
- Vanilla JavaScript (ES modules)
- Custom GLSL shaders (chromatic aberration + vignette)
- WebGL rendering with additive blend layers
- Deployed on [Vercel](https://vercel.com) (static, `vercel.json`)

## Notes

- `autoDensity: false` — CSS sizing is manual via `resizeCanvas()`. Do NOT enable `autoDensity` or `resizeTo`.
- Falls back to WebGL1 gracefully (custom GLSL filters wrapped in try/catch).
- `ParticleContainer` replaced with `Container<Sprite>` — v8.18.1 doesn't properly init dynamic `scale`/`alpha` buffers.
- `emitter.json` is reference-only — its effects (scale decay, color lerp, h-accel) were ported to the Sprite system.
- No build step — just serve static files.
