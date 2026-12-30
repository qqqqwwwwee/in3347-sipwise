/* =========================================================
   酌知 Sipwise — interaction logic
   Vanilla JS. All wine data is fictional classroom data.
   Voice is a transparent Wizard-of-Oz simulation: typed text
   stands in for a recognized utterance. No audio is recorded.
   ========================================================= */

const STORAGE_KEY = "sipwise-prototype-v1";

const TYPE_LABEL = {
  red: "红葡萄酒",
  white: "白葡萄酒",
  rosé: "桃红葡萄酒",
  sparkling: "起泡酒",
  any: "都可以"
};

const TASTE_LABEL = {
  lowTannin: "不太涩",
  fruity: "带果香",
  crisp: "清爽些",
  gentleAcid: "酸度柔和",
  light: "轻盈",
  full: "饱满",
  sweet: "半甜 / 甜",
  notSweet: "干型 / 不甜"
};

const TASTE_SUMMARY = {
  lowTannin: "低单宁",
  fruity: "果香明显",
  crisp: "酸度明快",
  gentleAcid: "酸度柔和",
  light: "轻酒体",
  full: "饱满酒体",
  sweet: "半甜 / 甜",
  notSweet: "干型"
};

const FOOD_LABEL = {
  chicken: "烤鸡",
  steak: "牛排 / 烤肉",
  seafood: "海鲜",
  spicy: "辛辣菜",
  salad: "沙拉 / 轻食",
  snack: "小食"
};

const FOOD_CONTEXT = {
  chicken: "烤鸡晚餐",
  steak: "牛排 / 烤肉",
  seafood: "海鲜餐",
  spicy: "辛辣晚餐",
  salad: "沙拉轻食",
  snack: "小食时刻"
};

const OCCASION_LABEL = {
  friends: "朋友小聚",
  solo: "一个人的电影",
  date: "约会",
  gift: "送人"
};

const LEVEL = {
  body: { 1: "轻盈", 2: "轻", 3: "中等", 4: "饱满", 5: "厚重" },
  tannin: { 1: "低", 2: "偏低", 3: "中等", 4: "偏高", 5: "高" },
  acidity: { 1: "低", 2: "偏低", 3: "中等", 4: "偏高", 5: "高" },
  sweetness: { 1: "干型", 2: "偏干", 3: "半甜", 4: "甜", 5: "很甜" },
  fruit: { 1: "淡", 2: "轻", 3: "中等", 4: "明显", 5: "浓郁" },
  oak: { 0: "无", 1: "很轻", 2: "轻", 3: "中等", 4: "明显", 5: "重" }
};

const WINES = [
  {
    id: "w1",
    name: "云岭黑皮诺",
    en: "Cloud Ridge Pinot Noir",
    vintage: 2022,
    grape: "黑皮诺",
    region: "中国 · 宁夏",
    type: "red",
    style: "轻酒体红",
    price: 128,
    body: 2, tannin: 1, acidity: 3, sweetness: 1, fruit: 4, oak: 1,
    aromas: ["红樱桃", "草莓", "淡淡泥土"],
    pair: ["chicken", "seafood", "salad"],
    summary: "红果香清晰，单宁轻，入口比较柔和。配烤鸡时不会压过鸡肉本身的香味。",
    detail: "这是一瓶偏轻盈的红葡萄酒。颜色较浅，果香以红樱桃和草莓为主，收口不重。适合不想喝太重、又希望有一点红酒存在感的晚餐。",
    shortA: "YUNLING",
    shortB: "PINOT NOIR",
    tint: "#eee0d8",
    glassA: "#76323c",
    glassB: "#2b1118",
    labelBg: "#f3e7d3",
    labelInk: "#5b2a2a",
    cap: "#2c1b15",
    featured: 10
  },
  {
    id: "w2",
    name: "南坡梅洛",
    en: "South Slope Merlot",
    vintage: 2021,
    grape: "梅洛",
    region: "智利 · 中央山谷",
    type: "red",
    style: "柔顺红",
    price: 118,
    body: 3, tannin: 2, acidity: 2, sweetness: 1, fruit: 4, oak: 2,
    aromas: ["李子", "黑樱桃", "一点可可"],
    pair: ["chicken", "steak", "snack"],
    summary: "果香饱满，单宁柔和，酸度不高。和烤鸡、意面或小食都容易搭。",
    detail: "梅洛的果香通常更圆润。这瓶以李子和黑樱桃为主，单宁不扎口，酸度也不尖，适合想喝红酒又不想被涩味拦住的人。",
    shortA: "SOUTH SLOPE",
    shortB: "MERLOT",
    tint: "#f0e2d4",
    glassA: "#61301f",
    glassB: "#2e1310",
    labelBg: "#e7d3b4",
    labelInk: "#3c2414",
    cap: "#2a1a12",
    featured: 9
  },
  {
    id: "w3",
    name: "海风长相思",
    en: "Sea Breeze Sauvignon Blanc",
    vintage: 2023,
    grape: "长相思",
    region: "新西兰 · 马尔堡",
    type: "white",
    style: "清爽白",
    price: 138,
    body: 1, tannin: 1, acidity: 4, sweetness: 1, fruit: 3, oak: 0,
    aromas: ["青柠", "青草", "西柚"],
    pair: ["seafood", "salad"],
    summary: "酸度明亮，柑橘和青草气息清楚。适合海鲜、沙拉和不想厚重的晚餐。",
    detail: "香气偏青绿，入口酸度比较明亮。冰镇后配海鲜或带柠檬汁的沙拉会很干净，不适合怕酸的人。",
    shortA: "SEA BREEZE",
    shortB: "SAUVIGNON",
    tint: "#e3e9dc",
    glassA: "#c9c77c",
    glassB: "#7d8242",
    labelBg: "#edf0dd",
    labelInk: "#2f4b35",
    cap: "#384a29",
    featured: 8
  },
  {
    id: "w4",
    name: "石泉霞多丽",
    en: "Stone Spring Chardonnay",
    vintage: 2022,
    grape: "霞多丽",
    region: "法国 · 勃艮第",
    type: "white",
    style: "圆润白",
    price: 158,
    body: 3, tannin: 1, acidity: 3, sweetness: 1, fruit: 3, oak: 3,
    aromas: ["苹果", "黄油", "烤坚果"],
    pair: ["chicken", "seafood", "salad"],
    summary: "口感圆润，有苹果和一点奶油感，酸度中等。配奶油酱或烤鸡更合适。",
    detail: "这瓶白酒比长相思更圆润，带一点橡木带来的奶油和坚果感。适合不太喜欢尖锐酸度、又想喝白葡萄酒的人。",
    shortA: "STONE SPRING",
    shortB: "CHARDONNAY",
    tint: "#f1e8d2",
    glassA: "#d9b86a",
    glassB: "#8d6a2e",
    labelBg: "#f4e9cb",
    labelInk: "#57421f",
    cap: "#533d1e",
    featured: 6
  },
  {
    id: "w5",
    name: "山谷西拉",
    en: "Valley Syrah",
    vintage: 2021,
    grape: "西拉",
    region: "澳大利亚 · 巴罗萨",
    type: "red",
    style: "饱满红",
    price: 148,
    body: 4, tannin: 4, acidity: 3, sweetness: 1, fruit: 4, oak: 3,
    aromas: ["黑莓", "黑胡椒", "烟熏"],
    pair: ["steak", "spicy", "snack"],
    summary: "酒体饱满、单宁明显，黑莓和黑胡椒气息突出。适合牛排、烤肉和味道浓的菜。",
    detail: "这不是一瓶“轻”的酒。黑莓、黑胡椒和烟熏感都比较明显，单宁扎实。配油脂丰富的烤肉会比单喝更舒服。",
    shortA: "VALLEY",
    shortB: "SYRAH",
    tint: "#e8ddd5",
    glassA: "#3f1e1f",
    glassB: "#160a0d",
    labelBg: "#e9d9c1",
    labelInk: "#4a2a1d",
    cap: "#241511",
    featured: 7
  },
  {
    id: "w6",
    name: "晚风桃红",
    en: "Evening Breeze Rosé",
    vintage: 2023,
    grape: "歌海娜 / 神索",
    region: "法国 · 普罗旺斯",
    type: "rosé",
    style: "干型桃红",
    price: 98,
    body: 2, tannin: 1, acidity: 3, sweetness: 1, fruit: 3, oak: 0,
    aromas: ["草莓", "白桃", "柑橘"],
    pair: ["salad", "seafood", "snack"],
    summary: "干型桃红，果香轻快，酸度清爽。冰一下配沙拉或小食，负担不大。",
    detail: "颜色来自短暂浸皮，口感却是干的。草莓和白桃香气轻，酸度清爽，适合不想喝红酒、又觉得白酒太酸的时候。",
    shortA: "EVENING",
    shortB: "ROSÉ",
    tint: "#f3e1dc",
    glassA: "#e7a8a0",
    glassB: "#b56062",
    labelBg: "#f7e8df",
    labelInk: "#7a3b44",
    cap: "#7d3a3c",
    featured: 8
  },
  {
    id: "w7",
    name: "星夜卡瓦",
    en: "Starry Night Cava",
    vintage: 2022,
    grape: "马家婆",
    region: "西班牙 · 佩内德斯",
    type: "sparkling",
    style: "干型起泡",
    price: 108,
    body: 1, tannin: 1, acidity: 4, sweetness: 1, fruit: 2, oak: 1,
    aromas: ["青苹果", "柠檬", "面包香"],
    pair: ["snack", "seafood", "salad"],
    summary: "气泡细，酸度清爽，带一点烤面包香。适合开场小食或海鲜。",
    detail: "这是用传统方法酿造的干型起泡酒。气泡细，酸度明亮，带一点面包和坚果香。配炸物或小食会显得轻快。",
    shortA: "STARRY",
    shortB: "CAVA",
    tint: "#ede8d7",
    glassA: "#d3c58f",
    glassB: "#8b7d4b",
    labelBg: "#f1ede1",
    labelInk: "#423c2c",
    cap: "#948045",
    featured: 7
  },
  {
    id: "w8",
    name: "南麓赤霞珠",
    en: "Southern Foot Cabernet",
    vintage: 2020,
    grape: "赤霞珠",
    region: "智利 · 迈坡谷",
    type: "red",
    style: "醇厚红",
    price: 88,
    body: 4, tannin: 4, acidity: 3, sweetness: 1, fruit: 4, oak: 3,
    aromas: ["黑加仑", "青椒", "雪松"],
    pair: ["steak", "snack"],
    summary: "结构比较扎实，单宁明显，黑加仑和青椒气息突出。配油脂多的烤肉更合适。",
    detail: "赤霞珠的单宁通常更有存在感。这瓶果香不算少，但收口偏干，配油脂多的烤肉会比单喝更舒服。",
    shortA: "SOUTH FOOT",
    shortB: "CABERNET",
    tint: "#e8ddd3",
    glassA: "#432020",
    glassB: "#140709",
    labelBg: "#e0cfb6",
    labelInk: "#3d2a1f",
    cap: "#221410",
    featured: 5
  },
  {
    id: "w9",
    name: "琥珀琼瑶浆",
    en: "Amber Gewürztraminer",
    vintage: 2022,
    grape: "琼瑶浆",
    region: "法国 · 阿尔萨斯",
    type: "white",
    style: "半甜白",
    price: 145,
    body: 2, tannin: 1, acidity: 2, sweetness: 3, fruit: 4, oak: 1,
    aromas: ["荔枝", "玫瑰", "蜂蜜"],
    pair: ["spicy", "seafood", "salad"],
    summary: "半甜，香气浓，荔枝和玫瑰味明显。适合辛辣菜，也可以当作一杯甜味更清楚的入门酒。",
    detail: "香气非常外放，荔枝和玫瑰很容易认。它是半甜型，酸度不高，配辣一点的食物时比干型酒更舒服。",
    shortA: "AMBER",
    shortB: "GEWURZ",
    tint: "#f2e7c8",
    glassA: "#e1b65a",
    glassB: "#9a711e",
    labelBg: "#f6e4b9",
    labelInk: "#6d4b19",
    cap: "#7d5a1d",
    featured: 6
  },
  {
    id: "w10",
    name: "河岸佳美",
    en: "Riverbank Gamay",
    vintage: 2021,
    grape: "佳美",
    region: "法国 · 薄若莱",
    type: "red",
    style: "轻酒体红",
    price: 98,
    body: 2, tannin: 1, acidity: 4, sweetness: 1, fruit: 4, oak: 0,
    aromas: ["樱桃", "草莓", "紫罗兰"],
    pair: ["chicken", "salad", "snack"],
    summary: "轻酒体，红果香明显，酸度比较活泼。适合想喝红酒但不想太重的人。",
    detail: "佳美通常轻盈、果香直接。这瓶樱桃和草莓味明显，酸度活泼，单宁很低，冰一下也能配烤鸡。",
    shortA: "RIVERBANK",
    shortB: "GAMAY",
    tint: "#eedfdd",
    glassA: "#a54758",
    glassB: "#5a1d29",
    labelBg: "#f0e3e0",
    labelInk: "#6b2f39",
    cap: "#4a1b22",
    featured: 8
  }
];

let bottleUid = 0;

function emptyPrefs() {
  return { type: "any", budgetMax: null, tastes: [], food: null, occasion: null };
}

function clonePrefs(p) {
  return {
    type: p?.type || "any",
    budgetMax: p?.budgetMax ?? null,
    tastes: Array.isArray(p?.tastes) ? [...p.tastes] : [],
    food: p?.food || null,
    occasion: p?.occasion || null
  };
}

let state = {
  screen: "home",
  prefs: emptyPrefs(),
  saved: [],
  notes: [],
  selectedCompare: [],
  detailId: null,
  returnTo: "results",
  detailScroll: 0,
  loading: false,
  searchRun: 0,
  showAllResults: false,
  pendingToast: null,
  relaxOptions: [],
  tastingWineId: null,
  tastingDraft: null,
  justUpdatedProfile: false
};

let searchTimer = null;
let toastTimer = null;
let toastAction = null;
let voiceTimerA = null;
let voiceTimerB = null;
let filterBase = emptyPrefs();

const voice = {
  stage: "input",
  base: emptyPrefs(),
  text: "",
  parsed: null,
  preview: null,
  missing: [],
  question: null,
  runId: 0,
  error: ""
};

/* ---------- Utility ---------- */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function wineById(id) {
  return WINES.find((w) => w.id === id) || null;
}

function clamp(value, min = 1, max = 5) {
  return Math.max(min, Math.min(max, value));
}

function formatDate(value) {
  const d = value ? new Date(value) : new Date();
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

function contextLabel(prefs) {
  if (prefs.food) return FOOD_CONTEXT[prefs.food] || "未注明场合";
  if (prefs.occasion) return OCCASION_LABEL[prefs.occasion] || "未注明场合";
  return "未注明场合";
}

function hasAnyPrefs(p) {
  return Boolean(
    (p.type && p.type !== "any") ||
    p.budgetMax != null ||
    (p.tastes && p.tastes.length) ||
    p.food ||
    p.occasion
  );
}

function prefsSummary(p) {
  const items = [];
  if (p.type && p.type !== "any") items.push({ id: "type", label: TYPE_LABEL[p.type] || p.type });
  if (p.budgetMax != null) items.push({ id: "budget", label: `≤ ¥${p.budgetMax}` });
  for (const t of p.tastes || []) {
    items.push({ id: `taste:${t}`, label: TASTE_SUMMARY[t] || TASTE_LABEL[t] || t });
  }
  if (p.food) items.push({ id: "food", label: `配${FOOD_LABEL[p.food] || p.food}` });
  if (p.occasion) items.push({ id: "occasion", label: OCCASION_LABEL[p.occasion] || p.occasion });
  return items;
}

function countLabel(n) {
  return `${n} 瓶`;
}

/* ---------- Bottle illustration ---------- */

function bottleSVG(w, extraClass = "") {
  const u = `b${++bottleUid}`;
  return `
    <svg class="wine-bottle ${extraClass}" viewBox="0 0 120 340" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${u}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${w.glassA}"/>
          <stop offset=".58" stop-color="${w.glassA}"/>
          <stop offset="1" stop-color="${w.glassB}"/>
        </linearGradient>
      </defs>
      <path d="M50 22h20v38c0 14 12 25 22 38 9 11 13 23 13 37v166c0 11-9 20-20 20H55c-11 0-20-9-20-20V135c0-14 4-26 13-37 10-13 22-24 22-38V22Z" fill="url(#${u})"/>
      <rect x="48" y="12" width="24" height="30" rx="6" fill="${w.cap}"/>
      <path d="M43 94c-9 12-11 25-11 42v151" stroke="#fff" stroke-opacity=".18" stroke-width="3" stroke-linecap="round"/>
      <rect x="25" y="195" width="70" height="96" rx="4" fill="${w.labelBg}"/>
      <rect x="30" y="201" width="60" height="84" rx="2" fill="none" stroke="${w.labelInk}" stroke-opacity=".24"/>
      <text x="60" y="220" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="6.2" letter-spacing="1.2" fill="${w.labelInk}">${esc(w.shortA)}</text>
      <text x="60" y="233" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="6.2" letter-spacing=".9" fill="${w.labelInk}">${esc(w.shortB)}</text>
      <line x1="35" y1="244" x2="85" y2="244" stroke="${w.labelInk}" stroke-opacity=".3" stroke-width=".7"/>
      <text x="60" y="262" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="11" letter-spacing=".8" fill="${w.labelInk}">${w.vintage}</text>
      <text x="60" y="275" text-anchor="middle" font-family="'Microsoft YaHei', 'Segoe UI', sans-serif" font-size="5.7" letter-spacing=".3" fill="${w.labelInk}" opacity=".82">750 ml</text>
    </svg>`;
}

/* ---------- Persistence ---------- */

function normalizePrefs(p) {
  const base = emptyPrefs();
  if (!p || typeof p !== "object") return base;
  const validTypes = ["any", "red", "white", "rosé", "sparkling"];
  base.type = validTypes.includes(p.type) ? p.type : "any";
  base.budgetMax = Number.isFinite(Number(p.budgetMax)) && p.budgetMax != null ? Number(p.budgetMax) : null;
  const validTastes = Object.keys(TASTE_LABEL);
  base.tastes = Array.isArray(p.tastes) ? [...new Set(p.tastes.filter((t) => validTastes.includes(t)))] : [];
  base.food = p.food && FOOD_LABEL[p.food] ? p.food : null;
  base.occasion = p.occasion && OCCASION_LABEL[p.occasion] ? p.occasion : null;
  return base;
}

function loadStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    state.prefs = normalizePrefs(data.prefs);
    if (Array.isArray(data.saved)) {
      state.saved = data.saved
        .filter((s) => s && s.wineId && wineById(s.wineId))
        .map((s) => ({
          wineId: s.wineId,
          savedAt: s.savedAt || new Date().toISOString(),
          context: s.context || "未注明场合",
          prefs: normalizePrefs(s.prefs)
        }));
    }
    if (Array.isArray(data.notes)) {
      state.notes = data.notes
        .filter((n) => n && n.wineId && wineById(n.wineId))
        .map((n) => ({
          id: n.id || `n_${Date.now()}_${Math.random().toString(16).slice(2)}`,
          wineId: n.wineId,
          overall: ["like", "neutral", "dislike"].includes(n.overall) ? n.overall : "neutral",
          tags: Array.isArray(n.tags) ? n.tags : [],
          text: typeof n.text === "string" ? n.text : "",
          createdAt: n.createdAt || new Date().toISOString()
        }));
    }
  } catch (e) {
    // Local storage is optional; prototype still works in memory.
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      prefs: state.prefs,
      saved: state.saved,
      notes: state.notes
    }));
  } catch (e) {
    // Ignore storage failures; the session remains usable.
  }
}

/* ---------- Results computation ---------- */

function scoreWine(w, p) {
  let score = 0;
  if (p.type && p.type !== "any" && w.type === p.type) score += 2;
  if (p.budgetMax != null) {
    score += Math.max(0, (p.budgetMax - w.price) / Math.max(1, p.budgetMax)) * 1.5;
  }
  if (p.tastes.includes("lowTannin")) score += (5 - w.tannin) * 1.5;
  if (p.tastes.includes("fruity")) score += w.fruit * 1.3;
  if (p.tastes.includes("crisp")) score += w.acidity * 1.2;
  if (p.tastes.includes("gentleAcid")) score += (5 - w.acidity) * 1.2;
  if (p.tastes.includes("light")) score += (5 - w.body) * 0.9;
  if (p.tastes.includes("full")) score += w.body * 1.1;
  if (p.tastes.includes("sweet")) score += w.sweetness * 1.2;
  if (p.tastes.includes("notSweet")) score += (5 - w.sweetness) * 0.9;
  if (p.food && w.pair.includes(p.food)) score += 2.7;
  if (!hasAnyPrefs(p)) score += w.featured * 3;
  else score += w.featured * 0.08;
  return score;
}

function getResults(p) {
  const filtered = WINES.filter((w) => {
    if (p.type && p.type !== "any" && w.type !== p.type) return false;
    if (p.budgetMax != null && w.price > p.budgetMax) return false;
    if (p.tastes.includes("lowTannin") && w.tannin > 2) return false;
    if (p.tastes.includes("fruity") && w.fruit < 4) return false;
    if (p.tastes.includes("crisp") && w.acidity < 3) return false;
    if (p.tastes.includes("gentleAcid") && w.acidity > 3) return false;
    if (p.tastes.includes("light") && w.body > 2) return false;
    if (p.tastes.includes("full") && w.body < 4) return false;
    if (p.tastes.includes("sweet") && w.sweetness < 3) return false;
    if (p.tastes.includes("notSweet") && w.sweetness > 2) return false;
    if (p.food && !w.pair.includes(p.food)) return false;
    return true;
  });
  return filtered.sort((a, b) => scoreWine(b, p) - scoreWine(a, p) || b.featured - a.featured);
}

const PAIR_REASON = {
  chicken: "配烤鸡时，果香和鸡肉的香味容易接上。",
  steak: "配牛排或烤肉时，酒的浓度不会显得单薄。",
  seafood: "配海鲜时不会盖住鲜味，也不会过于厚重。",
  spicy: "配辛辣菜时，果香能接住辣味。",
  salad: "配沙拉或轻食时比较清爽，不抢味。",
  snack: "配小食轻松，不需要很重的结构。"
};

function buildReasons(w, p) {
  const reasons = [];
  if (p.tastes.includes("lowTannin") && w.tannin <= 2) {
    reasons.push(`单宁${LEVEL.tannin[w.tannin]}，入口更柔和。`);
  }
  if (p.tastes.includes("fruity") && w.fruit >= 3) {
    reasons.push(`有${w.aromas.slice(0, 2).join("、")}的香气，果香${LEVEL.fruit[w.fruit]}。`);
  }
  if (p.tastes.includes("crisp")) {
    reasons.push(`酸度${LEVEL.acidity[w.acidity]}，喝起来更清爽。`);
  }
  if (p.tastes.includes("gentleAcid")) {
    reasons.push(`酸度${LEVEL.acidity[w.acidity]}，不会太尖。`);
  }
  if (p.tastes.includes("light") && w.body <= 2) {
    reasons.push(`酒体${LEVEL.body[w.body]}，不厚重。`);
  }
  if (p.tastes.includes("full") && w.body >= 4) {
    reasons.push(`酒体${LEVEL.body[w.body]}，更有存在感。`);
  }
  if (p.tastes.includes("sweet") && w.sweetness >= 3) {
    reasons.push(`偏${LEVEL.sweetness[w.sweetness]}，${w.aromas[0]}香更明显。`);
  }
  if (p.tastes.includes("notSweet") && w.sweetness <= 2) {
    reasons.push("干型，收口不甜。");
  }
  if (p.food && w.pair.includes(p.food)) {
    reasons.push(PAIR_REASON[p.food]);
  }
  if (p.budgetMax != null && w.price <= p.budgetMax) {
    reasons.push(`参考价 ¥${w.price}，在你的 ¥${p.budgetMax} 预算内。`);
  }
  if (reasons.length < 2) {
    reasons.push(`${LEVEL.body[w.body]}酒体，${w.aromas[0]}和${w.aromas[1]}的香气。`);
  }
  return [...new Set(reasons)].slice(0, 3);
}

function matchTags(w, p) {
  const tags = [];
  if (p.tastes.includes("lowTannin") && w.tannin <= 2) tags.push("低单宁");
  if (p.tastes.includes("fruity") && w.fruit >= 4) tags.push("果香明显");
  if (p.tastes.includes("crisp") && w.acidity >= 4) tags.push("酸度明快");
  if (p.tastes.includes("gentleAcid") && w.acidity <= 3) tags.push("酸度柔和");
  if (p.tastes.includes("light") && w.body <= 2) tags.push("轻盈");
  if (p.tastes.includes("full") && w.body >= 4) tags.push("饱满");
  if (p.tastes.includes("sweet") && w.sweetness >= 3) tags.push("半甜");
  if (p.tastes.includes("notSweet") && w.sweetness <= 2) tags.push("干型");
  if (p.food && w.pair.includes(p.food)) tags.push(`配${FOOD_LABEL[p.food]}`);
  if (p.budgetMax != null && w.price <= p.budgetMax) tags.push("预算内");
  return tags.slice(0, 3);
}

function prefsBarHTML(p, { interactive = true } = {}) {
  const items = prefsSummary(p);
  const chips = items.map((item) => {
    if (!interactive) {
      return `<span class="filter-chip">${esc(item.label)}</span>`;
    }
    return `<button class="filter-chip" type="button" data-remove="${esc(item.id)}" aria-label="移除条件：${esc(item.label)}">${esc(item.label)} <span class="x" aria-hidden="true">×</span></button>`;
  }).join("");
  const add = interactive
    ? `<button class="filter-chip-add" type="button" data-action="openFilters">＋ 加一条</button>`
    : "";
  return `<div class="filter-bar" aria-label="当前线索">
    <span class="filter-bar-label">当前线索</span>
    ${chips || `<span class="filter-bar-label">还没有条件，先看看全部</span>`}
    ${add}
  </div>`;
}

function resultsTitle(p, count) {
  if (!hasAnyPrefs(p)) return count ? `${count} 瓶，先随便看看` : "先随便看看";
  if (count === 0) return "这次没有刚好合适的";
  const context = p.food ? `为${FOOD_LABEL[p.food]}晚餐` : p.occasion ? OCCASION_LABEL[p.occasion] : "按你的口味";
  return `${context}，找到 ${count} 瓶`;
}

function resultsSub(p, count) {
  if (!hasAnyPrefs(p)) return "还没有加条件。点开任意一瓶，看看它的口感线索。";
  if (!count) return "先别重新开始。松开一格，再看一眼。";
  return `共 ${count} 瓶。点开看为什么，返回时条件会留在原处。`;
}

/* ---------- Render: results ---------- */

function resultsTitleParts(p, count) {
  if (!hasAnyPrefs(p) || count === 0) return null;
  const context = p.food ? `为${FOOD_LABEL[p.food]}晚餐` : p.occasion ? OCCASION_LABEL[p.occasion] : "按你的口味";
  return { before: `${context}，`, after: `找到 ${count} 瓶` };
}

function resultsHeaderHTML(p, { loading = false, count = 0 } = {}) {
  const title = loading ? "正在按你的线索排序…" : resultsTitle(p, count);
  const parts = loading ? null : resultsTitleParts(p, count);
  const titleHTML = parts
    ? `<span class="title-part">${esc(parts.before)}</span><wbr><span class="title-part">${esc(parts.after)}</span>`
    : esc(title);
  const sub = loading ? "预算、口感、配餐会一起参与排序。" : resultsSub(p, count);
  return `
    <div class="results-top">
      <div>
        <p class="eyebrow">选酒结果</p>
        <h1 id="resultsTitle" tabindex="-1">${titleHTML}</h1>
        <p class="results-sub">${esc(sub)}</p>
      </div>
      <div class="results-actions">
        <button class="btn btn-quiet btn-small" type="button" data-action="openFilters">调整线索</button>
        <button class="btn btn-quiet btn-small" type="button" data-action="voice">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none"><rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.8 21h6.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          语音补充
        </button>
      </div>
    </div>
    ${prefsBarHTML(p)}`;
}

function resultCardHTML(w, p) {
  const compared = state.selectedCompare.includes(w.id);
  const reasons = buildReasons(w, p);
  const tags = matchTags(w, p);
  return `
    <article class="wine-card ${compared ? "is-compared" : ""}" data-wine-card="${w.id}" style="--wine-tint:${w.tint}">
      <div class="card-art">
        <span class="type-flag">${esc(TYPE_LABEL[w.type])}</span>
        ${bottleSVG(w)}
      </div>
      <div class="card-body">
        <div class="card-meta">
          ${tags.map((tag) => `<span class="match-tag">${esc(tag)}</span>`).join("")}
        </div>
        <h2 class="card-title">${esc(w.name)}</h2>
        <p class="card-sub">${w.vintage} · ${esc(w.grape)} · ${esc(w.region)}</p>
        <ul class="card-reasons">
          ${reasons.slice(0, 2).map((r) => `<li>${esc(r)}</li>`).join("")}
        </ul>
        <div class="card-foot">
          <div>
            <span class="price">¥${w.price}<small>/ 750 ml</small></span>
            <span class="price-note">参考价 · 非销售</span>
          </div>
          <span class="match-tag ${p.budgetMax != null ? "" : ""}">${esc(w.style)}</span>
        </div>
        <div class="card-actions">
          <button class="btn btn-primary" type="button" data-action="openDetail" data-id="${w.id}">查看详情</button>
          <button class="compare-toggle" type="button" data-action="compare" data-id="${w.id}" aria-pressed="${compared}">${compared ? "已选对比" : "对比"}</button>
        </div>
      </div>
    </article>`;
}

function loadingHTML() {
  return `
    <div class="loading-wrap" aria-busy="true">
      <div class="loading-status"><span class="spinner" aria-hidden="true"></span>正在匹配口感、价格和配餐…</div>
      <div class="skeleton-grid" aria-hidden="true">
        <div class="skeleton-card"><div class="skeleton-shimmer"></div></div>
        <div class="skeleton-card"><div class="skeleton-shimmer"></div></div>
        <div class="skeleton-card"><div class="skeleton-shimmer"></div></div>
      </div>
    </div>`;
}

function relaxSuggestions(p) {
  if (!hasAnyPrefs(p)) return [];
  const out = [];
  const originalCount = getResults(p).length;
  const add = (label, next) => {
    const n = getResults(next).length;
    if (n > 0 && n !== originalCount) {
      const key = JSON.stringify(next);
      if (!out.some((o) => o.key === key)) out.push({ label, prefs: clonePrefs(next), count: n, key });
    }
  };

  if (p.budgetMax != null) {
    const relaxed = clonePrefs(p);
    relaxed.budgetMax = null;
    const all = getResults(relaxed);
    if (all.length) {
      const cheapest = Math.min(...all.map((w) => w.price));
      relaxed.budgetMax = cheapest;
      add(`放宽预算到 ¥${cheapest}`, relaxed);
    }
  }

  for (const t of p.tastes) {
    const next = clonePrefs(p);
    next.tastes = next.tastes.filter((x) => x !== t);
    add(`去掉“${TASTE_SUMMARY[t] || TASTE_LABEL[t]}”`, next);
  }

  if (p.type !== "any") {
    const next = clonePrefs(p);
    next.type = "any";
    add("不限酒的类型", next);
  }

  const removeActions = [];
  if (p.budgetMax != null) {
    removeActions.push({ label: "不限预算", apply: (q) => { q.budgetMax = null; } });
  }
  for (const t of p.tastes) {
    removeActions.push({
      label: `去掉“${TASTE_SUMMARY[t] || TASTE_LABEL[t]}”`,
      apply: (q) => { q.tastes = q.tastes.filter((x) => x !== t); }
    });
  }
  if (p.type !== "any") {
    removeActions.push({ label: "不限酒的类型", apply: (q) => { q.type = "any"; } });
  }
  if (p.food) {
    removeActions.push({ label: "不限配餐", apply: (q) => { q.food = null; } });
  }
  if (p.occasion) {
    removeActions.push({ label: "不限场合", apply: (q) => { q.occasion = null; } });
  }

  if (p.food) {
    const next = clonePrefs(p);
    next.food = null;
    add("不限配餐", next);
  }

  // If no single constraint is enough, offer a one-click two-constraint relaxation.
  if (!out.length) {
    for (let i = 0; i < removeActions.length; i += 1) {
      for (let j = i + 1; j < removeActions.length; j += 1) {
        const next = clonePrefs(p);
        removeActions[i].apply(next);
        removeActions[j].apply(next);
        add(`${removeActions[i].label} + ${removeActions[j].label}`, next);
      }
    }
  }

  // Prefer a budget relaxation first, then the option that returns the most bottles.
  out.sort((a, b) => {
    const ab = a.label.startsWith("放宽预算") ? 0 : 1;
    const bb = b.label.startsWith("放宽预算") ? 0 : 1;
    return ab - bb || b.count - a.count;
  });
  return out.slice(0, 2);
}

function emptyArtSVG() {
  return `
    <svg viewBox="0 0 360 260" role="presentation" aria-hidden="true">
      <rect width="360" height="260" rx="28" fill="#f0e5d2"/>
      <circle cx="286" cy="65" r="36" fill="#e4b778"/>
      <path d="M44 210h272" stroke="#c9b291" stroke-width="2"/>
      <g stroke="#9b8060" stroke-width="2" fill="none">
        <path d="M93 92h19v32c0 14 11 25 24 29v30H69v-30c13-4 24-15 24-29V92Z" fill="#fff7e9"/>
        <path d="M82 154c12-4 28-4 40 0" stroke="#b55b58" stroke-width="6" stroke-linecap="round"/>
      </g>
      <g stroke="#9b8060" stroke-width="2" fill="none">
        <path d="M184 72h30v70c0 14 16 28 26 42 5 7 7 17 7 26" fill="#fff7e9"/>
        <path d="M181 199h44" />
        <path d="M192 208v25M213 208v25" />
      </g>
      <circle cx="287" cy="188" r="20" fill="#e4c9a6"/>
      <path d="M279 188c5-10 16-10 20-2M282 199c7 4 15 2 20-4" stroke="#7d8f61" stroke-width="3" stroke-linecap="round" fill="none"/>
    </svg>`;
}

function emptyStateHTML(p) {
  state.relaxOptions = relaxSuggestions(p);
  const suggestions = state.relaxOptions;
  const chips = prefsSummary(p).map((item) => `<span class="summary-pill">${esc(item.label)}</span>`).join("");
  return `
    <div class="empty-state">
      <div>
        <p class="eyebrow">没有刚好合适的</p>
        <h2>条件叠得有点紧。</h2>
        <p>0 瓶同时满足全部条件。不是没有好酒，只是这几条线索叠在一起太窄了。</p>
        <div class="saved-summary">${chips}</div>
        <div class="empty-actions">
          ${suggestions.map((s, i) => `<button class="btn ${i === 0 ? "btn-primary" : "btn-quiet"}" type="button" data-relax="${i}">${esc(s.label)} · ${s.count} 瓶</button>`).join("")}
          <button class="btn btn-quiet" type="button" data-action="openFilters">改条件</button>
          <button class="btn btn-quiet" type="button" data-action="clearAll">清空全部</button>
        </div>
      </div>
      <div class="empty-art">${emptyArtSVG()}</div>
    </div>`;
}

function renderResults() {
  const header = $("#resultsHeader");
  const content = $("#resultsContent");
  const p = state.prefs;

  if (state.loading) {
    header.innerHTML = resultsHeaderHTML(p, { loading: true });
    content.innerHTML = loadingHTML();
    content.setAttribute("aria-busy", "true");
    $("#compareTray").hidden = true;
    return;
  }

  const results = getResults(p);
  state.lastResultsCount = results.length;
  state.selectedCompare = state.selectedCompare.filter((id) => results.some((w) => w.id === id));
  const visible = state.showAllResults ? results : results.slice(0, 3);

  header.innerHTML = resultsHeaderHTML(p, { count: results.length });
  content.removeAttribute("aria-busy");
  if (!results.length) {
    content.innerHTML = emptyStateHTML(p);
  } else {
    content.innerHTML = `
      <div class="results-meta">
        <span class="result-count"><strong>${results.length}</strong> 瓶符合现在的范围${results.length > visible.length ? ` · 先显示最贴合的 ${visible.length} 瓶` : ""}</span>
        <span>按与线索的贴合度排序 · 不是“最好”的排名</span>
      </div>
      <div class="wine-grid">
        ${visible.map((w) => resultCardHTML(w, p)).join("")}
      </div>
      ${results.length > visible.length ? `<div class="results-more"><button class="btn btn-quiet" type="button" data-action="showAllResults">显示其余 ${results.length - visible.length} 瓶</button></div>` : ""}`;
  }
  renderCompareTray();
}

function renderCompareTray() {
  const tray = $("#compareTray");
  const results = getResults(state.prefs);
  const selected = state.selectedCompare.map(wineById).filter(Boolean);
  if (state.screen !== "results" || state.loading || !results.length || selected.length === 0) {
    tray.hidden = true;
    return;
  }
  tray.hidden = false;
  const text = $("#compareTrayText");
  if (!selected.length) text.textContent = "选两瓶，看看差异";
  else if (selected.length === 1) text.textContent = `已选 1 / 2 · ${selected[0].name}`;
  else text.textContent = `已选 2 / 2 · ${selected[0].name} + ${selected[1].name}`;
  $("#openCompare").disabled = selected.length !== 2;
  $("#clearCompare").disabled = selected.length === 0;
}

/* ---------- Voice parsing / dialogue ---------- */

const CN_DIGITS = { 零: 0, 〇: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };

function cnNumber(raw) {
  const s = raw.replace(/[块元]/g, "").trim();
  if (!s) return null;
  if (/^\d+$/.test(s)) return Number(s);
  if (s.includes("千")) {
    const [left, right] = s.split("千");
    const thousand = left ? (CN_DIGITS[left] ?? 1) : 1;
    let rest = 0;
    if (right) {
      if (right.includes("百")) {
        const [h, tail] = right.split("百");
        rest += (h ? CN_DIGITS[h] ?? 1 : 1) * 100;
        if (tail) rest += cnNumber(tail) || 0;
      } else if (right.includes("十")) {
        rest += cnNumber(right) || 0;
      } else if (CN_DIGITS[right] != null) {
        rest += CN_DIGITS[right] * 100;
      }
    }
    return thousand * 1000 + rest;
  }
  if (s.includes("百")) {
    const [left, right] = s.split("百");
    const hundred = left ? (CN_DIGITS[left] ?? 1) : 1;
    let rest = 0;
    if (right) {
      if (right.includes("十")) {
        const [t, o] = right.split("十");
        rest += (t ? CN_DIGITS[t] ?? 1 : 1) * 10;
        if (o && CN_DIGITS[o] != null) rest += CN_DIGITS[o];
      } else if (CN_DIGITS[right] != null) {
        rest += CN_DIGITS[right] * 10;
      }
    }
    return hundred * 100 + rest;
  }
  if (s.includes("十")) {
    const [left, right] = s.split("十");
    const tens = left ? (CN_DIGITS[left] ?? 1) : 1;
    const ones = right && CN_DIGITS[right] != null ? CN_DIGITS[right] : 0;
    return tens * 10 + ones;
  }
  if (s.length === 1) return CN_DIGITS[s] ?? null;
  return null;
}

function extractBudget(text) {
  const correction = /(改成|改为|调到|变成|其实是|调整到)/.test(text);
  const direct = Array.from(text.matchAll(/(?:¥|￥)\s*(\d{2,4})/g)).map((m) => Number(m[1]));
  const withUnit = Array.from(text.matchAll(/(\d{2,4})\s*(?:元|块|以内|以下|左右)/g)).map((m) => Number(m[1]));
  const context = Array.from(text.matchAll(/(?:预算|最多|不超过|只有|改成|改为|调到|大概|大约|就)\s*(?:是|为|到)?\s*(\d{2,4})/g)).map((m) => Number(m[1]));
  const numbers = [...direct, ...withUnit, ...context].filter((n) => n >= 30 && n <= 2000);
  if (numbers.length) return correction ? numbers[numbers.length - 1] : numbers[0];

  const cnMatches = Array.from(text.matchAll(/([零〇一二两三四五六七八九十百千]{2,6})\s*(?:元|块|以内|以下|左右)/g))
    .map((m) => cnNumber(m[1]))
    .filter((n) => n != null);
  const cnContext = Array.from(text.matchAll(/(?:预算|最多|不超过|改成|改为|调到|大概|大约|就)\s*(?:是|为|到)?\s*([零〇一二两三四五六七八九十百千]{2,6})/g))
    .map((m) => cnNumber(m[1]))
    .filter((n) => n != null);
  const cnNumbers = [...cnMatches, ...cnContext].filter((n) => n >= 30 && n <= 2000);
  if (cnNumbers.length) return correction ? cnNumbers[cnNumbers.length - 1] : cnNumbers[0];

  // “只有 50” / “就 50” with a 2–4 digit number
  const only = Array.from(text.matchAll(/(?:只有|就|只带|带了)\s*(\d{2,4})/g)).map((m) => Number(m[1]))
    .filter((n) => n >= 30 && n <= 2000);
  return only.length ? only[0] : null;
}

function parseUtterance(text) {
  const raw = String(text || "").trim();
  const parsed = {
    text: raw,
    hasType: false,
    type: "any",
    hasBudget: false,
    budgetMax: null,
    tastes: [],
    removeTastes: [],
    hasFood: false,
    food: null,
    hasOccasion: false,
    occasion: null,
    sweetChoice: null,
    conflict: false,
    unsupportedNote: "",
    noSignal: false
  };

  let budget = extractBudget(raw);
  if (budget != null) {
    parsed.hasBudget = true;
    parsed.budgetMax = budget;
  }

  // Type: explicit correction wins; otherwise last mentioned type wins.
  const notRed = /(?:不要|不是|别要|换成).{0,7}红/.test(raw);
  const notWhite = /(?:不要|不是|别要|换成).{0,7}白/.test(raw);
  if (/桃红|桃红酒|rosé|rose/i.test(raw)) {
    parsed.hasType = true;
    parsed.type = "rosé";
  } else if (/起泡|气泡|香槟|卡瓦|sparkling/i.test(raw)) {
    parsed.hasType = true;
    parsed.type = "sparkling";
  } else if (notRed && /白/.test(raw)) {
    parsed.hasType = true;
    parsed.type = "white";
  } else if (notWhite && /红/.test(raw)) {
    parsed.hasType = true;
    parsed.type = "red";
  } else if (/白葡萄酒|白酒|白葡萄|干白|白的|white/i.test(raw)) {
    parsed.hasType = true;
    parsed.type = "white";
  } else if (/红葡萄酒|红酒|干红|红葡萄|红的|red/i.test(raw)) {
    parsed.hasType = true;
    parsed.type = "red";
  } else if (/都可以|都行|不挑|什么酒/.test(raw)) {
    parsed.hasType = true;
    parsed.type = "any";
  }

  // Food
  if (/烤鸡|鸡肉|鸡翅|鸡腿|鸡/.test(raw)) {
    parsed.hasFood = true;
    parsed.food = "chicken";
  } else if (/牛排|牛肉|烤肉|烧烤|羊排|烤肉/.test(raw)) {
    parsed.hasFood = true;
    parsed.food = "steak";
  } else if (/海鲜|鱼|虾|蟹|生蚝/.test(raw)) {
    parsed.hasFood = true;
    parsed.food = "seafood";
  } else if (/火锅|串串|川菜|辣的|辛辣|辣/.test(raw)) {
    parsed.hasFood = true;
    parsed.food = "spicy";
  } else if (/沙拉|蔬菜|轻食|草/.test(raw)) {
    parsed.hasFood = true;
    parsed.food = "salad";
  } else if (/小食|零食|前菜|下酒|小菜/.test(raw)) {
    parsed.hasFood = true;
    parsed.food = "snack";
  }

  // Occasion
  if (/朋友|聚会|小聚|聚餐/.test(raw)) {
    parsed.hasOccasion = true;
    parsed.occasion = "friends";
  } else if (/一个人|电影|独处|自己喝/.test(raw)) {
    parsed.hasOccasion = true;
    parsed.occasion = "solo";
  } else if (/约会|情人节|纪念日/.test(raw)) {
    parsed.hasOccasion = true;
    parsed.occasion = "date";
  } else if (/礼物|送人|送礼/.test(raw)) {
    parsed.hasOccasion = true;
    parsed.occasion = "gift";
  }

  // Sweetness: keep a conflict instead of silently choosing.
  const hasSweet = /(半甜|甜型|偏甜|甜一点|甜白|甜红|甜的酒)/.test(raw) && !/不甜|不太甜|无糖|零糖/.test(raw);
  const hasDry = /(干型|干白|干红|不甜|干口)/.test(raw) && !/半甜/.test(raw);
  if (hasSweet && hasDry) {
    parsed.conflict = true;
    parsed.sweetChoice = "conflict";
  } else if (hasSweet) {
    parsed.sweetChoice = "sweet";
  } else if (hasDry) {
    parsed.sweetChoice = "notSweet";
  }

  // Removals (a correction, not a new preference).
  if (/(不要|去掉|不想要|别要|取消).{0,4}(果香|果味)/.test(raw)) parsed.removeTastes.push("fruity");
  if (/(不要|去掉|不想要|别要|取消).{0,4}?(清爽|酸)/.test(raw)) parsed.removeTastes.push("crisp");
  if (/(不要|去掉|不想要|别要|取消).{0,4}?(轻盈|轻一点)/.test(raw)) parsed.removeTastes.push("light");

  const addTaste = (key) => {
    if (!parsed.tastes.includes(key)) parsed.tastes.push(key);
  };

  if (/(不涩|不太涩|不要太涩|不要太多涩(?:味)?|不要涩(?:味)?|涩(?:味)?少|少点涩|少一点涩|别太涩|别涩|低单宁|单宁低|顺口|顺滑|柔顺|柔和|好入口)/.test(raw)) addTaste("lowTannin");
  if (!/(不要|去掉|不想要|别要).{0,4}(果香|果味)/.test(raw) && /(果香|果味|水果味|莓果|樱桃|荔枝|桃子)/.test(raw)) addTaste("fruity");
  if (/(清爽|酸一点|酸度(高|亮)|明快|新鲜|酸酸的)/.test(raw)) addTaste("crisp");
  if (/(不要太酸|不酸|酸度(低|柔和)|酸得柔和|柔酸)/.test(raw)) addTaste("gentleAcid");
  if (/(轻盈|轻一点|酒体轻|不厚重|不太浓|清瘦|薄一点)/.test(raw)) addTaste("light");
  if (/(浓郁|厚重|饱满|浓一点|酒体重)/.test(raw)) addTaste("full");

  if (/无硫|自然酒|有机/.test(raw)) {
    parsed.unsupportedNote = "“无硫 / 有机”目前不在示例数据里，不能筛选。我会保留其余条件，不会假装能判断。";
  } else if (/零糖|0糖|无糖|生酮/.test(raw)) {
    parsed.unsupportedNote = "示例酒款没有可靠的无糖数据，我不会假装能确认。";
  } else if (/健康|养生|降血压|降血糖|治病|治疗/.test(raw)) {
    parsed.unsupportedNote = "我不能判断健康功效，也不会把酒当作治疗建议。"
  }

  if (!raw || /^(嗯+|呃+|唔+|随便|都行|看着办|不知道)[…。,.，、\s]*$/i.test(raw)) {
    parsed.noSignal = true;
  }
  if (!parsed.noSignal && !parsedHasAny(parsed) && !parsed.unsupportedNote) {
    parsed.noSignal = true;
  }

  return parsed;
}

function mergeParsed(base, parsed) {
  const p = clonePrefs(base);
  if (parsed.hasType) p.type = parsed.type;
  if (parsed.hasBudget) p.budgetMax = parsed.budgetMax;
  if (parsed.hasFood) p.food = parsed.food;
  if (parsed.hasOccasion) p.occasion = parsed.occasion;

  for (const t of parsed.removeTastes || []) {
    p.tastes = p.tastes.filter((x) => x !== t);
  }
  for (const t of parsed.tastes || []) {
    if (!p.tastes.includes(t)) p.tastes.push(t);
  }

  if (parsed.sweetChoice && parsed.sweetChoice !== "conflict") {
    p.tastes = p.tastes.filter((t) => t !== "sweet" && t !== "notSweet");
    p.tastes.push(parsed.sweetChoice);
  }
  return p;
}

function getMissing(p) {
  const missing = [];
  if (p.budgetMax == null) missing.push("budget");
  if ((p.type === "any" || !p.type) && (!p.tastes || p.tastes.length === 0)) missing.push("type");
  return missing;
}

function parsedHasAny(parsed) {
  return Boolean(
    parsed.hasType ||
    parsed.hasBudget ||
    (parsed.tastes && parsed.tastes.length) ||
    (parsed.removeTastes && parsed.removeTastes.length) ||
    parsed.hasFood ||
    parsed.hasOccasion ||
    (parsed.sweetChoice && parsed.sweetChoice !== "conflict")
  );
}

function parsedChips(parsed) {
  const chips = [];
  if (parsed.hasType) chips.push(TYPE_LABEL[parsed.type]);
  if (parsed.hasBudget) chips.push(parsed.budgetMax == null ? "不限预算" : `≤ ¥${parsed.budgetMax}`);
  parsed.tastes.forEach((t) => chips.push(TASTE_SUMMARY[t] || TASTE_LABEL[t]));
  parsed.removeTastes.forEach((t) => chips.push(`去掉${TASTE_SUMMARY[t] || TASTE_LABEL[t]}`));
  if (parsed.sweetChoice && parsed.sweetChoice !== "conflict") {
    chips.push(parsed.sweetChoice === "sweet" ? "半甜 / 甜" : "干型 / 不甜");
  }
  if (parsed.hasFood) chips.push(`配${FOOD_LABEL[parsed.food]}`);
  if (parsed.hasOccasion) chips.push(OCCASION_LABEL[parsed.occasion]);
  return chips;
}

function previewChips(preview) {
  const items = prefsSummary(preview);
  return items.map((i) => `<span class="parsed-chip">${esc(i.label)}</span>`).join("");
}

function prepareVoiceReview(reparse = false) {
  if (reparse || !voice.parsed) voice.parsed = parseUtterance(voice.text);
  voice.preview = mergeParsed(voice.base, voice.parsed);
  voice.missing = getMissing(voice.preview);

  // An explicit “不限预算” resolves the budget question, even though budgetMax is null.
  // An existing results scope also counts as an already-decided budget.
  if (voice.parsed.hasBudget || hasAnyPrefs(voice.base)) {
    voice.missing = voice.missing.filter((m) => m !== "budget");
  }

  if (voice.parsed.noSignal) {
    voice.question = { type: "retry" };
  } else if (voice.parsed.conflict) {
    voice.question = { type: "conflict" };
  } else if (voice.missing.length) {
    voice.question = { type: voice.missing[0] };
  } else {
    voice.question = null;
  }
}

/* ---------- Voice render ---------- */

function voiceInputHTML() {
  const baseItems = prefsSummary(voice.base);
  const note = baseItems.length
    ? `我会保留现有线索：${baseItems.map((x) => esc(x.label)).join("、")}。只改你这句话里提到的部分。`
    : "不用背术语，像跟朋友说一样。";
  const samples = baseItems.length
    ? [
        "其实预算 200，其他不变",
        "不要果香了",
        "换成白葡萄酒，配海鲜，150 以内"
      ]
    : [
        "不太涩的红酒，配烤鸡，150 以内",
        "想喝顺口、带点果香的，红葡萄酒，预算两百",
        "清爽一点的白葡萄酒，配沙拉，150 以内"
      ];
  return `
    <div class="voice-input">
      <p class="voice-intro">你本来会怎么开口？选一句，或者用你自己的话。原型会用文字模拟语音识别。</p>
      ${baseItems.length ? `<p class="voice-context-note">${note}</p>` : ""}
      <label class="voice-input-label" for="voiceText">你本来会怎么说</label>
      <textarea class="voice-textarea" id="voiceText" maxlength="120" placeholder="例如：不太涩的红酒，配烤鸡，150 以内">${esc(voice.text)}</textarea>
      <p class="form-error" id="voiceError" role="alert" hidden>${esc(voice.error || "")}</p>
      <div class="voice-samples" aria-label="示例说法">
        ${samples.map((s) => `<button class="text-chip" type="button" data-voice-sample="${esc(s)}">“${esc(s)}”</button>`).join("")}
      </div>
      <div class="voice-primary-row">
        <button class="btn btn-primary" type="button" data-voice-start>开始说话</button>
        <button class="btn btn-quiet" type="button" data-voice-close>先不用</button>
      </div>
      <p class="voice-disclaimer">语音是这个原型的模拟部分：不发起真实麦克风录音，也不保存音频。真实测试时由操作员按对话规则记录你的原话。</p>
      <details class="voice-demo">
        <summary>原型演示（评估用）</summary>
        <div class="voice-demo-grid">
          <button type="button" data-voice-demo="normal">正常语句</button>
          <button type="button" data-voice-demo="missing">缺预算</button>
          <button type="button" data-voice-demo="correction">更正预算</button>
          <button type="button" data-voice-demo="conflict">干型 / 甜冲突</button>
          <button type="button" data-voice-demo="nomatch">没有结果</button>
          <button type="button" data-voice-demo="permission">麦克风被拒绝</button>
          <button type="button" data-voice-demo="unsupported">无硫 / 健康说法</button>
          <button type="button" data-voice-demo="noise">没听清</button>
        </div>
      </details>
    </div>`;
}

function voiceStageHTML(stage) {
  if (stage === "listening") {
    return `
      <div class="voice-stage">
        <div class="mic-orb" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="42" height="42" fill="none"><rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" stroke-width="1.6"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.8 21h6.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        </div>
        <div class="waveform" aria-hidden="true">${Array.from({ length: 13 }, () => "<i></i>").join("")}</div>
        <h3>正在听…</h3>
        <p>像跟朋友说话一样说完就好。你可以一次说完，也可以停一下再补充。</p>
      </div>`;
  }
  if (stage === "processing") {
    return `
      <div class="voice-stage">
        <span class="spinner" aria-hidden="true" style="width:30px;height:30px;border-width:3px"></span>
        <h3>正在整理…</h3>
        <p>预算、口感、配餐和场合，会分别放进对应的位置。</p>
      </div>`;
  }
  if (stage === "permission") {
    const hasBase = hasAnyPrefs(voice.base);
    return `
      <div class="permission-box">
        <h3>麦克风没有开启</h3>
        <p>可能是浏览器或系统禁止了访问。${hasBase
          ? "你不需要重新说一遍——现有线索还在，可以直接打字，或者保留它们稍后再试。"
          : "当前还没有可保留的线索，可以直接打字，或先关闭语音。"}</p>
        <div class="question-actions">
          <button class="btn btn-primary" type="button" data-voice-keyboard>改用键盘输入</button>
          <button class="btn btn-quiet" type="button" data-voice-close>${hasBase ? "关闭并保留现有条件" : "关闭并返回"}</button>
        </div>
      </div>`;
  }
  if (stage === "review") {
    return voiceReviewHTML();
  }
  return voiceInputHTML();
}

function voiceReviewHTML() {
  const parsed = voice.parsed;
  const chips = parsedChips(parsed);
  const previewLabels = prefsSummary(voice.preview);
  const hasQuestion = Boolean(voice.question);
  const canApply = !hasQuestion && parsedHasAny(parsed);

  let question = "";
  if (voice.question) {
    if (voice.question.type === "budget") {
      question = `
        <div class="question-box">
          <strong>预算大概多少？</strong>
          <p>还差一个预算。选一个，或者让我先不限。</p>
          <div class="question-actions">
            <button class="btn btn-primary btn-small" type="button" data-voice-answer="budget:100">¥100</button>
            <button class="btn btn-primary btn-small" type="button" data-voice-answer="budget:150">¥150</button>
            <button class="btn btn-quiet btn-small" type="button" data-voice-answer="budget:200">¥200</button>
            <button class="btn btn-quiet btn-small" type="button" data-voice-answer="budget:300">¥300</button>
            <button class="btn btn-quiet btn-small" type="button" data-voice-answer="budget:none">不限预算</button>
          </div>
        </div>`;
    } else if (voice.question.type === "type") {
      question = `
        <div class="question-box">
          <strong>想喝红、白，还是都可以？</strong>
          <p>味道线索已经有了，还差一个方向。之后可以随时改。</p>
          <div class="question-actions">
            <button class="btn btn-primary btn-small" type="button" data-voice-answer="type:red">红</button>
            <button class="btn btn-quiet btn-small" type="button" data-voice-answer="type:white">白</button>
            <button class="btn btn-quiet btn-small" type="button" data-voice-answer="type:any">都可以</button>
          </div>
        </div>`;
    } else if (voice.question.type === "conflict") {
      question = `
        <div class="question-box">
          <strong>这次想保留哪一个？</strong>
          <p>“干型”和“甜”不能同时成立。选一个，其它条件我保留。</p>
          <div class="question-actions">
            <button class="btn btn-primary btn-small" type="button" data-voice-answer="conflict:notSweet">干型 / 不甜</button>
            <button class="btn btn-quiet btn-small" type="button" data-voice-answer="conflict:sweet">半甜 / 甜</button>
            <button class="btn btn-quiet btn-small" type="button" data-voice-retry>我再改一下</button>
          </div>
        </div>`;
    } else if (voice.question.type === "retry") {
      question = `
        <div class="question-box">
          <strong>我没听清这句话。</strong>
          <p>可以说“预算 150、不太涩、配烤鸡”，或者直接打字。现有条件不会丢。</p>
          <div class="question-actions">
            <button class="btn btn-primary btn-small" type="button" data-voice-retry>再说一次</button>
            <button class="btn btn-quiet btn-small" type="button" data-voice-keyboard>改用键盘</button>
            <button class="btn btn-quiet btn-small" type="button" data-voice-close>先关闭</button>
          </div>
        </div>`;
    }
  }

  return `
    <div class="voice-review">
      <div class="voice-log"><strong>我听到的是：</strong>“${esc(voice.text)}”</div>
      <div class="parsed-block">
        <h4>这句话里</h4>
        <div class="parsed-chips">
          ${chips.length ? chips.map((c) => `<span class="parsed-chip">${esc(c)}</span>`).join("") : `<span class="parsed-chip muted">没有可用的新条件</span>`}
        </div>
        ${parsed.unsupportedNote ? `<p class="flag-note warning">${esc(parsed.unsupportedNote)}</p>` : ""}
        ${voice.question?.type === "retry" ? `<p class="flag-note">没有识别出明确的预算或口感。我不会假装听懂了。</p>` : ""}
      </div>
      <div class="parsed-block">
        <h4>应用后</h4>
        <div class="parsed-chips">
          ${previewLabels.length ? previewLabels.map((x) => `<span class="parsed-chip">${esc(x.label)}</span>`).join("") : `<span class="parsed-chip muted">还不完整</span>`}
        </div>
        ${hasAnyPrefs(voice.base) ? `<p class="help-text">未在这句话里提到的条件会保留。你也可以点“再说一次”清空重来。</p>` : ""}
      </div>
      ${question}
      <div class="voice-review-actions">
        <button class="btn btn-primary" type="button" data-voice-apply ${canApply ? "" : "disabled"}>${canApply ? "应用这组条件" : "还需要确认"}</button>
        <button class="btn btn-quiet" type="button" data-voice-retry>再说一次</button>
        <button class="btn btn-quiet" type="button" data-voice-close>关闭并保留现状</button>
      </div>
    </div>`;
}

function renderVoice() {
  const body = $("#voiceBody");
  if (!body) return;
  body.innerHTML = voiceStageHTML(voice.stage);
  if (voice.stage === "input" && voice.error) {
    const err = $("#voiceError");
    if (err) {
      err.hidden = false;
      err.textContent = voice.error;
    }
  }
  if (voice.stage === "input") {
    requestAnimationFrame(() => {
      const textarea = $("#voiceText");
      if (textarea) textarea.focus();
    });
  }
  if (voice.stage === "review" && voice.question?.type === "budget") {
    // Focus the first suggested answer to keep keyboard users oriented.
    requestAnimationFrame(() => body.querySelector('[data-voice-answer="budget:150"]')?.focus());
  }
}

function openVoiceDialog({ text = null, parsed = null, base = null, stage = "input" } = {}) {
  hideToast();
  voice.base = base ? clonePrefs(base) : (hasAnyPrefs(state.prefs) ? clonePrefs(state.prefs) : emptyPrefs());
  voice.text = text ?? "";
  voice.parsed = parsed;
  voice.preview = null;
  voice.missing = [];
  voice.question = null;
  voice.error = "";
  voice.stage = stage;
  voice.runId++;

  if (parsed && stage === "review") {
    prepareVoiceReview(false);
  }

  if (!voiceDialog.open) {
    voiceDialog.showModal();
    document.body.classList.add("dialog-open");
  }
  renderVoice();
}

function closeVoiceDialog() {
  voice.runId++;
  clearTimeout(voiceTimerA);
  clearTimeout(voiceTimerB);
  if (voiceDialog.open) voiceDialog.close();
}

function startVoiceWithText(text) {
  voice.text = String(text || "").trim();
  if (!voice.text) {
    voice.stage = "input";
    voice.error = "先选一句，或者写下你本来会说的话。";
    renderVoice();
    return;
  }
  voice.error = "";
  voice.stage = "listening";
  voice.parsed = null;
  voice.preview = null;
  voice.question = null;
  voice.missing = [];
  renderVoice();

  const run = ++voice.runId;
  clearTimeout(voiceTimerA);
  clearTimeout(voiceTimerB);
  voiceTimerA = setTimeout(() => {
    if (run !== voice.runId) return;
    voice.stage = "processing";
    renderVoice();
    voiceTimerB = setTimeout(() => {
      if (run !== voice.runId) return;
      voice.stage = "review";
      voice.parsed = parseUtterance(voice.text);
      prepareVoiceReview(false);
      renderVoice();
    }, 720);
  }, 1250);
}

function answerVoice(value) {
  const [kind, raw] = String(value).split(":");
  if (!voice.parsed) return;
  if (kind === "budget") {
    voice.parsed.hasBudget = true;
    voice.parsed.budgetMax = raw === "none" ? null : Number(raw);
  } else if (kind === "type") {
    voice.parsed.hasType = true;
    voice.parsed.type = raw;
  } else if (kind === "conflict") {
    voice.parsed.conflict = false;
    voice.parsed.sweetChoice = raw;
  }
  prepareVoiceReview(false);
  renderVoice();
}

function applyVoice() {
  if (voice.question || !voice.parsed || !parsedHasAny(voice.parsed)) return;
  const next = clonePrefs(voice.preview);
  const hadBase = hasAnyPrefs(voice.base);
  const hadUnsupported = Boolean(voice.parsed.unsupportedNote);
  closeVoiceDialog();
  submitPrefs(next, {
    toastText: hadUnsupported
      ? "已按支持的条件查找；没有假装能判断未支持的条件"
      : hadBase
        ? "已更新线索，未提到的条件保留"
        : "语音线索已应用"
  });
}

/* ---------- Render: detail, saved, tasting, profile ---------- */

function detailBackLabel() {
  if (state.returnTo === "saved") return "返回品鉴清单";
  if (state.returnTo === "profile") return "返回口味档案";
  const count = getResults(state.prefs).length;
  return `返回 ${count} 个结果`;
}

function detailReasons(w) {
  if (state.returnTo === "saved") {
    const entry = state.saved.find((s) => s.wineId === w.id);
    if (entry) return { heading: "当时为什么存下它", reasons: buildReasons(w, entry.prefs || state.prefs) };
  }
  if (state.returnTo === "profile") {
    return { heading: "口味档案里的下一瓶", reasons: buildProfileReasons(w) };
  }
  return { heading: "为什么适合这一次", reasons: buildReasons(w, state.prefs) };
}

function detailAttributeHTML(label, kind, value, note = "") {
  const dots = Array.from({ length: 5 }, (_, i) => `<span class="scale-dot ${i < value ? "on" : ""}" aria-hidden="true"></span>`).join("");
  return `
    <div class="attribute">
      <div class="attribute-head"><span>${esc(label)}</span><span class="attribute-value">${esc(LEVEL[kind][value])}</span></div>
      <div class="scale" role="img" aria-label="${esc(label)}：${esc(LEVEL[kind][value])}，5 级中的第 ${value} 级">${dots}</div>
      ${note ? `<span class="attribute-note">${esc(note)}</span>` : ""}
    </div>`;
}

function renderDetail() {
  const w = wineById(state.detailId);
  const host = $("#detailContent");
  if (!w) {
    host.innerHTML = `<div class="empty-state-compact"><h2>这瓶酒不在示例数据里</h2><p>回到结果重新选一瓶。</p></div>`;
    return;
  }
  const saved = state.saved.find((s) => s.wineId === w.id);
  const { heading, reasons } = detailReasons(w);
  const pairTags = w.pair.map((food) => `<span class="pair-tag">${esc(FOOD_LABEL[food])}</span>`).join("");
  host.innerHTML = `
    <div class="detail-top">
      <button class="back-link" type="button" data-action="backDetail">← ${esc(detailBackLabel())}</button>
      <span class="summary-pill">示例酒款 · 非销售</span>
    </div>
    <div class="detail-grid">
      <div class="detail-art" style="--wine-tint:${w.tint}">
        ${bottleSVG(w)}
        <span class="detail-art-note">原型示例数据 · 750 ml</span>
      </div>
      <div class="detail-info">
        <div class="detail-kicker">
          <span class="match-tag">${esc(TYPE_LABEL[w.type])}</span>
          <span class="summary-pill">${esc(w.style)}</span>
        </div>
        <h1 id="detailTitle" class="detail-title">${esc(w.name)}</h1>
        <p class="detail-sub">${w.vintage} · ${esc(w.grape)} · ${esc(w.region)}</p>
        <p class="detail-summary">${esc(w.summary)}</p>

        <div class="attribute-grid">
          ${detailAttributeHTML("酒体", "body", w.body)}
          ${detailAttributeHTML("单宁", "tannin", w.tannin)}
          ${detailAttributeHTML("酸度", "acidity", w.acidity)}
          ${detailAttributeHTML("甜度", "sweetness", w.sweetness)}
          ${detailAttributeHTML("果香", "fruit", w.fruit)}
          ${detailAttributeHTML("橡木", "oak", w.oak)}
        </div>

        <div class="reason-box">
          <h3>${esc(heading)}</h3>
          <ul>${reasons.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
        </div>

        <div class="pairing-line">
          <strong>配餐建议</strong>
          ${pairTags}
        </div>

        <div class="detail-actions">
          ${saved
            ? `<button class="btn btn-primary" type="button" data-action="goSaved">已存入清单 · 打开</button>
               <button class="btn btn-quiet" type="button" data-action="backDetail">再看看别的</button>`
            : `<button class="btn btn-primary" type="button" data-action="saveWine" data-id="${w.id}">存到品鉴清单</button>
               <button class="btn btn-quiet" type="button" data-action="voice">用语音改条件</button>`}
        </div>
        <p class="save-note" role="status">${saved ? `已存入，附上“${esc(saved.context)}”。` : ""}</p>

        <details class="detail-more">
          <summary>再多看一点：这瓶的完整品鉴笔记</summary>
          <p>${esc(w.detail)}</p>
        </details>
        <p class="disclaimer">参考价 ¥${w.price} · 750 ml。酒款、价格与搭配是课堂原型示例，不代表真实零售信息，也不构成销售、健康或医疗建议。</p>
      </div>
    </div>`;
}

function renderSaved() {
  const host = $("#savedContent");
  const count = state.saved.length;
  const notesCount = state.notes.length;
  host.innerHTML = `
    <div class="page-head">
      <div>
        <p class="eyebrow">不是订单</p>
        <h1 id="savedTitle">品鉴清单</h1>
        <p>把“下次可能还会想喝”的线索留下来。这里不会结算，也不会催你。</p>
      </div>
      <div class="results-actions">
        <button class="btn btn-quiet btn-small" type="button" data-nav="home">继续选酒</button>
        <button class="btn btn-quiet btn-small" type="button" data-nav="profile">口味档案</button>
      </div>
    </div>
    ${count ? `
      <div class="saved-summary">
        <span class="summary-pill">${count} 瓶已存</span>
        <span class="summary-pill">${notesCount} 条品鉴记录</span>
        <span class="summary-pill">随时可以移除</span>
      </div>
      <div class="saved-list">
        ${state.saved.map((entry, index) => {
          const w = wineById(entry.wineId);
          if (!w) return "";
          const noted = state.notes.filter((n) => n.wineId === w.id).length;
          return `
            <article class="saved-item">
              <div class="saved-art" style="--wine-tint:${w.tint}">${bottleSVG(w)}</div>
              <div class="saved-main">
                <h3>${esc(w.name)}</h3>
                <p>${w.vintage} · ${esc(w.grape)} · ${esc(w.region)} · 参考价 ¥${w.price}</p>
                <div class="saved-context">
                  <span class="match-tag">存于 ${esc(entry.context)}</span>
                  ${noted ? `<span class="match-tag warn">已记录 ${noted} 次</span>` : ""}
                </div>
              </div>
              <div class="saved-actions">
                <button class="btn btn-primary btn-small" type="button" data-action="record" data-id="${w.id}">记录这一杯</button>
                <button class="remove-button" type="button" data-remove-saved="${index}" aria-label="从清单移除 ${esc(w.name)}">移除</button>
              </div>
            </article>`;
        }).join("")}
      </div>
    ` : `
      <div class="empty-state-compact">
        <p class="eyebrow">清单还空着</p>
        <h2>先把下一次的选择留下来。</h2>
        <p>选一瓶，点“存到品鉴清单”。之后可以记录你喝完的感受，口味档案会跟着变。</p>
        <div class="empty-actions">
          <button class="btn btn-primary" type="button" data-nav="home">去选一瓶</button>
        </div>
      </div>`}`;
}

function renderTasting() {
  const w = wineById(state.tastingWineId);
  const host = $("#tastingContent");
  if (!w) {
    host.innerHTML = `<div class="empty-state-compact"><h2>还没有选要记录的酒</h2><p>先到品鉴清单里点“记录这一杯”。</p><div class="empty-actions"><button class="btn btn-primary" type="button" data-nav="saved">去品鉴清单</button></div></div>`;
    return;
  }
  const draft = state.tastingDraft || { overall: null, tags: [], text: "" };
  const tags = ["顺滑", "有点涩", "偏酸", "偏甜", "果味足", "酒体偏重"];
  const already = state.notes.filter((n) => n.wineId === w.id).length;
  host.innerHTML = `
    <div class="tasting-shell">
      <div class="detail-top">
        <button class="back-link" type="button" data-action="backTasting">← 返回品鉴清单</button>
        <span class="summary-pill">T2 · 记录与更新</span>
      </div>
      <div>
        <p class="eyebrow">不用写长评</p>
        <h1 id="tastingTitle" class="detail-title">记录这一杯</h1>
        <p class="detail-sub">选几个你尝到的词。口味档案会据此调整，下一次的推荐也会变。</p>
      </div>

      <div class="tasting-wine">
        <div class="tasting-wine-art" style="--wine-tint:${w.tint}">${bottleSVG(w)}</div>
        <div>
          <strong>${esc(w.name)}</strong>
          <span>${w.vintage} · ${esc(w.grape)} · ${esc(w.region)} ${already ? `· 之前记录过 ${already} 次` : ""}</span>
        </div>
      </div>

      <form class="form-card" id="tastingForm" novalidate>
        <fieldset class="form-group">
          <legend>整体感觉</legend>
          <div class="radio-cards">
            <label class="radio-card"><input type="radio" name="overall" value="like" ${draft.overall === "like" ? "checked" : ""}><span>喜欢</span></label>
            <label class="radio-card"><input type="radio" name="overall" value="neutral" ${draft.overall === "neutral" ? "checked" : ""}><span>一般</span></label>
            <label class="radio-card"><input type="radio" name="overall" value="dislike" ${draft.overall === "dislike" ? "checked" : ""}><span>不喜欢</span></label>
          </div>
        </fieldset>

        <fieldset class="form-group">
          <legend>你尝到了什么？</legend>
          <p class="hint">可以多选。没有“对”的答案，只有你的感受。</p>
          <div class="tag-picker" role="group" aria-label="口感线索">
            ${tags.map((tag) => `<button class="tag-toggle" type="button" data-tag="${esc(tag)}" aria-pressed="${draft.tags.includes(tag)}">${esc(tag)}</button>`).join("")}
          </div>
        </fieldset>

        <fieldset class="form-group">
          <legend>只给自己留一句话</legend>
          <label class="sr-only" for="tastingText">品鉴备注，可选</label>
          <textarea id="tastingText" maxlength="280" placeholder="例如：配烤鸡挺好，下次可以再冰一点。">${esc(draft.text || "")}</textarea>
        </fieldset>

        <p class="form-error" id="tastingError" role="alert" hidden></p>
        <div class="form-actions">
          <button class="btn btn-primary" type="submit">保存并更新口味档案</button>
          <button class="btn btn-quiet" type="button" data-action="backTasting">取消</button>
        </div>
        <p class="context-copy">保存后会新增一条记录，更新口味档案并改变下一组推荐。可以在档案页撤销这次更新。</p>
      </form>
    </div>`;
}

/* ---------- Profile model ---------- */

function deriveProfile() {
  if (!state.notes.length) return null;
  let lowTannin = 3;
  let fruity = 3;
  let gentleAcid = 3;
  let dry = 3;
  let lightBody = 3;

  for (const note of state.notes) {
    for (const tag of note.tags) {
      if (tag === "顺滑") lowTannin += 1.25;
      if (tag === "有点涩") lowTannin -= 1.25;
      if (tag === "果味足") fruity += 1.25;
      if (tag === "偏酸") gentleAcid += 1.25;
      if (tag === "偏甜") dry += 1.25;
      if (tag === "酒体偏重") lightBody += 1.25;
    }
  }

  lowTannin = clamp(lowTannin);
  fruity = clamp(fruity);
  gentleAcid = clamp(gentleAcid);
  dry = clamp(dry);
  lightBody = clamp(lightBody);

  const labels = [];
  if (fruity >= 4) labels.push({ short: "果香明显", long: "更明显的果香" });
  if (gentleAcid >= 4) labels.push({ short: "酸度更柔和", long: "更柔和的酸度" });
  if (lowTannin >= 4) labels.push({ short: "低单宁", long: "更轻的单宁" });
  if (dry >= 4) labels.push({ short: "偏好干型", long: "更干的口感" });
  if (lightBody >= 4) labels.push({ short: "偏好轻盈", long: "更轻的酒体" });

  const headline = labels.length >= 2
    ? `${labels[0].long}，<br>${labels[1].long}。`
    : labels.length === 1
      ? `${labels[0].long}。`
      : "你的口味，<br>正在变得具体。";

  return {
    lowTannin, fruity, gentleAcid, dry, lightBody,
    labels,
    headline,
    count: state.notes.length
  };
}

function scoreProfileWine(w, profile) {
  let score = 0;
  score += ((profile.fruity - 1) / 4) * w.fruit * 2.4;
  score += ((profile.gentleAcid - 1) / 4) * (6 - w.acidity) * 2.0;
  score += ((profile.lowTannin - 1) / 4) * (6 - w.tannin) * 1.6;
  score += ((profile.dry - 1) / 4) * (6 - w.sweetness) * 1.1;
  score += ((profile.lightBody - 1) / 4) * (6 - w.body) * 1.2;
  const lastNote = state.notes[state.notes.length - 1];
  const lastWine = lastNote ? wineById(lastNote.wineId) : null;
  if (lastWine && lastWine.type === w.type) score += 1.5;
  return score;
}

function profileRecommendations(profile) {
  if (!profile) return [];
  const excluded = new Set(state.notes.map((n) => n.wineId));
  return WINES
    .filter((w) => !excluded.has(w.id) && w.sweetness <= 2)
    .map((w) => ({ wine: w, score: scoreProfileWine(w, profile) }))
    .sort((a, b) => b.score - a.score || b.wine.featured - a.wine.featured)
    .slice(0, 2)
    .map((x) => x.wine);
}

function buildProfileReasons(w) {
  const profile = deriveProfile();
  const lastNote = state.notes[state.notes.length - 1];
  const lastWine = lastNote ? wineById(lastNote.wineId) : null;
  const reasons = [];
  const recordsFruit = state.notes.some((n) => n.tags.includes("果味足"));
  if (profile && profile.fruity >= 3.5) {
    reasons.push(recordsFruit
      ? `果香${LEVEL.fruit[w.fruit]}，和你记录里的“果味足”方向一致。`
      : `果香${LEVEL.fruit[w.fruit]}，更接近你现在的偏好。`);
  }
  if (profile && profile.gentleAcid >= 3.5) {
    reasons.push(lastWine && w.acidity < lastWine.acidity
      ? `酸度${LEVEL.acidity[w.acidity]}，比上一瓶更柔和。`
      : `酸度${LEVEL.acidity[w.acidity]}，喝起来比较平衡。`);
  }
  if (profile && profile.lowTannin >= 3.5) {
    reasons.push(`单宁${LEVEL.tannin[w.tannin]}，入口不重。`);
  }
  if (reasons.length < 2) {
    reasons.push(`${LEVEL.body[w.body]}酒体，${w.aromas[0]}和${w.aromas[1]}的香气。`);
  }
  return reasons.slice(0, 3);
}

function profileMappingForNote(note) {
  if (!note || !note.tags || !note.tags.length) return "";
  const map = {
    "顺滑": "更低的单宁",
    "有点涩": "减少涩感",
    "果味足": "更明显的果香",
    "偏酸": "更柔和的酸度",
    "偏甜": "更干的口感",
    "酒体偏重": "更轻的酒体"
  };
  return note.tags.map((t) => `${t} → ${map[t] || "已记录"}`).join("；");
}

function profileBarHTML(label, value) {
  const width = Math.round((value / 5) * 100);
  return `
    <div class="pref-row" role="img" aria-label="${esc(label)}偏好：${value.toFixed(1)} / 5">
      <div class="pref-row-head"><span>${esc(label)}</span><span>${value.toFixed(1)} / 5</span></div>
      <div class="pref-bar" aria-hidden="true"><div class="pref-fill" style="width:${width}%"></div></div>
    </div>`;
}

function renderProfile() {
  const host = $("#profileContent");
  const profile = deriveProfile();

  if (!profile) {
    host.innerHTML = `
      <div class="page-head">
        <div>
          <p class="eyebrow">来自真实的记录</p>
          <h1 id="profileTitle">口味档案</h1>
          <p>它不是问卷，而是从你喝过、记下的那一杯慢慢长出来的。</p>
        </div>
      </div>
      <div class="empty-state-compact">
        <p class="eyebrow">还没有品鉴记录</p>
        <h2>先记一次，档案才有话说。</h2>
        <p>从品鉴清单里选一瓶，记录“顺滑、偏酸、果味足”这类感受。系统会据此调整口味偏好和下一组推荐。</p>
        <div class="empty-actions">
          <button class="btn btn-primary" type="button" data-nav="saved">去品鉴清单</button>
          <button class="btn btn-quiet" type="button" data-nav="home">先选一瓶</button>
        </div>
      </div>`;
    return;
  }

  const recs = profileRecommendations(profile);
  const notes = [...state.notes].reverse();
  const latestNote = state.notes[state.notes.length - 1];
  const mapping = profileMappingForNote(latestNote);
  host.innerHTML = `
    <div class="page-head">
      <div>
        <p class="eyebrow">来自 ${profile.count} 次品鉴记录</p>
        <h1 id="profileTitle">口味档案</h1>
        <p>它不是固定标签。每多记一次，它就更接近你真实的口味。</p>
      </div>
      <div class="results-actions">
        <button class="btn btn-quiet btn-small" type="button" data-nav="saved">再记一杯</button>
      </div>
    </div>

    ${state.justUpdatedProfile ? `
      <div class="profile-updated">
        <div>
          <strong>已根据这次记录更新。</strong>
          <span>下一组推荐已经变化。这只是对当前记录的归纳，不是对你的定论。</span>
          ${mapping ? `<p class="profile-mapping">这次记录 → 偏好：${esc(mapping)}</p>` : ""}
          <button class="link-button" type="button" data-action="profileUndo">撤销这次更新</button>
        </div>
      </div>` : ""}

    <div class="profile-hero">
      <div class="profile-summary">
        <p class="eyebrow">你的口味线索</p>
        <h2>${profile.headline}</h2>
        <p>来自 ${profile.count} 条记录。你可以继续记录，也可以撤销刚才的那次更新。</p>
        <div class="summary-tags">
          ${profile.labels.map((l) => `<span class="summary-tag">${esc(l.short)}</span>`).join("") || `<span class="summary-tag">还在形成中</span>`}
          <span class="summary-tag">${profile.count} 条记录</span>
        </div>
      </div>
      <div class="profile-scale">
        <h3>偏好强度</h3>
        ${profileBarHTML("果香", profile.fruity)}
        ${profileBarHTML("酸度柔和", profile.gentleAcid)}
        ${profileBarHTML("低单宁", profile.lowTannin)}
        ${profileBarHTML("干型", profile.dry)}
        ${profileBarHTML("轻盈酒体", profile.lightBody)}
      </div>
    </div>

    <div class="profile-grid">
      <section class="panel" aria-labelledby="notesPanelTitle">
        <h2 id="notesPanelTitle">你写下的线索</h2>
        <p>只展示你存过的酒和记下的感受。不是公开评价。</p>
        ${notes.map((note) => {
          const w = wineById(note.wineId);
          if (!w) return "";
          const overall = note.overall === "like" ? "喜欢" : note.overall === "dislike" ? "不喜欢" : "一般";
          return `
            <article class="note-card">
              <div class="note-head">
                <strong>${esc(w.name)}</strong>
                <span class="note-date">${formatDate(note.createdAt)}</span>
              </div>
              <div class="note-meta">
                <span class="note-tag">${overall}</span>
                ${note.tags.map((t) => `<span class="note-tag">${esc(t)}</span>`).join("")}
              </div>
              ${note.text ? `<p class="note-text">“${esc(note.text)}”</p>` : ""}
            </article>`;
        }).join("")}
      </section>

      <section class="panel" aria-labelledby="recPanelTitle">
        <h2 id="recPanelTitle">下一瓶可以试</h2>
        <p>根据这次更新后的偏好计算，不包含你已有的记录。</p>
        <div class="profile-recs">
          ${recs.map((w) => `
            <article class="rec-card" style="--wine-tint:${w.tint}">
              <div class="rec-art">${bottleSVG(w)}</div>
              <div class="rec-body">
                <h3>${esc(w.name)}</h3>
                <p>${w.vintage} · ${esc(w.grape)} · 参考价 ¥${w.price}</p>
                <ul class="card-reasons">
                  ${buildProfileReasons(w).slice(0, 2).map((r) => `<li>${esc(r)}</li>`).join("")}
                </ul>
                <button class="btn btn-quiet" type="button" data-action="openDetail" data-id="${w.id}" data-return="profile">查看这瓶</button>
              </div>
            </article>`).join("") || `<div class="empty-state-compact"><p>已经把示例酒款都记过了。重置演示数据后可以重新开始。</p></div>`}
        </div>
      </section>
    </div>`;
}

/* ---------- Toast / dialogs ---------- */

function showToast(message, { actionLabel = null, onAction = null, duration = 6500 } = {}) {
  const el = $("#toast");
  const text = $("#toastText");
  const action = $("#toastAction");
  text.textContent = message;
  toastAction = onAction;
  action.hidden = !actionLabel;
  action.textContent = actionLabel || "";
  action.onclick = () => {
    if (toastAction) toastAction();
    hideToast();
  };
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, duration);
}

function hideToast() {
  const el = $("#toast");
  if (el) el.hidden = true;
  clearTimeout(toastTimer);
  toastAction = null;
}

function syncBodyLock() {
  if (document.querySelector("dialog[open]")) document.body.classList.add("dialog-open");
  else document.body.classList.remove("dialog-open");
}

/* ---------- App actions ---------- */

function updateBadge() {
  const badge = $("#savedBadge");
  const count = state.saved.length;
  badge.hidden = count === 0;
  badge.textContent = count > 99 ? "99+" : String(count);
}

function renderNav() {
  updateBadge();
  const active = state.screen === "saved" ? "saved"
    : state.screen === "profile" ? "profile"
    : state.screen === "detail" && state.returnTo === "saved" ? "saved"
    : state.screen === "detail" && state.returnTo === "profile" ? "profile"
    : (state.screen === "home" || state.screen === "results" || state.screen === "detail") ? "home"
    : "";
  $$(".nav-link").forEach((btn) => {
    if (btn.dataset.nav === active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
  document.title = state.screen === "home" ? "酌知 Sipwise · 把酒话说清楚"
    : state.screen === "results" ? "选酒结果 · 酌知 Sipwise"
    : state.screen === "detail" ? "酒款详情 · 酌知 Sipwise"
    : state.screen === "saved" ? "品鉴清单 · 酌知 Sipwise"
    : state.screen === "tasting" ? "记录这一杯 · 酌知 Sipwise"
    : "口味档案 · 酌知 Sipwise";
}

function renderScreen() {
  $$(".screen").forEach((el) => {
    el.hidden = el.dataset.screen !== state.screen;
  });
  renderNav();
  if (state.screen === "results") renderResults();
  else if (state.screen === "detail") renderDetail();
  else if (state.screen === "saved") renderSaved();
  else if (state.screen === "tasting") renderTasting();
  else if (state.screen === "profile") renderProfile();
  const tray = $("#compareTray");
  if (state.screen !== "results") tray.hidden = true;
}

function go(screen, { push = true, detailId = null, returnTo = null, preserveScroll = false } = {}) {
  if (screen !== "results" && state.loading) {
    state.loading = false;
    state.searchRun++;
    clearTimeout(searchTimer);
    state.pendingToast = null;
  }
  if (detailId) state.detailId = detailId;
  if (returnTo) state.returnTo = returnTo;
  state.screen = screen;
  if (push) {
    history.pushState({ view: screen, detailId: state.detailId, returnTo: state.returnTo }, "");
  }
  renderScreen();
  if (!preserveScroll) window.scrollTo({ top: 0, behavior: "instant" });
}

function submitPrefs(prefs, { toastText = null, push = true, delay = 560 } = {}) {
  state.prefs = clonePrefs(prefs);
  state.selectedCompare = [];
  state.showAllResults = false;
  state.loading = true;
  state.pendingToast = toastText;
  const run = ++state.searchRun;

  if (state.screen !== "results") {
    go("results", { push });
  } else {
    renderResults();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    if (run !== state.searchRun) return;
    state.loading = false;
    if (state.screen !== "results") return;
    renderResults();
    if (state.pendingToast) {
      const msg = state.pendingToast;
      state.pendingToast = null;
      showToast(msg);
    }
    const title = $("#resultsTitle");
    if (title) title.focus({ preventScroll: true });
  }, delay);
}

function openDetail(id, returnTo = "results") {
  if (!wineById(id)) return;
  const existing = history.state || { view: state.screen };
  history.replaceState({ ...existing, scrollY: window.scrollY }, "");
  state.detailId = id;
  state.returnTo = returnTo;
  go("detail", { push: true, detailId: id, returnTo });
}

function backFromDetail() {
  if (history.state && history.state.view === "detail") history.back();
  else go(state.returnTo || "results", { push: false });
}

function addToSaved(id, { quiet = false, source = "detail" } = {}) {
  const w = wineById(id);
  if (!w) return false;
  const existing = state.saved.find((s) => s.wineId === id);
  if (existing) {
    if (!quiet) showToast(`“${w.name}”已经在品鉴清单里`, { actionLabel: "查看清单", onAction: () => go("saved") });
    return false;
  }
  const p = clonePrefs(state.prefs);
  let context = contextLabel(p);
  if (state.returnTo === "profile") context = "口味档案推荐";
  state.saved.unshift({
    wineId: id,
    savedAt: new Date().toISOString(),
    context,
    prefs: p
  });
  persist();
  updateBadge();

  if (quiet) return true;
  if (state.screen === "detail") {
    const y = window.scrollY;
    renderDetail();
    window.scrollTo({ top: y, behavior: "instant" });
  }
  showToast(`已存入品鉴清单 · ${context}`, { actionLabel: "查看清单", onAction: () => go("saved") });
  return true;
}

function removeSaved(index) {
  const entry = state.saved[index];
  if (!entry) return;
  const w = wineById(entry.wineId);
  const [removed] = state.saved.splice(index, 1);
  persist();
  renderSaved();
  showToast(`已移除“${w ? w.name : "这瓶酒"}”`, {
    actionLabel: "撤销",
    onAction: () => {
      state.saved.splice(index, 0, removed);
      persist();
      if (state.screen === "saved") renderSaved();
      updateBadge();
    }
  });
}

function openTasting(id) {
  if (!wineById(id)) return;
  state.tastingWineId = id;
  state.tastingDraft = { overall: null, tags: [], text: "" };
  state.justUpdatedProfile = false;
  go("tasting", { push: true });
}

function showTastingError(message) {
  const err = $("#tastingError");
  if (!err) return;
  err.textContent = message;
  err.hidden = false;
}

function saveTasting() {
  const draft = state.tastingDraft || { overall: null, tags: [], text: "" };
  if (!draft.overall) {
    showTastingError("先选一个整体感受：喜欢、一般，还是不喜欢。");
    return;
  }
  if (!draft.tags.length) {
    showTastingError("再选一个你尝到的口感线索，口味档案才能更新。");
    return;
  }
  const w = wineById(state.tastingWineId);
  if (!w) return;
  if (state.savingTasting) return;
  state.savingTasting = true;
  const button = $('#tastingForm button[type="submit"]');
  if (button) {
    button.disabled = true;
    button.classList.add("is-busy");
    button.textContent = "正在更新口味档案…";
  }

  const run = state.searchRun;
  setTimeout(() => {
    state.savingTasting = false;
    const note = {
      id: `n_${Date.now()}_${Math.random().toString(16).slice(2)}`,
      wineId: state.tastingWineId,
      overall: draft.overall,
      tags: [...draft.tags],
      text: draft.text.trim(),
      createdAt: new Date().toISOString()
    };
    state.notes.push(note);
    state.justUpdatedProfile = true;
    state.tastingDraft = null;
    persist();

    // Replace the form entry with the profile entry, so Back returns to the list.
    history.replaceState({ view: "profile" }, "");
    state.screen = "profile";
    state.tastingWineId = null;
    renderScreen();
    window.scrollTo({ top: 0, behavior: "instant" });
    showToast("已更新口味档案 · 下一组推荐随之变化");
  }, 700);
}

function undoProfileUpdate() {
  if (!state.notes.length) return;
  const removed = state.notes.pop();
  state.justUpdatedProfile = false;
  persist();
  renderProfile();
  showToast("已撤销这次记录");
}

/* ---------- Filter form ---------- */

function getFilterFormElements() {
  const form = $("#filterForm");
  return {
    form,
    typeRadios: Array.from(form.querySelectorAll('input[name="type"]')),
    tasteBoxes: Array.from(form.querySelectorAll('input[name="taste"]')),
    sweetnessRadios: Array.from(form.querySelectorAll('input[name="sweetness"]')),
    foodRadios: Array.from(form.querySelectorAll('input[name="food"]')),
    budget: $("#filterBudget")
  };
}

function updateBudgetChips() {
  const value = $("#filterBudget")?.value.trim();
  $$("[data-budget]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.budget === value);
  });
}

function fillFilterForm(p) {
  const els = getFilterFormElements();
  els.typeRadios.forEach((r) => { r.checked = r.value === (p.type || "any"); });
  els.tasteBoxes.forEach((box) => { box.checked = p.tastes.includes(box.value); });
  const sweet = p.tastes.includes("sweet") ? "sweet" : p.tastes.includes("notSweet") ? "notSweet" : "any";
  els.sweetnessRadios.forEach((r) => { r.checked = r.value === sweet; });
  els.foodRadios.forEach((r) => { r.checked = r.value === (p.food || ""); });
  els.budget.value = p.budgetMax != null ? String(p.budgetMax) : "";
  updateBudgetChips();
  const err = $("#filterError");
  err.hidden = true;
}

function openFilterDialog(prefs = state.prefs) {
  hideToast();
  filterBase = clonePrefs(prefs);
  fillFilterForm(filterBase);
  if (!filterDialog.open) {
    filterDialog.showModal();
    document.body.classList.add("dialog-open");
  }
}

function clearFilterForm() {
  const els = getFilterFormElements();
  els.form.reset();
  els.typeRadios.forEach((r) => { r.checked = r.value === "any"; });
  els.sweetnessRadios.forEach((r) => { r.checked = r.value === "any"; });
  els.foodRadios.forEach((r) => { r.checked = r.value === ""; });
  els.budget.value = "";
  updateBudgetChips();
  const err = $("#filterError");
  err.hidden = true;
}

function applyFilterForm() {
  const els = getFilterFormElements();
  const budgetRaw = els.budget.value.trim();
  const err = $("#filterError");
  if (budgetRaw && (!/^\d+$/.test(budgetRaw) || Number(budgetRaw) < 50 || Number(budgetRaw) > 2000)) {
    err.textContent = "预算请填 50 到 2000 之间的整数，留空表示不限。";
    err.hidden = false;
    els.budget.focus();
    return;
  }
  const type = els.typeRadios.find((r) => r.checked)?.value || "any";
  const tastes = els.tasteBoxes.filter((b) => b.checked).map((b) => b.value);
  const sweetness = els.sweetnessRadios.find((r) => r.checked)?.value || "any";
  if (sweetness === "notSweet") tastes.push("notSweet");
  if (sweetness === "sweet") tastes.push("sweet");
  const food = els.foodRadios.find((r) => r.checked)?.value || null;
  const p = {
    type,
    budgetMax: budgetRaw ? Number(budgetRaw) : null,
    tastes: [...new Set(tastes)],
    food,
    occasion: null
  };
  if (filterDialog.open) filterDialog.close();
  submitPrefs(p, { toastText: hasAnyPrefs(p) ? "条件已应用" : "已清空条件，先看看全部" });
}

/* ---------- Compare ---------- */

function toggleCompare(id) {
  if (!wineById(id)) return;
  if (state.selectedCompare.includes(id)) {
    state.selectedCompare = state.selectedCompare.filter((x) => x !== id);
  } else if (state.selectedCompare.length >= 2) {
    showToast("一次最多对比两款。先取消一款，再选这瓶。");
    return;
  } else {
    state.selectedCompare.push(id);
  }
  updateCompareUI();
}

function updateCompareUI() {
  $$("[data-wine-card]").forEach((card) => {
    const id = card.dataset.wineCard;
    const selected = state.selectedCompare.includes(id);
    card.classList.toggle("is-compared", selected);
    const btn = card.querySelector('[data-action="compare"]');
    if (btn) {
      btn.setAttribute("aria-pressed", String(selected));
      btn.textContent = selected ? "已选对比" : "对比";
    }
  });
  renderCompareTray();
}

function compareCell(w, value) {
  return `<div class="compare-cell" role="cell">${value}</div>`;
}

function renderCompareBody() {
  const selected = state.selectedCompare.map(wineById).filter(Boolean);
  const host = $("#compareBody");
  if (selected.length !== 2) {
    host.innerHTML = `<div class="empty-state-compact"><h2>先选两瓶</h2><p>回到结果页，用“对比”按钮选两瓶。</p></div>`;
    return;
  }
  const [a, b] = selected;
  const row = (label, render) => `
    <div class="compare-row" role="row">
      <div class="compare-cell label" role="rowheader">${label}</div>
      ${compareCell(a, render(a))}
      ${compareCell(b, render(b))}
    </div>`;
  const head = `
    <div class="compare-row compare-head" role="row">
      <div class="compare-cell label" role="rowheader">并排</div>
      ${[a, b].map((w) => `
        <div class="compare-cell" role="cell">
          <span class="compare-swatch" style="background:${w.glassA}" aria-hidden="true"></span>
          <strong>${esc(w.name)}</strong>
          <span>${w.vintage} · ${esc(w.grape)}</span>
          <button class="btn ${state.saved.some((s) => s.wineId === w.id) ? "btn-quiet" : "btn-primary"} btn-small" type="button" data-compare-save="${w.id}">
            ${state.saved.some((s) => s.wineId === w.id) ? "已存入" : "存到清单"}
          </button>
        </div>`).join("")}
    </div>`;
  host.innerHTML = `
    <div class="compare-scroll">
      <div class="compare-table" role="table" aria-label="两款酒的并排比较">
        ${head}
        ${row("参考价", (w) => `¥${w.price} <span class="attribute-note">非销售</span>`)}
        ${row("类型", (w) => `${TYPE_LABEL[w.type]} · ${w.style}`)}
        ${row("酒体", (w) => `${LEVEL.body[w.body]}（${w.body}/5）`)}
        ${row("单宁", (w) => `${LEVEL.tannin[w.tannin]}（${w.tannin}/5）`)}
        ${row("酸度", (w) => `${LEVEL.acidity[w.acidity]}（${w.acidity}/5）`)}
        ${row("甜度", (w) => `${LEVEL.sweetness[w.sweetness]}（${w.sweetness}/5）`)}
        ${row("果香", (w) => `${LEVEL.fruit[w.fruit]}（${w.fruit}/5）`)}
        ${row("配餐", (w) => w.pair.map((f) => FOOD_LABEL[f]).join("、"))}
        ${row("为什么", (w) => buildReasons(w, state.prefs).slice(0, 2).map((x) => `<div>${esc(x)}</div>`).join(""))}
      </div>
    </div>
    <p class="compare-note">只看会改变选择的差异。完整笔记在各自的详情页；示例数据不代表真实价格或库存。</p>`;
}

function openCompare() {
  if (state.selectedCompare.length !== 2) return;
  hideToast();
  renderCompareBody();
  if (!compareDialog.open) {
    compareDialog.showModal();
    document.body.classList.add("dialog-open");
  }
}

/* ---------- Voice events ---------- */

function openVoice() {
  openVoiceDialog();
}

function handleVoiceClick(event) {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.dataset.voiceSample != null) {
    voice.text = target.dataset.voiceSample;
    const textarea = $("#voiceText");
    if (textarea) textarea.value = voice.text;
    textarea?.focus();
    return;
  }
  if (target.hasAttribute("data-voice-start")) {
    const text = $("#voiceText")?.value || "";
    startVoiceWithText(text);
    return;
  }
  if (target.hasAttribute("data-voice-close")) {
    closeVoiceDialog();
    return;
  }
  if (target.hasAttribute("data-voice-retry")) {
    voice.stage = "input";
    voice.parsed = null;
    voice.preview = null;
    voice.question = null;
    voice.missing = [];
    voice.error = "";
    renderVoice();
    return;
  }
  if (target.hasAttribute("data-voice-keyboard")) {
    voice.stage = "input";
    voice.error = "";
    renderVoice();
    return;
  }
  if (target.hasAttribute("data-voice-apply")) {
    applyVoice();
    return;
  }
  if (target.dataset.voiceAnswer) {
    answerVoice(target.dataset.voiceAnswer);
    return;
  }
  if (target.dataset.voiceDemo) {
    const demo = target.dataset.voiceDemo;
    if (demo === "permission") {
      voice.stage = "permission";
      renderVoice();
      return;
    }
    const texts = {
      normal: "不太涩的红酒，配烤鸡，150 以内",
      missing: "想找一瓶配烤鸡的酒",
      correction: "其实预算 200，其他不变",
      conflict: "想要干型的甜红酒，配烤鸡，150 以内",
      nomatch: hasAnyPrefs(voice.base) ? "预算 50，其他不变" : "甜型红酒，配烤鸡，80 以内",
      unsupported: "无硫的红酒，配烤鸡，150 以内",
      noise: "嗯……随便吧"
    };
    startVoiceWithText(texts[demo] || "");
  }
}

/* ---------- Home input ---------- */

function submitHomeText(text) {
  const raw = String(text || "").trim();
  const error = $("#homeError");
  if (!raw) {
    error.hidden = false;
    error.textContent = "先说说今晚的餐和酒，或者点下面的示例。";
    $("#homeInput").focus();
    return;
  }
  error.hidden = true;

  const parsed = parseUtterance(raw);
  const base = emptyPrefs();
  const preview = mergeParsed(base, parsed);
  const missing = getMissing(preview);

  if (parsed.noSignal || parsed.conflict || missing.length || parsed.unsupportedNote) {
    openVoiceDialog({ text: raw, parsed, base, stage: "review" });
    return;
  }
  submitPrefs(preview);
}

function fillAndRunHome(text) {
  const input = $("#homeInput");
  if (input) input.value = text;
  submitHomeText(text);
}

/* ---------- Event wiring ---------- */

const voiceDialog = $("#voiceDialog");
const filterDialog = $("#filterDialog");
const compareDialog = $("#compareDialog");
const confirmDialog = $("#confirmDialog");

document.addEventListener("DOMContentLoaded", () => {
  loadStored();

  const initial = history.state && ["home", "results", "saved", "profile", "detail"].includes(history.state.view)
    ? history.state.view
    : "home";
  state.screen = initial;
  if (history.state?.detailId) state.detailId = history.state.detailId;
  if (history.state?.returnTo) state.returnTo = history.state.returnTo;
  if (!history.state) history.replaceState({ view: state.screen }, "");
  if (state.screen === "detail" && !wineById(state.detailId)) state.screen = "home";
  if (state.screen === "tasting") state.screen = "saved";

  renderScreen();

  // header / static buttons
  $("#brandHome").addEventListener("click", () => {
    if (state.screen === "home") window.scrollTo({ top: 0, behavior: "smooth" });
    else go("home");
  });
  $("#openVoiceTop").addEventListener("click", openVoice);
  $("#homeMic").addEventListener("click", openVoice);
  $("#openFilterFromHome").addEventListener("click", () => openFilterDialog(emptyPrefs()));

  $("#homeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    submitHomeText($("#homeInput").value);
  });
  $("#homeInput").addEventListener("input", () => {
    const error = $("#homeError");
    if (error) error.hidden = true;
  });
  $$("[data-fill]").forEach((btn) => {
    btn.addEventListener("click", () => fillAndRunHome(btn.dataset.fill));
  });
  $$("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const presets = {
        chicken: "不太涩、带点果香的红酒，配烤鸡，150 以内",
        friends: "带果香的酒，配小食，200 以内",
        solo: "清爽一点的白葡萄酒，配沙拉，150 以内"
      };
      fillAndRunHome(presets[btn.dataset.preset] || "");
    });
  });

  // global delegated actions
  document.addEventListener("click", (event) => {
    const navBtn = event.target.closest("[data-nav]");
    if (navBtn) {
      const target = navBtn.dataset.nav;
      if (state.screen === target) window.scrollTo({ top: 0, behavior: "smooth" });
      else go(target);
      return;
    }
    const removeFilter = event.target.closest("[data-remove]");
    if (removeFilter) {
      const key = removeFilter.dataset.remove;
      const p = clonePrefs(state.prefs);
      const label = prefsSummary(state.prefs).find((i) => i.id === key)?.label || "这个条件";
      if (key === "type") p.type = "any";
      else if (key === "budget") p.budgetMax = null;
      else if (key.startsWith("taste:")) {
        const t = key.slice(6);
        p.tastes = p.tastes.filter((x) => x !== t);
      } else if (key === "food") p.food = null;
      else if (key === "occasion") p.occasion = null;
      submitPrefs(p, { toastText: `已移除“${label}”，其它条件保留` });
      return;
    }
    const relax = event.target.closest("[data-relax]");
    if (relax) {
      const option = state.relaxOptions[Number(relax.dataset.relax)];
      if (option) submitPrefs(option.prefs, { toastText: `已放宽：${option.label}` });
      return;
    }
    const removeSavedBtn = event.target.closest("[data-remove-saved]");
    if (removeSavedBtn) {
      removeSaved(Number(removeSavedBtn.dataset.removeSaved));
      return;
    }
    const compareSave = event.target.closest("[data-compare-save]");
    if (compareSave) {
      addToSaved(compareSave.dataset.compareSave, { quiet: true, source: "compare" });
      if (state.screen === "results") renderResults();
      renderCompareBody();
      return;
    }
    const actionBtn = event.target.closest("[data-action]");
    if (actionBtn) {
      const action = actionBtn.dataset.action;
      if (action === "openFilters") {
        openFilterDialog(state.screen === "home" ? emptyPrefs() : state.prefs);
      } else if (action === "voice") {
        openVoice();
      } else if (action === "openDetail") {
        openDetail(actionBtn.dataset.id, actionBtn.dataset.return || "results");
      } else if (action === "compare") {
        toggleCompare(actionBtn.dataset.id);
      } else if (action === "saveWine") {
        addToSaved(actionBtn.dataset.id);
      } else if (action === "goSaved") {
        go("saved");
      } else if (action === "backDetail") {
        backFromDetail();
      } else if (action === "record") {
        openTasting(actionBtn.dataset.id);
      } else if (action === "backTasting") {
        if (state.screen === "tasting") history.back();
        else go("saved");
      } else if (action === "profileUndo") {
        undoProfileUpdate();
      } else if (action === "clearAll") {
        submitPrefs(emptyPrefs(), { toastText: "已清空条件，先看看全部" });
      } else if (action === "showAllResults") {
        state.showAllResults = true;
        renderResults();
        $("#resultsTitle")?.focus({ preventScroll: true });
      } else if (action === "openFilters") {
        openFilterDialog(state.prefs);
      }
    }
  });

  // results compare tray
  $("#clearCompare").addEventListener("click", () => {
    state.selectedCompare = [];
    updateCompareUI();
  });
  $("#openCompare").addEventListener("click", openCompare);

  // tasting dynamic events
  document.addEventListener("change", (event) => {
    if (event.target.matches('#tastingForm input[name="overall"]')) {
      if (!state.tastingDraft) state.tastingDraft = { overall: null, tags: [], text: "" };
      state.tastingDraft.overall = event.target.value;
      const err = $("#tastingError");
      if (err) err.hidden = true;
    }
    if (event.target.matches('#filterForm input[name="taste"], #filterForm input[name="type"], #filterForm input[name="food"], #filterForm input[name="sweetness"]')) {
      // active states are native; nothing else required
    }
  });

  document.addEventListener("click", (event) => {
    const tag = event.target.closest("#tastingForm [data-tag]");
    if (!tag) return;
    if (!state.tastingDraft) state.tastingDraft = { overall: null, tags: [], text: "" };
    const value = tag.dataset.tag;
    if (state.tastingDraft.tags.includes(value)) {
      state.tastingDraft.tags = state.tastingDraft.tags.filter((t) => t !== value);
    } else {
      state.tastingDraft.tags.push(value);
    }
    tag.setAttribute("aria-pressed", String(state.tastingDraft.tags.includes(value)));
    const err = $("#tastingError");
    if (err) err.hidden = true;
  });

  document.addEventListener("input", (event) => {
    if (event.target.id === "tastingText" && state.tastingDraft) {
      state.tastingDraft.text = event.target.value;
    }
  });

  document.addEventListener("submit", (event) => {
    if (event.target.id === "tastingForm") {
      event.preventDefault();
      saveTasting();
    }
  });

  // filter dialog
  $("#filterClose").addEventListener("click", () => filterDialog.close());
  $("#filterCancel").addEventListener("click", () => filterDialog.close());
  $("#filterClear").addEventListener("click", clearFilterForm);
  $("#filterBudget").addEventListener("input", updateBudgetChips);
  $("#filterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    applyFilterForm();
  });
  $("#filterDialog").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-budget]");
    if (!btn) return;
    $("#filterBudget").value = btn.dataset.budget;
    updateBudgetChips();
  });

  // compare dialog
  $("#compareClose").addEventListener("click", () => compareDialog.close());

  // voice events
  $("#voiceClose").addEventListener("click", closeVoiceDialog);
  $("#voiceBody").addEventListener("click", handleVoiceClick);

  // toast
  $("#toastClose").addEventListener("click", hideToast);

  // reset
  $("#resetDemo").addEventListener("click", () => {
    hideToast();
    confirmDialog.showModal();
    document.body.classList.add("dialog-open");
  });
  $("#confirmCancel").addEventListener("click", () => confirmDialog.close());
  $("#confirmOk").addEventListener("click", () => {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    state.prefs = emptyPrefs();
    state.saved = [];
    state.notes = [];
    state.selectedCompare = [];
    state.showAllResults = false;
    state.detailId = null;
    state.returnTo = "results";
    state.justUpdatedProfile = false;
    state.loading = false;
    state.searchRun++;
    state.tastingWineId = null;
    state.tastingDraft = null;
    clearTimeout(searchTimer);
    confirmDialog.close();
    history.replaceState({ view: "home" }, "");
    state.screen = "home";
    renderScreen();
    window.scrollTo({ top: 0, behavior: "instant" });
    showToast("已恢复初始状态");
  });

  // dialogs: close bookkeeping
  $$("dialog").forEach((dialog) => {
    dialog.addEventListener("close", () => {
      syncBodyLock();
      if (dialog === voiceDialog) {
        voice.runId++;
        clearTimeout(voiceTimerA);
        clearTimeout(voiceTimerB);
      }
    });
  });

  // Browser back/forward: restore screen and the scroll position saved before a detail.
  window.addEventListener("popstate", (event) => {
    const s = event.state || { view: "home" };
    if (state.loading) {
      state.loading = false;
      state.searchRun++;
      clearTimeout(searchTimer);
      state.pendingToast = null;
    }
    state.screen = ["home", "results", "detail", "saved", "tasting", "profile"].includes(s.view) ? s.view : "home";
    if (s.detailId) state.detailId = s.detailId;
    if (s.returnTo) state.returnTo = s.returnTo;
    if (state.screen === "detail" && !wineById(state.detailId)) state.screen = "home";
    if (state.screen === "tasting") state.screen = "saved";
    renderScreen();
    if (typeof s.scrollY === "number") {
      requestAnimationFrame(() => window.scrollTo({ top: s.scrollY, behavior: "instant" }));
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  });

  // Enter in home input handled by form. Escape handled natively by dialog.
  // A small visible focus for main after navigation when no dialog is open.
});
