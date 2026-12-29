/* ==========================================================
   밤꿀구마 · Yokohama Map — app logic (config-driven, multi-city)
   ========================================================== */
(function () {
  "use strict";

  const CFG = window.CITY_CONFIG;
  const DATA = window.PLACES_DATA || {};
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s || "").toLowerCase().replace(/\s+/g, "");

  /* ======================= ICONS ======================= */
  const IC = {
    search: '<svg viewBox="0 0 24 24" class="ic"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.6 4.6"/></svg>',
    x: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    sort: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 7h16M4 12h10M4 17h6"/></svg>',
    star: '<svg viewBox="0 0 24 24" class="ic" style="fill:currentColor;stroke:none"><path d="M12 3.4l2.6 5.3 5.9.9-4.3 4.1 1 5.9L12 16.8 6.8 19.6l1-5.9L3.5 9.6l5.9-.9z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" class="ic"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" class="ic"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 21s-6-5.6-6-11a6 6 0 1112 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    heart: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" class="ic" style="width:15px;height:15px"><path d="M7 17L17 7M9 7h8v8"/></svg>'
  };

  const ART = {
    /* 요코하마: 붉은 벽돌 창고 + 관람차 + 항구 물결 */
    "ic-city":
      '<svg viewBox="0 0 64 64" class="art">' +
      '<g stroke="#4A90D9" stroke-width="2.6" fill="none"><circle cx="43" cy="19" r="11" fill="#EAF3FF"/><path d="M43 8v22M32 19h22M35.2 11.2l15.6 15.6M50.8 11.2L35.2 26.8"/></g>' +
      '<g fill="#FFD43B"><circle cx="43" cy="8" r="2.6"/><circle cx="54" cy="19" r="2.6"/><circle cx="43" cy="30" r="2.6"/><circle cx="32" cy="19" r="2.6"/></g>' +
      '<circle cx="43" cy="19" r="3.4" fill="#F2503F"/>' +
      '<path d="M6 42h30v14H6z" fill="#C9583B"/><path d="M6 42l15-7 15 7z" fill="#A84430"/>' +
      '<rect x="10" y="46" width="6" height="6" rx="1" fill="#FFE9C9"/><rect x="20" y="46" width="6" height="6" rx="1" fill="#FFE9C9"/>' +
      '<path d="M14.5 52a3.5 3.5 0 017 0v4h-7z" fill="#7A3A28"/>' +
      '<path d="M2 58c6-5 10-5 16 0s10 5 16 0 10-5 16 0 8 4 12 1" stroke="#4A90D9" stroke-width="3.2" fill="none" stroke-linecap="round"/></svg>',

    /* 아오모리 (도시 전환 시트용 사과) */
    "ic-aomori":
      '<svg viewBox="0 0 64 64" class="art"><path d="M33 15c1.5-6 8-10 15-9-1 7-7 11-15 10z" fill="#4CAF50"/><path d="M31 17c-.3-3 .5-5 2-7" stroke="#7A5232" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M32 17C25 12 14 14 10 23 5 34 11 52 22 57c3.5 1.6 7 .6 10-1.2 3 1.8 6.5 2.8 10 1.2 11-5 17-23 12-34-4-9-15-11-22-6z" fill="#F2503F"/><ellipse cx="21" cy="30" rx="5" ry="7" fill="#fff" opacity=".28" transform="rotate(-22 21 30)"/><path d="M32 30l6.5 7.5L32 45l-6.5-7.5z" fill="#FFCF33"/><path d="M32 34.5l2.6 3L32 40.5l-2.6-3z" fill="#F2503F"/></svg>',

    /* ---------- 지역 아이콘 ---------- */
    "ic-reg-all":
      '<svg viewBox="0 0 64 64" class="art"><path d="M7 19l14-6 22 7 14-6v31l-14 6-22-7-14 6z" fill="#FBE7C2" stroke="#E0B372" stroke-width="2.6" stroke-linejoin="round"/><path d="M21 13v31M43 20v31" stroke="#E0B372" stroke-width="2.6"/><path d="M32 17c6.4 0 11 4.8 11 10.6C43 35.4 32 46 32 46S21 35.4 21 27.6C21 21.8 25.6 17 32 17z" fill="#F2503F" stroke="#fff" stroke-width="2.8"/><circle cx="32" cy="27.6" r="3.8" fill="#fff"/></svg>',

    "ic-reg-yokohama-sta":
      '<svg viewBox="0 0 64 64" class="art"><rect x="14" y="8" width="36" height="38" rx="12" fill="#3D8BD9"/><rect x="19" y="14" width="26" height="13" rx="4" fill="#D8ECFF"/><circle cx="22" cy="36" r="3.4" fill="#FFE066"/><circle cx="42" cy="36" r="3.4" fill="#FFE066"/><rect x="27" y="33" width="10" height="6" rx="2" fill="#1C5FA8"/><path d="M20 46l-5 8M44 46l5 8" stroke="#8A95A3" stroke-width="3.4" stroke-linecap="round"/><path d="M10 57h44" stroke="#8A95A3" stroke-width="3.4" stroke-linecap="round"/></svg>',

    "ic-reg-minatomirai":
      '<svg viewBox="0 0 64 64" class="art"><circle cx="32" cy="25" r="17" fill="#EAF3FF" stroke="#4A90D9" stroke-width="3"/><path d="M32 8v34M15 25h34M20 13l24 24M44 13L20 37" stroke="#4A90D9" stroke-width="2.2"/><circle cx="32" cy="8" r="3.2" fill="#F2503F"/><circle cx="49" cy="25" r="3.2" fill="#FFD43B"/><circle cx="32" cy="42" r="3.2" fill="#27AE60"/><circle cx="15" cy="25" r="3.2" fill="#8E5CD9"/><circle cx="32" cy="25" r="4" fill="#F2503F"/><path d="M32 42l-8 12M32 42l8 12" stroke="#5B6B7A" stroke-width="3.4" stroke-linecap="round"/><path d="M6 60c6-4 10-4 16 0s10 4 16 0 10-4 16 0 6 3 8 1" stroke="#4A90D9" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',

    "ic-reg-kannai":
      '<svg viewBox="0 0 64 64" class="art"><rect x="22" y="6" width="20" height="6" rx="2.5" fill="#3A2A1C"/><rect x="22" y="52" width="20" height="6" rx="2.5" fill="#3A2A1C"/><ellipse cx="32" cy="32" rx="18" ry="20" fill="#EB5757"/><path d="M15 22h34M14 42h36" stroke="#3A2A1C" stroke-width="2" opacity=".28"/><circle cx="32" cy="32" r="10.5" fill="#FFE9A8"/><path d="M27 26h10M27 31h10M27 36h10M32 26v10" stroke="#EB5757" stroke-width="2.2" stroke-linecap="round"/></svg>',

    "ic-reg-chinatown":
      '<svg viewBox="0 0 64 64" class="art"><rect x="10" y="24" width="6" height="32" rx="2" fill="#C93A2E"/><rect x="48" y="24" width="6" height="32" rx="2" fill="#C93A2E"/><path d="M6 24h52l-4-8H10z" fill="#2E9E6B"/><path d="M14 16c8-8 28-8 36 0l-3 4H17z" fill="#C93A2E"/><path d="M20 12c6-4 18-4 24 0" stroke="#FFD43B" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="23" y="29" width="18" height="6" rx="2" fill="#FFD43B"/><path d="M16 44h32" stroke="#FFD43B" stroke-width="3" stroke-linecap="round"/><rect x="6" y="56" width="52" height="4" rx="2" fill="#8A95A3"/></svg>',

    "ic-reg-south":
      '<svg viewBox="0 0 64 64" class="art"><circle cx="46" cy="16" r="6" fill="#FFD43B"/><path d="M4 46c10-20 20-28 30-28s20 8 26 28z" fill="#7CC49A"/><path d="M30 18c4 0 8 2 12 6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/><path d="M4 51c6-4 10-4 16 0s10 4 16 0 10-4 16 0 6 3 8 1" stroke="#4A90D9" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg>',

    "ic-reg-other":
      '<svg viewBox="0 0 64 64" class="art"><circle cx="49" cy="15" r="6" fill="#FFD43B"/><path d="M5 55L25 17l8 14 6-8 16 32z" fill="#3D8BD9"/><path d="M25 17l6 10 4-6 5 9-4 4-6-4-5 5z" fill="#fff" opacity=".9"/><path d="M4 59h56" stroke="#8A95A3" stroke-width="3" stroke-linecap="round"/></svg>',

    /* ---------- 카테고리 아이콘 ---------- */
    "ic-cat-all":
      '<svg viewBox="0 0 64 64" class="art"><circle cx="32" cy="32" r="20" fill="#fff" stroke="#D9D2C4" stroke-width="2.6"/><circle cx="32" cy="32" r="12" fill="#FCEAD2"/><circle cx="32" cy="32" r="6" fill="#F2994A"/><path d="M7 13v13M10.5 13v13M7 13c-2 1-2.8 3.4-2.8 6s.8 3.4 2.8 3.4M10.5 13c2 1 2.8 3.4 2.8 6s-.8 3.4-2.8 3.4" stroke="#8C97A3" stroke-width="2.1" stroke-linecap="round" fill="none"/><path d="M57 12v39M57 12c2.6 1.8 3.4 5.2 3.4 8.6s-.8 5.6-3.4 6.6" stroke="#8C97A3" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>',

    "ic-cat-izakaya":
      '<svg viewBox="0 0 64 64" class="art"><rect x="23" y="6" width="18" height="6" rx="2.5" fill="#3A2A1C"/><rect x="23" y="51" width="18" height="6" rx="2.5" fill="#3A2A1C"/><ellipse cx="32" cy="31.5" rx="18" ry="20" fill="#EB5757"/><path d="M15 22h34M14 41h36" stroke="#3A2A1C" stroke-width="2" opacity=".35"/><circle cx="32" cy="31.5" r="10.5" fill="#FFE9A8"/><path d="M27 26h10M27 31h10M27 36h10M32 26v10" stroke="#EB5757" stroke-width="2.2" stroke-linecap="round"/></svg>',

    "ic-cat-sake":
      '<svg viewBox="0 0 64 64" class="art"><path d="M26 8h12l-3 9c6 4 10 10 10 18 0 9-6 14-13 14s-13-5-13-14c0-8 4-14 10-18z" fill="#FFFDF8" stroke="#B9A7D6" stroke-width="2.8"/><path d="M22 36c5-3 15-3 20 0" stroke="#8E5CD9" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="32" cy="26" r="4" fill="#8E5CD9"/><path d="M44 44h14l-3 12H47z" fill="#FFCF33"/><ellipse cx="51" cy="44" rx="7" ry="2.6" fill="#FFE28A"/></svg>',

    "ic-cat-seafood":
      '<svg viewBox="0 0 64 64" class="art"><path d="M8 36c0 12 10 20 24 20s24-8 24-20z" fill="#3D8BD9"/><rect x="8" y="32" width="48" height="7" rx="3.5" fill="#2C6DB5"/><ellipse cx="32" cy="32" rx="22" ry="5.5" fill="#fff"/><rect x="15" y="20" width="15" height="9" rx="4.5" fill="#FF8A5B" transform="rotate(-12 22 24)"/><rect x="33" y="19" width="15" height="9" rx="4.5" fill="#FFB08B" transform="rotate(12 40 24)"/><path d="M27 29c3-4 9-4 11 0" stroke="#F2994A" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="45" cy="29" r="2.3" fill="#FFCF33"/><circle cx="40.5" cy="30" r="2.3" fill="#FFCF33"/></svg>',

    "ic-cat-ramen":
      '<svg viewBox="0 0 64 64" class="art"><path d="M8 30h48c0 13-10 22-24 22S8 43 8 30z" fill="#EB5757"/><rect x="6" y="26" width="52" height="7" rx="3.5" fill="#C93A2E"/><ellipse cx="32" cy="29" rx="22" ry="4.5" fill="#FFE7A8"/><path d="M18 26c4-5 10-6 14-2 3 3 8 3 11 0" stroke="#F5C469" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="40" cy="25" r="5" fill="#fff"/><circle cx="40" cy="25" r="2.6" fill="#FFB627"/><path d="M22 16l24 6M26 12l24 7" stroke="#7A5232" stroke-width="3" stroke-linecap="round"/><path d="M18 40c2 3 6 3 8 0M38 40c2 3 6 3 8 0" stroke="#FFD0C9" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>',

    "ic-cat-chinese":
      '<svg viewBox="0 0 64 64" class="art"><ellipse cx="32" cy="52" rx="24" ry="6" fill="#C98B2E"/><path d="M8 44h48v6c0 2-11 4-24 4S8 52 8 50z" fill="#E8B04A"/><path d="M12 44h40l-4-8H16z" fill="#F3C969"/><circle cx="24" cy="34" r="10" fill="#FFF7E8" stroke="#D9B98A" stroke-width="1.8"/><circle cx="40" cy="35" r="9" fill="#FFF7E8" stroke="#D9B98A" stroke-width="1.8"/><path d="M24 26c1.5 2 3 2.6 4.6 2.6M40 28.5c1.2 1.6 2.4 2 3.6 2" stroke="#D9B98A" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',

    "ic-cat-yakiniku":
      '<svg viewBox="0 0 64 64" class="art"><path d="M13 57L49 13" stroke="#B98B5E" stroke-width="3.4" stroke-linecap="round"/><rect x="31" y="12" width="18" height="14" rx="6" fill="#9B4A1E" transform="rotate(-51 40 19)"/><rect x="20" y="24" width="18" height="14" rx="6" fill="#C77B3B" transform="rotate(-51 29 31)"/><rect x="9" y="36" width="18" height="14" rx="6" fill="#9B4A1E" transform="rotate(-51 18 43)"/><circle cx="42" cy="31" r="4" fill="#4CAF50"/><circle cx="29" cy="47" r="4" fill="#4CAF50"/></svg>',

    "ic-cat-yoshoku":
      '<svg viewBox="0 0 64 64" class="art"><ellipse cx="32" cy="55" rx="25" ry="5" fill="#E0C7A6"/><path d="M9 27c0-8 10-15 23-15s23 7 23 15z" fill="#E8A64A"/><path d="M13 25c3-6 9-9 17-9M46 15c2 1 4 2 5 4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/><circle cx="22" cy="17" r="1.6" fill="#FFF3D6"/><circle cx="33" cy="14" r="1.6" fill="#FFF3D6"/><circle cx="42" cy="19" r="1.6" fill="#FFF3D6"/><path d="M8 27h48l-3 8H11z" fill="#7DB85C"/><path d="M11 35h42l-2 7H13z" fill="#9B4A1E"/><path d="M13 42h38l-5 7c-4 2-24 2-28 0z" fill="#E8A64A"/><path d="M12 30l6 4 5-4 5 4 5-4 5 4 5-4 5 4 4-4" stroke="#5E9B44" stroke-width="2.2" fill="none" stroke-linejoin="round"/></svg>',

    "ic-cat-washoku":
      '<svg viewBox="0 0 64 64" class="art"><ellipse cx="32" cy="55" rx="22" ry="4.5" fill="#D9C8B4"/><rect x="8" y="27" width="48" height="7" rx="3.5" fill="#3F6B34"/><path d="M8 32h48c0 13-10 21-24 21S8 45 8 32z" fill="#5E8C4A"/><ellipse cx="32" cy="32" rx="22" ry="4.5" fill="#F3EEDF"/><path d="M18 31c4-3 9-3 13 0s9 3 14 0" stroke="#C9B37A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M20 36c4-2 9-2 13 0s9 2 13 0" stroke="#C9B37A" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M44 10l8-4M40 15l12-6" stroke="#8A5A32" stroke-width="3" stroke-linecap="round"/><ellipse cx="32" cy="21" rx="6" ry="3" fill="#B9D59E"/></svg>',

    "ic-cat-curry":
      '<svg viewBox="0 0 64 64" class="art"><ellipse cx="32" cy="52" rx="26" ry="7" fill="#E5D8C4"/><ellipse cx="32" cy="49" rx="24" ry="8" fill="#fff" stroke="#D9C8B4" stroke-width="2"/><path d="M15 42c0-7 6-12 13-12 7 0 11 4 13 8 4 0 8 3 8 7 0 4-6 7-17 7-11 0-17-3-17-10z" fill="#B5721C"/><path d="M30 45c4-2 9-2 14 0" stroke="#D89B3A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M14 45c0-3 3-5 6-6 2-5 6-8 11-8" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="22" cy="31" r="4" fill="#F2C94C"/><circle cx="44" cy="28" r="3" fill="#D64545"/><path d="M48 10c2 3 2 6 0 9M54 12c3 1 4 4 3 7" stroke="#C9BBA6" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',

    "ic-cat-cafe":
      '<svg viewBox="0 0 64 64" class="art"><ellipse cx="30" cy="54" rx="21" ry="4.5" fill="#D9C8B4"/><path d="M11 25h30v14c0 8-6 12-15 12s-15-4-15-12z" fill="#fff" stroke="#7A6A58" stroke-width="2.4"/><path d="M41 29h4c5 0 8 3.5 8 7.5S50 44 44 44h-3" fill="none" stroke="#7A6A58" stroke-width="2.4"/><path d="M18 16c2-3 2-5 0-7M26 16c2-3 2-5 0-7" stroke="#C9B8A6" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="48" cy="49" r="8.5" fill="#F2503F"/><path d="M48 41c1.2-3 4.4-4.2 7-3.2" stroke="#4CAF50" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="45" cy="46" rx="2" ry="2.6" fill="#fff" opacity=".35"/></svg>',

    "ic-cat-shop":
      '<svg viewBox="0 0 64 64" class="art"><rect x="12" y="26" width="40" height="28" rx="4" fill="#FFF7E8" stroke="#27AE60" stroke-width="2.4"/><path d="M8 26h48l-4-12H12z" fill="#27AE60"/><path d="M18 14v12M26 14v12M34 14v12M42 14v12M50 14v12" stroke="#fff" stroke-width="3" opacity=".65"/><rect x="19" y="33" width="10" height="12" rx="2" fill="#FFD43B"/><rect x="34" y="33" width="12" height="21" rx="2" fill="#CDEFEA"/><circle cx="40" cy="43" r="1.6" fill="#27AE60"/></svg>',

    "ic-heart-big":
      '<svg viewBox="0 0 64 64" class="art"><path d="M32 56S7 42 7 24.5C7 15 14.5 8 23.5 8c4 0 7 1.6 8.5 3.4C33.5 9.6 36.5 8 40.5 8 49.5 8 57 15 57 24.5 57 42 32 56 32 56z" fill="#F2503F"/><path d="M17 24c0-5 3.4-8.4 7.6-9" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".55"/></svg>'
  };

  /* ======================= STATE ======================= */
  const DEFAULT = {
    city: CFG.defaultCity,
    tab: "map",
    sheet: null,
    region: "all",
    cat: "all",
    sort: "no",
    hideClosed: false,
    q: "",
    searchOpen: false,
    randomId: null,
    folderMode: "cat",
    savedTab: "want"
  };
  const LS_WANT = "bamkkulguma-yokohama-want-v1";
  const LS_BEEN = "bamkkulguma-yokohama-been-v1";
  let saved = new Set();
  let visited = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(LS_WANT) || "[]");
    if (Array.isArray(raw)) saved = new Set(raw);
  } catch (e) {}
  try {
    const raw = JSON.parse(localStorage.getItem(LS_BEEN) || "[]");
    if (Array.isArray(raw)) visited = new Set(raw);
  } catch (e) {}

  let state = Object.assign({}, DEFAULT);
  let userLoc = null;
  let activeId = null;
  let mapCollapsed = false;
  let lastFitKey = "";
  let lastTab = null;
  let searchPushed = false;
  let toastTimer = 0;

  let map = null;
  let markersLayer = null;
  const markerById = {};

  /* ======================= HELPERS ======================= */
  const cityCfg = () => CFG.cities[state.city] || CFG.cities[CFG.defaultCity];
  const placesAll = () => DATA[state.city] || [];
  const byId = (id) => placesAll().find((p) => p.id === id);
  const regionOf = (key) => cityCfg().regions.find((r) => r.key === key) || cityCfg().regions[0];
  const catOf = (key) => cityCfg().categories.find((c) => c.key === key) || cityCfg().categories[0];
  const sortOf = (key) => CFG.sorts.find((s) => s.key === key) || CFG.sorts[0];
  const catColor = (key) => catOf(key).color || "#F2A03D";
  const photoOf = (p) => p.photo || "images/ph-" + p.cat + ".svg";

  const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  let dayCache = { key: "", idx: 0 };
  function tokyoDayIndex() {
    const key = new Date().toISOString().slice(0, 13);
    if (dayCache.key === key) return dayCache.idx;
    let wd = "";
    try {
      wd = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", weekday: "short" }).format(new Date());
    } catch (e) {
      wd = DAY_NAMES[new Date().getDay()];
    }
    const idx = Math.max(0, DAY_NAMES.indexOf(wd));
    dayCache = { key, idx };
    return idx;
  }
  const closedToday = (p) => Array.isArray(p.closed) && p.closed.includes(tokyoDayIndex());

  function distKm(a, b) {
    const R = 6371;
    const dLat = ((b.lat - a.lat) * Math.PI) / 180;
    const dLng = ((b.lng - a.lng) * Math.PI) / 180;
    const la1 = (a.lat * Math.PI) / 180;
    const la2 = (b.lat * Math.PI) / 180;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function matchesQuery(p, q) {
    const tokens = norm(q).split(/[\s,]+/).filter(Boolean);
    if (!tokens.length) return true;
    const hay = norm(
      [p.name, p.ja, p.desc, p.hours, p.price, regionOf(p.area).label, regionOf(p.area).modalLabel, catOf(p.cat).label, catOf(p.cat).modalLabel].join(" ")
    );
    return tokens.every((t) => hay.includes(t));
  }

  function filteredPlaces() {
    const list = placesAll().filter((p) => {
      if (state.region !== "all" && p.area !== state.region) return false;
      if (state.cat !== "all" && p.cat !== state.cat) return false;
      if (state.hideClosed && closedToday(p)) return false;
      if (state.q && !matchesQuery(p, state.q)) return false;
      return true;
    });
    const sort = state.sort;
    if (sort === "rating") {
      // Tabelog score first (descending), then Google rating for the rest.
      list.sort((a, b) => {
        const ta = a.rating != null ? 1 : 0;
        const tb = b.rating != null ? 1 : 0;
        if (ta !== tb) return tb - ta;
        if (ta) {
          return b.rating - a.rating || (b.googleReviews || 0) - (a.googleReviews || 0) || a.no - b.no;
        }
        const ra = a.googleRating != null ? Number(a.googleRating) : -1;
        const rb = b.googleRating != null ? Number(b.googleRating) : -1;
        return rb - ra || (b.googleReviews || 0) - (a.googleReviews || 0) || a.no - b.no;
      });
    } else if (sort === "price") {
      list.sort((a, b) => (a.priceFrom == null ? 1e9 : a.priceFrom) - (b.priceFrom == null ? 1e9 : b.priceFrom) || a.no - b.no);
    } else if (sort === "near" && userLoc) {
      list.sort((a, b) => distKm(userLoc, a) - distKm(userLoc, b) || a.no - b.no);
    } else {
      list.sort((a, b) => a.no - b.no);
    }
    return list;
  }

  const isFiltered = () => state.region !== "all" || state.cat !== "all" || state.hideClosed || !!state.q;

  /* ======================= HISTORY ======================= */
  function hist(s) {
    return {
      __am: true,
      city: s.city,
      tab: s.tab,
      sheet: s.sheet,
      region: s.region,
      cat: s.cat,
      sort: s.sort,
      hideClosed: s.hideClosed,
      q: s.q,
      searchOpen: s.searchOpen,
      randomId: s.randomId,
      folderMode: s.folderMode,
      savedTab: s.savedTab
    };
  }
  function navigate(patch) {
    state = Object.assign({}, state, patch);
    history.pushState(hist(state), "");
    render();
  }
  function commit(patch) {
    state = Object.assign({}, state, patch);
    history.replaceState(hist(state), "");
    render();
  }
  window.addEventListener("popstate", (e) => {
    const s = e.state && e.state.__am ? e.state : DEFAULT;
    state = Object.assign({}, DEFAULT, s);
    searchPushed = false;
    render();
  });

  /* ======================= TOAST ======================= */
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.hidden = true), 2800);
  }

  /* ======================= RENDER: HEAD ======================= */
  const els = {};
  function cacheEls() {
    ["citybtn", "cityart", "cityname", "findbtn", "find", "q", "qx", "regbtn", "catbtn", "reglabel", "catlabel", "mapwrap", "map", "maptoggle", "mapreset", "view", "veil", "sheet", "toast", "nsv"].forEach(
      (id) => (els[id] = document.getElementById(id))
    );
  }

  function renderHead() {
    const c = cityCfg();
    els.cityname.textContent = c.name;
    if (!els.cityart.dataset.done) {
      els.cityart.innerHTML = ART["ic-city"];
      els.cityart.dataset.done = "1";
    }
    els.reglabel.textContent = regionOf(state.region).label;
    els.catlabel.textContent = catOf(state.cat).label;
    document.title = c.title + " · 밤꿀구마";

    els.find.hidden = !state.searchOpen;
    els.findbtn.setAttribute("aria-expanded", state.searchOpen ? "true" : "false");
    if (state.searchOpen && els.q.value !== state.q) els.q.value = state.q;
    if (!state.searchOpen) els.findbtn.innerHTML = IC.search;
    else els.findbtn.innerHTML = IC.x;
  }

  /* ======================= RENDER: NAV ======================= */
  function bookCount() {
    const s = new Set();
    saved.forEach((x) => s.add(x));
    visited.forEach((x) => s.add(x));
    return s.size;
  }
  function renderNav() {
    $$(".nav button[data-tab]").forEach((b) => {
      if (b.dataset.tab === state.tab) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    const n = bookCount();
    els.nsv.hidden = n === 0;
    els.nsv.textContent = n;
  }

  /* ======================= RENDER: CARDS ======================= */
  function googleTag(p) {
    if (p.googleRating == null) return "";
    return '<span class="tag g" title="구글 지도 평점">구글 ' + Number(p.googleRating).toFixed(1) + (p.googleReviews != null ? " (" + p.googleReviews + ")" : "") + "</span>";
  }

  function cardHTML(p, opts) {
    const inSaved = opts && opts.inSaved;
    const isSaved = saved.has(p.id);
    const isBeen = visited.has(p.id);
    const isOff = closedToday(p);
    return (
      '<li class="card' + (activeId === p.id ? " on" : "") + '" data-id="' + p.id + '" style="--c:' + catColor(p.cat) + '">' +
      '<div class="ph"><img src="' + photoOf(p) + '" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'images/ph-' + p.cat + '.svg\'">' +
      '<span class="pin-badge">' + p.no + "</span></div>" +
      '<div class="tx">' +
      '<h3><button type="button" data-open="' + p.id + '">' + esc(p.name) + "</button></h3>" +
      '<p class="meta">' + esc(catOf(p.cat).modalLabel) + " · " + esc(regionOf(p.area).modalLabel) + "</p>" +
      '<p class="ja">' + esc(p.ja) + "</p>" +
      '<p class="memo">' + esc(p.desc) + "</p>" +
      '<div class="tags">' +
      (p.rating != null ? '<span class="tag rate">타베로그 ' + p.rating.toFixed(2) + "</span>" : "") +
      googleTag(p) +
      (p.price ? '<span class="tag">' + esc(p.price) + "</span>" : "") +
      (isOff ? '<span class="tag off">오늘 정기휴무</span>' : "") +
      (inSaved ? '<button class="tag been" type="button" data-been="' + p.id + '" aria-pressed="' + isBeen + '">' + (isBeen ? "✓ 가봤어요" : "가봤어요?") + "</button>" : "") +
      "</div></div>" +
      '<button class="act sv" type="button" data-save="' + p.id + '" aria-pressed="' + isSaved + '" aria-label="' + esc(p.name) + ' 가고 싶어요">' + IC.heart + "</button>" +
      '<a class="act gm" href="' + esc(p.gmap) + '" target="_blank" rel="noopener" aria-label="' + esc(p.name) + ' 구글 지도 열기">' + IC.pin + "</a>" +
      "</li>"
    );
  }

  function footHTML() {
    return '<div class="foot"><b>' + esc(cityCfg().footer) + "</b><br>" + esc(cityCfg().dataNote) + "</div>";
  }

  function listTitle() {
    const r = regionOf(state.region);
    const c = catOf(state.cat);
    let base;
    if (state.q) base = "'" + state.q + "' 검색 결과";
    else if (state.region === "all" && state.cat === "all") base = "모든 맛집";
    else if (state.region === "all") base = c.modalLabel;
    else if (state.cat === "all") base = r.modalLabel;
    else base = r.modalLabel + " · " + c.modalLabel;
    return base;
  }

  function listHTML() {
    const list = filteredPlaces();
    let h = '<div class="vhead"><h2>' + esc(listTitle()) + "<small>" + list.length + "곳</small></h2></div>";
    h +=
      '<div class="opts">' +
      '<button class="pill" type="button" id="sortbtn" aria-haspopup="dialog">' + IC.sort + "<span>" + esc(sortOf(state.sort).short) + "</span></button>" +
      '<button class="pill" type="button" id="todaybtn" aria-pressed="' + state.hideClosed + '">' + IC.clock + "<span>오늘 휴무 빼기</span></button>" +
      (isFiltered() ? '<button class="pill" type="button" id="resetbtn">필터 초기화</button>' : "") +
      "</div>";
    if (!list.length) {
      h +=
        '<div class="empty"><div style="width:104px;margin:0 auto 12px">' + ART["ic-city"] + "</div>" +
        "<b>조건에 맞는 가게가 없어요</b><span>필터를 조금 풀어 볼까요?</span><br>" +
        '<button class="pill dark" type="button" data-reset>필터 초기화</button></div>';
    } else {
      h += '<ul class="list">' + list.map((p) => cardHTML(p)).join("") + "</ul>";
    }
    h += footHTML();
    return h;
  }

  /* ======================= RENDER: FOLDERS ======================= */
  function folderCard(dataVal, label, items, icon, tint) {
    const withPhoto = items.filter((p) => p.photo).slice(0, 3);
    const fanCls = "fan" + (withPhoto.length === 1 ? " one" : withPhoto.length === 2 ? " two" : "");
    const imgs = withPhoto.map((p) => '<img src="' + esc(p.photo) + '" alt="" loading="lazy" decoding="async">').join("");
    return (
      '<li><button class="folder" type="button" data-folder="' + dataVal + '" style="--tint:' + tint + '">' +
      '<span class="' + fanCls + '" aria-hidden="true">' + imgs + "</span>" +
      '<span class="fbody"><span class="ftxt"><b>' + esc(label) + "</b><small>" + items.length + "곳</small></span>" +
      '<span class="fart" aria-hidden="true">' + ART[icon] + "</span></span></button></li>"
    );
  }

  function folderHTML() {
    const c = cityCfg();
    const all = placesAll();
    const mode = state.folderMode === "reg" ? "reg" : "cat";
    let h = '<div class="vhead"><h2>요코하마 맛집 폴더<small>' + all.length + "곳</small></h2></div>";
    h +=
      '<div class="seg" role="tablist" aria-label="폴더 분류">' +
      '<button type="button" role="tab" data-fmode="cat" aria-selected="' + (mode === "cat") + '" class="' + (mode === "cat" ? "on" : "") + '">음식별</button>' +
      '<button type="button" role="tab" data-fmode="reg" aria-selected="' + (mode === "reg") + '" class="' + (mode === "reg" ? "on" : "") + '">동네별</button>' +
      "</div>";
    h += '<ul class="folders">';
    if (mode === "cat") {
      c.categories
        .filter((x) => x.key !== "all")
        .forEach((x) => {
          const items = all.filter((p) => p.cat === x.key).sort((a, b) => a.no - b.no);
          h += folderCard("cat:" + x.key, x.modalLabel, items, x.icon, x.tint || "#FFE3A6");
        });
    } else {
      c.regions
        .filter((x) => x.key !== "all")
        .forEach((r) => {
          const items = all.filter((p) => p.area === r.key).sort((a, b) => a.no - b.no);
          h += folderCard("reg:" + r.key, r.modalLabel, items, r.icon, r.tint || "#FFE3A6");
        });
    }
    h += "</ul>" + footHTML();
    return h;
  }

  /* ======================= RENDER: SAVED ======================= */
  function savedHTML() {
    const tab = state.savedTab === "been" ? "been" : "want";
    const wants = placesAll().filter((p) => saved.has(p.id)).sort((a, b) => a.no - b.no);
    const beens = placesAll().filter((p) => visited.has(p.id)).sort((a, b) => a.no - b.no);
    const items = tab === "want" ? wants : beens;
    let h = '<div class="vhead"><h2>내 요코하마 목록</h2></div>';
    h +=
      '<div class="seg" role="tablist" aria-label="내 목록 구분">' +
      '<button type="button" role="tab" data-stab="want" aria-selected="' + (tab === "want") + '" class="' + (tab === "want" ? "on" : "") + '">가고 싶어요 <span class="n">' + wants.length + "</span></button>" +
      '<button type="button" role="tab" data-stab="been" aria-selected="' + (tab === "been") + '" class="' + (tab === "been" ? "on" : "") + '">가봤어요 <span class="n">' + beens.length + "</span></button>" +
      "</div>";
    if (!items.length) {
      h +=
        '<div class="empty">' +
        '<div class="heart">' + ART["ic-heart-big"] + "</div>" +
        (tab === "want"
          ? "<b>가고 싶은 곳을 담아 보세요</b><span>하트를 누른 가게로 동선을 만들고 친구에게 보낼 수 있어요.</span>"
          : "<b>아직 가본 곳이 없어요</b><span>다녀온 가게는 카드의 ‘가봤어요’ 버튼으로 체크해 보세요.</span>") +
        '<br><button class="pill dark" type="button" data-goto="folder">폴더 둘러보기</button></div>';
    } else {
      h += '<ul class="list">' + items.map((p) => cardHTML(p, { inSaved: true })).join("") + "</ul>";
    }
    h += footHTML();
    return h;
  }

  function renderView() {
    let h = "";
    if (state.tab === "folder") h = folderHTML();
    else if (state.tab === "saved") h = savedHTML();
    else h = listHTML();
    els.view.innerHTML = h;
    if (lastTab !== null && state.tab !== lastTab) window.scrollTo(0, 0);
    lastTab = state.tab;
  }

  /* ======================= RENDER: SHEET ======================= */
  function pickHTML(opts, activeKey, attr, countFn) {
    return (
      '<div class="picks">' +
      opts
        .map(
          (o) =>
            '<button class="pick' + (activeKey === o.key ? " on" : "") + '" type="button" ' + attr + '="' + o.key + '" aria-pressed="' + (activeKey === o.key) + '">' +
            '<span class="art">' + ART[o.icon] + "</span><b>" + esc(o.modalLabel) + "</b><small>" + countFn(o.key) + "곳</small></button>"
        )
        .join("") +
      "</div>"
    );
  }

  function sheetHTML() {
    const c = cityCfg();
    const all = placesAll();
    switch (state.sheet) {
      case "region":
        return (
          '<div class="sheet-grip"></div>' +
          pickHTML(c.regions, state.region, "data-pick-region", (k) => all.filter((p) => k === "all" || p.area === k).length)
        );
      case "cat":
        return (
          '<div class="sheet-grip"></div>' +
          '<div class="sheet-head"><h2>뭐가 당기세요?</h2><button class="close" type="button" data-close aria-label="닫기">' + IC.x + "</button></div>" +
          pickHTML(c.categories, state.cat, "data-pick-cat", (k) => all.filter((p) => k === "all" || p.cat === k).length)
        );
      case "city": {
        const rows = Object.values(CFG.cities)
          .map((ct) => {
            const active = ct.id === state.city;
            const soon = !!ct.comingSoon;
            const icon = ct.id === "yokohama" ? ART["ic-city"] : ct.id === "aomori" ? ART["ic-aomori"] : ART["ic-reg-all"];
            const cityUrl = ct.url || ct.href;
            if (cityUrl) {
              return (
                '<li><a class="city-row" href="' + esc(cityUrl) + '">' +
                '<span class="city-ic">' + icon + "</span><span><b>" + esc(ct.name) + "</b><small>" + esc(ct.sub || "지도로 이동") + "</small></span>" +
                '<span class="go" aria-hidden="true">↗</span></a></li>'
              );
            }
            const sub = soon ? "다음에 열려요" : (DATA[ct.id] || []).length + "곳 · 지금 보는 중";
            return (
              '<li><button class="city-row' + (active ? " on" : "") + '" type="button" data-city="' + ct.id + '">' +
              '<span class="city-ic">' + icon + "</span><span><b>" + esc(ct.name) + "</b><small>" + esc(sub) + "</small></span>" +
              (soon ? '<span class="soon">준비 중</span>' : active ? '<span class="soon" style="background:#222;color:#fff">지금</span>' : "") +
              "</button></li>"
            );
          })
          .join("");
        return (
          '<div class="sheet-grip"></div>' +
          '<div class="sheet-head"><h2>어느 도시로 갈까요?</h2><button class="close" type="button" data-close aria-label="닫기">' + IC.x + "</button></div>" +
          '<ul class="city-list">' + rows + "</ul>"
        );
      }
      case "sort": {
        const rows = CFG.sorts
          .map(
            (s) =>
              '<li><button class="opt' + (state.sort === s.key ? " on" : "") + '" type="button" data-pick-sort="' + s.key + '" aria-pressed="' + (state.sort === s.key) + '">' +
              "<span>" + esc(s.label) + '</span><span class="dot">' + IC.check + "</span></button></li>"
          )
          .join("");
        return (
          '<div class="sheet-grip"></div>' +
          '<div class="sheet-head"><h2>어떤 순서로 볼까요?</h2><button class="close" type="button" data-close aria-label="닫기">' + IC.x + "</button></div>" +
          '<ul class="opt-list">' + rows + "</ul>" +
          '<p style="font-size:12.5px;color:#6b645a;padding:12px 6px 0;line-height:1.6">‘타베로그 평점 높은 순’은 타베로그 평점이 확인된 가게를 먼저 점수 순으로, 그다음 구글 평점 순으로 보여줘요. ‘가까운 순’은 지금 있는 위치를 한 번 물어봐요.</p>'
        );
      }
      case "random": {
        const p = byId(state.randomId) || filteredPlaces()[0] || all[0];
        if (!p) return "";
        const subParts = [catOf(p.cat).modalLabel, regionOf(p.area).modalLabel];
        if (p.rating != null) subParts.push("타베로그 " + p.rating.toFixed(2));
        else if (p.googleRating != null) subParts.push("구글 " + Number(p.googleRating).toFixed(1) + (p.googleReviews != null ? " (" + p.googleReviews + ")" : ""));
        return (
          '<div class="sheet-head"><h2>오늘은 여기 어때요?</h2><button class="close" type="button" data-close aria-label="닫기">' + IC.x + "</button></div>" +
          '<div class="random" style="--c:' + catColor(p.cat) + '">' +
          '<div class="slot"><img src="' + photoOf(p) + '" alt="" onerror="this.onerror=null;this.src=\'images/ph-' + p.cat + '.svg\'"><span class="pin-badge">' + p.no + "</span></div>" +
          "<h3>" + esc(p.name) + "</h3>" +
          '<p class="sub">' + esc(subParts.join(" · ")) + "</p>" +
          '<p class="memo">' + esc(p.desc) + "</p>" +
          '<div class="two">' +
          '<button class="pill light" type="button" data-rand-again>다시 뽑기</button>' +
          '<button class="pill dark" type="button" data-rand-go="' + p.id + '">여기로 갈래요</button>' +
          "</div></div>"
        );
      }
      default:
        return "";
    }
  }

  function renderSheet() {
    if (!state.sheet) {
      els.sheet.hidden = true;
      els.sheet.innerHTML = "";
      els.sheet.classList.remove("show");
      els.veil.hidden = true;
      document.body.classList.remove("modal-open");
      return;
    }
    els.sheet.innerHTML = sheetHTML();
    els.sheet.hidden = false;
    els.sheet.classList.add("show");
    els.veil.hidden = false;
    els.sheet.scrollTop = 0;
  }

  /* ======================= MAP ======================= */
  function markerIcon(p) {
    return L.divIcon({
      className: "mk-wrap",
      html: '<div class="m-pin" data-id="' + p.id + '" style="--c:' + catColor(p.cat) + '">' + p.no + "</div>",
      iconSize: [32, 32],
      iconAnchor: [16, 16],
      popupAnchor: [0, -14]
    });
  }

  function popupHTML(p) {
    return (
      '<div class="pop" style="--c:' + catColor(p.cat) + '">' +
      '<div class="pop-top"><span class="pop-pin">' + p.no + '</span><span class="pop-cat">' + esc(catOf(p.cat).modalLabel) + " · " + esc(regionOf(p.area).modalLabel) + "</span></div>" +
      "<b>" + esc(p.name) + '</b><span class="pop-ja">' + esc(p.ja) + "</span>" +
      '<div class="pop-tags">' +
      (p.rating != null ? '<span class="tag rate">타베로그 ' + p.rating.toFixed(2) + "</span>" : "") +
      googleTag(p) +
      (p.price ? '<span class="tag">' + esc(p.price) + "</span>" : "") +
      (closedToday(p) ? '<span class="tag off">오늘 정기휴무</span>' : "") +
      "</div>" +
      '<a class="pop-link" href="' + esc(p.gmap) + '" target="_blank" rel="noopener">구글 지도 열기 ' + IC.arrow + "</a>" +
      "</div>"
    );
  }

  function initMap() {
    if (typeof L === "undefined") {
      els.map.innerHTML = '<div style="padding:26px 20px;color:#6b645a;font-weight:600">지도를 불러오지 못했어요. 목록은 그대로 볼 수 있어요.</div>';
      return;
    }
    map = L.map("map", { zoomControl: false, minZoom: 6, zoomSnap: 0.25 });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      subdomains: "abc",
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(map);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    markersLayer = L.layerGroup().addTo(map);
    map.setView(cityCfg().center, cityCfg().zoom);
    buildMarkers();
    setTimeout(() => map && map.invalidateSize(), 250);
    map.on("popupclose", () => {
      const on = document.querySelector(".m-pin.on");
      if (on) on.classList.remove("on");
    });
  }

  function buildMarkers() {
    if (!map) return;
    markersLayer.clearLayers();
    Object.keys(markerById).forEach((k) => delete markerById[k]);
    placesAll().forEach((p) => {
      const m = L.marker([p.lat, p.lng], { icon: markerIcon(p), title: p.name, keyboard: false, riseOnHover: true });
      m.bindPopup(popupHTML(p), {
        closeButton: true,
        minWidth: 190,
        maxWidth: 250,
        autoPanPaddingTopLeft: [14, 62],
        autoPanPaddingBottomRight: [14, 18]
      });
      m.on("click", () => selectPlace(p.id, "marker"));
      markerById[p.id] = m;
    });
  }

  function refreshPinActive() {
    $$(".m-pin").forEach((el) => el.classList.toggle("on", el.dataset.id === activeId));
  }

  function fitDefault(list) {
    if (!map) return;
    const c = cityCfg();
    if (state.region === "all" && !state.q) {
      map.setView(c.center, c.zoom, { animate: true });
      return;
    }
    fitBounds(list);
  }
  function fitBounds(list) {
    if (!map || !list.length || typeof L === "undefined") return;
    if (list.length === 1) {
      map.setView([list[0].lat, list[0].lng], cityCfg().focusZoom || 15, { animate: true });
      return;
    }
    const b = L.latLngBounds(list.map((p) => [p.lat, p.lng]));
    map.fitBounds(b, { padding: window.innerWidth >= 960 ? [56, 56] : [36, 36], maxZoom: 14, animate: true });
  }

  function updateMarkers(list) {
    if (!map || !markersLayer) return;
    markersLayer.clearLayers();
    list.forEach((p) => markerById[p.id] && markersLayer.addLayer(markerById[p.id]));
    const key = JSON.stringify([state.city, state.region, state.cat, state.hideClosed, state.q, state.sort]);
    if (key !== lastFitKey) {
      lastFitKey = key;
      fitDefault(list);
    }
    refreshPinActive();
    els.mapreset.hidden = !(state.region !== "all" || state.q);
  }

  let popupTimer = 0;
  function selectPlace(id, from) {
    const p = byId(id);
    if (!p) return;
    activeId = id;
    refreshPinActive();
    $$(".card").forEach((c) => c.classList.toggle("on", c.dataset.id === id));
    const m = markerById[id];
    if (map && m) {
      if (!markersLayer.hasLayer(m)) markersLayer.addLayer(m);
      if (from !== "marker") {
        map.closePopup();
        map.setView([p.lat, p.lng], Math.max(map.getZoom(), cityCfg().focusZoom || 15), { animate: true });
        clearTimeout(popupTimer);
        popupTimer = setTimeout(() => {
          if (activeId !== id || !map) return;
          const mm = markerById[id];
          if (mm) {
            mm.openPopup();
            setTimeout(refreshPinActive, 30);
          }
        }, 430);
      }
    }
    if (from === "marker") {
      const card = document.querySelector('.card[data-id="' + id + '"]');
      if (card) setTimeout(() => card.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
    } else if (from === "card") {
      if (window.innerWidth < 960) {
        els.mapwrap.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        const card = document.querySelector('.card[data-id="' + id + '"]');
        if (card) card.scrollIntoView({ block: "nearest" });
      }
    }
  }

  /* ======================= ACTIONS ======================= */
  function backSheet() {
    if (state.sheet && history.state && history.state.sheet) history.back();
    else commit({ sheet: null });
  }

  function closeSearch() {
    if (!state.searchOpen) return;
    if (searchPushed && history.state && history.state.searchOpen) history.back();
    else commit({ searchOpen: false, q: "" });
  }

  function persistBook() {
    try {
      localStorage.setItem(LS_WANT, JSON.stringify(Array.from(saved)));
      localStorage.setItem(LS_BEEN, JSON.stringify(Array.from(visited)));
    } catch (e) {}
  }

  function toggleSave(id) {
    if (saved.has(id)) saved.delete(id);
    else {
      saved.add(id);
      visited.delete(id);
    }
    persistBook();
    $$('[data-save="' + id + '"]').forEach((b) => {
      b.setAttribute("aria-pressed", saved.has(id) ? "true" : "false");
      b.classList.remove("pop-in");
      if (saved.has(id)) {
        void b.offsetWidth;
        b.classList.add("pop-in");
      }
    });
    const n = bookCount();
    els.nsv.hidden = n === 0;
    els.nsv.textContent = n;
    if (state.tab === "saved") render();
    toast(saved.has(id) ? "가고 싶어요에 담았어요 ♥" : "가고 싶어요에서 뺐어요");
  }

  function toggleBeen(id) {
    if (visited.has(id)) {
      visited.delete(id);
    } else {
      visited.add(id);
      saved.delete(id);
    }
    persistBook();
    const n = bookCount();
    els.nsv.hidden = n === 0;
    els.nsv.textContent = n;
    render();
    toast(visited.has(id) ? "가봤어요로 표시했어요 ✓" : "가봤어요 표시를 풀었어요");
  }

  function pickRandomId() {
    const pool = filteredPlaces();
    const src = pool.length ? pool : placesAll();
    if (!src.length) return null;
    let id = state.randomId;
    for (let i = 0; i < 12 && src.length > 1 && id === state.randomId; i++) {
      id = src[Math.floor(Math.random() * src.length)].id;
    }
    if (id === state.randomId) id = src[Math.floor(Math.random() * src.length)].id;
    return id;
  }

  function requestLocation(cb) {
    if (!("geolocation" in navigator)) {
      toast("이 브라우저에서는 위치를 쓸 수 없어요.");
      cb(false);
      return;
    }
    if (userLoc) {
      cb(true);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userLoc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        cb(true);
      },
      () => {
        toast("위치 권한이 없어서 ‘가까운 순’은 쓸 수 없어요.");
        cb(false);
      },
      { timeout: 8000, maximumAge: 60000 }
    );
  }

  /* ======================= RENDER ALL ======================= */
  function render() {
    if (!CFG.cities[state.city] || CFG.cities[state.city].comingSoon || CFG.cities[state.city].url || CFG.cities[state.city].href) state.city = CFG.defaultCity;
    if (regionOf(state.region).key !== state.region) state.region = "all";
    if (catOf(state.cat).key !== state.cat) state.cat = "all";
    if (sortOf(state.sort).key !== state.sort) state.sort = "no";
    if (state.folderMode !== "cat" && state.folderMode !== "reg") state.folderMode = "cat";
    if (state.savedTab !== "want" && state.savedTab !== "been") state.savedTab = "want";
    document.body.dataset.tab = state.tab;
    renderHead();
    renderNav();
    renderView();
    updateMarkers(filteredPlaces());
    renderSheet();
  }

  /* ======================= EVENTS ======================= */
  function bind() {
    els.citybtn.addEventListener("click", () => navigate({ sheet: "city" }));
    els.regbtn.addEventListener("click", () => navigate({ sheet: "region" }));
    els.catbtn.addEventListener("click", () => navigate({ sheet: "cat" }));
    els.findbtn.addEventListener("click", () => {
      if (state.searchOpen) closeSearch();
      else {
        searchPushed = true;
        navigate({ searchOpen: true });
        setTimeout(() => els.q.focus(), 40);
      }
    });
    els.qx.addEventListener("click", closeSearch);
    els.q.addEventListener("input", () => commit({ q: els.q.value }));
    els.find.addEventListener("submit", (e) => {
      e.preventDefault();
      els.q.blur();
    });

    els.veil.addEventListener("click", backSheet);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.sheet) backSheet();
        else if (state.searchOpen) closeSearch();
      }
    });

    $$(".nav button").forEach((b) => {
      b.addEventListener("click", () => {
        if (b.id === "nav-random") {
          navigate({ sheet: "random", randomId: pickRandomId() });
        } else if (b.dataset.tab) {
          const tab = b.dataset.tab;
          if (state.tab === tab && !state.sheet) {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
          }
          navigate({ tab, sheet: null });
        }
      });
    });

    els.sheet.addEventListener("click", (e) => {
      const t = e.target.closest("[data-close],[data-pick-region],[data-pick-cat],[data-city],[data-pick-sort],[data-rand-again],[data-rand-go]");
      if (!t) return;
      if (t.hasAttribute("data-close")) {
        backSheet();
      } else if (t.dataset.pickRegion) {
        commit({ region: t.dataset.pickRegion, sheet: null });
      } else if (t.dataset.pickCat) {
        commit({ cat: t.dataset.pickCat, sheet: null });
      } else if (t.dataset.city) {
        const ct = CFG.cities[t.dataset.city];
        if (!ct) return;
        const cityUrl = ct.url || ct.href;
        if (cityUrl) {
          window.location.href = cityUrl;
          return;
        }
        if (ct.comingSoon) {
          toast(ct.name + "는 아직 준비 중이에요. 조금만 기다려 주세요!");
          return;
        }
        if (ct.id === state.city) {
          commit({ sheet: null });
          return;
        }
        commit({ city: ct.id, sheet: null, tab: "map", region: "all", cat: "all", sort: "no", q: "", hideClosed: false, randomId: null });
      } else if (t.dataset.pickSort) {
        const key = t.dataset.pickSort;
        if (key === "near") {
          requestLocation((ok) => commit({ sort: ok ? "near" : state.sort === "near" ? "no" : state.sort, sheet: null }));
        } else {
          commit({ sort: key, sheet: null });
        }
      } else if (t.hasAttribute("data-rand-again")) {
        commit({ randomId: pickRandomId() });
      } else if (t.dataset.randGo) {
        const id = t.dataset.randGo;
        commit({ sheet: null, tab: "map" });
        setTimeout(() => selectPlace(id, "card"), 60);
      }
    });

    els.view.addEventListener("click", (e) => {
      const beenBtn = e.target.closest("[data-been]");
      if (beenBtn) {
        toggleBeen(beenBtn.dataset.been);
        return;
      }
      const saveBtn = e.target.closest("[data-save]");
      if (saveBtn) {
        toggleSave(saveBtn.dataset.save);
        return;
      }
      const fmBtn = e.target.closest("[data-fmode]");
      if (fmBtn) {
        if (state.folderMode !== fmBtn.dataset.fmode) commit({ folderMode: fmBtn.dataset.fmode });
        return;
      }
      const stBtn = e.target.closest("[data-stab]");
      if (stBtn) {
        if (state.savedTab !== stBtn.dataset.stab) commit({ savedTab: stBtn.dataset.stab });
        return;
      }
      const openBtn = e.target.closest("[data-open]");
      if (openBtn) {
        selectPlace(openBtn.dataset.open, "card");
        return;
      }
      const folderBtn = e.target.closest("[data-folder]");
      if (folderBtn) {
        const v = folderBtn.dataset.folder;
        if (v.indexOf("cat:") === 0) navigate({ tab: "map", region: "all", cat: v.slice(4) });
        else if (v.indexOf("reg:") === 0) navigate({ tab: "map", cat: "all", region: v.slice(4) });
        return;
      }
      if (e.target.closest("[data-goto='folder']")) {
        navigate({ tab: "folder", sheet: null });
        return;
      }
      if (e.target.closest("#sortbtn")) {
        navigate({ sheet: "sort" });
        return;
      }
      if (e.target.closest("#todaybtn")) {
        commit({ hideClosed: !state.hideClosed });
        return;
      }
      if (e.target.closest("#resetbtn") || e.target.closest("[data-reset]")) {
        commit({ region: "all", cat: "all", hideClosed: false, q: "", searchOpen: false });
        els.q.value = "";
        return;
      }
    });

    els.maptoggle.addEventListener("click", () => {
      mapCollapsed = !mapCollapsed;
      document.body.classList.toggle("map-collapsed", mapCollapsed);
      els.maptoggle.textContent = mapCollapsed ? "지도 펼치기" : "지도 접기";
      setTimeout(() => map && map.invalidateSize(), 300);
    });
    els.mapreset.addEventListener("click", () => fitBounds(filteredPlaces()));

    window.addEventListener("resize", () => {
      if (map) setTimeout(() => map.invalidateSize(), 120);
    });
  }

  /* ======================= BOOT ======================= */
  function boot() {
    cacheEls();
    bind();
    initMap();
    if (history.state && history.state.__am) state = Object.assign({}, DEFAULT, history.state);
    history.replaceState(hist(state), "");
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
