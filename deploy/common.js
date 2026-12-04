// 캐릭터 랜드 공통 동작: 찜 저장, 프로필, 정렬, 추억 더보기, 바로가기
(function () {
  const FAV_KEY = "character_land_favorites";
  const TREASURE_KEY = "character_land_user_treasures";
  const LIKE_KEY = "character_land_report_like";
  const VOTE_KEY = "character_land_poll_vote";
  const PAGE_NAMES = { dex: "도감", brand: "브랜드", treasure: "보물함" };
  const PAGE_FILES = { dex: "tab3_dex.html", brand: "tab1_brands.html", treasure: "tab2_treasure.html" };

  const $ = (s, root) => (root || document).querySelector(s);
  const $$ = (s, root) => Array.from((root || document).querySelectorAll(s));

  function read(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return v === null || v === undefined ? fallback : v;
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // ---- 안내 창 ----
  function sheet(title, nodes) {
    const dialog = el("dialog", "w-[calc(100%-2rem)] max-w-md max-h-[80vh] overflow-y-auto rounded-lg bg-surface-container-lowest p-space-lg shadow-2xl backdrop:bg-black/40");
    const box = el("div", "flex flex-col gap-space-md");
    const head = el("div", "flex items-center justify-between gap-space-sm");
    const close = el("button", "w-9 h-9 shrink-0 rounded-full bg-surface-container flex items-center justify-center");
    close.type = "button";
    close.setAttribute("aria-label", "닫기");
    close.appendChild(el("span", "material-symbols-outlined text-[18px]", "close"));
    close.addEventListener("click", () => dialog.close());
    head.append(el("h2", "font-headline-sm text-headline-sm text-on-surface", title), close);
    box.append(head, ...nodes);
    dialog.appendChild(box);
    dialog.addEventListener("close", () => dialog.remove());
    document.body.appendChild(dialog);
    dialog.showModal();
    return dialog;
  }

  function row(left, right, href) {
    const node = el(href ? "a" : "div", "flex items-center justify-between gap-space-sm p-3 rounded bg-surface-container-low");
    if (href) node.href = href;
    node.append(
      el("span", "font-body-md text-body-md text-on-surface min-w-0 break-words", left),
      el("span", "font-label-md text-label-md text-primary shrink-0", right)
    );
    return node;
  }

  function note(text) {
    return el("p", "font-body-sm text-body-sm text-on-surface-variant", text);
  }

  function clickable(node, label, action) {
    if (!node) return;
    node.setAttribute("role", "button");
    node.tabIndex = 0;
    node.setAttribute("aria-label", label);
    node.style.cursor = "pointer";
    node.addEventListener("click", action);
    node.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); action(); }
    });
  }

  // ---- 찜 ----
  const favorites = () => read(FAV_KEY, {});

  function isFilled(button) {
    return $(".material-symbols-outlined", button).style.fontVariationSettings.match(/FILL\W+1/) !== null;
  }

  function paint(button, on, offClass) {
    $(".material-symbols-outlined", button).style.fontVariationSettings = on ? "'FILL' 1" : "'FILL' 0";
    button.classList.toggle("text-primary", on);
    button.classList.toggle(offClass, !on);
  }

  function setFavorite(type, name, on) {
    const all = favorites();
    all[type + ":" + name] = on;
    write(FAV_KEY, all);
  }

  // 화면에 이미 클릭 동작이 있으면(selfToggle=false) 바뀐 결과만 저장한다
  function bindHearts(type, cardSelector, buttonSelector, nameSelector, offClass, selfToggle, after) {
    $$(cardSelector).forEach(card => {
      const button = $(buttonSelector, card);
      if (!button) return;
      const name = $(nameSelector, card).textContent.trim();
      const stored = favorites()[type + ":" + name];
      if (stored === undefined) {
        if (isFilled(button)) setFavorite(type, name, true);
      } else {
        paint(button, stored, offClass);
      }
      button.addEventListener("click", () => {
        if (selfToggle) paint(button, !isFilled(button), offClass);
        setFavorite(type, name, isFilled(button));
        if (after) after();
      });
    });
  }

  function showFavorites(wishOnly) {
    const list = Object.entries(favorites()).filter(([key, on]) => on && !(wishOnly === true && key.startsWith("treasure:"))).map(([key]) => {
      const [type, ...rest] = key.split(":");
      return row(rest.join(":"), PAGE_NAMES[type] || "", PAGE_FILES[type]);
    });
    sheet(wishOnly === true ? "💗 위시리스트" : "💗 내가 찜한 목록", list.length ? list : [note("아직 찜한 항목이 없어요. 하트를 눌러 보세요.")]);
  }

  function themeRow() {
    const button = el("button", "w-full text-left");
    button.type = "button";
    button.appendChild(row("🎨 테마 색상", "바꾸기"));
    button.addEventListener("click", () => {
      button.closest("dialog").close();
      window.CharacterTheme.open();
    });
    return button;
  }

  function backupRow() {
    const link = row("💾 기록 백업 · 가져오기", "열기", PAGE_FILES.treasure + "#backup");
    link.addEventListener("click", () => link.closest("dialog").close());
    return link;
  }

  function showProfile() {
    const hearts = Object.values(favorites()).filter(Boolean).length;
    const saved = read(TREASURE_KEY, []);
    const vote = read(VOTE_KEY, null);
    sheet("🙂 나의 프로필", [
      row("찜한 항목", hearts + "개"),
      row("직접 등록한 보물", (Array.isArray(saved) ? saved.length : 0) + "개", PAGE_FILES.treasure),
      row("독자 투표", vote === null ? "참여 전" : "참여 완료", "tab4_trend.html#poll"),
      themeRow(),
      backupRow(),
      note("기록은 이 브라우저에만 저장돼요.")
    ]);
  }

  const heartButton = $('header button[aria-label="하트 알림"]');
  if (heartButton) heartButton.addEventListener("click", showFavorites);
  const avatar = $("header .w-8.h-8.rounded-full.bg-primary");
  clickable(avatar, "프로필", showProfile);
  const profileTab = $('nav [data-path="user-profile"]');
  if (profileTab) profileTab.addEventListener("click", e => { e.preventDefault(); showProfile(); });

  // ---- 캐릭터 상세 ----
  function section(heading, ...nodes) {
    const box = el("div", "flex flex-col gap-space-xs");
    box.append(el("h3", "font-label-lg text-label-lg text-primary", heading), ...nodes);
    return box;
  }

  function showCharacter(data, image) {
    const photo = el("img", "w-full max-h-56 object-contain rounded-lg bg-surface-container-low");
    photo.src = image;
    photo.alt = data.name;
    const story = el("p", "font-body-md text-body-md text-on-surface leading-relaxed whitespace-pre-line", data.story);
    const costumeText = el("p", "p-3 rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface");
    costumeText.setAttribute("aria-live", "polite");
    const chips = el("div", "flex flex-wrap gap-1.5");
    const buttons = data.costumes.map(costume => {
      const button = el("button", "px-3 py-1.5 rounded-full font-label-sm text-label-sm", costume.name);
      button.type = "button";
      button.addEventListener("click", () => {
        buttons.forEach(b => {
          b.classList.toggle("bg-primary", b === button);
          b.classList.toggle("text-on-primary", b === button);
          b.classList.toggle("bg-surface-container", b !== button);
          b.setAttribute("aria-pressed", b === button);
        });
        costumeText.textContent = costume.desc;
      });
      return button;
    });
    chips.append(...buttons);
    buttons[0].click();
    sheet(data.name, [
      photo,
      note(data.koreanTitle),
      el("p", "p-3 rounded bg-primary-fixed/40 font-body-md text-body-md text-on-primary-fixed text-center", "“" + data.quote + "”"),
      row("제작사", data.company),
      row("만든 사람", data.creator),
      section("📖 탄생 배경과 이야기", story),
      section("👕 코스튬", chips, costumeText),
      section("🤝 관계", note(data.relationship))
    ]);
  }

  // ---- 도감 ----
  const grid = $("#characterCardGrid");
  if (grid) {
    const original = $$(".character-card", grid);
    const sortSelect = $("#sortSelect");
    const title = card => $("h3", card).textContent.trim();
    const liked = card => isFilled($(".heart-toggle", card)) ? 1 : 0;
    const sortCards = () => {
      const next = original.slice();
      if (sortSelect.value === "name") next.sort((a, b) => title(a).localeCompare(title(b), "ko"));
      if (sortSelect.value === "likes") next.sort((a, b) => liked(b) - liked(a));
      grid.append(...next);
    };
    bindHearts("dex", ".character-card", ".heart-toggle", "h3", "text-outline-variant", false, sortCards);
    sortSelect.addEventListener("change", sortCards);
    sortCards();

    $("#dexTotal").textContent = original.length + "종";

    // 카드를 누르면 상세 화면 (내용은 data.js)
    original.forEach(card => {
      const data = typeof CHARACTER_DATA === "undefined" ? null : CHARACTER_DATA.find(c => c.name.startsWith(title(card)));
      if (!data) return;
      const open = () => showCharacter(data, $("img", card).src);
      card.style.cursor = "pointer";
      card.tabIndex = 0;
      card.setAttribute("aria-label", title(card) + " 상세 보기");
      card.addEventListener("click", e => { if (!e.target.closest("button")) open(); });
      card.addEventListener("keydown", e => {
        if (e.target === card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(); }
      });
    });

    const pollChip = $$("span").find(s => s.textContent.trim() === "인기 투표 진행중");
    if (pollChip) clickable(pollChip.parentElement, "인기 투표 보러 가기", () => { location.href = "tab4_trend.html#poll"; });
    [["전문가 칼럼", "tab4_trend.html"], ["굿즈 리포트", "tab4_trend.html#openrun"]].forEach(([label, url]) => {
      const span = $$("span").find(s => s.textContent.trim() === label);
      if (span) clickable(span.parentElement.parentElement, label + " 보기", () => { location.href = url; });
    });
  }

  // ---- 브랜드 ----
  bindHearts("brand", ".brand-card", ".brand-heart-btn", "h3", "text-on-surface-variant", false);

  // ---- 트렌드 ----
  const likeIcon = $("#likeIcon");
  if (likeIcon) {
    const likeButton = likeIcon.closest("button");
    if (read(LIKE_KEY, false)) window.handleLike(likeButton);
    likeButton.addEventListener("click", () => write(LIKE_KEY, likeIcon.textContent.trim() === "favorite"));

    const options = $$(".poll-btn");
    const voted = read(VOTE_KEY, null);
    if (voted !== null && options[voted]) window.castVote(options[voted]);
    options.forEach((button, i) => button.addEventListener("click", () => {
      if (read(VOTE_KEY, null) === null) write(VOTE_KEY, i);
    }));

    const targets = { "#poll": () => $("#pollOptions"), "#openrun": () => $$("main article")[3] };
    if (targets[location.hash]) {
      window.addEventListener("load", () => targets[location.hash]().scrollIntoView({ block: "center" }));
    }
  }

  // ---- 보물함 ----
  const treasureList = $("#treasureList");
  if (treasureList) {
    const wish = $("#wishCount");
    wish.textContent = Object.entries(favorites()).filter(([key, on]) => on && !key.startsWith("treasure:")).length;
    clickable(wish.parentElement.parentElement.parentElement, "위시리스트 보기", () => showFavorites(true));

    bindHearts("treasure", "#treasureList article", 'button[aria-label="즐겨찾기"]', "h2", "text-on-surface-variant", true);

    const sortButtons = $$("button").filter(b => ["최신순", "캐릭터별"].includes(b.textContent.trim()));
    let mode = "최신순";
    const dateOf = card => {
      const icon = $$(".material-symbols-outlined", card).find(i => i.textContent.trim() === "calendar_today");
      const found = icon && icon.parentElement.textContent.match(/\d{4}\.\d{2}\.\d{2}/);
      return found ? found[0] : "";
    };
    const characterOf = card => $(".flex-col.flex-1 span", card).textContent.trim();
    const sortTreasures = () => {
      const cards = $$("article", treasureList);
      cards.sort((a, b) => {
        const byDate = dateOf(b).localeCompare(dateOf(a));
        return mode === "캐릭터별" ? characterOf(a).localeCompare(characterOf(b), "ko") || byDate : byDate;
      });
      treasureList.append(...cards);
    };
    const on = ["bg-surface-container-lowest", "text-primary", "shadow-sm"];
    sortButtons.forEach(button => button.addEventListener("click", () => {
      mode = button.textContent.trim();
      sortButtons.forEach(b => {
        b.classList.remove(...on, "text-on-surface-variant");
        b.classList.add(...(b === button ? on : ["text-on-surface-variant"]));
      });
      sortTreasures();
    }));
    document.addEventListener("treasure:rendered", sortTreasures);
    sortTreasures();

    $$("article button", treasureList).filter(b => b.textContent.includes("추억 더보기")).forEach(button => {
      button.addEventListener("click", () => {
        const card = button.closest("article");
        const info = $(".flex-col.flex-1", card);
        const meta = $$(".flex-wrap > span", info).map(s => {
          const copy = s.cloneNode(true);
          $$(".material-symbols-outlined", copy).forEach(i => i.remove());
          return copy.textContent.trim();
        });
        const tags = $$(":scope > div:last-child > div > span", card).map(s => {
          const copy = s.cloneNode(true);
          $$(".material-symbols-outlined", copy).forEach(i => i.remove());
          return copy.textContent.trim();
        });
        const photo = el("img", "w-full max-h-64 object-contain rounded-lg bg-surface-container-low");
        photo.src = $("img", card).src;
        photo.alt = $("h2", card).textContent;
        sheet($("h2", card).textContent.trim(), [
          photo,
          row("캐릭터", characterOf(card)),
          row("데려온 날", meta[0] || ""),
          row("데려온 곳", meta[1] || ""),
          row("지금", tags.join(" · ")),
          note($("p", card).textContent.trim())
        ]);
      });
    });

    const albumTip = $$("span").find(s => s.textContent.trim() === "인형 외출(누이카츠) 사진 올리기");
    if (albumTip) clickable(albumTip.parentElement.parentElement, "인형 사진 올리기", () => $("#registerTreasureBtn").click());
  }
})();
