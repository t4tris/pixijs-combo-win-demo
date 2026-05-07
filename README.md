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
├── index.html              # HTML shell (phone frame + notes + dashboard)
├── config.json             # ALL tuning values — edit for defaults, Save button exports
├── vercel.json             # Vercel static deployment
├── src/
│   ├── main.js             # PixiJS app (~1070 lines): setup, scene, lightning, combo
│   ├── dashboard.js        # Live tuning panel: sliders, color pickers, Save button
│   └── styles.css          # Page layout, phone frame, dashboard
├── public/assets/
│   ├── backgrounds/        # bg 1.png, game_board_bg.png
│   ├── sprites/            # Prize icons (cat, crane, fan, jackpot, ramen, score)
│   └── ui/                 # Buttons & icons (Auto, Buy, Back, Burger, Balance)
├── handoff.md              # Detailed architecture reference
└── emitter.json            # Reference (effects ported to spark system)
```

## Config (`config.json`)

All tuning values live in a single JSON file, loaded at startup. Palette colors stored as hex strings (`"#4ff3f3"`).

**Workflow:**
1. Edit `config.json` → restart → new defaults
2. Tune live via dashboard sliders/color pickers
3. Click **💾 Save config.json** → downloads current state
4. Replace root `config.json` with downloaded file → settings persisted

## Tuning Dashboard

Always-visible panel in the top-right corner (scrollable, 12 collapsible sections):

| Section | Key parameters |
|---------|---------------|
| Lightning Geometry | Jitter amp, vertical multiplier, fractal depth |
| Branches | Count, alpha, width, angles, sub-branch params |
| Wobble | Base & impact frequency/amplitude |
| Electric Arcs | Pool size, spawn rate, segments, lifetime |
| Corona Discharge | Count, length, alpha, pulse frequency |
| Glow Layers | Blur strengths, quality, color cycle count |
| Combo Timing | All 5 animation phase durations |
| Particle Sparks | Pool, burst, stream, speed, h-accel, scale decay, color lerp |
| Post-Processing | CA, shake, vignette, contrast, saturation, tile jitter |
| Idle Animation | Glow pulse & scale oscillation |
| Palette | 12 colors (hex pickers) |

Changes apply instantly — every value is read from `window.__CONFIG` on each render frame.

## Spark Effects

Ported from `emitter.json`:

- **Scale decay** — sparks shrink to 15-35% of original size over lifetime
- **Color lerp** — cyan (#4ff3f3) → pink (#ff39d4) with easing
- **Horizontal scatter** — sideways drift for organic chaos
- **Alpha fade** — easeOutCubic opacity falloff

## Animation Phases

1. **anticipation** (0.064 s) — tiles prepare, lightning hidden
2. **strikeRise** (0.096 s) — bolt grows from start to end
3. **impact** (0.064 s) — chromatic aberration peak, spark burst, tile shake
4. **hold** (0.48 s) — steady lightning, arcs, corona, particle stream
5. **decay** (0.32 s) — fade-out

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
- Screen shake disabled (`shakeMaxAmp: 0`) — enable via dashboard or `config.json`.
- No build step — just serve static files.
