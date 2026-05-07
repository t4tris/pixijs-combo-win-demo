import {
  Application,
  Assets,
  BlurFilter,
  ColorMatrixFilter,
  Container,
  Filter,
  GlProgram,
  Graphics,
  Particle,
  ParticleContainer,
  Rectangle,
  RenderTexture,
  Sprite,
  Text,
  TextStyle,
  Texture,
  UniformGroup,
} from "https://cdn.jsdelivr.net/npm/pixi.js@8.18.1/dist/pixi.mjs";

// ═══════════════════════════════════════════════════════════════
// TUNING — all adjustable values live here.
// Edit these to change layout, timing, visuals, colors.
// ═══════════════════════════════════════════════════════════════

// ── DOM anchor ──────────────────────────────────────────
const root = document.querySelector("#pixi-root");

// ── Layout ──────────────────────────────────────────────
const WIDTH = 392;                // canvas internal width (px)
const HEIGHT = 852;               // canvas internal height (px)
const TILE = 115;                 // grid tile size (px)
const GAP = 4;                    // gap between tiles (px)
const BOARD_X = 20;               // board left offset inside canvas
const BOARD_Y = 306;              // board top offset inside canvas
const WIN_PATH = [0, 4, 8];       // indices of winning tiles (top-left → bottom-right)

// ── Asset paths ─────────────────────────────────────────
const ASSET_SRC = {
  bgMain: "./public/assets/backgrounds/bg  1.png",
  bgBoard: "./public/assets/backgrounds/game_board_bg.png",
  prizeCatBright: "./public/assets/sprites/Prize_cat_bright.png",
  prizeCraneDim: "./public/assets/sprites/Prize_crane_dim.png",
  prizeEmpty: "./public/assets/sprites/Prize_empty.png",
  prizeFanDim: "./public/assets/sprites/Prize_fan_dim.png",
  prizeJackpotDim: "./public/assets/sprites/Prize_jackpot_dim.png",
  prizeRamenDim: "./public/assets/sprites/Prize_ramen_dim.png",
  prizeScore: "./public/assets/sprites/Prize_score.png",
  uiBack: "./public/assets/ui/Back-icon.png",
  uiBurger: "./public/assets/ui/Burger-icon.png",
  uiAuto: "./public/assets/ui/Button - Auto mode.png",
  uiBuy: "./public/assets/ui/Button - Buy.png",
  uiBalance: "./public/assets/ui/Label - Balance.png",
};

// ── Lightning geometry ──────────────────────────────────
// Controls how the main bolt and its branches are generated.
const LIGHTNING_CFG = {
  mainSegments: 28,               // base segment count for the main bolt
  subdivisionDepth: 2,            // fractal recursion depth (higher = more jagged)
  jitterAmplitude: 22,            // max random offset per point (px) — controls roughness
  verticalJitterMult: 1.5,        // amplifies vertical deviation relative to horizontal (1 = even, >1 = taller zigzags)
  noiseScale: 0.7,                // organic-noise blend factor (0 = pure random, 1 = pure sine)

  branches: {
    count: 8,                     // primary branches spawned per strike
    startProgress: 0.25,          // when branches start appearing (0..1 along strike)
    endProgress: 0.8,             // when branches fade out (0..1)
    angleRange: [-70, 70],        // angle range from main-bolt direction (degrees)
    lengthMin: 0.15,              // shortest branch (fraction of diagonal width)
    lengthMax: 0.45,              // longest branch
    subBranchChance: 0.25,        // probability a branch spawns a sub-branch (0..1)
    subBranchLength: 0.3,         // sub-branch length relative to parent
    renderAlpha: 0.85,            // stroke alpha of primary branches
    renderWidth: 3.5,             // stroke width of primary branches (px)
    subRenderAlpha: 0.6,          // stroke alpha of sub-branches
    subRenderWidth: 2,            // stroke width of sub-branches (px)
  },

  wobble: {
    baseHz: 12,                   // per-frame wobble frequency during hold (Hz)
    impactHz: 22,                 // extra wobble frequency during impact
    baseAmp: 2.8,                 // wobble amplitude during hold (px)
    impactAmp: 7,                 // extra wobble during impact (px)
  },

  arcs: {
    maxActive: 16,                // max concurrent electric arcs
    spawnPerFrame: 4,             // arcs spawned per 60fps-tick during hold
    segments: 5,                  // zig-zag segments per arc
    jitter: 10,                   // random offset per arc segment (px)
    lifeMin: 0.04,                // shortest arc lifetime (sec)
    lifeMax: 0.14,                // longest arc lifetime (sec)
    widthMin: 1.5,                // thinnest arc stroke (px)
    widthMax: 4,                  // thickest arc stroke (px)
  },

  corona: {
    count: 30,                    // number of corona discharges along the bolt
    length: 12,                   // corona spike length (px)
    segments: 4,                  // line segments per corona spike
    alphaMin: 0.08,               // dimmest corona alpha
    alphaMax: 0.35,               // brightest corona alpha (when pulsing)
    freqHz: 38,                   // corona pulse frequency (Hz)
  },

  glow: {
    outerStrength: 14,            // outer-glow BlurFilter strength
    outerQuality: 4,              // outer-glow filter quality (1-4, higher = smoother/slower)
    midStrength: 7,               // mid-glow BlurFilter strength
    midQuality: 4,
    innerStrength: 3,             // inner glow
    innerQuality: 3,
    hotStrength: 1.5,             // hot-core glow (tight blur)
    hotQuality: 2,
    cycleCount: 2,                // number of color cycles (cyan→pink→cyan…) during bolt lifetime
  },
};

// ── Combo animation timing (seconds) ────────────────────
const COMBO_TIMING = {
  anticipation: 0.064,            // delay before lightning appears
  strikeRise: 0.096,              // bolt growth from 0 to full length
  impact: 0.064,                  // peak impact (shake + sparks burst)
  hold: 0.48,                     // steady lightning hold
  decay: 0.32,                    // fade-out duration
  tileDelay: 0.04,                // stagger delay per tile on the win path
};

// ── Particle sparks ─────────────────────────────────────
const SPARKS_CFG = {
  maxParticles: 500,              // pool size (ParticleContainer cap)
  burstCount: 80,                 // sparks spawned on impact (once)
  streamRate: 40,                 // sparks spawned per second during hold
  lifeMin: 0.2,                   // shortest spark life (sec)
  lifeMax: 0.6,                   // longest spark life (sec)
  speedMin: 40,                   // slowest spark speed (px/sec)
  speedMax: 180,                  // fastest spark speed (px/sec)
  gravity: 50,                    // downward acceleration (px/sec²)
  spreadAngle: 1.4,              // random angle spread around bolt direction (rad)
  sizeMin: 2,                     // smallest spark (px diameter)
  sizeMax: 7,                     // largest spark (px diameter)
};

// ── Cinematic post-processing ───────────────────────────
const POST_CFG = {
  caMaxIntensity: 8,              // chromatic-aberration RGB split on impact (1 ≈ 1.5 px, 8 ≈ 6 px)
  shakeMaxAmp: 0,                 // screen-shake amplitude on impact (px)
  shakeFreq: 30,                  // screen-shake frequency (Hz)
  vignetteIntensity: 0.35,        // vignette darkening during combo (0 = none, 1 = fully dark corners)
  gradingContrast: 1.15,          // contrast boost during combo (1.0 = no change)
  gradingSaturate: 1.25,          // saturation boost during combo (1.0 = no change)
  tileShakeSinAmp: 2.5,           // tile-oscillation sin-amplitude during impact
  tileShakeOffsetX: 2.8,          // horizontal tile-shake multiplier (px)
  tileShakeOffsetY: 2.0,          // vertical tile-shake multiplier (px)
};

// ── Idle animation ──────────────────────────────────────
const ANIM = {
  idle: {
    glowBase: 0.42,               // base alpha of idle tile glow
    glowAmp: 0.26,                // idle glow pulse amplitude
    scaleAmp: 0.03,               // idle scale pulse amplitude
    speed: 2.2,                   // idle pulse frequency (Hz)
  },
};

// ── Color palette (0xRRGGBB hex) ────────────────────────
const palette = {
  bg: 0x1f142a,                   // main background
  chrome: 0x1c243b,               // header / status bar
  chromeSoft: 0x26304e,           // header accent
  cyan: 0x4ff3f3,                 // primary accent — outer glow, branches
  violet: 0xb82cff,               // secondary accent — mid glow
  pink: 0xff39d4,                 // hot accent — inner glow, hot core
  blue: 0x002bff,                 // price-tag fill
  darkButton: 0x282828,           // icon-button fill
  black: 0x101014,                // near-black
  white: 0xffffff,                // pure white — lightning core
  dim: 0x6e6078,                  // muted / disabled
  red: 0xd20000,                  // special price tag
};

// ── Text styles ─────────────────────────────────────────
const text = {
  ui: new TextStyle({ fontFamily: "Roboto", fontSize: 16, fontWeight: "700", fill: "#171717" }),
  button: new TextStyle({ fontFamily: "Roboto", fontSize: 20, fontWeight: "700", fill: "#171717" }),
  small: new TextStyle({ fontFamily: "Roboto", fontSize: 14, fontWeight: "700", fill: "#ffffff" }),
  status: new TextStyle({ fontFamily: "Roboto", fontSize: 17, fontWeight: "700", fill: "#ffffff" }),
  logo: new TextStyle({ fontFamily: "Roboto", fontSize: 21, fontWeight: "900", fill: "#4d5a83", fontStyle: "italic" }),
};

// ── Auto-loop ───────────────────────────────────────────
const AUTO_LOOP_INTERVAL = 6.8;     // seconds between auto-replays

const app = new Application();
await app.init({
  width: WIDTH,
  height: HEIGHT,
  background: palette.bg,
  antialias: true,
  resolution: Math.min(window.devicePixelRatio || 1, 2),
  autoDensity: false,
});

root.appendChild(app.canvas);

console.log("[INIT] canvas:", {
  cssW: app.canvas.style.width,
  cssH: app.canvas.style.height,
  attrW: app.canvas.width,
  attrH: app.canvas.height,
  screenW: app.screen.width,
  screenH: app.screen.height,
  rendererW: app.renderer.width,
  rendererH: app.renderer.height,
  dpr: window.devicePixelRatio,
  rootRect: root.getBoundingClientRect(),
});

const TEX = await loadTextures();

let elapsed = 0;
let comboTime = 999;
let isComboPlaying = false;
let autoLoopTimer = 0;
let lightningSeed = 1;
let lightningShape = null;
let strikeRaw = 0;
let strikeProgress = 0;
let holdActive = false;
let fadeValue = 1;

const tiles = [];

let scene = null;
let lightningRoot = null;
let bloomLayer = null;
let glowOuter = null;
let glowMid = null;
let glowInner = null;
let glowHot = null;
let coreLayer = null;
let lightningCore = null;
let branchesLayer = null;
let arcsLayer = null;
let coronaGfx = null;
let sparkContainer = null;
let sparkTexture = null;

let bloomRT = null;
let bloomSprite = null;
let bloomFilter = null;

let caFilter = null;
let vignetteFilter = null;
let gradingFilter = null;
let origSceneX = 0;
let origSceneY = 0;

const arcPool = [];
const activeArcs = [];
const sparks = [];
let sparksPool = [];

// ───── GLSL Shaders (must be before buildScene) ─────

const caVertex = `
  precision highp float;
  in vec2 aPosition;
  out vec2 vTextureCoord;
  uniform vec4 uInputSize;
  uniform vec4 uOutputFrame;
  uniform vec4 uOutputTexture;
  vec4 filterVertexPosition(void) {
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0 * uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;
    return vec4(position, 0.0, 1.0);
  }
  vec2 filterTextureCoord(void) {
    return aPosition * (uOutputFrame.zw * uInputSize.zw);
  }
  void main(void) {
    gl_Position = filterVertexPosition();
    vTextureCoord = filterTextureCoord();
  }
`;

const caFragment = `
  precision highp float;
  in vec2 vTextureCoord;
  uniform sampler2D uTexture;
  uniform vec4 uInputSize;
  uniform float uIntensity;
  uniform float uTime;
  void main(void) {
    vec2 center = vec2(0.5);
    vec2 dir = normalize(vTextureCoord - center);
    float dist = distance(vTextureCoord, center);
    float amount = uIntensity * 0.002 * (0.3 + dist * 0.7);
    vec2 rOff = dir * amount;
    vec2 bOff = dir * -amount;
    float r = texture2D(uTexture, vTextureCoord + rOff).r;
    float g = texture2D(uTexture, vTextureCoord).g;
    float b = texture2D(uTexture, vTextureCoord + bOff).b;
    vec4 col = texture2D(uTexture, vTextureCoord);
    gl_FragColor = vec4(r, g, b, col.a);
  }
`;

const vignetteFragment = `
  precision highp float;
  in vec2 vTextureCoord;
  uniform sampler2D uTexture;
  uniform float uIntensity;
  void main(void) {
    vec4 col = texture2D(uTexture, vTextureCoord);
    float dist = distance(vTextureCoord, vec2(0.5)) * 1.6;
    float vig = 1.0 - dist * uIntensity;
    vig = clamp(vig, 0.0, 1.0);
    gl_FragColor = vec4(col.rgb * vig, col.a);
  }
`;

buildScene();
resizeCanvas();
window.addEventListener("resize", resizeCanvas);
app.ticker.add(tick);

async function loadTextures() {
  Object.entries(ASSET_SRC).forEach(([alias, src]) => {
    Assets.add({ alias, src: encodeURI(src) });
  });
  await Assets.load(Object.keys(ASSET_SRC));
  return Object.fromEntries(Object.keys(ASSET_SRC).map((alias) => [alias, Assets.get(alias)]));
}

function buildScene() {
  scene = new Container();
  scene.sortableChildren = true;
  app.stage.addChild(scene);
  origSceneX = scene.x;
  origSceneY = scene.y;

  drawBackdrop();
  drawStatusBar();
  drawSystemHeader();
  drawNavBar();
  drawHeroPrize();
  drawBoard();
  drawButtons();
  drawHomeIndicator();
  createLightningLayers();
  console.log("[SCENE] built, scene.children:", scene.children.length, "scene.x:", scene.x, "scene.y:", scene.y);
}

function drawBackdrop() {
  const bgSprite = new Sprite(TEX.bgMain);
  bgSprite.anchor.set(0.5);
  bgSprite.position.set(WIDTH / 2, HEIGHT / 2);
  cover(bgSprite, WIDTH, HEIGHT);
  scene.addChild(bgSprite);

  const tint = new Graphics();
  tint.roundRect(0, 0, WIDTH, HEIGHT, 44).fill({ color: palette.bg, alpha: 0.18 });
  tint.rect(0, 106, WIDTH, 746).fill({ color: 0x231036, alpha: 0.46 });
  scene.addChild(tint);

  const skyline = new Graphics();
  for (let i = 0; i < 24; i += 1) {
    const x = i * 19 - 30;
    const h = 80 + Math.sin(i * 1.7) * 42;
    skyline.rect(x, 132 + (i % 3) * 16, 13, h).fill({ color: i % 4 === 0 ? 0x37e4ff : 0x6f2cff, alpha: 0.2 });
  }
  skyline.filters = [new BlurFilter({ strength: 8 })];
  scene.addChild(skyline);

  const rain = new Graphics();
  for (let i = 0; i < 42; i += 1) {
    const x = (i * 47) % WIDTH;
    const y = 120 + ((i * 73) % 610);
    rain.moveTo(x, y).lineTo(x - 24, y + 70).stroke({ color: i % 2 ? palette.cyan : palette.pink, width: 3, alpha: 0.13 });
  }
  rain.filters = [new BlurFilter({ strength: 2 })];
  scene.addChild(rain);
}

function drawStatusBar() {
  const bar = new Graphics();
  bar.roundRect(0, 0, WIDTH, 50, 0).fill(palette.chrome);
  scene.addChild(bar);

  scene.addChild(label("9:41", 55, 24, text.status));
  const levels = new Graphics();
  levels.rect(280, 31, 4, 7).fill(palette.white);
  levels.rect(286, 27, 4, 11).fill(palette.white);
  levels.rect(292, 23, 4, 15).fill(palette.white);
  levels.moveTo(300, 31);
  levels.arc(309, 34, 11, Math.PI * 1.2, Math.PI * 1.8).stroke({ color: palette.white, width: 3 });
  levels.roundRect(333, 27, 26, 13, 5).stroke({ color: palette.white, width: 2 });
  levels.roundRect(336, 30, 17, 7, 3).fill(palette.white);
  scene.addChild(levels);
}

function drawSystemHeader() {
  const header = new Graphics();
  header.rect(0, 50, WIDTH, 56).fill(palette.chrome);
  header.roundRect(239, 62, 95, 32, 8).fill(palette.chromeSoft);
  header.roundRect(344, 62, 40, 32, 8).fill(palette.chromeSoft);
  scene.addChild(header);
  scene.addChild(label("LOTTO", 31, 76, text.logo));
  scene.addChild(label("23 382 $", 259, 79, new TextStyle({ fontFamily: "Roboto", fontSize: 14, fill: "#3d4b76" })));
  drawUserIcon(364, 78);
}

function drawNavBar() {
  const back = iconButton(8, 114, 40, 40);
  const menu = iconButton(344, 114, 40, 40);
  scene.addChild(back, menu);
  const backIcon = new Sprite(TEX.uiBack);
  backIcon.anchor.set(0.5);
  backIcon.position.set(28, 134);
  contain(backIcon, 26, 26);
  scene.addChild(backIcon);

  const menuIcon = new Sprite(TEX.uiBurger);
  menuIcon.anchor.set(0.5);
  menuIcon.position.set(364, 134);
  contain(menuIcon, 26, 26);
  scene.addChild(menuIcon);

  const balance = new Sprite(TEX.uiBalance);
  balance.position.set(133, 118);
  contain(balance, 126, 32);
  scene.addChild(balance);
}

function drawHeroPrize() {
  const c = new Container();
  c.position.set(196, 219);
  const glow = new Graphics();
  glow.roundRect(-55, -55, 110, 110, 8).stroke({ color: palette.cyan, width: 4, alpha: 0.8 }).fill({ color: 0x12091b, alpha: 0.82 });
  glow.filters = [new BlurFilter({ strength: 1.2 })];
  c.addChild(glow);
  drawCat(c, 0, -4, 0.62, true);
  const price = tag("20$", -16, 20, palette.blue);
  c.addChild(price);
  scene.addChild(c);
}

function drawBoard() {
  const boardBg = new Graphics();
  boardBg.roundRect(8, 274, 376, 418, 32).fill({ color: 0x292838, alpha: 0.9 });
  boardBg.stroke({ color: 0x433850, width: 1, alpha: 0.55 });
  scene.addChild(boardBg);

  const boardTexture = new Sprite(TEX.bgBoard);
  boardTexture.position.set(8, 274);
  contain(boardTexture, 376, 418);
  boardTexture.alpha = 0.85;
  scene.addChild(boardTexture);

  for (let i = 0; i < 9; i += 1) {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const x = BOARD_X + col * (TILE + GAP);
    const y = BOARD_Y + row * (TILE + GAP);
    const win = WIN_PATH.includes(i);
    const tile = createTile(i, x, y, win);
    tiles.push(tile);
    scene.addChild(tile.container);
  }
}

function createTile(index, x, y, win) {
  const container = new Container();
  container.position.set(x, y);
  container.eventMode = "none";
  const base = new Graphics();
  base.roundRect(0, 0, TILE, TILE, 8).fill(0x1c1929).stroke({ color: 0x553f68, width: 2, alpha: 0.7 });
  base.roundRect(9, 10, 97, 90, 8).stroke({ color: win ? palette.cyan : 0x4f2f83, width: 3, alpha: win ? 0.9 : 0.48 });
  base.roundRect(15, 16, 85, 78, 7).fill({ color: win ? 0x19061e : 0x232031, alpha: 0.95 });
  container.addChild(base);

  const glow = new Graphics();
  glow.roundRect(6, 8, 103, 96, 10).stroke({ color: palette.pink, width: 4, alpha: win ? 0.8 : 0.18 });
  glow.filters = [new BlurFilter({ strength: 4 })];
  container.addChild(glow);

  const prizeLayer = new Container();
  prizeLayer.position.set(57.5, 54);
  if (win) {
    prizeLayer.addChild(createPrizeSprite("prizeCatBright", 0, -2, 84, 74, { glow: true }));
  } else {
    const dimAliases = ["prizeCraneDim", "prizeFanDim", "prizeJackpotDim", "prizeRamenDim", "prizeEmpty", "prizeScore"];
    prizeLayer.addChild(createPrizeSprite(dimAliases[index % dimAliases.length], 0, -2, 84, 74, { dim: true }));
  }
  container.addChild(prizeLayer);

  const values = ["20$", "1 000$", "0.5$", "10$", "20$", "100$", "0.5$", "10$", "20$"];
  const colors = index === 1 ? palette.red : palette.blue;
  const value = tag(values[index], values[index].length > 4 ? 27 : 36, 78, colors);
  if (!win) value.alpha = 0.72;
  container.addChild(value);

  return { container, glow, prizeLayer, base, win, startX: x, startY: y };
}

// ═══════════════════════════════════════════════
// Lightning Layer Tree
// ═══════════════════════════════════════════════

function createLightningLayers() {
  lightningRoot = new Container();
  lightningRoot.zIndex = 20;
  lightningRoot.visible = false;
  scene.addChild(lightningRoot);

  bloomRT = RenderTexture.create({
    width: WIDTH >> 1,
    height: HEIGHT >> 1,
    resolution: window.devicePixelRatio >= 2 ? 1 : 1,
  });

  bloomFilter = new BlurFilter({ strength: 16, quality: 4 });

  bloomSprite = new Sprite(bloomRT);
  bloomSprite.scale.set(2);
  bloomSprite.blendMode = "add";
  bloomSprite.alpha = 0;
  bloomSprite.filters = [bloomFilter];
  lightningRoot.addChild(bloomSprite);

  bloomLayer = new Container();
  bloomLayer.blendMode = "add";
  lightningRoot.addChild(bloomLayer);

  glowOuter = new Graphics();
  glowOuter.blendMode = "add";
  glowOuter.filters = [new BlurFilter({ strength: LIGHTNING_CFG.glow.outerStrength, quality: LIGHTNING_CFG.glow.outerQuality })];
  bloomLayer.addChild(glowOuter);

  glowMid = new Graphics();
  glowMid.blendMode = "add";
  glowMid.filters = [new BlurFilter({ strength: LIGHTNING_CFG.glow.midStrength, quality: LIGHTNING_CFG.glow.midQuality })];
  bloomLayer.addChild(glowMid);

  glowInner = new Graphics();
  glowInner.blendMode = "add";
  glowInner.filters = [new BlurFilter({ strength: LIGHTNING_CFG.glow.innerStrength, quality: LIGHTNING_CFG.glow.innerQuality })];
  bloomLayer.addChild(glowInner);

  glowHot = new Graphics();
  glowHot.blendMode = "add";
  glowHot.filters = [new BlurFilter({ strength: LIGHTNING_CFG.glow.hotStrength, quality: LIGHTNING_CFG.glow.hotQuality })];
  bloomLayer.addChild(glowHot);

  coreLayer = new Container();
  lightningRoot.addChild(coreLayer);

  lightningCore = new Graphics();
  coreLayer.addChild(lightningCore);

  branchesLayer = new Container();
  coreLayer.addChild(branchesLayer);

  arcsLayer = new Container();
  arcsLayer.blendMode = "add";
  coreLayer.addChild(arcsLayer);

  coronaGfx = new Graphics();
  coronaGfx.blendMode = "add";
  coreLayer.addChild(coronaGfx);

  sparkTexture = createSparkTexture();
  sparkContainer = new ParticleContainer({
    dynamicProperties: { position: true, rotation: true, color: true, uvs: true },
    maxSize: SPARKS_CFG.maxParticles,
  });
  sparkContainer.blendMode = "add";
  coreLayer.addChild(sparkContainer);

  createPostProcessing();
}

function createSparkTexture() {
  const g = new Graphics();
  g.circle(4, 4, 3.5).fill({ color: 0xffffff, alpha: 1 });
  g.circle(4, 4, 1.2).fill({ color: 0xffffff, alpha: 1 });
  return app.renderer.generateTexture(g, { resolution: 1 });
}

// ═══════════════════════════════════════════════
// Post-Processing Filters
// ═══════════════════════════════════════════════

function createPostProcessing() {
  // GLSL custom filters require WebGL2. On WebGL1 they fail with precision/extern issues.
  // Fall back to ColorMatrixFilter only (always works).
  try {
    caFilter = new Filter({
      glProgram: new GlProgram({ fragment: caFragment, vertex: caVertex }),
      resources: { caUniforms: new UniformGroup({ uIntensity: { value: 0.0, type: "f32" }, uTime: { value: 0.0, type: "f32" } }) },
      padding: 8,
    });
    vignetteFilter = new Filter({
      glProgram: new GlProgram({ fragment: vignetteFragment, vertex: caVertex }),
      resources: { vigUniforms: new UniformGroup({ uIntensity: { value: 0.0, type: "f32" } }) },
    });
  } catch (e) {
    console.warn("[POST] GLSL filters not supported (WebGL1), using ColorMatrix only:", e.message);
    caFilter = null;
    vignetteFilter = null;
  }

  gradingFilter = new ColorMatrixFilter();

  const fx = [];
  if (gradingFilter) fx.push(gradingFilter);
  if (vignetteFilter) fx.push(vignetteFilter);
  if (caFilter) fx.push(caFilter);
  lightningRoot.filters = fx;

  console.log("[POST] active filters:", fx.length);
}

// ═══════════════════════════════════════════════
// Scene Buttons
// ═══════════════════════════════════════════════

function drawButtons() {
  const group = new Container();
  group.position.set(33, 736);
  scene.addChild(group);

  const auto = new Graphics();
  auto.roundRect(0, 0, 56, 56, 28).fill(palette.darkButton);
  auto.stroke({ color: 0x423846, width: 2, alpha: 0.5 });
  group.addChild(auto);
  const autoIcon = new Sprite(TEX.uiAuto);
  autoIcon.anchor.set(0.5);
  autoIcon.position.set(28, 28);
  contain(autoIcon, 46, 46);
  group.addChild(autoIcon);

  const buy = new Container();
  buy.position.set(60, 0);
  buy.eventMode = "static";
  buy.cursor = "pointer";
  buy.hitArea = new Rectangle(0, 0, 267, 56);
  buy.on("pointertap", playCombo);
  const buySprite = new Sprite(TEX.uiBuy);
  buySprite.position.set(0, 0);
  contain(buySprite, 267, 56);
  buy.addChild(buySprite);
  group.addChild(buy);
}

function drawHomeIndicator() {
  const home = new Graphics();
  home.roundRect(124, 839, 144, 5, 100).fill(palette.white);
  scene.addChild(home);
}

// ═══════════════════════════════════════════════
// Combo Controller
// ═══════════════════════════════════════════════

function playCombo() {
  console.log("[COMBO] playCombo called");
  lightningSeed = (lightningSeed * 1664525 + 1013904223) >>> 0;
  lightningShape = generateLightningShape(lightningSeed);
  console.log("[COMBO] shape generated, mainPath len:", lightningShape.mainPath.length, "branches:", lightningShape.branches.length);
  comboTime = 0;
  isComboPlaying = true;
  resetScreenShake();
}

let frameCount = 0;
let lastPhaseLog = "";

function tick(ticker) {
  const dt = ticker.deltaMS / 1000;
  elapsed += dt;
  frameCount++;
  autoLoopTimer += dt;
  if (autoLoopTimer > AUTO_LOOP_INTERVAL && !isComboPlaying) {
    autoLoopTimer = 0;
    playCombo();
  }
  if (isComboPlaying) comboTime += dt;
  
  // Log every 60 frames or on combo state change
  if (frameCount < 5 || frameCount % 60 === 0 || isComboPlaying) {
    console.log("[TICK] frame:", frameCount, "dt:", dt.toFixed(4), "comboTime:", comboTime.toFixed(3), "playing:", isComboPlaying, "lrVisible:", lightningRoot?.visible);
  }
  
  animateIdle();
  animateCombo(dt);
}

// ═══════════════════════════════════════════════
// Idle Animation
// ═══════════════════════════════════════════════

function animateIdle() {
  tiles.forEach((tile, i) => {
    if (!tile.win) return;
    const pulse = 0.5 + Math.sin(elapsed * ANIM.idle.speed + i) * 0.5;
    tile.glow.alpha = ANIM.idle.glowBase + pulse * ANIM.idle.glowAmp;
    tile.prizeLayer.scale.set(1 + pulse * ANIM.idle.scaleAmp);
  });
}

// ═══════════════════════════════════════════════
// Cinematic Combo Animation
// ═══════════════════════════════════════════════

function animateCombo(dt) {
  const t = comboTime;
  const timing = COMBO_TIMING;
  const total = timing.anticipation + timing.strikeRise + timing.impact + timing.hold + timing.decay;
  const active = isComboPlaying && t < total;

  let phase = "idle";
  let localT = 0;
  if (t < timing.anticipation) {
    phase = "anticipation";
    localT = t / timing.anticipation;
  } else if (t < timing.anticipation + timing.strikeRise) {
    phase = "strikeRise";
    localT = (t - timing.anticipation) / timing.strikeRise;
  } else if (t < timing.anticipation + timing.strikeRise + timing.impact) {
    phase = "impact";
    localT = (t - timing.anticipation - timing.strikeRise) / timing.impact;
  } else if (t < timing.anticipation + timing.strikeRise + timing.impact + timing.hold) {
    phase = "hold";
    localT = (t - timing.anticipation - timing.strikeRise - timing.impact) / timing.hold;
  } else {
    phase = "decay";
    localT = (t - timing.anticipation - timing.strikeRise - timing.impact - timing.hold) / timing.decay;
  }

  strikeRaw = phase === "strikeRise" || phase === "impact" ? clamp(localT, 0, 1) : phase === "hold" ? 1 : 0;
  strikeProgress = phase === "strikeRise" ? easeOutQuint(localT) : phase === "impact" || phase === "hold" ? 1 : phase === "decay" ? 1 : 0;
  holdActive = phase === "hold";
  const impactPeak = phase === "impact" ? Math.sin(localT * Math.PI) : phase === "strikeRise" ? (localT > 0.7 ? Math.sin((localT - 0.7) / 0.3 * Math.PI) : 0) : 0;
  fadeValue = phase === "decay" ? easeOutCubic(clamp(1 - localT, 0, 1)) : (phase === "idle" || phase === "anticipation" ? 0 : 1);

  tiles.forEach((tile, i) => {
    if (!tile.win) return;
    const delay = WIN_PATH.indexOf(i) * timing.tileDelay;
    const local = t - delay - timing.anticipation;
    const tileImpact = local > 0.05 && local < 0.3 ? (1 - easeOutCubic(clamp((local - 0.05) / 0.25, 0, 1))) : 0;
    const sway = Math.sin(elapsed * 12 + i) * 0.35;
    const buzz = (tileImpact * (Math.sin(elapsed * 40 + i) * POST_CFG.tileShakeSinAmp + sway)) || 0;
    const pulse = active ? 1 + Math.sin(elapsed * 14 + i) * 0.03 : 1;
    tile.container.position.set(tile.startX + buzz * POST_CFG.tileShakeOffsetX, tile.startY - buzz * POST_CFG.tileShakeOffsetY);
    tile.glow.alpha = active ? 0.85 * fadeValue : tile.glow.alpha;
    tile.prizeLayer.scale.set(active ? pulse : tile.prizeLayer.scale.x);
  });

  const shakeAmp = phase === "impact" ? POST_CFG.shakeMaxAmp * impactPeak : 0;
  applyScreenShake(shakeAmp, elapsed);

  if (caFilter && caFilter.resources) {
    const caIntensity = phase === "impact" ? POST_CFG.caMaxIntensity * impactPeak : 0;
    caFilter.resources.caUniforms.uniforms.uIntensity = caIntensity;
    caFilter.resources.caUniforms.uniforms.uTime = elapsed;
  }

  if (vignetteFilter && vignetteFilter.resources) {
    vignetteFilter.resources.vigUniforms.uniforms.uIntensity = active ? POST_CFG.vignetteIntensity * fadeValue : 0;
  }

  if (gradingFilter) {
    gradingFilter.contrast(active ? POST_CFG.gradingContrast : 1.0, false);
    gradingFilter.saturate(active ? POST_CFG.gradingSaturate : 1.0, false);
  }

  const showLightning = active && (phase === "strikeRise" || phase === "impact" || phase === "hold" || phase === "decay");
  
  if (phase !== lastPhaseLog) {
    console.log("[PHASE]", phase, "| comboTime:", t.toFixed(3), "| showLightning:", showLightning, "| fadeValue:", fadeValue.toFixed(2), "| sProgress:", strikeProgress.toFixed(2));
    lastPhaseLog = phase;
  }
  
  lightningRoot.visible = showLightning;

  if (!showLightning) {
    resetScreenShake();
    if (isComboPlaying && t >= total) {
      isComboPlaying = false;
      tiles.forEach((tile) => tile.container.position.set(tile.startX, tile.startY));
    }
    return;
  }

  renderAllLightning(lightningShape, strikeRaw, strikeProgress, impactPeak, elapsed, fadeValue);

  if (phase === "impact" && Math.abs(localT - 0.5) < dt * 5) {
    const midIdx = Math.floor(lightningShape.mainPath.length / 2);
    const midPt = lightningShape.mainPath[midIdx];
    spawnSparks(midPt, SPARKS_CFG.burstCount, 1);
  }

  if (phase === "hold") {
    const spawnCount = Math.floor(SPARKS_CFG.streamRate * dt);
    for (let s = 0; s < spawnCount; s += 1) {
      const p = Math.random();
      const pt = pointOnPath(lightningShape.mainPath, p);
      spawnSparks(pt, 1, 0.6);
    }
  }

  if (phase === "hold" && activeArcs.length < LIGHTNING_CFG.arcs.maxActive) {
    const spawnArcs = Math.floor(LIGHTNING_CFG.arcs.spawnPerFrame * dt * 60);
    for (let a = 0; a < spawnArcs; a += 1) {
      const ia = Math.floor(Math.random() * (lightningShape.mainPath.length - 3));
      const ib = Math.min(ia + 2 + Math.floor(Math.random() * 3), lightningShape.mainPath.length - 1);
      spawnArc(lightningShape.mainPath[ia], lightningShape.mainPath[ib]);
    }
  }

  updateSparks(dt);
  updateArcs(dt, fadeValue);

  if (isComboPlaying && t >= total) {
    isComboPlaying = false;
    tiles.forEach((tile) => tile.container.position.set(tile.startX, tile.startY));
    resetScreenShake();
  }
}

// ═══════════════════════════════════════════════
// Lightning Geometry Generation (fractal)
// ═══════════════════════════════════════════════

function generateLightningShape(seed) {
  const rng = mulberry32(seed);
  const mainPath = generateMainPath(rng);
  const branches = generateBranches(rng, mainPath, 1);
  const subBranches = [];
  branches.forEach((br) => {
    if (rng() < LIGHTNING_CFG.branches.subBranchChance) {
      subBranches.push(...generateSubBranches(rng, br));
    }
  });
  return { mainPath, branches, subBranches };
}

function generateMainPath(rng) {
  const start = { x: BOARD_X + TILE / 2, y: BOARD_Y + TILE / 2 };
  const end = { x: BOARD_X + 2 * (TILE + GAP) + TILE / 2, y: BOARD_Y + 2 * (TILE + GAP) + TILE / 2 };
  const raw = [];
  const segs = LIGHTNING_CFG.mainSegments;
  for (let i = 0; i <= segs; i += 1) {
    const t = i / segs;
    const amp = LIGHTNING_CFG.jitterAmplitude * Math.sin(t * Math.PI);
    const nx = (rng() - 0.5) * amp;
    const ny = (rng() - 0.5) * amp * LIGHTNING_CFG.verticalJitterMult;
    raw.push({ x: lerp(start.x, end.x, t) + nx, y: lerp(start.y, end.y, t) + ny });
  }
  return subdividePath(raw, rng, 0, LIGHTNING_CFG.subdivisionDepth);
}

function subdividePath(points, rng, depth, maxDepth) {
  if (depth >= maxDepth) return points;
  const result = [];
  const amp = LIGHTNING_CFG.jitterAmplitude * Math.pow(0.5, depth);
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    const mx = (a.x + b.x) / 2 + (rng() - 0.5) * amp;
    const my = (a.y + b.y) / 2 + (rng() - 0.5) * amp * LIGHTNING_CFG.verticalJitterMult;
    result.push(a);
    result.push({ x: mx, y: my });
  }
  result.push(points[points.length - 1]);
  return subdividePath(result, rng, depth + 1, maxDepth);
}

function generateBranches(rng, mainPath, level) {
  const branches = [];
  const cfg = LIGHTNING_CFG.branches;
  for (let i = 0; i < cfg.count; i += 1) {
    const parentIdx = Math.floor(rng() * (mainPath.length - 4)) + 2;
    const parent = mainPath[parentIdx];
    const angleRad = ((cfg.angleRange[0] + rng() * (cfg.angleRange[1] - cfg.angleRange[0])) * Math.PI) / 180;
    const dir = rng() < 0.5 ? 1 : -1;
    const angle = -Math.PI / 4 + angleRad * dir;
    const len = (cfg.lengthMin + rng() * (cfg.lengthMax - cfg.lengthMin)) * 380;
    const segs = 6 + Math.floor(rng() * 6);
    const path = [];
    for (let s = 0; s < segs; s += 1) {
      const t = s / (segs - 1);
      const dist = t * len;
      const jx = (rng() - 0.5) * 18 * (1 - t * 0.6);
      const jy = (rng() - 0.5) * 18 * (1 - t * 0.6);
      path.push({ x: parent.x + Math.cos(angle) * dist + jx, y: parent.y + Math.sin(angle) * dist + jy });
    }
    branches.push({ path, parentIndex: parentIdx, level, progressWindow: [cfg.startProgress + rng() * 0.15, cfg.endProgress] });
  }
  return branches;
}

function generateSubBranches(rng, branch) {
  const sub = [];
  const startIdx = Math.floor(rng() * (branch.path.length - 3)) + 1;
  const start = branch.path[startIdx];
  const angleOff = (rng() - 0.5) * 1.6;
  const len = 50 + rng() * 85;
  const segs = 3 + Math.floor(rng() * 3);
  const path = [];
  const angle = Math.atan2(branch.path[startIdx + 1].y - start.y, branch.path[startIdx + 1].x - start.x) + angleOff;
  for (let s = 0; s < segs; s += 1) {
    const t = s / (segs - 1);
    path.push({ x: start.x + Math.cos(angle) * t * len + (rng() - 0.5) * 10, y: start.y + Math.sin(angle) * t * len + (rng() - 0.5) * 10 });
  }
  sub.push({ path, parentIndex: startIdx, level: 2, progressWindow: [branch.progressWindow[0] + 0.08, branch.progressWindow[1] - 0.05] });
  return sub;
}

function pathPoint(p) {
  const start = { x: BOARD_X + TILE / 2, y: BOARD_Y + TILE / 2 };
  const end = { x: BOARD_X + 2 * (TILE + GAP) + TILE / 2, y: BOARD_Y + 2 * (TILE + GAP) + TILE / 2 };
  return { x: start.x + (end.x - start.x) * p, y: start.y + (end.y - start.y) * p };
}

// ═══════════════════════════════════════════════
// Wobble
// ═══════════════════════════════════════════════

function wobblePoints(points, impactPeak, time) {
  const cfg = LIGHTNING_CFG.wobble;
  const freq = cfg.baseHz + impactPeak * cfg.impactHz;
  const amp = cfg.baseAmp + impactPeak * cfg.impactAmp;
  return points.map((p, i) => {
    const n = i % 2 === 0 ? 1 : -1;
    const w = Math.sin(time * freq + i * 0.7) * amp * (0.5 + Math.sin((i / points.length) * Math.PI) * 0.5);
    return { x: p.x + n * w, y: p.y - n * w * 0.8 };
  });
}

// ═══════════════════════════════════════════════
// Lightning Renderer
// ═══════════════════════════════════════════════

function renderAllLightning(shape, sRaw, sProgress, impactPeak, time, fade) {
  const mainPts = wobblePoints(shape.mainPath, impactPeak, time);
  const visibleCount = Math.max(2, Math.floor(sProgress * (mainPts.length - 1)) + 1);
  const visible = mainPts.slice(0, visibleCount);

  if (frameCount % 15 === 0) {
    console.log("[RENDER] visiblePts:", visibleCount, "/", mainPts.length, "| sProgress:", sProgress.toFixed(2), "| fade:", fade.toFixed(2), "| firstPt:", visible[0]?.x?.toFixed(0), visible[0]?.y?.toFixed(0));
  }
  
  const alpha = fade;
  const tColor0 = (sRaw * LIGHTNING_CFG.glow.cycleCount) % 1;
  const colorOuter = lerpColor(palette.cyan, palette.violet, clamp(tColor0 * 2, 0, 1));
  const colorMid = lerpColor(palette.violet, palette.pink, clamp((tColor0 - 0.25) * 2, 0, 1));
  const colorInner = lerpColor(palette.pink, palette.white, clamp((tColor0 - 0.5) * 2, 0, 1));

  glowOuter.clear();
  drawPolyline(glowOuter, visible, { color: colorOuter, width: 18, alpha: 0.18 * alpha, cap: "round", join: "round" });

  glowMid.clear();
  drawPolyline(glowMid, visible, { color: colorMid, width: 11, alpha: 0.32 * alpha, cap: "round", join: "round" });

  glowInner.clear();
  drawPolyline(glowInner, visible, { color: colorInner, width: 6, alpha: 0.55 * alpha, cap: "round", join: "round" });

  glowHot.clear();
  drawPolyline(glowHot, visible, { color: palette.pink, width: 4, alpha: 0.42 * alpha, cap: "round", join: "round" });

  lightningCore.clear();
  drawPolyline(lightningCore, visible, { color: palette.white, width: 3, alpha: (0.7 + impactPeak * 0.3) * alpha, cap: "round", join: "round" });

  renderBranches(shape, sRaw, sProgress, time, fade, impactPeak);
  renderSubBranches(shape, sRaw, sProgress, time, fade);

  if (holdActive) renderArcs(fade);

  renderCorona(visible, time, fade);

  bloomSprite.alpha = 0.4 * alpha;
  bloomFilter.strength = 12 + impactPeak * 6;
  app.renderer.render({ container: bloomLayer, target: bloomRT, clear: true });
  bloomSprite.texture = bloomRT;
  bloomSprite.scale.set(2);
}

function drawPolyline(g, pts, style) {
  if (!pts.length) return;
  g.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i += 1) g.lineTo(pts[i].x, pts[i].y);
  g.stroke(style);
}

function renderBranches(shape, sRaw, sProgress, time, fade, impactPeak) {
  branchesLayer.removeChildren();
  shape.branches.forEach((branch) => {
    if (sProgress < branch.progressWindow[0] || sProgress > branch.progressWindow[1]) return;
    const localFade = Math.min((sProgress - branch.progressWindow[0]) / 0.12, (branch.progressWindow[1] - sProgress) / 0.12, 1);
    if (localFade <= 0) return;
    const pts = wobblePoints(branch.path, impactPeak, time);
    const visibleCount = Math.max(2, Math.floor(sProgress * 1.3 * (pts.length - 1)) + 1);
    const visible = pts.slice(0, Math.min(visibleCount, pts.length));
    const g = new Graphics();
    g.blendMode = "add";
    drawPolyline(g, visible, { color: lerpColor(palette.cyan, palette.pink, clamp((sRaw * LIGHTNING_CFG.glow.cycleCount) % 1, 0, 1)), width: LIGHTNING_CFG.branches.renderWidth, alpha: LIGHTNING_CFG.branches.renderAlpha * fade * localFade, cap: "round", join: "round" });
    g.filters = [new BlurFilter({ strength: 2 })];
    branchesLayer.addChild(g);
  });
}

function renderSubBranches(shape, sRaw, sProgress, time, fade) {
  shape.subBranches.forEach((branch) => {
    if (sProgress < branch.progressWindow[0] || sProgress > branch.progressWindow[1]) return;
    const localFade = Math.min((sProgress - branch.progressWindow[0]) / 0.08, (branch.progressWindow[1] - sProgress) / 0.08, 1);
    if (localFade <= 0) return;
    const visibleCount = Math.max(2, Math.floor(sProgress * 1.5 * (branch.path.length - 1)) + 1);
    const visible = branch.path.slice(0, Math.min(visibleCount, branch.path.length));
    const g = new Graphics();
    g.blendMode = "add";
    drawPolyline(g, visible, { color: lerpColor(palette.violet, palette.cyan, clamp((sRaw * LIGHTNING_CFG.glow.cycleCount) % 1, 0, 1)), width: LIGHTNING_CFG.branches.subRenderWidth, alpha: LIGHTNING_CFG.branches.subRenderAlpha * fade * localFade, cap: "round", join: "round" });
    branchesLayer.addChild(g);
  });
}

// ═══════════════════════════════════════════════
// Electric Arcs
// ═══════════════════════════════════════════════

function spawnArc(a, b) {
  if (activeArcs.length >= LIGHTNING_CFG.arcs.maxActive) return;
  const cfg = LIGHTNING_CFG.arcs;
  const segs = cfg.segments;
  const life = cfg.lifeMin + Math.random() * (cfg.lifeMax - cfg.lifeMin);
  const path = [];
  for (let i = 0; i < segs; i += 1) {
    const t = i / (segs - 1);
    path.push({ x: lerp(a.x, b.x, t) + (Math.random() - 0.5) * cfg.jitter, y: lerp(a.y, b.y, t) + (Math.random() - 0.5) * cfg.jitter });
  }
  let arc = arcPool.pop();
  if (!arc) {
    arc = { gfx: new Graphics() };
    arc.gfx.blendMode = "add";
  }
  arc.path = path;
  arc.life = life;
  arc.age = 0;
  arc.width = cfg.widthMin + Math.random() * (cfg.widthMax - cfg.widthMin);
  arc.color = Math.random() < 0.5 ? palette.cyan : palette.pink;
  arcsLayer.addChild(arc.gfx);
  activeArcs.push(arc);
}

function updateArcs(dt, fade) {
  for (let i = activeArcs.length - 1; i >= 0; i -= 1) {
    const arc = activeArcs[i];
    arc.age += dt;
    if (arc.age >= arc.life) {
      arc.gfx.clear();
      arcsLayer.removeChild(arc.gfx);
      activeArcs.splice(i, 1);
      arcPool.push(arc);
      continue;
    }
    const t = arc.age / arc.life;
    const alpha = (1 - t) * fade * 0.7;
    arc.gfx.clear();
    drawPolyline(arc.gfx, arc.path, { color: arc.color, width: arc.width, alpha, cap: "round", join: "round" });
  }
}

function renderArcs(fade) {
  updateArcs(0, fade);
}

// ═══════════════════════════════════════════════
// Corona Discharges
// ═══════════════════════════════════════════════

function renderCorona(mainPts, time, fade) {
  coronaGfx.clear();
  const cfg = LIGHTNING_CFG.corona;
  for (let i = 0; i < cfg.count; i += 1) {
    const seed = i * 7.13;
    const parentIdx = Math.floor((0.1 + ((seed % 87) / 87) * 0.8) * (mainPts.length - 1));
    const parent = mainPts[Math.min(parentIdx, mainPts.length - 1)];
    const pulse = 0.4 + Math.sin(time * cfg.freqHz + seed) * 0.6;
    if (pulse < 0.15) continue;
    const angle = Math.PI / 2 + ((seed % 3) - 1) * 1.2;
    const len = cfg.length * pulse;
    const segs = cfg.segments;
    coronaGfx.moveTo(parent.x, parent.y);
    for (let s = 1; s < segs; s += 1) {
      const t = s / (segs - 1);
      coronaGfx.lineTo(parent.x + Math.cos(angle) * len * t + Math.sin(time * 50 + seed + s) * 4, parent.y + Math.sin(angle) * len * t + Math.cos(time * 50 + seed + s) * 4);
    }
    coronaGfx.stroke({ color: i % 2 ? palette.cyan : palette.pink, width: 1.2, alpha: lerp(cfg.alphaMin, cfg.alphaMax, pulse) * fade, cap: "round" });
  }
}

// ═══════════════════════════════════════════════
// Particle Sparks (ParticleContainer)
// ═══════════════════════════════════════════════

function spawnSparks(point, count, intensity) {
  const cfg = SPARKS_CFG;
  for (let i = 0; i < count; i += 1) {
    let sp = sparksPool.pop();
    if (!sp) {
      sp = { particle: new Particle({ texture: sparkTexture, x: 0, y: 0, scaleX: 1, scaleY: 1, anchorX: 0.5, anchorY: 0.5, rotation: 0, color: 0xffffff }) };
    }
    const angle = -Math.PI / 4 + (Math.random() - 0.5) * cfg.spreadAngle;
    const speed = cfg.speedMin + Math.random() * (cfg.speedMax - cfg.speedMin);
    sp.x = point.x + (Math.random() - 0.5) * 6;
    sp.y = point.y + (Math.random() - 0.5) * 6;
    sp.vx = Math.cos(angle) * speed;
    sp.vy = Math.sin(angle) * speed;
    sp.age = 0;
    sp.life = cfg.lifeMin + Math.random() * (cfg.lifeMax - cfg.lifeMin);
    sp.size = cfg.sizeMin + Math.random() * (cfg.sizeMax - cfg.sizeMin);
    sp.color = [palette.cyan, palette.pink, palette.violet, palette.white][Math.floor(Math.random() * 4)];
    sp.intensity = intensity;
    sp.particle.x = sp.x;
    sp.particle.y = sp.y;
    sp.particle.color = sp.color;
    sp.particle.scaleX = sp.size / 7;
    sp.particle.scaleY = sp.size / 7;
    sp.particle.alpha = 1;
    sparkContainer.addParticle(sp.particle);
    sparks.push(sp);
  }
}

function updateSparks(dt) {
  const cfg = SPARKS_CFG;
  for (let i = sparks.length - 1; i >= 0; i -= 1) {
    const sp = sparks[i];
    sp.age += dt;
    if (sp.age >= sp.life) {
      sparkContainer.removeParticle(sp.particle);
      sparks.splice(i, 1);
      sparksPool.push(sp);
      continue;
    }
    const t = sp.age / sp.life;
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.vy += cfg.gravity * dt * sp.intensity;
    sp.vx *= 0.995;
    sp.particle.x = sp.x;
    sp.particle.y = sp.y;
    sp.particle.alpha = 1 - t;
    const size = sp.size * (1 - t * 0.7);
    sp.particle.scaleX = size / 7;
    sp.particle.scaleY = size / 7;
  }
}

// ═══════════════════════════════════════════════
// Screen Shake
// ═══════════════════════════════════════════════

function applyScreenShake(amplitude, time) {
  if (amplitude <= 0.01 || !scene) return;
  scene.x = origSceneX + Math.sin(time * POST_CFG.shakeFreq) * amplitude;
  scene.y = origSceneY + Math.cos(time * POST_CFG.shakeFreq * 1.3) * amplitude * 0.7;
}

function resetScreenShake() {
  if (!scene) return;
  scene.x = origSceneX;
  scene.y = origSceneY;
}

// ═══════════════════════════════════════════════
// Utility Functions
// ═══════════════════════════════════════════════

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pointOnPath(path, t) {
  const idx = clamp(Math.floor(t * (path.length - 1)), 0, path.length - 1);
  return path[idx];
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpColor(c0, c1, t) {
  const r0 = (c0 >> 16) & 255;
  const g0 = (c0 >> 8) & 255;
  const b0 = c0 & 255;
  const r1 = (c1 >> 16) & 255;
  const g1 = (c1 >> 8) & 255;
  const b1 = c1 & 255;
  const r = Math.round(lerp(r0, r1, t));
  const g = Math.round(lerp(g0, g1, t));
  const b = Math.round(lerp(b0, b1, t));
  return (r << 16) | (g << 8) | b;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

function easeOutQuint(x) {
  return 1 - Math.pow(1 - x, 5);
}

function cover(sprite, w, h) {
  const tw = sprite.texture.width || 1;
  const th = sprite.texture.height || 1;
  const scale = Math.max(w / tw, h / th);
  sprite.scale.set(scale);
}

function contain(sprite, w, h) {
  const tw = sprite.texture.width || sprite.width || 1;
  const th = sprite.texture.height || sprite.height || 1;
  const scale = Math.min(w / tw, h / th);
  sprite.scale.set(scale);
}

function createPrizeSprite(alias, x, y, maxW, maxH, opts = {}) {
  const s = new Sprite(TEX[alias]);
  s.anchor.set(0.5);
  s.position.set(x, y);
  contain(s, maxW, maxH);
  if (opts.dim) {
    s.alpha = 0.78;
    s.tint = 0xd2c5e2;
  }
  if (opts.glow) {
    s.filters = [new BlurFilter({ strength: 0.25 })];
  }
  return s;
}

function drawCat(layer, x, y, scale, bright) {
  const g = new Graphics();
  g.scale.set(scale);
  g.position.set(x, y);
  const stroke = bright ? palette.pink : 0x6f6578;
  const accent = bright ? palette.cyan : 0x5e5367;
  g.roundRect(-42, -26, 84, 54, 24).stroke({ color: stroke, width: 6, alpha: bright ? 0.95 : 0.45 }).fill({ color: 0x24102d, alpha: bright ? 0.45 : 0.18 });
  g.moveTo(-30, -22).lineTo(-42, -44).lineTo(-12, -27).stroke({ color: stroke, width: 6, join: "round", cap: "round" });
  g.moveTo(24, -25).lineTo(42, -43).lineTo(34, -15).stroke({ color: stroke, width: 6, join: "round", cap: "round" });
  g.circle(-18, -2, 3).fill(accent);
  g.circle(18, -2, 3).fill(accent);
  g.moveTo(-6, 8).lineTo(0, 12).lineTo(6, 8).stroke({ color: stroke, width: 3, cap: "round", join: "round" });
  g.moveTo(-31, 8).lineTo(-50, 1).moveTo(-31, 15).lineTo(-50, 17).moveTo(31, 8).lineTo(50, 1).moveTo(31, 15).lineTo(50, 17).stroke({ color: accent, width: 3, alpha: bright ? 0.9 : 0.35, cap: "round" });
  drawGamepadCross(g, -48, -6, bright);
  drawGamepadDots(g, 43, -15, bright);
  layer.addChild(g);
  if (bright) g.filters = [new BlurFilter({ strength: 0.4 })];
}

function drawGamepadCross(g, x, y, bright) {
  g.roundRect(x - 4, y - 13, 8, 26, 3).fill(bright ? palette.cyan : palette.dim);
  g.roundRect(x - 13, y - 4, 26, 8, 3).fill(bright ? palette.cyan : palette.dim);
}

function drawGamepadDots(g, x, y, bright) {
  [0xffdd34, 0xff39d4, 0x4ff3f3, 0x6ce24a].forEach((color, i) => {
    const a = (Math.PI * 2 * i) / 4;
    g.circle(x + Math.cos(a) * 10, y + Math.sin(a) * 10, 4).fill(bright ? color : palette.dim);
  });
}

function iconButton(x, y, w, h) {
  const g = new Graphics();
  g.roundRect(x, y, w, h, 8).fill(palette.darkButton);
  g.stroke({ color: 0x423846, width: 2, alpha: 0.55 });
  return g;
}

function drawUserIcon(x, y) {
  const g = new Graphics();
  g.circle(x, y - 5, 4).fill(0x4d5a83);
  g.roundRect(x - 8, y + 2, 16, 7, 4).fill(0x4d5a83);
  scene.addChild(g);
}

function tag(value, x, y, color) {
  const c = new Container();
  c.position.set(x, y);
  c.rotation = -0.08;
  const bg = new Graphics();
  const width = Math.max(34, value.length * 8 + 10);
  bg.roundRect(0, 0, width, 23, 2).fill(color);
  c.addChild(bg);
  c.addChild(label(value, width / 2, 11.5, text.small, 0.5));
  return c;
}

function label(value, x, y, style, anchorX = 0) {
  const t = new Text({ text: value, style });
  t.anchor.set(anchorX, 0.5);
  t.position.set(x, y);
  return t;
}

function resizeCanvas() {
  const rect = root.getBoundingClientRect();
  app.canvas.style.width = `${rect.width}px`;
  app.canvas.style.height = `${rect.height}px`;
}

window.__CONFIG = { LIGHTNING_CFG, COMBO_TIMING, SPARKS_CFG, POST_CFG, ANIM, palette };
