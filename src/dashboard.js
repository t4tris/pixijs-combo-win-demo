const CONTROLS = [
  {
    group: "Lightning Geometry",
    props: [
      ["LIGHTNING_CFG", "mainSegments", "Main segs", "int", 4, 60, 1],
      ["LIGHTNING_CFG", "subdivisionDepth", "SubDiv depth", "int", 0, 4, 1],
      ["LIGHTNING_CFG", "jitterAmplitude", "Jitter amp", "float", 0, 50, 0.5],
      ["LIGHTNING_CFG", "verticalJitterMult", "Vert jitter ×", "float", 0.5, 3, 0.05],
      ["LIGHTNING_CFG", "noiseScale", "Noise scale", "float", 0, 1, 0.05],
    ],
  },
  {
    group: "Branches",
    props: [
      ["LIGHTNING_CFG", "branches.count", "Count", "int", 0, 20, 1],
      ["LIGHTNING_CFG", "branches.startProgress", "Start prog", "float", 0, 1, 0.05],
      ["LIGHTNING_CFG", "branches.endProgress", "End prog", "float", 0, 1, 0.05],
      ["LIGHTNING_CFG", "branches.lengthMin", "Len min", "float", 0, 1, 0.02],
      ["LIGHTNING_CFG", "branches.lengthMax", "Len max", "float", 0, 1, 0.02],
      ["LIGHTNING_CFG", "branches.subBranchChance", "Sub chance", "float", 0, 1, 0.05],
      ["LIGHTNING_CFG", "branches.subBranchLength", "Sub len", "float", 0, 1, 0.05],
      ["LIGHTNING_CFG", "branches.renderAlpha", "Alpha", "float", 0, 1, 0.05],
      ["LIGHTNING_CFG", "branches.renderWidth", "Width px", "float", 0.5, 10, 0.1],
      ["LIGHTNING_CFG", "branches.subRenderAlpha", "Sub alpha", "float", 0, 1, 0.05],
      ["LIGHTNING_CFG", "branches.subRenderWidth", "Sub width", "float", 0.5, 10, 0.1],
    ],
  },
  {
    group: "Wobble",
    props: [
      ["LIGHTNING_CFG", "wobble.baseHz", "Base Hz", "float", 1, 40, 0.5],
      ["LIGHTNING_CFG", "wobble.impactHz", "Impact Hz", "float", 1, 60, 1],
      ["LIGHTNING_CFG", "wobble.baseAmp", "Base amp", "float", 0, 10, 0.1],
      ["LIGHTNING_CFG", "wobble.impactAmp", "Impact amp", "float", 0, 20, 0.2],
    ],
  },
  {
    group: "Electric Arcs",
    props: [
      ["LIGHTNING_CFG", "arcs.maxActive", "Max active", "int", 0, 40, 1],
      ["LIGHTNING_CFG", "arcs.spawnPerFrame", "Spawn/frame", "int", 0, 10, 1],
      ["LIGHTNING_CFG", "arcs.segments", "Segments", "int", 2, 12, 1],
      ["LIGHTNING_CFG", "arcs.jitter", "Jitter px", "float", 0, 30, 0.5],
      ["LIGHTNING_CFG", "arcs.lifeMin", "Life min", "float", 0, 0.3, 0.005],
      ["LIGHTNING_CFG", "arcs.lifeMax", "Life max", "float", 0, 0.5, 0.01],
      ["LIGHTNING_CFG", "arcs.widthMin", "W min", "float", 0.5, 6, 0.1],
      ["LIGHTNING_CFG", "arcs.widthMax", "W max", "float", 1, 10, 0.2],
    ],
  },
  {
    group: "Corona Discharge",
    props: [
      ["LIGHTNING_CFG", "corona.count", "Count", "int", 0, 60, 1],
      ["LIGHTNING_CFG", "corona.length", "Length px", "float", 0, 30, 1],
      ["LIGHTNING_CFG", "corona.segments", "Segments", "int", 1, 10, 1],
      ["LIGHTNING_CFG", "corona.alphaMin", "Alpha min", "float", 0, 0.5, 0.01],
      ["LIGHTNING_CFG", "corona.alphaMax", "Alpha max", "float", 0, 1, 0.02],
      ["LIGHTNING_CFG", "corona.freqHz", "Freq Hz", "float", 10, 80, 1],
    ],
  },
  {
    group: "Glow Layers",
    props: [
      ["LIGHTNING_CFG", "glow.cycleCount", "Colors ×", "int", 1, 5, 1],
      ["LIGHTNING_CFG", "glow.outerStrength", "Outer blur", "float", 1, 30, 0.5],
      ["LIGHTNING_CFG", "glow.outerQuality", "Outer qual", "int", 1, 4, 1],
      ["LIGHTNING_CFG", "glow.midStrength", "Mid blur", "float", 1, 20, 0.5],
      ["LIGHTNING_CFG", "glow.midQuality", "Mid qual", "int", 1, 4, 1],
      ["LIGHTNING_CFG", "glow.innerStrength", "Inner blur", "float", 1, 15, 0.5],
      ["LIGHTNING_CFG", "glow.innerQuality", "Inner qual", "int", 1, 4, 1],
      ["LIGHTNING_CFG", "glow.hotStrength", "Hot blur", "float", 0.5, 8, 0.1],
      ["LIGHTNING_CFG", "glow.hotQuality", "Hot qual", "int", 1, 4, 1],
      ["palette", "cyan", "Outer color", "hex", 0, 0, 0],
      ["palette", "violet", "Mid color", "hex", 0, 0, 0],
      ["palette", "pink", "Inner color", "hex", 0, 0, 0],
      ["palette", "white", "Core color", "hex", 0, 0, 0],
    ],
  },
  {
    group: "Combo Timing (sec)",
    props: [
      ["COMBO_TIMING", "anticipation", "Anticipation", "float", 0, 0.5, 0.005],
      ["COMBO_TIMING", "strikeRise", "Strike rise", "float", 0.02, 0.5, 0.005],
      ["COMBO_TIMING", "impact", "Impact", "float", 0.02, 0.3, 0.005],
      ["COMBO_TIMING", "hold", "Hold", "float", 0.1, 2, 0.02],
      ["COMBO_TIMING", "decay", "Decay", "float", 0.1, 1, 0.02],
      ["COMBO_TIMING", "tileDelay", "Tile delay", "float", 0, 0.2, 0.005],
    ],
  },
  {
    group: "Particle Sparks",
    props: [
      ["SPARKS_CFG", "maxParticles", "Max particles", "int", 50, 1000, 10],
      ["SPARKS_CFG", "burstCount", "Burst count", "int", 0, 200, 1],
      ["SPARKS_CFG", "streamRate", "Stream/sec", "int", 0, 100, 2],
      ["SPARKS_CFG", "lifeMin", "Life min", "float", 0, 1, 0.02],
      ["SPARKS_CFG", "lifeMax", "Life max", "float", 0, 2, 0.05],
      ["SPARKS_CFG", "speedMin", "Speed min", "float", 10, 200, 5],
      ["SPARKS_CFG", "speedMax", "Speed max", "float", 20, 400, 10],
      ["SPARKS_CFG", "gravity", "Gravity", "float", 0, 150, 5],
      ["SPARKS_CFG", "horizontalAccel", "H-accel", "float", 0, 60, 1],
      ["SPARKS_CFG", "spreadAngle", "Spread rad", "float", 0, 6.28, 0.05],
      ["SPARKS_CFG", "sparkAngle", "Angle rad", "float", -3.14, 3.14, 0.05],
      ["SPARKS_CFG", "colorStart", "Color start", "hex", 0, 0, 0],
      ["SPARKS_CFG", "colorEnd", "Color end", "hex", 0, 0, 0],
      ["SPARKS_CFG", "sizeMin", "Size min", "float", 1, 10, 0.5],
      ["SPARKS_CFG", "sizeMax", "Size max", "float", 1, 15, 0.5],
      ["SPARKS_CFG", "scaleDecayMin", "Scale end min", "float", 0, 0.5, 0.01],
      ["SPARKS_CFG", "scaleDecayMax", "Scale end max", "float", 0, 0.5, 0.01],
    ],
  },
  {
    group: "Post-Processing",
    props: [
      ["POST_CFG", "caMaxIntensity", "CA intensity", "float", 0, 20, 0.5],

      ["POST_CFG", "vignetteIntensity", "Vignette", "float", 0, 1, 0.05],
      ["POST_CFG", "gradingContrast", "Contrast", "float", 0.5, 2, 0.05],
      ["POST_CFG", "gradingSaturate", "Saturation", "float", 0.5, 2, 0.05],
      ["POST_CFG", "tileShakeSinAmp", "Tile sin amp", "float", 0, 8, 0.1],
      ["POST_CFG", "tileShakeOffsetX", "Tile shake X", "float", 0, 10, 0.1],
      ["POST_CFG", "tileShakeOffsetY", "Tile shake Y", "float", 0, 10, 0.1],
    ],
  },
  {
    group: "Idle Animation",
    props: [
      ["ANIM", "idle.glowBase", "Glow base", "float", 0, 1, 0.02],
      ["ANIM", "idle.glowAmp", "Glow amp", "float", 0, 0.5, 0.02],
      ["ANIM", "idle.scaleAmp", "Scale amp", "float", 0, 0.1, 0.005],
      ["ANIM", "idle.speed", "Speed Hz", "float", 0.5, 5, 0.1],
    ],
  },
];

const SLIDER_BOUNDS = {};
for (const section of CONTROLS) {
  if (!section.props) continue;
  for (const [cfg, key, , , min, max] of section.props) {
    SLIDER_BOUNDS[cfg + "." + key] = { min, max };
  }
}

const HELP_TEXT = {
  "LIGHTNING_CFG.mainSegments": "Число базовых сегментов молнии. Больше = более детальный зигзаг.",
  "LIGHTNING_CFG.subdivisionDepth": "Глубина фрактальной детализации. 0 = прямые линии, 4 = очень детально.",
  "LIGHTNING_CFG.jitterAmplitude": "Макс. горизонтальный сдвиг точки (px). Выше = хаотичнее.",
  "LIGHTNING_CFG.verticalJitterMult": "Множитель вертикального дрожания относительно горизонтального. 1 = равномерно, 2 = вдвое вертикальнее.",
  "LIGHTNING_CFG.noiseScale": "Интенсивность шума, добавляемого к каждой точке. Органическая микро-дрожь.",
  "LIGHTNING_CFG.branches.count": "Число боковых веток от основного разряда.",
  "LIGHTNING_CFG.branches.startProgress": "Самая ранняя точка (0–1), где могут начинаться ветки.",
  "LIGHTNING_CFG.branches.endProgress": "Самая поздняя точка (0–1), докуда могут доходить ветки.",
  "LIGHTNING_CFG.branches.lengthMin": "Минимальная длина ветки относительно оставшегося пути.",
  "LIGHTNING_CFG.branches.lengthMax": "Максимальная длина ветки относительно оставшегося пути.",
  "LIGHTNING_CFG.branches.subBranchChance": "Вероятность появления подветки у ветки (0–1).",
  "LIGHTNING_CFG.branches.subBranchLength": "Длина подветки относительно родительской ветки.",
  "LIGHTNING_CFG.branches.renderAlpha": "Прозрачность линий веток при отрисовке.",
  "LIGHTNING_CFG.branches.renderWidth": "Толщина линии веток (px).",
  "LIGHTNING_CFG.branches.subRenderAlpha": "Прозрачность линий подветок.",
  "LIGHTNING_CFG.branches.subRenderWidth": "Толщина линии подветок (px).",
  "LIGHTNING_CFG.wobble.baseHz": "Базовая частота колебаний (Гц) — активно на всех фазах.",
  "LIGHTNING_CFG.wobble.impactHz": "Частота колебаний в фазе удара (Гц) — добавляется к базовой.",
  "LIGHTNING_CFG.wobble.baseAmp": "Базовая амплитуда колебаний (px).",
  "LIGHTNING_CFG.wobble.impactAmp": "Добавочная амплитуда колебаний в фазе удара (px).",
  "LIGHTNING_CFG.arcs.maxActive": "Макс. одновременных электрических дуг. Лишние перезаписывают старые.",
  "LIGHTNING_CFG.arcs.spawnPerFrame": "Дуг, создаваемых за кадр во время фазы удержания.",
  "LIGHTNING_CFG.arcs.segments": "Число зигзагов в дуге. Больше = плавнее.",
  "LIGHTNING_CFG.arcs.jitter": "Случайный сдвиг точки сегмента дуги (px).",
  "LIGHTNING_CFG.arcs.lifeMin": "Минимальное время жизни дуги до затухания (сек).",
  "LIGHTNING_CFG.arcs.lifeMax": "Максимальное время жизни дуги до затухания (сек).",
  "LIGHTNING_CFG.arcs.widthMin": "Минимальная толщина дуги (px).",
  "LIGHTNING_CFG.arcs.widthMax": "Максимальная толщина дуги (px).",
  "LIGHTNING_CFG.corona.count": "Число шипов короны, исходящих от разряда.",
  "LIGHTNING_CFG.corona.length": "Длина одного шипа короны (px).",
  "LIGHTNING_CFG.corona.segments": "Число зигзагов в шипе короны.",
  "LIGHTNING_CFG.corona.alphaMin": "Минимальная прозрачность шипов короны.",
  "LIGHTNING_CFG.corona.alphaMax": "Максимальная прозрачность шипов короны.",
  "LIGHTNING_CFG.corona.freqHz": "Частота пульсации короны (Гц) — скорость мерцания шипов.",
  "LIGHTNING_CFG.glow.cycleCount": "Полных цветовых циклов за фазу удержания. Выше = быстрее смена оттенков.",
  "LIGHTNING_CFG.glow.outerStrength": "Радиус гауссова размытия внешнего слоя свечения.",
  "LIGHTNING_CFG.glow.outerQuality": "Число проходов размытия внешнего свечения. Выше = мягче, но медленнее.",
  "LIGHTNING_CFG.glow.midStrength": "Радиус гауссова размытия среднего слоя свечения.",
  "LIGHTNING_CFG.glow.midQuality": "Число проходов размытия среднего свечения.",
  "LIGHTNING_CFG.glow.innerStrength": "Радиус гауссова размытия внутреннего слоя свечения.",
  "LIGHTNING_CFG.glow.innerQuality": "Число проходов размытия внутреннего свечения.",
  "LIGHTNING_CFG.glow.hotStrength": "Радиус гауссова размытия горячего ядра свечения.",
  "LIGHTNING_CFG.glow.hotQuality": "Число проходов размытия горячего ядра.",
  "palette.cyan": "Цвет внешнего свечения — используется для самого дальнего кольца bloom.",
  "palette.violet": "Цвет среднего свечения — используется для среднего кольца bloom.",
  "palette.pink": "Цвет внутреннего свечения — используется для ближнего кольца bloom.",
  "palette.white": "Цвет ядра — цвет самого штриха молнии.",
  "COMBO_TIMING.anticipation": "Длительность ожидания перед ударом (сек). Молния скрыта, плитки готовятся.",
  "COMBO_TIMING.strikeRise": "Время роста молнии от начала до конца (сек).",
  "COMBO_TIMING.impact": "Длительность пика удара (сек). Вспышка искр, пик CA, тряска.",
  "COMBO_TIMING.hold": "Время полной видимости молнии после удара (сек).",
  "COMBO_TIMING.decay": "Время затухания после фазы удержания (сек).",
  "COMBO_TIMING.tileDelay": "Задержка между срабатыванием тряски отдельных плиток (сек).",
  "SPARKS_CFG.maxParticles": "Максимальный размер пула частиц. Избыток заменяет старые частицы.",
  "SPARKS_CFG.burstCount": "Искр в одном всплеске при ударе.",
  "SPARKS_CFG.streamRate": "Искр в секунду во время фазы удержания.",
  "SPARKS_CFG.lifeMin": "Минимальное время жизни искры (сек).",
  "SPARKS_CFG.lifeMax": "Максимальное время жизни искры (сек).",
  "SPARKS_CFG.speedMin": "Минимальная скорость запуска искры (px/сек).",
  "SPARKS_CFG.speedMax": "Максимальная скорость запуска искры (px/сек).",
  "SPARKS_CFG.gravity": "Ускорение вниз (px/сек²). 0 = невесомость.",
  "SPARKS_CFG.horizontalAccel": "Горизонтальный дрейф (px/сек²).",
  "SPARKS_CFG.spreadAngle": "Ширина конуса разлёта (рад). π = 180°, 2π = 360° фейерверк.",
  "SPARKS_CFG.sparkAngle": "Базовое направление запуска (рад). 0.785 = 45° по диагонали.",
  "SPARKS_CFG.colorStart": "Начальный цвет искры. Плавно переходит в endColor за время жизни.",
  "SPARKS_CFG.colorEnd": "Конечный цвет искры. Плавно переходит из startColor за время жизни.",
  "SPARKS_CFG.sizeMin": "Минимальный размер спрайта искры (px).",
  "SPARKS_CFG.sizeMax": "Максимальный размер спрайта искры (px).",
  "SPARKS_CFG.scaleDecayMin": "Конечный масштаб. 0.15 = уменьшение до 15% от исходного размера.",
  "SPARKS_CFG.scaleDecayMax": "Конечный масштаб. 0.35 = уменьшение до 35% от исходного размера.",
  "POST_CFG.caMaxIntensity": "Макс. раздвижка RGB-каналов (px) при ударе. Хроматическая аберрация.",

  "POST_CFG.vignetteIntensity": "Затемнение краёв. 0 = нет, 1 = сильное виньетирование.",
  "POST_CFG.gradingContrast": "Множитель контрастности. 1.0 = нейтрально, >1 = сочнее, <1 = плоско.",
  "POST_CFG.gradingSaturate": "Множитель насыщенности. 1.0 = нейтрально, >1 = ярче, <1 = блёкло.",
  "POST_CFG.tileShakeSinAmp": "Амплитуда синусоидального колебания плиток (px) во время комбо.",
  "POST_CFG.tileShakeOffsetX": "Горизонтальный сдвиг плиток при тряске (px).",
  "POST_CFG.tileShakeOffsetY": "Вертикальный сдвиг плиток при тряске (px).",
  "ANIM.idle.glowBase": "Базовая яркость свечения в режиме ожидания. Нижний порог пульсации плиток.",
  "ANIM.idle.glowAmp": "Амплитуда пульсации свечения. Насколько сильно колеблется яркость плиток.",
  "ANIM.idle.scaleAmp": "Амплитуда колебания масштаба плиток. Насколько плитки «дышат».",
  "ANIM.idle.speed": "Скорость цикла idle-анимации (Гц).",
};

let presets = [];
let activePresetIdx = -1;
let dashboardBuilt = false;

function resolvePath(obj, path) {
  const parts = path.split(".");
  let cur = obj;
  for (const p of parts) cur = cur[p];
  return cur;
}

function setPath(obj, path, val) {
  const parts = path.split(".");
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) cur = cur[parts[i]];
  cur[parts[parts.length - 1]] = val;
}

function deepAssign(target, source) {
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === "object" && !Array.isArray(source[key])) {
      if (!target[key]) target[key] = {};
      deepAssign(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
}

function applyPreset(preset) {
  const cfg = window.__CONFIG;
  deepAssign(cfg.LIGHTNING_CFG, preset.LIGHTNING_CFG);
  deepAssign(cfg.COMBO_TIMING, preset.COMBO_TIMING);
  deepAssign(cfg.POST_CFG, preset.POST_CFG);
  deepAssign(cfg.ANIM, preset.ANIM);
  const sparks = JSON.parse(JSON.stringify(preset.SPARKS_CFG));
  sparks.colorStart = parseInt(preset.SPARKS_CFG.colorStart.slice(1), 16);
  sparks.colorEnd = parseInt(preset.SPARKS_CFG.colorEnd.slice(1), 16);
  deepAssign(cfg.SPARKS_CFG, sparks);
  for (const [k, v] of Object.entries(preset.palette)) {
    cfg.palette[k] = parseInt(v.slice(1), 16);
  }
}

function serializeConfig() {
  const src = window.__CONFIG;
  const data = {
    LIGHTNING_CFG: JSON.parse(JSON.stringify(src.LIGHTNING_CFG)),
    COMBO_TIMING: JSON.parse(JSON.stringify(src.COMBO_TIMING)),
    SPARKS_CFG: JSON.parse(JSON.stringify(src.SPARKS_CFG)),
    POST_CFG: JSON.parse(JSON.stringify(src.POST_CFG)),
    ANIM: JSON.parse(JSON.stringify(src.ANIM)),
    palette: {},
  };
  for (const [k, v] of Object.entries(src.palette)) {
    data.palette[k] = "#" + v.toString(16).padStart(6, "0");
  }
  data.SPARKS_CFG.colorStart = "#" + src.SPARKS_CFG.colorStart.toString(16).padStart(6, "0");
  data.SPARKS_CFG.colorEnd = "#" + src.SPARKS_CFG.colorEnd.toString(16).padStart(6, "0");
  return data;
}

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function saveConfig() {
  downloadJSON(serializeConfig(), "config.json");
}

function renderPresets(presetsRow) {
  const label = presetsRow.querySelector("span");
  while (presetsRow.lastChild && presetsRow.lastChild !== label) {
    presetsRow.removeChild(presetsRow.lastChild);
  }
  presets.forEach((preset, idx) => {
    const btn = document.createElement("button");
    btn.title = preset.name;
    const nameSpan = document.createElement("span");
    nameSpan.className = "preset-name";
    nameSpan.textContent = preset.name;
    btn.appendChild(nameSpan);
    const del = document.createElement("span");
    del.className = "preset-del";
    del.textContent = "×";
    del.title = "Delete preset";
    del.addEventListener("click", (e) => { e.stopPropagation(); deletePreset(idx); });
    btn.appendChild(del);
    btn.addEventListener("click", () => { applyPreset(preset); syncDashboard(); activePresetIdx = idx; renderPresets(presetsRow); });
    if (idx === activePresetIdx) btn.classList.add("active");
    presetsRow.appendChild(btn);
  });
  const addBtn = document.createElement("button");
  addBtn.className = "preset-add";
  addBtn.textContent = "+";
  addBtn.title = "Save current config as new preset";
  addBtn.addEventListener("click", addCurrentPreset);
  presetsRow.appendChild(addBtn);
}

function addCurrentPreset() {
  const data = serializeConfig();
  let n = 1;
  while (presets.some(p => p.name === "Custom " + n)) n++;
  data.name = "Custom " + n;
  presets.push(data);
  renderPresets(document.querySelector(".dash-presets"));
}

function deletePreset(idx) {
  if (presets.length <= 1) return;
  const name = presets[idx].name;
  if (!confirm("Delete preset \"" + name + "\"?")) return;
  presets.splice(idx, 1);
  renderPresets(document.querySelector(".dash-presets"));
}

function savePresets() {
  downloadJSON(presets, "presets.json");
}

function collectNumericPaths(obj, prefix) {
  const paths = [];
  for (const key of Object.keys(obj)) {
    const val = obj[key];
    const fullKey = prefix ? prefix + "." + key : key;
    if (key === "colorStart" || key === "colorEnd") continue;
    if (Array.isArray(val)) continue;
    if (typeof val === "object" && val !== null) {
      paths.push(...collectNumericPaths(val, fullKey));
    } else if (typeof val === "number" && !Number.isNaN(val)) {
      paths.push(fullKey);
    }
  }
  return paths;
}

function mutate(count, strength) {
  const cfg = window.__CONFIG;
  const pathPool = [];
  for (const key of Object.keys(cfg)) {
    if (key === "palette") continue;
    pathPool.push(...collectNumericPaths(cfg[key], key));
  }
  if (pathPool.length === 0) return;
  for (let i = 0; i < count; i++) {
    const path = pathPool[Math.floor(Math.random() * pathPool.length)];
    const cur = resolvePath(cfg, path);
    const factor = 1 + (Math.random() - 0.5) * 2 * strength;
    let next;
    const bounds = SLIDER_BOUNDS[path];
    const nearMin = bounds && cur <= bounds.min + Math.max(0.001, (bounds.max - bounds.min) * 0.02);
    if (bounds && cur >= bounds.max * 0.98) {
      next = bounds.max - Math.random() * Math.max(1, (bounds.max - bounds.min) * strength * 0.4);
    } else if (nearMin) {
      next = bounds.min + Math.random() * Math.max(1, (bounds.max - bounds.min) * strength * 0.4);
    } else {
      next = cur * factor;
      if (Number.isInteger(cur)) next = Math.round(next);
    }
    next = Math.max(0, next);
    if (bounds) {
      next = Math.max(bounds.min, Math.min(bounds.max, next));
    }
    next = Math.round(next * 1000) / 1000;
    setPath(cfg, path, next);
  }
  syncDashboard();
}

function syncDashboard() {
  document.querySelectorAll(".dash-row").forEach(row => {
    const cfg = row.dataset.cfg;
    const key = row.dataset.key;
    const type = row.dataset.type;
    if (!cfg || !key) return;
    const val = resolvePath(window.__CONFIG[cfg], key);
    const input = row.querySelector("input");
    if (!input) return;
    if (input.type === "color") {
      input.value = "#" + val.toString(16).padStart(6, "0");
    } else if (input.type === "range") {
      input.value = val;
      const valSpan = row.querySelector(".dash-value");
      if (valSpan) {
        const step = parseFloat(row.dataset.step) || 0.1;
        valSpan.textContent = type === "int" ? String(val) : val.toFixed(step < 0.1 ? 3 : step < 1 ? 2 : step < 5 ? 1 : 0);
      }
    }
  });
}

function initDashboard() {
  if (dashboardBuilt) return;
  const container = document.getElementById("dash-panel");
  if (!container) return;

  const header = document.createElement("div");
  header.className = "dash-header";

  const saveBtn = document.createElement("button");
  saveBtn.id = "dash-save";
  saveBtn.textContent = "💾 Save config.json";
  saveBtn.addEventListener("click", saveConfig);
  header.appendChild(saveBtn);

  const savePresetsBtn = document.createElement("button");
  savePresetsBtn.id = "dash-save-presets";
  savePresetsBtn.textContent = "💾 Save presets.json";
  savePresetsBtn.addEventListener("click", savePresets);
  header.appendChild(savePresetsBtn);

  const presetsRow = document.createElement("div");
  presetsRow.className = "dash-presets";
  const presetsLabel = document.createElement("span");
  presetsLabel.textContent = "Presets:";
  presetsRow.appendChild(presetsLabel);

  fetch("./presets.json").then(r => r.json()).then(loaded => {
    presets = loaded;
    renderPresets(presetsRow);
  }).catch(() => {
    renderPresets(presetsRow);
  });

  header.appendChild(presetsRow);

  const mutateRow = document.createElement("div");
  mutateRow.className = "dash-mutate";
  const mutLabel = document.createElement("span");
  mutLabel.textContent = "Mutations:";
  mutateRow.appendChild(mutLabel);
  const mutCountSlider = document.createElement("input");
  mutCountSlider.type = "range";
  mutCountSlider.id = "mut-count";
  mutCountSlider.min = "1";
  mutCountSlider.max = "100";
  mutCountSlider.value = "10";
  mutCountSlider.step = "1";
  const mutCountVal = document.createElement("span");
  mutCountVal.className = "dash-value";
  mutCountVal.id = "mut-count-val";
  mutCountVal.textContent = "10";
  mutCountSlider.addEventListener("input", () => {
    mutCountVal.textContent = mutCountSlider.value;
  });
  mutateRow.appendChild(mutCountSlider);
  mutateRow.appendChild(mutCountVal);
  const strLabel = document.createElement("span");
  strLabel.textContent = "Str:";
  mutateRow.appendChild(strLabel);
  const mutStrSlider = document.createElement("input");
  mutStrSlider.type = "range";
  mutStrSlider.id = "mut-strength";
  mutStrSlider.min = "0.05";
  mutStrSlider.max = "2.0";
  mutStrSlider.value = "0.4";
  mutStrSlider.step = "0.05";
  const mutStrVal = document.createElement("span");
  mutStrVal.className = "dash-value";
  mutStrVal.id = "mut-str-val";
  mutStrVal.textContent = "0.40";
  mutStrSlider.addEventListener("input", () => {
    mutStrVal.textContent = parseFloat(mutStrSlider.value).toFixed(2);
  });
  mutateRow.appendChild(mutStrSlider);
  mutateRow.appendChild(mutStrVal);
  const mutBtn = document.createElement("button");
  mutBtn.id = "mut-btn";
  mutBtn.textContent = "🔄 Mutate";
  mutBtn.addEventListener("click", () => {
    const cnt = parseInt(mutCountSlider.value);
    const str = parseFloat(mutStrSlider.value);
    mutate(cnt, str);
  });
  mutateRow.appendChild(mutBtn);
  header.appendChild(mutateRow);

  container.appendChild(header);

  try {
    for (const section of CONTROLS) {
    const sec = document.createElement("div");
    sec.className = "dash-section";

    const hdr = document.createElement("div");
    hdr.className = "dash-section-hdr";
    hdr.textContent = section.group;
    hdr.addEventListener("click", () => sec.classList.toggle("collapsed"));
    sec.appendChild(hdr);

    const body = document.createElement("div");
    body.className = "dash-section-body";

    if (section.props) {
      for (const [cfg, key, label, type, min, max, step] of section.props) {
        const row = document.createElement("div");
        row.className = "dash-row";
        row.dataset.cfg = cfg;
        row.dataset.key = key;
        row.dataset.type = type;
        row.dataset.step = step;
        const lbl = document.createElement("span");
        lbl.className = "dash-label";
        lbl.textContent = label;

        if (type === "hex") {
          const input = document.createElement("input");
          input.type = "color";
          const val = resolvePath(window.__CONFIG[cfg], key).toString(16).padStart(6, "0");
          input.value = "#" + val;
          input.addEventListener("input", () => {
            setPath(window.__CONFIG[cfg], key, parseInt(input.value.slice(1), 16));
          });
          row.appendChild(lbl);
          const hKey = cfg + "." + key;
          if (HELP_TEXT[hKey]) { const h = document.createElement("span"); h.className = "dash-help"; h.setAttribute("data-tip", HELP_TEXT[hKey]); h.textContent = "?"; row.appendChild(h); }
          row.appendChild(input);
          body.appendChild(row);
          continue;
        }

        const input = document.createElement("input");
        input.type = "range";
        input.min = min;
        input.max = max;
        input.step = step;
        const initial = resolvePath(window.__CONFIG[cfg], key);
        input.value = initial;

        const valSpan = document.createElement("span");
        valSpan.className = "dash-value";
        valSpan.textContent = type === "int" ? String(initial) : Number(initial).toFixed(step < 0.1 ? 3 : step < 1 ? 2 : step < 5 ? 1 : 0);

        input.addEventListener("input", () => {
          const raw = type === "int" ? parseInt(input.value) : parseFloat(input.value);
          setPath(window.__CONFIG[cfg], key, raw);
          valSpan.textContent = type === "int" ? String(raw) : raw.toFixed(step < 0.1 ? 3 : step < 1 ? 2 : step < 5 ? 1 : 0);
        });

        row.appendChild(lbl);
        const hKey = cfg + "." + key;
        if (HELP_TEXT[hKey]) { const h = document.createElement("span"); h.className = "dash-help"; h.setAttribute("data-tip", HELP_TEXT[hKey]); h.textContent = "?"; row.appendChild(h); }
        row.appendChild(input);
        row.appendChild(valSpan);
        body.appendChild(row);
      }
    }

    sec.appendChild(body);
    container.appendChild(sec);
  }
  } catch (e) {
    console.error("[dashboard] Failed to build sections:", e);
  }
  dashboardBuilt = true;
}

document.addEventListener("DOMContentLoaded", () => {
  const panel = document.createElement("div");
  panel.id = "dash-panel";
  document.body.appendChild(panel);

  let tries = 0;
  const wait = setInterval(() => {
    if (window.__CONFIG) { initDashboard(); clearInterval(wait); }
    else if (++tries > 50) clearInterval(wait);
  }, 100);
});
