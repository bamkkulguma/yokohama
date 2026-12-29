/* ============================================================
   CITY_CONFIG — 요코하마 (横浜) · 밤꿀구마
   Same plug-and-play structure as the Aomori map.
   ============================================================ */
window.CITY_CONFIG = {
  defaultCity: "yokohama",

  /* sort options shared by every city */
  sorts: [
    { key: "no", label: "추천·번호 순", short: "지도 번호 순" },
    { key: "rating", label: "타베로그 평점 높은 순", short: "타베로그 평점 순" },
    { key: "price", label: "저렴한 순", short: "저렴한 순" },
    { key: "near", label: "가까운 순", short: "가까운 순" }
  ],

  cities: {
    aomori: {
      id: "aomori", name: "아오모리", nameJa: "青森",
      url: "https://bamkkulguma.github.io/aomori/",
      sub: "아오모리 지도로 이동"
    },

    yokohama: {
      id: "yokohama",
      name: "요코하마",
      nameJa: "横浜",
      title: "요코하마 미식·사케 지도",
      center: [35.4540, 139.6295],
      zoom: 12.5,
      focusZoom: 16,
      maxZoom: 18,
      accent: "#F2503F",
      headline: "요코하마에서 뭐 먹지?",
      regions: [
        { key: "all",          label: "요코하마 어디든",      modalLabel: "어디든",              icon: "ic-reg-all",           tint: "#FFE3A6" },
        { key: "yokohama-sta", label: "요코하마역·동카나가와", modalLabel: "요코하마역·동카나가와", icon: "ic-reg-yokohama-sta", tint: "#FFDD6E" },
        { key: "minatomirai",  label: "미나토미라이·사쿠라기초", modalLabel: "미나토미라이·사쿠라기초", icon: "ic-reg-minatomirai",  tint: "#A9CFF0" },
        { key: "kannai",       label: "간나이·노게",          modalLabel: "간나이·노게",          icon: "ic-reg-kannai",        tint: "#F7957F" },
        { key: "chinatown",    label: "차이나타운·모토마치",   modalLabel: "차이나타운·모토마치",   icon: "ic-reg-chinatown",     tint: "#F6A6A6" },
        { key: "south",        label: "요코하마 남부·교외",     modalLabel: "요코하마 남부·교외",     icon: "ic-reg-south",         tint: "#A5DEB5" },
        { key: "other",        label: "가나가와 기타",        modalLabel: "가나가와 기타",        icon: "ic-reg-other",         tint: "#CFC0F2" }
      ],
      categories: [
        { key: "all",      label: "맛있는 거",           modalLabel: "맛있는 거",           color: "#F2A03D", icon: "ic-cat-all",      tint: "#FFE3A6" },
        { key: "izakaya",  label: "이자카야·야키토리",   modalLabel: "이자카야·야키토리",   color: "#EB5757", icon: "ic-cat-izakaya",  tint: "#F7957F" },
        { key: "sake",     label: "사케·주판점",         modalLabel: "사케·주판점",         color: "#8E5CD9", icon: "ic-cat-sake",     tint: "#CFC0F2" },
        { key: "ramen",    label: "라멘·츠케멘",         modalLabel: "라멘·츠케멘",         color: "#F2994A", icon: "ic-cat-ramen",    tint: "#FFDD6E" },
        { key: "chinese",  label: "중화·몬자",           modalLabel: "중화·몬자",           color: "#C93A2E", icon: "ic-cat-chinese",  tint: "#F7AFA6" },
        { key: "yakiniku", label: "야키니쿠·고기",       modalLabel: "야키니쿠·고기",       color: "#8E4A1E", icon: "ic-cat-yakiniku", tint: "#E5BC9B" },
        { key: "yoshoku",  label: "돈까스·양식",         modalLabel: "돈까스·양식",         color: "#D9772B", icon: "ic-cat-yoshoku",  tint: "#F9C8A0" },
        { key: "seafood",  label: "스시·해산물",         modalLabel: "스시·해산물",         color: "#2C8FD9", icon: "ic-cat-seafood",  tint: "#B7DBF7" },
        { key: "washoku",  label: "소바·일식",           modalLabel: "소바·일식",           color: "#5E8C4A", icon: "ic-cat-washoku",  tint: "#CFE5B8" },
        { key: "curry",    label: "카레",               modalLabel: "카레",               color: "#E0A800", icon: "ic-cat-curry",    tint: "#FFE08A" },
        { key: "cafe",     label: "카페·디저트",         modalLabel: "카페·디저트",         color: "#E86A92", icon: "ic-cat-cafe",     tint: "#F7B9C9" },
        { key: "shop",     label: "시장·명소·기념품",     modalLabel: "시장·명소·기념품",     color: "#27AE60", icon: "ic-cat-shop",     tint: "#A5DEB5" }
      ],
      footer: "© 밤꿀구마 · Yokohama Map",
      dataNote: "타베로그 평점은 2026-12-29 확인 기준, 구글 지도 평점·리뷰·영업시간도 같은 날 확인했어요. 연말연시에는 휴무·단축영업이 있으니 방문 전에 한 번 더 확인해 주세요. 저장한 곳은 이 기기에만 보관돼요."
    },

    kumamoto: {
      id: "kumamoto", name: "구마모토", nameJa: "熊本",
      comingSoon: true
    }
  }
};
