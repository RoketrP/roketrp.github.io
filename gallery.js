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

const SERIES_EN = {
  "胶片": "Film",
  "城景": "Urban",
  "山海": "Sea & Hills",
  "草木": "Flora",
  "个人摄影": "Personal",
  "山野": "Mountains",
  "水岸": "Waters",
  "城市": "City",
  "生灵": "Wildlife"
};

const TITLE_EN = {
  "暮色残影": "Dusk Afterimage",
  "林间栈道": "Forest Boardwalk",
  "门前纳凉": "Courtyard Shade",
  "花间余光": "Poppy Light Leak",
  "窗中摩天轮": "Porthole Wheel",
  "维港长椅": "Harbour Bench",
  "祈年殿一隅": "Temple Eaves",
  "穿桥列车": "Bridge & Train",
  "晴空与藤": "Vine & Sky",
  "碧海航迹": "Turquoise Wake",
  "暮色海鸥": "Sunset Gulls",
  "碎金水面": "Gilded Ripples",
  "湖畔空椅": "Lakeside Bench",
  "芦苇与远山": "Reeds & Hills",
  "林海公路": "Pine Highway",
  "云端日出": "Wing Sunrise",
  "秋枫仰望": "Autumn Canopy",
  "新绿光斑": "Spring Bokeh",
  "叶隙微光": "Leaf Light",
  "无题": "Untitled"
};

const I18N_EN = {
  skip: "Skip to bio",
  skipOpening: "Skip ↗",
  navAbout: "About",
  navWorks: "Works",
  navExp: "Experience",
  navArchive: "Archive",
  shuffle: "Shuffle",
  downLabel: "About & Works",
  interests: 'Pattern Recognition <span aria-hidden="true">/</span> Computer Vision <span aria-hidden="true">/</span> Vision-Language Models',
  roles: "Undergraduate · President, AI & Automation Association · Independent Developer",
  bio1: "I am an undergraduate majoring in Electrical Engineering and Automation at Huanggang Normal University, where I serve as President of the AI & Automation Association.",
  bio2: "My primary research interests lie in <strong>pattern recognition and computer vision</strong>—exploring how artificial intelligence perceives, understands, and describes the physical world. I am currently investigating small-object visual grounding in complex scenes, examining model architectures, empirical behaviors, and algorithmic mechanisms toward more reliable visual localization.",
  bio3: "Beyond research, I build robotic systems and independently develop macOS and iOS applications. I enjoy turning ideas into working software and capturing quiet, observant moments through photography.",
  colSchoolKey: "University",
  colSchoolVal: "Huanggang Normal University",
  colMajorKey: "Major",
  colMajorVal: "Electrical Engineering & Automation",
  colFocusKey: "Focus",
  colDevKey: "Dev",
  colGearKey: "Gear",
  colArchiveKey: "Archive",
  worksTitle: "Research & Works",
  worksLead: "Undergraduate research in pattern recognition and visual grounding, alongside hands-on robotics systems, independent Apple apps, and interactive simulations.",
  resTitle: "Fine-grained Visual Grounding for Small Objects",
  resStatus: "In Progress",
  resMeta: "Undergraduate Research · Pattern Recognition · Computer Vision · VLM",
  resDesc: "Built on GroundingPI, this study investigates visual grounding for small objects in complex scenes—exploring local cropping, multi-scale inference, and adaptive fine-grained localization to analyze how spatial context shapes grounding accuracy.",
  resTopic: "<span>Current Topic</span>When Does Local Cropping Help Aerial Small-Object Grounding? A Paired Experimental Study on GroundingPI",
  resPrivate: "Repository Private",
  p2Title: "Dual-Robot Cooperative System",
  p2Status: "Engineering",
  p2Meta: "Robotics & Control · ROS · Ubuntu · Gazebo · Python · Computer Vision · Motion Control",
  p2Desc: "Experimental work on multi-robot cooperative control, environmental perception, and autonomous task execution—spanning simulation validation to physical robot deployment.",
  p3Status: "Active",
  p3Meta: "macOS App · Swift",
  p3Desc: "A macOS menu bar utility for AI tool users that reduces the friction of tracking usage quotas and token consumption, with ongoing work on real-time token rates and cumulative tracking.",
  p4Title: "Yingwei Camera",
  p4Status: "Coming Soon",
  p4Meta: "iOS App · Swift · On-Device",
  p4Desc: "An independently developed iOS camera app designed to run entirely on-device without a backend. Overlay a reference photograph on the viewfinder to align angles and capture changes over time.",
  p5Status: "Active",
  p5Meta: "macOS App · Swift",
  p5Desc: "A keyboard cleaning companion for Mac that uses keystroke detection and visual feedback to help clean every key without missing a spot.",
  p6Title: "Signals & Linear Systems Simulator",
  p6Meta: "Coursework · Python · Interactive Simulation",
  p6Desc: "Interactive experiments organized along Wu Dazheng's textbook chapters—adjust signal parameters live to inspect convolution, spectra, and system responses.",
  expTitle: "Experience",
  expLead: "From mobile robotics to visual perception research, and from engineering practice to independent software—clarifying my direction by solving real problems.",
  mAwards: "Competition Awards",
  mFirst: "National 1st Prizes",
  mPaper: "Journal Paper",
  mSoft: "Software Copyright",
  mPatent: "Patents Filed",
  e24Title: "Starting in Robotics Engineering",
  e24Text: "Began exploring robotics and AI after entering university, contributing to vision-guided unmanned vehicle navigation systems and building foundational experience in programming, robot control, and hardware-software integration.",
  e24a1t: "Provincial 3rd",
  e24a1: "6th Global Campus AI Algorithm Elite Competition (Hubei Division)",
  e24a2t: "National 3rd",
  e24a2: "6th International Youth AI Competition — Main Track Finals",
  e25Title: "Robotics Breakthroughs & First Research",
  e25Text: "Delved deeper into mobile robotics, machine vision, and autonomous control across autonomous navigation, target shooting, unmanned vehicle task execution, and humanoid robot projects.",
  e25a1t: "National 1st ×2",
  e25a1: "27th China Robotics & AI Competition Finals (Autonomous Navigation / Target Shooting)",
  e25a2t: "National 1st",
  e25a2: "7th Global Campus AI Algorithm Elite Competition Finals (Unmanned Vehicle Task Challenge)",
  e25More: "4 additional National / International 2nd Prizes",
  e25b1t: "National 2nd",
  e25b1: "27th China Robotics & AI Competition Finals (Aelos Robot Challenge)",
  e25b2t: "National 2nd ×2",
  e25b2: "7th Global Campus AI Algorithm Elite Competition Finals (Vision Navigation / Humanoid Cooperation)",
  e25b3t: "2nd Prize",
  e25b3: "BRICS & Belt and Road Skills Development Competition (Intelligent Manufacturing)",
  pubDesc: "Contributed to computer vision and lightweight neural network research, focusing on pavement crack classification and compact network design.",
  e26Title: "Expanded Engineering, Indie Apps & Leadership",
  e26Text1: "Extended engineering work across embedded computing platforms, multimodal control, and intelligent equipment.",
  e26a1t: "National 1st",
  e26a1: "28th China Robotics & AI Competition Finals (Aelos Robot Challenge · Raspberry Pi)",
  e26a2t: "National 2nd",
  e26a2: "iCAN Innovation Competition — Phoenix Cup Multimodal Control Challenge Finals",
  e26a3t: "National 3rd",
  e26a3: "28th China Robotics & AI Competition Finals (Autonomous Navigation)",
  e26Text2: "Launched independent macOS and iOS app development across WipeKeys, Yingwei Camera, and QuotaBar; serving as President of the AI & Automation Association to lead technical workshops, member evaluations, and hands-on robotics projects.",
  eNowYear: "NOW",
  eNowTitle: "Pattern Recognition & Visual Perception",
  eNowText: "Focusing on pattern recognition, computer vision, and vision-language models—studying small-object visual grounding in complex scenes via adaptive cropping, spatial semantics, and fine-grained localization.",
  archiveTitle: "Photography",
  archiveNote: "Photography is not only a way to document life, but a way of observing the world.",
  visTitle: "Visitor Globe",
  visDesc: "Drag to rotate. Marking home base (Huanggang, CN) and your current viewing timezone.",
  visHomeKey: "Home",
  visHomeVal: "Huanggang, CN · 30.45°N, 114.87°E",
  visNowKey: "Current",
  replay: "Replay Intro ↗",
  backTop: "Back to Wall ↑",
  closeBtn: "Close ×"
};

const KNOWN_THUMBS = new Set(Object.keys(PHOTO_DIMS));
const SERIES_ORDER = ["胶片", "城景", "山海", "草木"];
const CAMERA_NAME_RE = /^(?:IMG|DSC|DSCF|PXL|MVIMG|R|L|P|DJI)[-_ ]?\d+(?:[ _-]\d+)?$|^\d{6,}(?:[ _-]\d+)?$|^[0-9a-f]{16,}(?:[ _-]\d+)?$/i;

const byId = id => document.getElementById(id);
const pad = n => String(n).padStart(2, "0");
const viewer = byId("viewer");

let currentLang = "zh";
const zhCacheText = new Map();
const zhCacheHtml = new Map();

let album = [];
let selection = [];
let activeSeries = null;
let currentGridCols = 0;
let viewerIndex = 0;
let viewerList = [];

function tTitle(title) {
  return currentLang === "en" ? (TITLE_EN[title] || title) : title;
}

function tSeries(series) {
  return currentLang === "en" ? (SERIES_EN[series] || series) : series;
}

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
    target.append(currentLang === "en" ? "Sample Photo · " : "样片摄影 · ", link);
  } else {
    target.textContent = (currentLang === "en" ? "Photo · " : "摄影 · ") + photo.author;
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
  const displayTitle = tTitle(photo.title);
  tile.setAttribute("aria-label", (currentLang === "en" ? "View full image: " : "查看大图：") + displayTitle);
  if (duplicate) tile.tabIndex = -1;

  const img = document.createElement("img");
  img.src = photo.thumb || photo.src;
  img.alt = tSeries(photo.series) + " · " + displayTitle;
  img.draggable = false;
  img.decoding = "async";
  tile.append(img);

  const meta = element("span", "tile-meta");
  meta.setAttribute("aria-hidden", "true");
  meta.append(
    element("span", "tile-num", pad(album.indexOf(photo) + 1)),
    element("span", "", displayTitle)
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
  if (currentLang === "en") {
    btn.textContent = wall.classList.contains("still") ? "Still" : paused ? "Play" : "Pause";
  } else {
    btn.textContent = wall.classList.contains("still") ? "静态" : paused ? "播放" : "暂停";
  }
  btn.setAttribute("aria-pressed", String(paused));
}

function syncWallInfo() {
  if (!album.length) return;
  const isSamples = album === samples;
  if (currentLang === "en") {
    byId("wall-info").textContent = (isSamples ? "Samples" : "All Works") + " · " + album.length + " ↗";
  } else {
    byId("wall-info").textContent = (isSamples ? "样片选集" : "全部作品") + " · " + album.length + " 张 ↗";
  }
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
let redrawGlobe = null;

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
    button.setAttribute(
      "aria-label",
      currentLang === "en"
        ? (theme === "dark" ? "Switch to light paper theme" : "Switch to darkroom theme")
        : (theme === "dark" ? "切换到浅色纸本主题" : "切换到深色暗房主题")
    );
  }
  if (redrawGlobe) redrawGlobe();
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

/* ==================== BILINGUAL TOGGLE (ZH / EN) ==================== */
function cacheDefaultZh() {
  if (zhCacheText.size || zhCacheHtml.size) return;
  for (const el of document.querySelectorAll("[data-i18n]")) {
    zhCacheText.set(el, el.textContent);
  }
  for (const el of document.querySelectorAll("[data-i18n-html]")) {
    zhCacheHtml.set(el, el.innerHTML);
  }
}

function setLang(lang) {
  cacheDefaultZh();
  currentLang = lang === "en" ? "en" : "zh";
  document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
  document.title = currentLang === "en" ? "Shiyu Chen · Homepage & Photography" : "Shiyu Chen · 个人主页与摄影集";

  for (const [el, zhVal] of zhCacheText.entries()) {
    const key = el.dataset.i18n;
    el.textContent = currentLang === "en" ? (I18N_EN[key] ?? zhVal) : zhVal;
  }
  for (const [el, zhHtml] of zhCacheHtml.entries()) {
    const key = el.dataset.i18nHtml;
    el.innerHTML = currentLang === "en" ? (I18N_EN[key] ?? zhHtml) : zhHtml;
  }

  const toggle = byId("lang-toggle");
  if (toggle) {
    toggle.textContent = currentLang === "en" ? "中" : "EN";
    toggle.setAttribute("aria-label", currentLang === "en" ? "切换到中文" : "Switch to English");
  }

  syncMotion();
  syncWallInfo();
  if (album.length) {
    renderWall();
    buildFilters();
    renderGrid(activeSeries);
    if (viewer.open) showInViewer(viewerIndex);
  }
}

const langToggle = byId("lang-toggle");
if (langToggle) {
  langToggle.onclick = () => {
    const next = currentLang === "en" ? "zh" : "en";
    setLang(next);
    try { localStorage.setItem("site-lang", next); } catch {}
  };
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
    const displayTitle = tTitle(photo.title);
    const displaySeries = tSeries(photo.series);
    card.setAttribute("aria-label", (currentLang === "en" ? "View full image: " : "查看大图：") + displayTitle);

    const thumb = element("span", "thumb");
    if (photo.w && photo.h) {
      thumb.style.aspectRatio = photo.w + " / " + photo.h;
    }

    const img = document.createElement("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.src = photo.thumb || photo.src;
    img.alt = displaySeries + " · " + displayTitle;
    thumb.append(img);

    const caption = element("span", "card-caption");
    caption.append(
      element("span", "card-id", pad(album.indexOf(photo) + 1)),
      element("span", "card-title", displayTitle),
      element("span", "card-series", displaySeries)
    );

    card.append(thumb, caption);
    card.onclick = () => openViewer(selection, index);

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
    const label = series === null ? (currentLang === "en" ? "All" : "全部") : tSeries(series);
    const button = element("button", "", label);
    button.type = "button";
    button.setAttribute("aria-pressed", String(series === activeSeries));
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
      : "SELECTED FRAME · " + tSeries(preferred.series).toUpperCase();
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
  const displayTitle = tTitle(photo.title);
  const displaySeries = tSeries(photo.series);
  img.classList.add("is-loading");
  img.onload = () => img.classList.remove("is-loading");
  img.src = photo.src;
  img.alt = displaySeries + " · " + displayTitle;
  if (img.complete) img.classList.remove("is-loading");

  byId("viewer-title").textContent = displayTitle;
  byId("viewer-count").textContent = pad(viewerIndex + 1) + " / " + pad(viewerList.length);
  byId("viewer-series").textContent = displaySeries;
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

/* ==================== INTERACTIVE 3D VISITOR GLOBE ==================== */
function initVisitorGlobe() {
  const canvas = byId("visitor-globe");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = 220;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  ctx.scale(dpr, dpr);

  // Simplified real-world landmass polygons [lon, lat] for crisp dot-matrix globe
  const LAND_POLYGONS = [
    [[-166,64],[-140,69],[-115,69],[-92,62],[-80,52],[-66,46],[-75,35],[-81,25],[-97,25],[-106,20],[-88,13],[-84,10],[-94,15],[-110,24],[-117,32],[-124,42],[-130,54],[-152,60]],
    [[-80,10],[-62,11],[-48,0],[-35,-6],[-38,-18],[-48,-28],[-58,-38],[-66,-52],[-72,-54],[-74,-40],[-71,-18],[-81,-5]],
    [[-9,36],[-9,43],[0,49],[8,54],[14,55],[24,60],[32,68],[20,70],[8,61],[4,51],[-4,48],[-8,40]],
    [[-6,50],[2,51],[0,58],[-6,57]],
    [[-17,15],[-6,35],[10,37],[32,31],[43,12],[51,11],[40,-10],[32,-26],[20,-35],[12,-18],[8,4],[-8,5]],
    [[28,41],[42,42],[56,66],[95,72],[136,70],[166,64],[152,54],[136,44],[122,40],[121,30],[114,22],[108,15],[102,10],[100,18],[92,22],[78,8],[67,24],[56,24],[45,14],[35,30]],
    [[130,31],[136,34],[141,38],[144,44],[140,42],[135,36]],
    [[114,-22],[122,-18],[132,-12],[143,-11],[153,-26],[148,-38],[136,-35],[115,-34]],
    [[-52,60],[-42,60],[-20,72],[-30,82],[-60,78],[-56,68]]
  ];

  function pointInPoly(lon, lat, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) {
        inside = !inside;
      }
    }
    return inside;
  }

  function toVec(latDeg, lonDeg) {
    const lat = latDeg * Math.PI / 180;
    const lon = lonDeg * Math.PI / 180;
    return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
  }

  // Sample spherical grid over continents
  const dots = [];
  for (let lat = -60; lat <= 78; lat += 5.5) {
    const lonStep = Math.max(5.5, 5.5 / Math.max(0.28, Math.cos(lat * Math.PI / 180)));
    for (let lon = -180; lon < 180; lon += lonStep) {
      if (LAND_POLYGONS.some(poly => pointInPoly(lon, lat, poly))) {
        dots.push(toVec(lat, lon));
      }
    }
  }

  const HOME = { lat: 30.45, lon: 114.87 }; // Huanggang, Hubei, CN
  const TZ_COORDS = {
    "Asia/Shanghai": [31.2, 121.5], "Asia/Chongqing": [29.6, 106.5], "Asia/Hong_Kong": [22.3, 114.2],
    "Asia/Taipei": [25.0, 121.5], "Asia/Tokyo": [35.7, 139.7], "Asia/Seoul": [37.6, 127.0],
    "Asia/Singapore": [1.3, 103.8], "Asia/Bangkok": [13.7, 100.5], "Asia/Kolkata": [28.6, 77.2],
    "Asia/Dubai": [25.2, 55.3], "Europe/London": [51.5, -0.1], "Europe/Paris": [48.9, 2.3],
    "Europe/Berlin": [52.5, 13.4], "Europe/Zurich": [47.4, 8.5], "Europe/Moscow": [55.8, 37.6],
    "America/New_York": [40.7, -74.0], "America/Chicago": [41.9, -87.6], "America/Denver": [39.7, -105.0],
    "America/Los_Angeles": [34.0, -118.2], "America/Toronto": [43.7, -79.4], "America/Sao_Paulo": [-23.5, -46.6],
    "Australia/Sydney": [-33.9, 151.2], "Pacific/Auckland": [-36.8, 174.8]
  };

  let tz = "UTC";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch {}
  const tzEl = byId("visitor-tz");
  if (tzEl) tzEl.textContent = tz;

  const visitorCoord = TZ_COORDS[tz] || [20, -(new Date().getTimezoneOffset() / 4)];
  const homeVec = toVec(HOME.lat, HOME.lon);
  const visVec = toVec(visitorCoord[0], visitorCoord[1]);
  const distSq = (homeVec[0] - visVec[0]) ** 2 + (homeVec[1] - visVec[1]) ** 2 + (homeVec[2] - visVec[2]) ** 2;
  const showArc = distSq > 0.04;

  // Build interpolated great-circle arc between home and visitor when distinct
  const arcPts = [];
  if (showArc) {
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = homeVec[0] * (1 - t) + visVec[0] * t;
      const y = homeVec[1] * (1 - t) + visVec[1] * t;
      const z = homeVec[2] * (1 - t) + visVec[2] * t;
      const len = Math.hypot(x, y, z) || 1;
      const lift = 1 + 0.14 * Math.sin(Math.PI * t);
      arcPts.push([x / len * lift, y / len * lift, z / len * lift]);
    }
  }

  // Start facing East Asia (Huanggang)
  let rotY = -HOME.lon * Math.PI / 180;
  let rotX = 0.34;
  let velY = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let visible = false;
  let rafId = 0;

  function project(v) {
    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const x1 = v[0] * cosY + v[2] * sinY;
    const z1 = -v[0] * sinY + v[2] * cosY;
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
    const y2 = v[1] * cosX - z1 * sinX;
    const z2 = v[1] * sinX + z1 * cosX;
    const r = 92;
    return [size / 2 + x1 * r, size / 2 - y2 * r, z2];
  }

  function draw(now) {
    const styles = getComputedStyle(document.documentElement);
    const ink = styles.getPropertyValue("--ink").trim() || "#1b1a18";
    const accent = styles.getPropertyValue("--accent").trim() || "#8f4f2b";
    const rule = styles.getPropertyValue("--rule").trim() || "#e2ddd3";

    ctx.clearRect(0, 0, size, size);
    const cx = size / 2, cy = size / 2, r = 92;

    // Outer meridian rim
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = rule;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Subtle graticule rings
    ctx.strokeStyle = rule;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 0.7;
    for (const lat of [-30, 0, 30]) {
      ctx.beginPath();
      let started = false;
      for (let lon = -180; lon <= 180; lon += 10) {
        const [px, py, pz] = project(toVec(lat, lon));
        if (pz > 0) {
          if (!started) { ctx.moveTo(px, py); started = true; }
          else ctx.lineTo(px, py);
        } else {
          started = false;
        }
      }
      ctx.stroke();
    }

    // Landmass dot matrix
    ctx.fillStyle = ink;
    for (let i = 0; i < dots.length; i++) {
      const [px, py, pz] = project(dots[i]);
      if (pz < -0.15) continue;
      const front = (pz + 0.15) / 1.15;
      ctx.globalAlpha = 0.08 + front * 0.56;
      ctx.beginPath();
      ctx.arc(px, py, 0.7 + front * 0.85, 0, Math.PI * 2);
      ctx.fill();
    }

    // Great-circle arc when visitor is outside East China
    if (showArc) {
      ctx.beginPath();
      let started = false;
      for (const pt of arcPts) {
        const [px, py, pz] = project(pt);
        if (pz > -0.05) {
          if (!started) { ctx.moveTo(px, py); started = true; }
          else ctx.lineTo(px, py);
        } else {
          started = false;
        }
      }
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    // Home marker (Huanggang) with gentle pulse
    const [hx, hy, hz] = project(homeVec);
    if (hz > -0.05) {
      const pulse = reducedMotion.matches ? 0.5 : (Math.sin(now / 700) + 1) / 2;
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.25 + (1 - pulse) * 0.45;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(hx, hy, 4.5 + pulse * 5.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.95;
      ctx.beginPath();
      ctx.arc(hx, hy, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Visitor marker if distinct
    if (showArc) {
      const [vx, vy, vz] = project(visVec);
      if (vz > -0.05) {
        ctx.fillStyle = ink;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(vx, vy, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
  }

  function tick(now) {
    if (!visible) { rafId = 0; return; }
    if (!dragging && !reducedMotion.matches) {
      rotY += 0.0028 + velY;
      velY *= 0.92;
    }
    draw(now);
    rafId = requestAnimationFrame(tick);
  }

  redrawGlobe = () => draw(performance.now());

  canvas.addEventListener("pointerdown", e => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    velY = 0;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    rotY += dx * 0.0085;
    rotX = Math.max(-1.05, Math.min(1.05, rotX + dy * 0.0065));
    velY = dx * 0.0018;
    lastX = e.clientX;
    lastY = e.clientY;
    if (reducedMotion.matches) draw(performance.now());
  });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !rafId) {
      if (reducedMotion.matches) draw(performance.now());
      else rafId = requestAnimationFrame(tick);
    }
  }).observe(canvas);
}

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
  syncWallInfo();

  bindFeaturedPrint();
  renderWall();
  buildFilters();
  renderGrid(null);
  initVisitorGlobe();

  let savedLang;
  try { savedLang = localStorage.getItem("site-lang"); } catch {}
  if (savedLang === "en") setLang("en");
}

init();
