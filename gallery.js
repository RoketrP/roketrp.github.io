"use strict";

const samples = [
  ["mist", "雾过山谷", "Mist in the valley", "山野", "公路穿过低云笼罩的绿色山坡", "Andrew Ridley", "Kt5hRENuotI"],
  ["lake", "划向林间", "Across the lake", "水岸", "独木舟划过映着树林的湖面", "Roberto Nickson", "7BjmDICVloE"],
  ["rust", "赤岩余晖", "Afterglow", "山野", "夕阳照亮红色岩层和峡谷", "Philippe Wuyts", "_h7aBovKia4"],
  ["snow", "雪线之上", "Above the snowline", "山野", "黄色帐篷散落在雪山之间", "Wolfgang Lutz", "yOujaSETXlo"],
  ["city", "日落以前", "Before sunset", "城市", "夕阳下的城市天际线", "Kevin Young", "-icmOdYWXuQ"],
  ["fjord", "蓝色纵深", "Into the blue", "水岸", "从高处俯瞰群山之间的蓝色峡湾", "Alexey Topolyanskiy", "-oWyJoSqBRM"]
].map(([file, title, english, series, alt, author, source]) => ({
  src: "assets/samples/" + file + ".webp", title, english, series, alt, author,
  source: "https://unsplash.com/photos/" + source
}));

const byId = id => document.getElementById(id);
const count = n => String(n).padStart(2, "0");
const viewer = byId("viewer");
let album = [];
let selection = [];
let coverIndex = 0;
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

function showCover(index) {
  coverIndex = (index + album.length) % album.length;
  const photo = album[coverIndex];
  byId("hero-img").src = photo.src;
  byId("hero-img").alt = photo.alt;
  byId("cover-title").textContent = photo.title;
  byId("cover-series").textContent = (photo.source ? "样片选集" : "个人摄影集") + " / " + photo.series;
  byId("cover-en").textContent = photo.english || "";
  byId("cover-count").textContent = count(coverIndex + 1) + " / " + count(album.length);
  credit(photo, byId("cover-credit"));
}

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
    img.src = photo.src;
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

byId("previous").onclick = () => showCover(coverIndex - 1);
byId("next").onclick = () => showCover(coverIndex + 1);
byId("enlarge").onclick = () => openViewer(album, coverIndex);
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
  byId("previous").disabled = byId("next").disabled = album.length < 2;
  showCover(0);
  buildFilters();
  renderGrid(null);
}
init();
