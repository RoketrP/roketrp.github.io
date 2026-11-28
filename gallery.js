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
  src: "assets/samples/" + file + ".webp", thumb: "assets/thumbs/" + file + ".webp", title, series, alt, author,
  source: "https://unsplash.com/photos/" + source
}));

const byId = id => document.getElementById(id);
const count = n => String(n).padStart(2, "0");
const viewer = byId("viewer");
let album = [];
let selection = [];

let viewerIndex = 0;
let viewerList = [];

function photoFromPath(path) {
  const parts = path.split("/");
  const stem = parts.at(-1).replace(/\.[^.]+$/, "");
  const title = stem.replace(/^\d+[-_ ]+/, "").replace(/_/g, " ").trim() || stem;
  return {
    src: parts.map(encodeURIComponent).join("/"), title, alt: title,
    series: parts.length > 2 ? parts.slice(1, -1).join(" / ") : "个人摄影",
    author: "Shiyu Chen"
  };
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text ?? "";
  return node;
}

function credit(photo, target) {
  target.replaceChildren();
  if (photo.source) {
    const link = element("a", "", photo.author);
    link.href = photo.source;
    target.append("样片摄影 · ", link);
  } else {
    target.textContent = "摄影 · " + photo.author;
  }
}

const wall = byId("wall");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let paused = reducedMotion.matches;
let wallOrder = [];
let wallSize = "";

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
  tile.append(img);
  tile.onclick = () => openViewer(album, album.indexOf(photo));
  return tile;
}

function renderWall() {
  if (!wallOrder.length) return;
  const width = wall.clientWidth;
  const height = wall.clientHeight;
  const still = album.length <= 3;
  const columns = still ? album.length : width < 660 ? 2 : width < 960 ? 3 : Math.min(5, Math.ceil(album.length / 3));
  const weights = Array.from({length:columns}, (_,i) => still ? 1 : i % 2 ? 0.75 : 1.12);
  wall.style.gridTemplateColumns = weights.map(n => "minmax(0," + n + "fr)").join(" ");
  wall.classList.toggle("still", still);
  const content = document.createDocumentFragment();
  for (let col = 0; col < columns; col++) {
    if (still) {
      content.append(wallTile(wallOrder[col], height, false));
      continue;
    }
    const lane = element("div", "lane");
    const track = element("div", "track");
    const strip = element("div", "strip");
    const mirror = element("div", "strip");
    mirror.setAttribute("aria-hidden", "true");
    const columnWidth = width * weights[col] / weights.reduce((a,b) => a+b, 0);
    const tileHeight = Math.round(Math.max(height / 4.1, columnWidth * (col % 2 ? 1.44 : 0.72)));
    const photos = wallOrder.filter((_, index) => index % columns === col).slice(0, 8);
    const rows = Math.max(Math.ceil(height / tileHeight), photos.length);
    for (let row = 0; row < rows; row++) {
      const photo = photos[row % photos.length];
      strip.append(wallTile(photo, tileHeight, false));
      mirror.append(wallTile(photo, tileHeight, true));
    }
    track.style.setProperty("--duration", Math.round(rows * tileHeight / (9 + col)) + "s");
    track.style.setProperty("--delay", -(col * 3 + 2) + "s");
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
  byId("motion").textContent = wall.classList.contains("still") ? "静态展览" : paused ? "▷ 播放" : "Ⅱ 暂停";
  byId("motion").setAttribute("aria-pressed", String(paused));
}
byId("motion").onclick = () => { paused = !paused; syncMotion(); };
byId("shuffle").onclick = () => {
  const previous = wallOrder[0];
  for (let end = wallOrder.length - 1; end > 0; end--) {
    const pick = Math.floor(Math.random() * (end + 1));
    [wallOrder[end],wallOrder[pick]] = [wallOrder[pick],wallOrder[end]];
  }
  if (wallOrder[0] === previous) wallOrder.push(wallOrder.shift());
  renderWall();
};
new IntersectionObserver(([entry]) => {
  wall.classList.toggle("offscreen", !entry.isIntersecting);
}).observe(wall);
new ResizeObserver(() => {
  const size = wall.clientWidth + "/" + wall.clientHeight;
  if (size !== wallSize) { wallSize = size; renderWall(); }
}).observe(wall);
reducedMotion.addEventListener("change", () => {
  paused = reducedMotion.matches;
  syncMotion();
});

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  for (const button of document.querySelectorAll(".theme")) {
    button.textContent = theme === "dark" ? "☼" : "◐";
    button.setAttribute("aria-label", theme === "dark" ? "切换到浅色主题" : "切换到深色主题");
  }
}
let savedTheme;
try { savedTheme = localStorage.getItem("site-theme"); } catch {}
if (["light","dark"].includes(savedTheme)) setTheme(savedTheme);
for (const button of document.querySelectorAll(".theme")) {
  button.onclick = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("site-theme",next); } catch {}
  };
}

const opening = byId("opening");
let introTimer;
function endOpening() {
  clearTimeout(introTimer);
  opening.hidden = true;
  document.querySelector("main").inert = false;
}
function playOpening() {
  if (reducedMotion.matches) return;
  clearTimeout(introTimer);
  opening.hidden = false;
  document.querySelector("main").inert = true;
  introTimer = setTimeout(endOpening, 1700);
}
byId("skip-opening").onclick = endOpening;
byId("replay").onclick = () => {
  window.scrollTo({top:0,behavior:"instant"});
  history.replaceState(null,"","#top");
  playOpening();
};
if (!location.hash) playOpening();
const navLinks = [...document.querySelectorAll(".nav-links a")];
const sectionObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of navLinks) {
      if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    }
  }
}, {rootMargin:"-8% 0px -50% 0px"});
for (const link of navLinks) sectionObserver.observe(document.querySelector(link.hash));
function renderGrid(series) {
  selection = series === null ? album : album.filter(photo => photo.series === series);
  byId("grid").replaceChildren(...selection.map((photo, index) => {
    const card = element("button", "card");
    card.type = "button";
    card.setAttribute("aria-label", "查看大图：" + photo.title);
    const thumb = element("span", "thumb");
    const img = document.createElement("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.src = photo.thumb || photo.src;
    img.alt = photo.alt;
    thumb.append(img);
    const caption = element("span", "card-caption");
    caption.append(element("span", "card-id", count(album.indexOf(photo) + 1)),
      element("span", "card-title", photo.title), element("span", "card-series", photo.series));
    card.append(thumb, caption);
    card.onclick = () => openViewer(selection, index);
    return card;
  }));
}

function buildFilters() {
  const groups = [...new Set(album.map(photo => photo.series))];
  const filters = byId("filters");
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

function showInViewer(index) {
  viewerIndex = (index + viewerList.length) % viewerList.length;
  const photo = viewerList[viewerIndex];
  byId("viewer-img").src = photo.src;
  byId("viewer-img").alt = photo.alt;
  byId("viewer-title").textContent = photo.title;
  byId("viewer-count").textContent = count(viewerIndex + 1) + " / " + count(viewerList.length) + "　" + photo.series;
  credit(photo, byId("viewer-credit"));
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
viewer.addEventListener("keydown", event => {
  if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    showInViewer(viewerIndex + (event.key === "ArrowLeft" ? -1 : 1));
  }
});
const stage = document.querySelector(".viewer-stage");
let startTouch;
stage.addEventListener("touchstart", event => {
  startTouch = event.touches.length === 1 ? event.touches[0] : null;
}, {passive: true});
stage.addEventListener("touchcancel", () => { startTouch = null; });
stage.addEventListener("touchend", event => {
  if (!startTouch) return;
  const dx = event.changedTouches[0].clientX - startTouch.clientX;
  const dy = event.changedTouches[0].clientY - startTouch.clientY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) showInViewer(viewerIndex + (dx < 0 ? 1 : -1));
  startTouch = null;
}, {passive: true});

async function init() {
  try {
    const response = await fetch("photo-index.json", {cache: "no-cache"});
    if (!response.ok) throw new Error("Gallery index unavailable");
    const files = await response.json();
    const collator = new Intl.Collator("zh-CN", {numeric:true});
    album = files.filter(path => typeof path === "string" && path.startsWith("photos/"))
      .sort(collator.compare).map(photoFromPath);
  } catch {
    const status = byId("load-status");
    status.textContent = "个人照片目录暂未载入，当前展示署名样片。";
    status.hidden = false;
  }
  if (!album.length) album = samples;
  byId("total").textContent = "(" + count(album.length) + ")";
  const start = album.length > 3 ? Math.floor(Math.random() * album.length) : 0;
  wallOrder = album.slice(start).concat(album.slice(0, start));
  byId("wall-info").textContent = (album === samples ? "样片选集" : "摄影索引") + " · " + album.length + " 张 ↗";
  renderWall();
  buildFilters();
  renderGrid(null);
}
init();
