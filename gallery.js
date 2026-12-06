"use strict";

const samples = [
  ["mist", "雾过山谷", "山野", "公路穿过低云笼罩的绿色山坡", "Andrew Ridley", "Kt5hRENuotI"],
  ["lake", "划向林间", "水岸", "独木舟划过映着树林的湖面", "Roberto Nickson", "7BjmDICVloE"],
  ["rust", "赤岩余晖", "山野", "夕阳照亮红色岩层和峡谷", "Philippe Wuyts", "_h7aBovKia4"],
  ["snow", "雪线之上", "山野", "黄色帐篷散落在雪山之间", "Wolfgang Lutz", "yOujaSETXlo"],
  ["city", "日落以前", "城市", "夕阳下的城市天际线", "Kevin Young", "-icmOdYWXuQ"],
  ["fjord", "蓝色纵深", "水岸", "从高处俯瞰群山之间的蓝色峡湾", "Alexey Topolyanskiy", "-oWyJoSqBRM"],
  ["deer", "林间回望", "生灵", "小鹿在林间的斜阳里回头张望", "E+N Photographies", "GYumuBnTqKc"],
  ["ocean", "海的纹理", "水岸", "从太空俯瞰金色与蓝色交织的海岸", "NASA", "6-jTZysYY_U"],
  ["summit", "云上行人", "山野", "人在薄雾覆盖的山脊上停留", "Vladimir Kudinov", "-wWRHIUklxM"],
  ["bear", "雪原上的熊", "生灵", "棕熊走过覆雪的岩地", "Adam Willoughby-Knox", "_snqARKTgoc"],
  ["falls", "落入绿谷", "水岸", "一道瀑布落入苔藓覆盖的山谷", "Andrew Coelho", "VB-w_3dnyvI"],
  ["forest", "山林倒影", "山野", "岩壁和松林倒映在平静的水面上", "Christian Joudrey", "mWRR1xj95hg"],
  ["horizon", "远岸", "水岸", "树梢之外是蓝色的湖面与远山", "Paul Jarvis", "6J--NXulQCs"],
  ["cascade", "石涧", "水岸", "细长的瀑布从青苔覆盖的岩壁上落下", "Paul Jarvis", "NYDo21ssGao"],
  ["creek", "初夏的溪床", "山野", "林间的水流淌过大片平坦的岩石", "Jerry Adney", "_WiFMBRT7Aw"],
  ["pass", "群峰之间", "山野", "积雪的群峰围绕一道深山谷", "Go Wild", "V0yAek6BgGk"],
  ["white-town", "白色街区", "城市", "白墙与穹顶沿着海边的山坡展开", "Margaret Barley", "Qo51KwK1dKg"],
  ["cloud", "云端小径", "山野", "蓝天和积云下突出的山顶", "Nicholas Swanson", "d19by2PLaPc"],
  ["avenue", "长街", "城市", "沿街的建筑延伸到远处的路口", "Nicholas Swanson", "SyBYM8R6VU4"],
  ["field", "原野边界", "山野", "草地上的铁丝围栏和木桩", "Art Wave", "algEQavPY4M"]
].map(([file, title, series, alt, author, source]) => ({
  src: "assets/samples/" + file + ".webp",
  thumb: "assets/thumbs/" + file + ".webp",
  title,
  series,
  alt,
  author,
  w: 1500,
  h: 1000,
  source: "https://unsplash.com/photos/" + source
}));

// Exact pixel dimensions for zero-CLS balanced masonry & orientation-matched exhibit lanes.
// Newly added future photos automatically work with a graceful default ratio.
const PHOTO_DIMS = {
  "photos/胶片/01-暮色残影.webp": [2200, 1459],
  "photos/胶片/02-林间栈道.webp": [1458, 2200],
  "photos/胶片/03-门前纳凉.webp": [1458, 2200],
  "photos/胶片/04-花间余光.webp": [2200, 1459],
  "photos/城景/01-窗中摩天轮.webp": [2200, 2022],
  "photos/城景/02-维港长椅.webp": [2200, 1809],
  "photos/城景/03-祈年殿一隅.webp": [1650, 2200],
  "photos/城景/04-穿桥列车.webp": [2200, 1466],
  "photos/城景/05-晴空与藤.webp": [1971, 2200],
  "photos/山海/01-碧海航迹.webp": [2200, 1179],
  "photos/山海/02-暮色海鸥.webp": [2200, 1650],
  "photos/山海/03-碎金水面.webp": [2200, 1650],
  "photos/山海/04-湖畔空椅.webp": [2200, 1650],
  "photos/山海/05-芦苇与远山.webp": [2200, 1650],
  "photos/山海/06-林海公路.webp": [1237, 2200],
  "photos/山海/07-云端日出.webp": [1650, 2200],
  "photos/草木/01-秋枫仰望.webp": [2200, 1650],
  "photos/草木/02-新绿光斑.webp": [2200, 1466],
  "photos/草木/03-叶隙微光.webp": [640, 427]
};

const KNOWN_THUMBS = new Set(Object.keys(PHOTO_DIMS));
const SERIES_ORDER = ["胶片", "城景", "山海", "草木"];
const CAMERA_NAME_RE = /^(?:IMG|DSC|DSCF|PXL|MVIMG|R|L|P|DJI)[-_ ]?\d+(?:[ _-]\d+)?$|^\d{6,}(?:[ _-]\d+)?$|^[0-9a-f]{16,}(?:[ _-]\d+)?$/i;

const byId = id => document.getElementById(id);
const pad = n => String(n).padStart(2, "0");
const viewer = byId("viewer");

let album = [];
let selection = [];
let activeSeries = null;
let currentGridCols = 0;
let viewerIndex = 0;
let viewerList = [];

function encodePath(path) {
  return path.split("/").map(encodeURIComponent).join("/");
}

function photoFromPath(path) {
  const parts = path.split("/");
  const stem = parts.at(-1).replace(/\.[^.]+$/, "");
  const cleaned = stem.replace(/^\d+[-_ ]+/, "").replace(/_/g, " ").trim();
  const isRawName = !cleaned || CAMERA_NAME_RE.test(stem) || CAMERA_NAME_RE.test(cleaned);
  const title = isRawName ? "无题" : cleaned;
  const series = parts.length > 2 ? parts.slice(1, -1).join(" / ") : "个人摄影";
  const thumb = KNOWN_THUMBS.has(path)
    ? encodePath("assets/photo-thumbs/" + path.slice("photos/".length))
    : undefined;
  const dims = PHOTO_DIMS[path];
  return {
    path,
    src: encodePath(path),
    thumb,
    title,
    alt: series + " · " + title,
    series,
    author: "Shiyu Chen",
    w: dims ? dims[0] : 0,
    h: dims ? dims[1] : 0
  };
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function credit(photo, target) {
  target.replaceChildren();
  if (photo.source) {
    const link = element("a", "", photo.author);
    link.href = photo.source;
    link.target = "_blank";
    link.rel = "noreferrer";
    target.append("样片摄影 · ", link);
  } else {
    target.textContent = "摄影 · " + photo.author;
  }
}

/* ==================== ORIENTATION-AWARE EXHIBIT WALL ==================== */
const wall = byId("wall");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let paused = reducedMotion.matches;
let wallOrder = [];
let wallSize = "";

function isTallPhoto(photo) {
  return photo.w && photo.h ? photo.w / photo.h <= 1.24 : false;
}

function shuffleArray(list) {
  const arr = list.slice();
  for (let end = arr.length - 1; end > 0; end--) {
    const pick = Math.floor(Math.random() * (end + 1));
    [arr[end], arr[pick]] = [arr[pick], arr[end]];
  }
  return arr;
}

function interleaveBySeries(list) {
  const bySeries = new Map();
  for (const photo of list) {
    if (!bySeries.has(photo.series)) bySeries.set(photo.series, []);
    bySeries.get(photo.series).push(photo);
  }
  const result = [];
  const queues = [...bySeries.values()];
  while (queues.some(q => q.length)) {
    for (const q of queues) {
      if (q.length) result.push(q.shift());
    }
  }
  return result;
}

function wallTile(photo, height, duplicate) {
  const tile = element("button", "tile");
  tile.type = "button";
  tile.style.setProperty("--tile-h", height + "px");
  tile.setAttribute("aria-label", "查看大图：" + photo.title);
  if (duplicate) tile.tabIndex = -1;

  const img = document.createElement("img");
  img.src = photo.thumb || photo.src;
  img.alt = photo.alt;
  img.draggable = false;
  img.decoding = "async";
  tile.append(img);

  const meta = element("span", "tile-meta");
  meta.setAttribute("aria-hidden", "true");
  meta.append(
    element("span", "tile-num", pad(album.indexOf(photo) + 1)),
    element("span", "", photo.title)
  );
  tile.append(meta);

  tile.onclick = () => openViewer(album, album.indexOf(photo));
  return tile;
}

function renderWall() {
  if (!wallOrder.length) return;
  const width = wall.clientWidth;
  const height = wall.clientHeight;
  if (!width || !height) return;

  const still = album.length <= 3;
  // 4 balanced columns on wide desktop (2 landscape + 2 portrait) minimizes repetition while matching framing.
  const columns = still ? album.length : width < 640 ? 2 : width < 980 ? 3 : 4;
  const laneKinds = Array.from({ length: columns }, (_, i) => (i % 2 === 1 ? "tall" : "wide"));
  const weights = laneKinds.map(kind => still ? 1 : kind === "tall" ? 0.82 : 1.18);

  wall.style.gridTemplateColumns = weights.map(n => "minmax(0," + n + "fr)").join(" ");
  wall.classList.toggle("still", still);

  const tallPool = wallOrder.filter(isTallPhoto);
  const widePool = wallOrder.filter(p => !isTallPhoto(p));
  const useOrientationPools = tallPool.length >= 2 && widePool.length >= 2;

  const tallLaneCount = laneKinds.filter(k => k === "tall").length;
  const wideLaneCount = laneKinds.filter(k => k === "wide").length;
  let tallCursor = 0;
  let wideCursor = 0;

  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const content = document.createDocumentFragment();

  for (let col = 0; col < columns; col++) {
    if (still) {
      content.append(wallTile(wallOrder[col], height, false));
      continue;
    }

    const kind = laneKinds[col];
    const lane = element("div", "lane");
    const track = element("div", "track");
    const strip = element("div", "strip");
    const mirror = element("div", "strip");
    mirror.setAttribute("aria-hidden", "true");

    const columnWidth = width * weights[col] / totalWeight;
    const aspectMultiplier = kind === "tall" ? 1.28 : 0.72;
    const tileHeight = Math.round(Math.max(height / 3.6, columnWidth * aspectMultiplier));

    let photos;
    if (useOrientationPools) {
      if (kind === "tall") {
        const laneIdx = tallCursor++;
        photos = tallPool.filter((_, idx) => idx % tallLaneCount === laneIdx);
      } else {
        const laneIdx = wideCursor++;
        photos = widePool.filter((_, idx) => idx % wideLaneCount === laneIdx);
      }
    } else {
      photos = wallOrder.filter((_, idx) => idx % columns === col);
    }
    if (!photos.length) photos = wallOrder.slice(0, 4);

    const rows = Math.max(Math.ceil(height / tileHeight) + 1, photos.length);
    for (let row = 0; row < rows; row++) {
      const photo = photos[row % photos.length];
      strip.append(wallTile(photo, tileHeight, false));
      mirror.append(wallTile(photo, tileHeight, true));
    }

    track.style.setProperty("--duration", Math.round(rows * tileHeight / (8.2 + col * 1.15)) + "s");
    track.style.setProperty("--delay", -(col * 3.8 + 2) + "s");
    track.append(strip, mirror);
    lane.append(track);
    content.append(lane);
  }

  wall.replaceChildren(content);
  byId("motion").disabled = still;
  byId("shuffle").disabled = album.length < 2;
  syncMotion();
}

function syncMotion() {
  wall.dataset.paused = String(paused);
  const btn = byId("motion");
  btn.textContent = wall.classList.contains("still") ? "静态" : paused ? "播放" : "暂停";
  btn.setAttribute("aria-pressed", String(paused));
}

byId("motion").onclick = () => { paused = !paused; syncMotion(); };
byId("shuffle").onclick = () => {
  const tall = shuffleArray(wallOrder.filter(isTallPhoto));
  const wide = shuffleArray(wallOrder.filter(p => !isTallPhoto(p)));
  const merged = [];
  const maxLen = Math.max(tall.length, wide.length);
  for (let i = 0; i < maxLen; i++) {
    if (i < wide.length) merged.push(wide[i]);
    if (i < tall.length) merged.push(tall[i]);
  }
  wallOrder = merged.length ? merged : shuffleArray(wallOrder);
  renderWall();
};

new IntersectionObserver(([entry]) => {
  wall.classList.toggle("offscreen", !entry.isIntersecting);
}).observe(wall);

new ResizeObserver(() => {
  const size = wall.clientWidth + "/" + wall.clientHeight;
  if (size !== wallSize) {
    wallSize = size;
    renderWall();
  }
}).observe(wall);

reducedMotion.addEventListener("change", () => {
  paused = reducedMotion.matches;
  syncMotion();
});

/* ==================== UNIFIED HEADER & THEME ==================== */
const siteHeader = byId("site-header");
const exhibitSection = byId("exhibit");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
let headerOnPaper = false;

function syncThemeColor() {
  if (!themeColorMeta) return;
  const isDark = document.documentElement.dataset.theme === "dark";
  if (!headerOnPaper) {
    themeColorMeta.content = "#0c0c0d";
  } else {
    themeColorMeta.content = isDark ? "#111112" : "#f6f4ef";
  }
}

function setTheme(theme) {
  if (theme === "dark") {
    document.documentElement.dataset.theme = "dark";
  } else {
    delete document.documentElement.dataset.theme;
  }
  syncThemeColor();
  for (const button of document.querySelectorAll(".theme")) {
    button.setAttribute("aria-label", theme === "dark" ? "切换到浅色纸本主题" : "切换到深色暗房主题");
  }
}

let savedTheme;
try { savedTheme = localStorage.getItem("site-theme"); } catch {}
if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);

for (const button of document.querySelectorAll(".theme")) {
  button.onclick = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("site-theme", next); } catch {}
  };
}

if (siteHeader && exhibitSection) {
  new IntersectionObserver(([entry]) => {
    headerOnPaper = !entry.isIntersecting;
    siteHeader.classList.toggle("is-paper", headerOnPaper);
    syncThemeColor();
  }, { rootMargin: "-62px 0px 0px 0px", threshold: 0 }).observe(exhibitSection);
}

/* ==================== OPENING CURTAIN ==================== */
const opening = byId("opening");
let introTimer;
let skipTimer;

function finishOpening() {
  clearTimeout(introTimer);
  clearTimeout(skipTimer);
  opening.hidden = true;
  opening.classList.remove("is-leaving");
  document.querySelector("main").inert = false;
}

function skipOpening() {
  if (opening.hidden || opening.classList.contains("is-leaving")) return;
  clearTimeout(introTimer);
  opening.classList.add("is-leaving");
  skipTimer = setTimeout(finishOpening, 360);
}

function playOpening() {
  if (reducedMotion.matches) return;
  clearTimeout(introTimer);
  clearTimeout(skipTimer);
  opening.classList.remove("is-leaving");
  opening.hidden = true;
  void opening.offsetWidth;
  opening.hidden = false;
  document.querySelector("main").inert = true;
  try { sessionStorage.setItem("opening-seen", "1"); } catch {}
  introTimer = setTimeout(finishOpening, 3420);
}

byId("skip-opening").onclick = skipOpening;
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !opening.hidden) skipOpening();
});
byId("replay").onclick = () => {
  window.scrollTo({ top: 0, behavior: "instant" });
  history.replaceState(null, "", "#top");
  playOpening();
};

let seenOpening = false;
try { seenOpening = sessionStorage.getItem("opening-seen") === "1"; } catch {}
if (!location.hash && !seenOpening) playOpening();

/* ==================== NAV HIGHLIGHT & REVEAL ==================== */
const navLinks = [...document.querySelectorAll(".site-nav a")];
const sectionObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of navLinks) {
      if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
}, { rootMargin: "-14% 0px -54% 0px" });
for (const link of navLinks) {
  const target = document.querySelector(link.hash);
  if (target) sectionObserver.observe(target);
}

if (!reducedMotion.matches) {
  document.documentElement.classList.add("js-reveal");
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
  for (const el of document.querySelectorAll(".reveal")) revealObserver.observe(el);
}

/* ==================== SHORTEST-COLUMN BALANCED MASONRY ==================== */
function gridColumnCount() {
  return window.innerWidth >= 860 ? 3 : 2;
}

function renderGrid(series) {
  activeSeries = series;
  selection = series === null ? album : album.filter(photo => photo.series === series);
  const grid = byId("grid");
  const cols = Math.min(gridColumnCount(), Math.max(1, selection.length));
  currentGridCols = cols;
  grid.style.setProperty("--cols", String(cols));

  const columns = Array.from({ length: cols }, () => element("div", "masonry-col"));
  const colHeights = new Array(cols).fill(0);

  selection.forEach((photo, index) => {
    const card = element("button", "card");
    card.type = "button";
    card.setAttribute("aria-label", "查看大图：" + photo.title);

    const thumb = element("span", "thumb");
    if (photo.w && photo.h) {
      thumb.style.aspectRatio = photo.w + " / " + photo.h;
    }

    const img = document.createElement("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.src = photo.thumb || photo.src;
    img.alt = photo.alt;
    thumb.append(img);

    const caption = element("span", "card-caption");
    caption.append(
      element("span", "card-id", pad(album.indexOf(photo) + 1)),
      element("span", "card-title", photo.title),
      element("span", "card-series", photo.series)
    );

    card.append(thumb, caption);
    card.onclick = () => openViewer(selection, index);

    // Place into the currently shortest column for an even book-like bottom edge
    let targetCol = 0;
    for (let c = 1; c < cols; c++) {
      if (colHeights[c] < colHeights[targetCol]) targetCol = c;
    }
    const aspectHeight = photo.w && photo.h ? photo.h / photo.w : 0.75;
    colHeights[targetCol] += aspectHeight + 0.22;
    columns[targetCol].append(card);
  });

  grid.replaceChildren(...columns);
}

window.addEventListener("resize", () => {
  if (!album.length) return;
  const nextCols = gridColumnCount();
  if (nextCols !== currentGridCols) renderGrid(activeSeries);
});

function buildFilters() {
  const unique = [...new Set(album.map(photo => photo.series))];
  const groups = unique.sort((a, b) => {
    const ia = SERIES_ORDER.indexOf(a);
    const ib = SERIES_ORDER.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b, "zh-CN");
  });

  const filters = byId("filters");
  filters.replaceChildren();
  if (groups.length < 2) return;

  for (const series of [null, ...groups]) {
    const button = element("button", "", series ?? "全部");
    button.type = "button";
    button.setAttribute("aria-pressed", String(series === null));
    button.onclick = () => {
      for (const item of filters.children) item.setAttribute("aria-pressed", String(item === button));
      renderGrid(series);
    };
    filters.append(button);
  }
}

/* ==================== FEATURED PRINT ==================== */
function bindFeaturedPrint() {
  const btn = byId("featured-print");
  const img = byId("featured-img");
  const cap = byId("featured-caption");
  if (!btn || !img || !album.length) return;

  const preferred = album.find(p => p.path === "photos/胶片/02-林间栈道.webp") || album[0];
  img.src = preferred.thumb || preferred.src;
  img.alt = preferred.alt;
  if (cap) {
    cap.textContent = preferred.path === "photos/胶片/02-林间栈道.webp"
      ? "SELECTED FRAME · 35MM MONOCHROME"
      : "SELECTED FRAME · " + preferred.series;
  }
  btn.onclick = () => openViewer(album, album.indexOf(preferred));
}

/* ==================== LIGHTBOX VIEWER ==================== */
function preloadAdjacent(index) {
  if (viewerList.length < 2) return;
  for (const offset of [-1, 1]) {
    const neighbor = viewerList[(index + offset + viewerList.length) % viewerList.length];
    const img = new Image();
    img.src = neighbor.src;
  }
}

function showInViewer(index) {
  viewerIndex = (index + viewerList.length) % viewerList.length;
  const photo = viewerList[viewerIndex];
  const img = byId("viewer-img");
  img.classList.add("is-loading");
  img.onload = () => img.classList.remove("is-loading");
  img.src = photo.src;
  img.alt = photo.alt;
  if (img.complete) img.classList.remove("is-loading");

  byId("viewer-title").textContent = photo.title;
  byId("viewer-count").textContent = pad(viewerIndex + 1) + " / " + pad(viewerList.length);
  byId("viewer-series").textContent = photo.series;
  credit(photo, byId("viewer-credit"));
  preloadAdjacent(viewerIndex);
}

function openViewer(list, index) {
  viewerList = list;
  showInViewer(index);
  byId("viewer-prev").disabled = byId("viewer-next").disabled = list.length < 2;
  viewer.showModal();
  byId("close").focus();
}

byId("viewer-prev").onclick = () => showInViewer(viewerIndex - 1);
byId("viewer-next").onclick = () => showInViewer(viewerIndex + 1);
byId("close").onclick = () => viewer.close();

byId("viewer-stage").addEventListener("click", event => {
  if (event.target === event.currentTarget) viewer.close();
});

viewer.addEventListener("keydown", event => {
  if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    showInViewer(viewerIndex + (event.key === "ArrowLeft" ? -1 : 1));
  }
});

const stage = byId("viewer-stage");
let startTouch;
stage.addEventListener("touchstart", event => {
  startTouch = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
stage.addEventListener("touchcancel", () => { startTouch = null; });
stage.addEventListener("touchend", event => {
  if (!startTouch) return;
  const dx = event.changedTouches[0].clientX - startTouch.clientX;
  const dy = event.changedTouches[0].clientY - startTouch.clientY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
    showInViewer(viewerIndex + (dx < 0 ? 1 : -1));
  }
  startTouch = null;
}, { passive: true });

/* ==================== INIT ==================== */
async function init() {
  try {
    const response = await fetch("photo-index.json", { cache: "no-cache" });
    if (!response.ok) throw new Error("Gallery index unavailable");
    const files = await response.json();
    const collator = new Intl.Collator("zh-CN", { numeric: true });
    album = files
      .filter(path => typeof path === "string" && path.startsWith("photos/"))
      .map(photoFromPath)
      .sort((a, b) => {
        const ia = SERIES_ORDER.indexOf(a.series);
        const ib = SERIES_ORDER.indexOf(b.series);
        if (ia !== ib) {
          if (ia !== -1 && ib !== -1) return ia - ib;
          if (ia !== -1) return -1;
          if (ib !== -1) return 1;
        }
        return collator.compare(a.path, b.path);
      });
  } catch {
    const status = byId("load-status");
    status.textContent = "个人照片目录暂未载入，当前展示署名样片。";
    status.hidden = false;
  }

  if (!album.length) album = samples;

  byId("total").textContent = pad(album.length) + " FRAMES";
  const aboutCount = byId("about-count");
  if (aboutCount) aboutCount.textContent = "共 " + album.length + " 幅作品";

  wallOrder = interleaveBySeries(album);
  byId("wall-info").textContent = (album === samples ? "样片选集" : "全部作品") + " · " + album.length + " 张 ↗";

  bindFeaturedPrint();
  renderWall();
  buildFilters();
  renderGrid(null);
}

init();
