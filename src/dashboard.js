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
      ["POST_CFG", "shakeMaxAmp", "Shake amp", "float", 0, 20, 0.5],
      ["POST_CFG", "shakeFreq", "Shake Hz", "float", 10, 60, 1],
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

function saveConfig() {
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
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "config.json";
  a.click();
  URL.revokeObjectURL(a.href);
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
    if (bounds && cur >= bounds.max * 0.98) {
      next = bounds.max - Math.random() * Math.min(5 * strength, bounds.max - bounds.min);
    } else if (cur < 0.001) {
      next = Math.random() * 5 * strength;
    } else {
      next = cur * factor;
      if (Number.isInteger(cur)) next = Math.round(next);
    }
    next = Math.max(0, next);
    if (bounds) {
      next = Math.max(bounds.min, Math.min(bounds.max, next));
    }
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
  const container = document.getElementById("dash-panel");
  if (!container) return;

  const header = document.createElement("div");
  header.className = "dash-header";

  const saveBtn = document.createElement("button");
  saveBtn.id = "dash-save";
  saveBtn.textContent = "💾 Save config.json";
  saveBtn.addEventListener("click", saveConfig);
  header.appendChild(saveBtn);

  const presetsRow = document.createElement("div");
  presetsRow.className = "dash-presets";
  const presetsLabel = document.createElement("span");
  presetsLabel.textContent = "Presets:";
  presetsRow.appendChild(presetsLabel);

  fetch("./presets.json").then(r => r.json()).then(presets => {
    presets.forEach((preset, idx) => {
      const btn = document.createElement("button");
      btn.textContent = preset.name;
      btn.title = preset.name;
      btn.addEventListener("click", () => { applyPreset(preset); syncDashboard(); });
      presetsRow.appendChild(btn);
    });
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
        row.appendChild(input);
        row.appendChild(valSpan);
        body.appendChild(row);
      }
    }

    sec.appendChild(body);
    container.appendChild(sec);
  }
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
