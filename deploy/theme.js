// 캐릭터 랜드 테마: 색상 선택 · 저장 · 적용
// tailwind-config 바로 다음에 불러와야 화면이 그려지기 전에 색이 정해집니다.
(function () {
  const KEY = "character_land_theme";
  const colors = tailwind.config.theme.extend.colors;

  // 딸기 핑크는 tailwind-config 의 원래 색, 나머지는 바꿀 색만 적습니다.
  const THEMES = {
    pink: { name: "딸기 핑크", shadow: "#dcb9c3", colors: {} },
    blue: {
      name: "스카이 블루", shadow: "#afbed7",
      colors: {
        "primary": "#1d5fa8", "surface-tint": "#1d5fa8", "primary-container": "#8fc2ff", "on-primary-container": "#002f5e",
        "primary-fixed": "#d6e6ff", "primary-fixed-dim": "#a9c9ff", "on-primary-fixed": "#001c3d", "on-primary-fixed-variant": "#0f4784", "inverse-primary": "#a9c9ff",
        "secondary": "#00696d", "secondary-container": "#79d8dc", "on-secondary-container": "#00464a",
        "secondary-fixed": "#c4f1f2", "secondary-fixed-dim": "#86d6da", "on-secondary-fixed": "#002021", "on-secondary-fixed-variant": "#004f52",
        "surface": "#f7f9fc", "background": "#f7f9fc", "surface-bright": "#f7f9fc", "surface-dim": "#d6dbe3",
        "surface-container-low": "#f0f3f8", "surface-container": "#e9edf4", "surface-container-high": "#e3e8f0", "surface-container-highest": "#dde3ec", "surface-variant": "#dde3ec",
        "on-surface": "#191c20", "on-background": "#191c20", "on-surface-variant": "#434a55", "outline": "#727b88", "outline-variant": "#c1c8d4"
      }
    },
    green: {
      name: "포레스트 그린", shadow: "#b4cdb9",
      colors: {
        "primary": "#2c6a45", "surface-tint": "#2c6a45", "primary-container": "#8fd6a8", "on-primary-container": "#00391c",
        "primary-fixed": "#cfeedb", "primary-fixed-dim": "#a6d9b9", "on-primary-fixed": "#00210f", "on-primary-fixed-variant": "#145233", "inverse-primary": "#a6d9b9",
        "surface": "#f7faf6", "background": "#f7faf6", "surface-bright": "#f7faf6", "surface-dim": "#d6ddd5",
        "surface-container-low": "#eff4ee", "surface-container": "#e9efe8", "surface-container-high": "#e3e9e2", "surface-container-highest": "#dde4dc", "surface-variant": "#dde4dc",
        "on-surface": "#191d1a", "on-background": "#191d1a", "on-surface-variant": "#414942", "outline": "#717a72", "outline-variant": "#bfc9c0"
      }
    },
    night: {
      name: "미드나이트", shadow: "#000000", dark: true, adult: true,
      colors: {
        "primary": "#a9c7ff", "surface-tint": "#a9c7ff", "on-primary": "#06305f", "primary-container": "#3d6cb0", "on-primary-container": "#ffffff",
        "primary-fixed": "#24395c", "primary-fixed-dim": "#34507f", "on-primary-fixed": "#dbe7ff", "on-primary-fixed-variant": "#c3d7ff", "inverse-primary": "#1d5fa8",
        "secondary": "#84cfff", "on-secondary": "#00344d", "secondary-container": "#1f5a7d", "on-secondary-container": "#d4eeff",
        "secondary-fixed": "#163a50", "secondary-fixed-dim": "#1f5372", "on-secondary-fixed": "#cdeaff", "on-secondary-fixed-variant": "#aeddff",
        "tertiary": "#e3c459", "on-tertiary": "#3b2f00", "tertiary-container": "#8a7420", "on-tertiary-container": "#ffe99a",
        "tertiary-fixed": "#4a3d0c", "tertiary-fixed-dim": "#6b5810", "on-tertiary-fixed": "#ffe99a", "on-tertiary-fixed-variant": "#f0d675",
        "error": "#ffb4ab", "on-error": "#690005", "error-container": "#7d1a1f", "on-error-container": "#ffdad6",
        "surface": "#12151c", "background": "#12151c", "surface-bright": "#12151c", "surface-dim": "#0e1117",
        "surface-container-lowest": "#1c212b", "surface-container-low": "#232936", "surface-container": "#262d3a", "surface-container-high": "#2e3646", "surface-container-highest": "#374052", "surface-variant": "#374052",
        "on-surface": "#e8ebf2", "on-background": "#e8ebf2", "on-surface-variant": "#bcc3d0", "outline": "#8c95a5", "outline-variant": "#566074",
        "inverse-surface": "#e8ebf2", "inverse-on-surface": "#2c313b"
      }
    }
  };

  // ---- 어른을 위한 테마: 차분한 색, 덜 둥근 모서리 ----
  THEMES.mono = {
    name: "모던 차콜", shadow: "#bfc2c4", adult: true,
    colors: {
      "primary": "#2f3337", "surface-tint": "#2f3337", "primary-container": "#cfd3d8", "on-primary-container": "#1b1e21",
      "primary-fixed": "#e4e7ea", "primary-fixed-dim": "#c5cad0", "on-primary-fixed": "#14171a", "on-primary-fixed-variant": "#33383d", "inverse-primary": "#c5cad0",
      "secondary": "#4a5f70", "secondary-container": "#c3d4e2", "on-secondary-container": "#23394a",
      "secondary-fixed": "#dde7ef", "secondary-fixed-dim": "#b7c9d8", "on-secondary-fixed": "#0f1d27", "on-secondary-fixed-variant": "#33475a",
      "tertiary": "#6b5f3f", "tertiary-container": "#b5a77c", "on-tertiary-container": "#2f2808",
      "tertiary-fixed": "#ece3c8", "tertiary-fixed-dim": "#d3c8a6", "on-tertiary-fixed": "#221c06", "on-tertiary-fixed-variant": "#4f4529",
      "surface": "#f6f6f5", "background": "#f6f6f5", "surface-bright": "#f6f6f5", "surface-dim": "#d8d8d6",
      "surface-container-low": "#f0f0ef", "surface-container": "#eaeae8", "surface-container-high": "#e4e4e2", "surface-container-highest": "#dededc", "surface-variant": "#dededc",
      "on-surface": "#1a1b1c", "on-background": "#1a1b1c", "on-surface-variant": "#46484a", "outline": "#76797c", "outline-variant": "#c6c8ca"
    }
  };
  THEMES.cafe = {
    name: "빈티지 카페", shadow: "#cdbaa5", adult: true,
    colors: {
      "primary": "#7a4b2a", "surface-tint": "#7a4b2a", "primary-container": "#e3b98f", "on-primary-container": "#3f2108",
      "primary-fixed": "#f6e1cc", "primary-fixed-dim": "#e5c3a1", "on-primary-fixed": "#2d1600", "on-primary-fixed-variant": "#5f3718", "inverse-primary": "#e5c3a1",
      "secondary": "#566246", "secondary-container": "#c5d3ae", "on-secondary-container": "#38432a",
      "secondary-fixed": "#dce8c7", "secondary-fixed-dim": "#c0ccac", "on-secondary-fixed": "#151e08", "on-secondary-fixed-variant": "#3f4a30",
      "surface": "#fbf7f0", "background": "#fbf7f0", "surface-bright": "#fbf7f0", "surface-dim": "#ddd4c6",
      "surface-container-low": "#f5efe5", "surface-container": "#efe8dc", "surface-container-high": "#e9e1d3", "surface-container-highest": "#e3dacb", "surface-variant": "#e3dacb",
      "on-surface": "#221b14", "on-background": "#221b14", "on-surface-variant": "#51463b", "outline": "#837568", "outline-variant": "#d5c6b6"
    }
  };
  THEMES.gold = {
    name: "블랙 골드", shadow: "#000000", dark: true, adult: true,
    colors: Object.assign({}, THEMES.night.colors, {
      "primary": "#e6c36a", "surface-tint": "#e6c36a", "on-primary": "#3a2d00", "primary-container": "#8a6d1f", "on-primary-container": "#fff1c4",
      "primary-fixed": "#3d3215", "primary-fixed-dim": "#57481d", "on-primary-fixed": "#ffe9a8", "on-primary-fixed-variant": "#f0d583", "inverse-primary": "#715c00",
      "secondary": "#cbc6b8", "on-secondary": "#33302a", "secondary-container": "#4b473d", "on-secondary-container": "#ebe6d7",
      "secondary-fixed": "#353229", "secondary-fixed-dim": "#4b473d", "on-secondary-fixed": "#ebe6d7", "on-secondary-fixed-variant": "#ddd8c9",
      "surface": "#0f0f10", "background": "#0f0f10", "surface-bright": "#0f0f10", "surface-dim": "#0a0a0b",
      "surface-container-lowest": "#1a1a1c", "surface-container-low": "#212124", "surface-container": "#27272a", "surface-container-high": "#303034", "surface-container-highest": "#3a3a3f", "surface-variant": "#3a3a3f",
      "on-surface": "#eeeae2", "on-background": "#eeeae2", "on-surface-variant": "#c4bfb3", "outline": "#948e80", "outline-variant": "#5c574c",
      "inverse-surface": "#eeeae2", "inverse-on-surface": "#2f2d28"
    })
  };
  const GROUPS = [["산뜻한 색", false], ["어른을 위한 차분한 색", true]];

  const base = Object.assign({}, colors);
  const channels = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(" ");
  Object.keys(base).forEach(token => { colors[token] = "rgb(var(--c-" + token + ") / <alpha-value>)"; });
  tailwind.config = tailwind.config;

  function stored() {
    try {
      const id = localStorage.getItem(KEY);
      if (Object.prototype.hasOwnProperty.call(THEMES, id)) return id;
    } catch (e) {}
    return "pink";
  }

  let current = "pink";

  function apply(id) {
    current = id;
    const theme = THEMES[id];
    const palette = Object.assign({}, base, theme.colors);
    const root = document.documentElement;
    Object.entries(palette).forEach(([token, hex]) => root.style.setProperty("--c-" + token, channels(hex)));
    root.style.setProperty("--c-shadow", channels(theme.shadow));
    root.style.colorScheme = theme.dark ? "dark" : "light";
    root.dataset.theme = id;
    root.toggleAttribute("data-adult", Boolean(theme.adult));
    // 아이폰 Safari 상단 막대 색
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = palette.surface;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function open() {
    const dialog = el("dialog", "w-[calc(100%-2rem)] max-w-sm max-h-[85vh] overflow-y-auto rounded-lg bg-surface-container-lowest text-on-surface p-space-lg shadow-2xl backdrop:bg-black/40");
    dialog.setAttribute("aria-label", "테마 고르기");
    const head = el("div", "flex items-center justify-between mb-space-md");
    const close = el("button", "w-11 h-11 rounded-full bg-surface-container flex items-center justify-center");
    close.type = "button";
    close.setAttribute("aria-label", "닫기");
    close.appendChild(el("span", "material-symbols-outlined text-[20px]", "close"));
    close.addEventListener("click", () => dialog.close());
    head.append(el("h2", "font-headline-sm text-headline-sm", "🎨 테마 고르기"), close);

    const list = el("div", "flex flex-col gap-space-md");
    GROUPS.forEach(([title]) => {
      const group = el("div", "flex flex-col gap-space-xs");
      group.append(el("h3", "font-label-lg text-label-lg text-on-surface-variant", title), el("div", "grid grid-cols-2 gap-space-sm"));
      list.appendChild(group);
    });
    const buttons = Object.entries(THEMES).map(([id, theme]) => {
      const button = el("button", "flex flex-col items-center gap-2 p-3 rounded bg-surface-container-low border-2 border-transparent");
      button.type = "button";
      const palette = Object.assign({}, base, theme.colors);
      const swatch = el("span", "flex w-full h-10 rounded-full overflow-hidden border border-outline-variant");
      ["primary", "primary-container", "primary-fixed", "surface"].forEach(token => {
        const part = el("span", "flex-1");
        part.style.background = palette[token];
        swatch.appendChild(part);
      });
      button.append(swatch, el("span", "font-label-lg text-label-lg", theme.name));
      button.addEventListener("click", () => {
        apply(id);
        try { localStorage.setItem(KEY, id); } catch (e) {}
        mark();
      });
      list.children[GROUPS.findIndex(g => g[1] === Boolean(theme.adult))].lastChild.appendChild(button);
      return [id, button];
    });
    function mark() {
      buttons.forEach(([id, button]) => {
        button.setAttribute("aria-pressed", id === current);
        button.classList.toggle("border-primary", id === current);
        button.classList.toggle("border-transparent", id !== current);
      });
    }
    mark();

    dialog.append(head, list);
    // 창 바깥(어두운 배경)을 누르면 닫기
    dialog.addEventListener("click", e => {
      const r = dialog.getBoundingClientRect();
      if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
    });
    dialog.addEventListener("close", () => dialog.remove());
    document.body.appendChild(dialog);
    dialog.showModal();
  }

  apply(stored());
  // 아이폰에서 '뒤로' 갔을 때, 다른 창에서 바꿨을 때도 같은 테마로
  window.addEventListener("pageshow", () => apply(stored()));
  window.addEventListener("storage", e => { if (e.key === KEY) apply(stored()); });

  document.addEventListener("DOMContentLoaded", () => {
    const heart = document.querySelector('header button[aria-label="하트 알림"]');
    if (!heart) return;
    const button = el("button", "w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary active:scale-95 transition-all");
    button.type = "button";
    button.setAttribute("aria-label", "테마 고르기");
    button.appendChild(el("span", "material-symbols-outlined text-[22px]", "palette"));
    button.addEventListener("click", open);
    heart.before(button);
    const register = document.querySelector('header [data-path="register-treasure"]');
    if (register) register.setAttribute("aria-label", "보물 등록");
  });

  window.CharacterTheme = { open };
})();
