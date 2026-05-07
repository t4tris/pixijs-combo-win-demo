# PixiJS Combo Win Demo

Mobile-screen prototype of a lottery/slot "combo win" animation powered by PixiJS v8.

A 3×3 prize grid is displayed inside a phone frame. Clicking **Купить билет** (Buy) or **Auto** triggers a diagonal lightning strike across tiles 0-4-8, with branches, electric arcs, sparks, corona discharges, bloom glow, chromatic aberration, and vignette.

## Quick Start

```bash
npm run serve
# or
npx serve .
# or
python -m http.server 4173
```

Open `http://localhost:4173` (or the port printed by your server).

## Project Structure

```
Slot/
├── index.html              # HTML shell (phone frame + notes + dashboard)
├── src/
│   ├── main.js             # PixiJS app (~1300 lines): config, scene, lightning, combo
│   ├── styles.css          # Page layout, phone frame, dashboard, responsive breakpoints
│   └── dashboard.js        # Live tuning dashboard (sliders + color pickers)
├── public/assets/
│   ├── backgrounds/        # Background images
│   ├── sprites/            # Prize icons (cat, crane, fan, jackpot, ramen, score)
│   └── ui/                 # Buttons & icons (Auto, Buy, Back, Burger, Balance)
└── handoff.md              # Detailed architecture reference
```

## Tuning Dashboard

Click the **⚙** button in the top-right corner to open a live tuning panel with 100+ sliders and color pickers across 11 sections:

| Section | Parameters |
|---------|-----------|
| Lightning Geometry | Jitter, vertical multiplier, fractal depth, segment count |
| Branches | Count, alpha, width, angles, length range |
| Wobble | Base & impact frequency/amplitude |
| Electric Arcs | Pool size, spawn rate, segments, jitter |
| Corona Discharge | Count, length, alpha, pulse frequency |
| Glow Layers | Blur strengths, quality, color cycle count |
| Combo Timing | All 5 animation phase durations |
| Particle Sparks | Pool size, burst count, speed, gravity, size |
| Post-Processing | Chromatic aberration, shake, vignette, contrast, tile jitter |
| Idle Animation | Glow pulse & scale oscillation |
| Palette | All 12 colors (hex pickers) |

Changes apply instantly — every value is read from the config on each render frame.

## Animation Phases

1. **anticipation** — tiles prepare, lightning hidden
2. **strikeRise** — bolt grows from start to end
3. **impact** — shake peak, chromatic aberration, spark burst
4. **hold** — steady lightning, arcs, corona, particle stream
5. **decay** — fade-out, shake relaxes

## Tech Stack

- [PixiJS v8.18.1](https://pixijs.com/) (CDN, no bundler)
- Vanilla JavaScript (ES modules)
- Custom GLSL shaders (chromatic aberration + vignette)
- WebGL rendering with additive blend layers

## Notes

- `autoDensity: false` — CSS sizing is manual via `resizeCanvas()`. Do NOT enable `autoDensity` or `resizeTo`.
- Falls back to WebGL1 gracefully (custom GLSL filters are wrapped in try/catch).
- No build step — just serve static files.
