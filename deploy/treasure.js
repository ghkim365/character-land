// 보물함: 보물 등록 · 수정 · 삭제 · 백업 (브라우저 localStorage)
(function () {
  const KEY = "character_land_user_treasures"; // 이전 app.js와 같은 키 (예전 등록분 유지)
  const CHARACTERS = ["치이카와", "하치와레", "우사기", "모몬가", "시나모롤", "쿠로미", "포차코", "헬로키티", "잔망루피", "빤쮸토끼", "최고심", "기타"];
  const TYPES = ["마스코트 키링", "봉제인형", "쿠션", "피규어 · 블라인드박스", "스티커 · 문구", "기타 굿즈"];

  const list = document.getElementById("treasureList");
  const countTop = document.getElementById("treasureCount");
  const countList = document.getElementById("treasureListCount");
  const sampleCount = list.querySelectorAll("article").length;

  function load() {
    let raw = null;
    try {
      raw = localStorage.getItem(KEY);
      const data = JSON.parse(raw || "[]");
      if (Array.isArray(data)) return data;
    } catch (e) { /* 아래에서 원본 보관 */ }
    try { if (raw) localStorage.setItem(KEY + "_broken", raw); } catch (e) {}
    return [];
  }

  function save(next) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch (e) {
      alert("저장하지 못했어요. 저장 공간이 부족하면 사진 없이 등록하거나 이전 보물을 정리해 주세요.");
      return false;
    }
    items = next;
    return true;
  }

  let items = load();
  let photo = "";
  let photoJob = Promise.resolve();

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function icon(name, size) {
    return el("span", "material-symbols-outlined text-[" + size + "px]", name);
  }

  function priceText(price) {
    return typeof price === "number" ? price.toLocaleString("ko-KR") + "원" : "";
  }

  function cleanLink(value) {
    if (typeof value !== "string" || value.length > 500) return "";
    try {
      const url = new URL(value.trim());
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch (e) { return ""; }
  }

  function card(item) {
    const article = el("article", "rounded-lg bg-surface-container-lowest p-space-md shadow-[0_6px_20px_-2px_rgb(var(--c-shadow)/0.22)] flex flex-col gap-space-sm border-2 border-primary-fixed");
    article.dataset.userItem = item.id;

    const top = el("div", "flex gap-space-md items-start");
    const thumb = el("div", "relative w-24 h-24 rounded-lg bg-primary-fixed/20 shrink-0 overflow-hidden shadow-inner flex items-center justify-center text-3xl");
    if (typeof item.photo === "string" && item.photo.startsWith("data:image/")) {
      const img = el("img", "w-full h-full object-cover");
      img.src = item.photo;
      img.alt = item.name;
      thumb.appendChild(img);
    } else {
      thumb.textContent = "🧸";
    }

    const info = el("div", "flex flex-col flex-1 min-w-0 gap-1");
    info.appendChild(el("span", "px-2 py-0.5 rounded-full bg-primary-fixed/70 text-on-primary-fixed font-label-sm text-label-sm truncate w-fit max-w-full", item.char));
    info.appendChild(el("h2", "font-headline-sm text-headline-sm text-on-surface truncate", item.name));
    const meta = el("div", "flex flex-wrap items-center gap-y-0.5 gap-x-2 text-on-surface-variant font-body-sm text-body-sm");
    [["calendar_today", item.date], ["storefront", item.place], ["payments", priceText(item.price)], ["sell", item.type]].forEach(([name, value]) => {
      if (!value) return;
      const part = el("span", "flex items-center gap-1");
      part.append(icon(name, 14), document.createTextNode(value));
      meta.appendChild(part);
    });
    info.appendChild(meta);
    const shopLink = cleanLink(item.shopLink);
    if (shopLink) {
      const anchor = el("a", "flex items-center gap-1 min-h-[32px] max-w-full font-label-md text-label-md text-primary underline");
      anchor.href = shopLink;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.append(icon("link", 16), el("span", "truncate", "매장 링크 · " + new URL(shopLink).hostname));
      info.appendChild(anchor);
    }
    top.append(thumb, info);

    const bubble = el("div", "rounded bg-surface-container-low p-space-sm flex items-start gap-2");
    const memo = el("div", "flex flex-col min-w-0");
    memo.append(
      el("span", "font-label-sm text-label-sm text-primary", "캐릭터와의 만남 소감"),
      el("p", "font-body-sm text-body-sm text-on-surface leading-snug break-words whitespace-pre-line", item.memo || "소중한 나의 캐릭터 보물이에요!")
    );
    bubble.append(el("span", "text-base shrink-0", "💌"), memo);

    const bottom = el("div", "flex items-center justify-between pt-1");
    bottom.appendChild(el("span", "px-2.5 py-1 rounded-full bg-secondary-fixed/70 text-on-secondary-fixed-variant font-label-sm text-label-sm", "내가 등록한 보물"));
    const remove = el("button", "font-label-sm text-label-sm text-on-surface-variant flex items-center gap-0.5 min-h-[44px] px-3");
    remove.type = "button";
    remove.append(icon("delete", 14), document.createTextNode("삭제"));
    remove.addEventListener("click", () => {
      if (!confirm("'" + item.name + "' 보물을 삭제할까요?")) return;
      if (save(items.filter(x => x.id !== item.id))) render();
    });
    const edit = el("button", "font-label-sm text-label-sm text-primary flex items-center gap-0.5 min-h-[44px] px-3");
    edit.type = "button";
    edit.append(icon("edit", 16), document.createTextNode("수정"));
    edit.addEventListener("click", () => open(item));
    const actions = el("div", "flex items-center");
    actions.append(edit, remove);
    bottom.appendChild(actions);

    const social = el("div", "grid grid-cols-2 gap-2 border-t border-surface-container-high pt-space-sm");
    const socialButton = (name, text, action) => {
      const button = el("button", "min-h-[44px] rounded-full bg-surface-container-low text-on-surface font-label-md text-label-md flex items-center justify-center gap-1.5");
      button.type = "button";
      button.append(icon(name, 18), document.createTextNode(text));
      button.addEventListener("click", action);
      return button;
    };
    const count = comments(item).length;
    social.append(
      socialButton("ios_share", "공유", () => window.CharacterShare.open(item)),
      socialButton("chat_bubble", count ? "댓글 " + count : "댓글", () => openComments(item.id))
    );

    article.append(top, bubble, bottom, social);
    return article;
  }

  // ---- 댓글 (이 기기에 저장) ----
  const NICKNAME_KEY = "character_land_nickname";

  function cleanComments(list) {
    if (!Array.isArray(list)) return [];
    return list.filter(c => c && typeof c.text === "string" && c.text.trim()).slice(0, 200).map((c, i) => ({
      id: /^[\w-]{1,60}$/.test(c.id) ? c.id : "c_" + i,
      name: typeof c.name === "string" ? c.name.slice(0, 20) : "",
      text: c.text.slice(0, 200),
      at: typeof c.at === "string" ? c.at.slice(0, 10) : ""
    }));
  }

  function comments(item) {
    return cleanComments(item.comments);
  }

  function openComments(itemId) {
    const find = () => items.find(x => x.id === itemId);
    if (!find()) return;
    const box = el("dialog", "w-[calc(100%-2rem)] max-w-md max-h-[85vh] overflow-y-auto rounded-lg bg-surface-container-lowest text-on-surface p-space-lg shadow-2xl backdrop:bg-black/40");
    box.setAttribute("aria-label", "댓글");
    const body = el("div", "flex flex-col gap-space-sm");
    const head = el("div", "flex items-center justify-between gap-space-sm");
    const close = el("button", "w-11 h-11 shrink-0 rounded-full bg-surface-container flex items-center justify-center");
    close.type = "button";
    close.setAttribute("aria-label", "닫기");
    close.appendChild(icon("close", 20));
    close.addEventListener("click", () => box.close());
    head.append(el("h2", "font-headline-sm text-headline-sm min-w-0 truncate", "💬 " + find().name), close);

    const rows = el("div", "flex flex-col gap-2");
    const entry = el("form", "flex flex-col gap-2");
    entry.innerHTML = `
      <input name="nickname" maxlength="20" placeholder="이름 (예: 나, 지민)" aria-label="이름" class="${field}">
      <textarea name="text" required rows="2" maxlength="200" placeholder="공감 한마디를 남겨 보세요" aria-label="댓글" class="${field}"></textarea>
      <button type="submit" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-lg text-label-lg">댓글 남기기</button>`;
    try { entry.elements.nickname.value = localStorage.getItem(NICKNAME_KEY) || ""; } catch (e) {}

    function store(list) {
      return save(items.map(x => x.id === itemId ? Object.assign({}, x, { comments: list, updatedAt: Date.now() }) : x));
    }

    function draw() {
      const list = comments(find());
      rows.replaceChildren(...list.map(comment => {
        const line = el("div", "flex items-start gap-2 rounded bg-surface-container-low p-space-sm");
        const content = el("div", "flex flex-col flex-1 min-w-0");
        content.append(
          el("span", "font-label-sm text-label-sm text-primary", [comment.name || "익명", comment.at].filter(Boolean).join(" · ")),
          el("p", "font-body-md text-body-md break-words whitespace-pre-line", comment.text)
        );
        const remove = el("button", "w-11 h-11 shrink-0 flex items-center justify-center text-on-surface-variant");
        remove.type = "button";
        remove.setAttribute("aria-label", "댓글 삭제");
        remove.appendChild(icon("delete", 18));
        remove.addEventListener("click", () => {
          if (!confirm("이 댓글을 삭제할까요?")) return;
          if (store(comments(find()).filter(c => c.id !== comment.id))) { draw(); render(); }
        });
        line.append(content, remove);
        return line;
      }));
      if (!list.length) rows.appendChild(el("p", "font-body-sm text-body-sm text-on-surface-variant text-center py-space-md", "아직 댓글이 없어요."));
    }

    entry.addEventListener("submit", e => {
      e.preventDefault();
      const text = entry.elements.text.value.trim();
      if (!text) { entry.elements.text.value = ""; entry.reportValidity(); return; }
      const nickname = entry.elements.nickname.value.trim();
      const comment = { id: "c_" + Date.now(), name: nickname, text: text, at: today().replace(/-/g, ".") };
      if (!store(comments(find()).concat(comment))) return;
      try { localStorage.setItem(NICKNAME_KEY, nickname); } catch (err) {}
      entry.elements.text.value = "";
      draw();
      render();
    });

    body.append(head, rows, entry, el("p", "font-body-sm text-body-sm text-on-surface-variant", "댓글은 이 기기에만 저장돼요. 친구의 휴대폰에는 보이지 않아요."));
    box.appendChild(body);
    box.addEventListener("close", () => box.remove());
    document.body.appendChild(box);
    draw();
    box.showModal();
  }

  function render() {
    list.querySelectorAll("[data-user-item]").forEach(n => n.remove());
    list.prepend(...items.map(card));
    const total = sampleCount + items.length;
    countTop.textContent = total;
    countList.textContent = total + "개";
    document.dispatchEvent(new Event("treasure:rendered"));
  }

  // ---- 등록 창 ----
  const field = "w-full min-w-0 rounded border-0 bg-surface-container-low px-3 py-2.5 text-[16px] text-on-surface";
  const label = "flex flex-col gap-1 font-label-md text-label-md text-on-surface-variant";
  const options = values => values.map(v => "<option>" + v + "</option>").join("");

  const dialog = el("dialog", "w-[calc(100%-2rem)] max-w-md max-h-[85vh] overflow-y-auto rounded-lg bg-surface-container-lowest p-space-lg shadow-2xl backdrop:bg-black/40");
  dialog.setAttribute("aria-labelledby", "treasureFormTitle");
  dialog.innerHTML = `
    <form class="flex flex-col gap-space-md">
      <div class="flex items-center justify-between">
        <h2 id="treasureFormTitle" class="font-headline-sm text-headline-sm text-on-surface">🎒 새 보물 등록</h2>
        <button type="button" data-close aria-label="닫기" class="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center"><span class="material-symbols-outlined text-[18px]">close</span></button>
      </div>
      <label class="${label}">보물 이름 *<input name="name" required maxlength="40" placeholder="예: 치이카와 초밥 마스코트 키링" class="${field}"></label>
      <label class="${label}">캐릭터<select name="char" class="${field}">${options(CHARACTERS)}</select></label>
      <label class="${label}">종류<select name="type" class="${field}">${options(TYPES)}</select></label>
      <div class="flex flex-col gap-2">
        <span class="font-label-md text-label-md text-on-surface-variant">내 캐릭터 사진</span>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" data-pick="camera" class="h-12 rounded-full bg-primary-fixed text-on-primary-fixed font-label-lg text-label-lg flex items-center justify-center gap-1.5"><span class="material-symbols-outlined text-[20px]">photo_camera</span>사진 찍기</button>
          <button type="button" data-pick="album" class="h-12 rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg flex items-center justify-center gap-1.5"><span class="material-symbols-outlined text-[20px]">image</span>앨범에서</button>
        </div>
        <input type="file" name="camera" accept="image/*" capture="environment" hidden>
        <input type="file" name="album" accept="image/*" hidden>
        <img data-preview hidden alt="사진 미리보기" class="w-full max-h-56 rounded object-contain bg-surface-container-low">
        <button type="button" data-remove-photo hidden class="self-end min-h-[44px] px-3 font-label-md text-label-md text-on-surface-variant">사진 빼기</button>
      </div>
      <label class="${label}">구매한 날짜<input type="date" name="date" class="${field} h-12 appearance-none"></label>
      <label class="${label}">구매 가격 (원)<input name="price" inputmode="numeric" maxlength="12" placeholder="예: 18,000" class="${field}"></label>
      <div class="flex flex-col gap-2">
        <label class="${label}">구매한 상점<input name="place" maxlength="30" placeholder="예: 홍대 팝업스토어" class="${field}"></label>
        <div data-recent-places class="flex flex-wrap gap-2"></div>
        <p class="font-body-sm text-body-sm text-on-surface-variant">📷 아이폰: 입력칸을 길게 눌러 '텍스트 스캔'(자동 완성 안에 있을 수 있어요)을 고르면 간판·영수증 글자를 카메라로 넣을 수 있어요.</p>
        <button type="button" data-qr class="h-12 rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg flex items-center justify-center gap-1.5"><span class="material-symbols-outlined text-[20px]">qr_code_scanner</span>매장 QR 사진 읽기</button>
        <input type="file" name="qr" accept="image/*" hidden>
        <p data-qr-status aria-live="polite" class="font-body-sm text-body-sm text-on-surface-variant break-all"></p>
        <div data-qr-result hidden class="flex items-start gap-2 rounded bg-surface-container-low p-space-sm">
          <div class="flex flex-col flex-1 min-w-0">
            <span class="font-label-sm text-label-sm text-primary">저장할 매장 링크</span>
            <span data-qr-link class="font-body-sm text-body-sm break-all"></span>
          </div>
          <button type="button" data-qr-remove class="shrink-0 min-h-[44px] px-2 font-label-md text-label-md text-on-surface-variant">링크 빼기</button>
        </div>
      </div>
      <label class="${label}">캐릭터와의 만남 소감<textarea name="memo" rows="4" maxlength="500" placeholder="예: 두 시간 줄 서서 드디어 만난 친구!" class="${field}"></textarea></label>
      <button type="submit" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-lg text-label-lg">보물함에 넣기</button>
    </form>`;
  document.body.appendChild(dialog);

  const form = dialog.querySelector("form");
  const preview = dialog.querySelector("[data-preview]");

  function today() {
    const d = new Date();
    return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  const removePhoto = dialog.querySelector("[data-remove-photo]");
  const heading = dialog.querySelector("#treasureFormTitle");
  const submitButton = form.querySelector('button[type="submit"]');
  let editing = null; // 수정 중인 보물 (새로 등록할 때는 null)

  function showPhoto(data) {
    photo = data;
    preview.hidden = !data;
    removePhoto.hidden = !data;
    if (data) preview.src = data;
  }

  // ---- 매장 QR ----
  const qrStatus = dialog.querySelector("[data-qr-status]");
  let shopLink = "";
  let qrJob = Promise.resolve();
  let qrTurn = 0;

  function showLink(link) {
    shopLink = link;
    dialog.querySelector("[data-qr-result]").hidden = !link;
    dialog.querySelector("[data-qr-link]").textContent = link;
  }

  // 사진 크기에 따라 읽히는 정도가 달라 몇 가지 크기로 시도한다
  function readQr(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const longest = Math.max(img.width, img.height);
        for (const size of [1000, 1600, 600]) {
          const scale = Math.min(1, size / longest);
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          ctx.fillStyle = "#fff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const found = window.jsQR(pixels.data, canvas.width, canvas.height, { inversionAttempts: "attemptBoth" });
          if (found && found.data) return resolve(found.data.trim());
        }
        resolve("");
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("image")); };
      img.src = url;
    });
  }

  dialog.querySelector("[data-qr]").addEventListener("click", () => form.elements.qr.click());
  dialog.querySelector("[data-qr-remove]").addEventListener("click", () => {
    showLink("");
    qrStatus.textContent = "";
  });
  form.elements.qr.addEventListener("change", () => {
    const file = form.elements.qr.files[0];
    if (!file) return;
    form.elements.qr.value = "";
    const mine = ++qrTurn;
    qrStatus.textContent = "QR을 읽는 중이에요…";
    qrJob = readQr(file).then(text => {
      if (mine !== qrTurn) return;
      if (!text) {
        qrStatus.textContent = "QR을 찾지 못했어요. QR이 크고 선명하게 나오도록 다시 찍어 주세요.";
        return;
      }
      const link = cleanLink(text);
      if (link) {
        showLink(link);
        qrStatus.textContent = "링크를 읽었어요. 상점 이름은 위 칸에 적어 주세요.";
      } else if (!form.elements.place.value.trim()) {
        form.elements.place.value = text.split("\n")[0].slice(0, 30);
        qrStatus.textContent = "QR의 글자를 상점 칸에 넣었어요. 맞는지 확인해 주세요.";
      } else {
        qrStatus.textContent = "QR 내용: " + text.slice(0, 200);
      }
    }).catch(() => {
      if (mine === qrTurn) qrStatus.textContent = "사진을 읽지 못했어요.";
    });
  });

  function resetForm() {
    form.reset();
    qrTurn++;
    qrJob = Promise.resolve();
    qrStatus.textContent = "";
    showLink("");
    photoJob = Promise.resolve();
    showPhoto("");
  }

  // 목록에 없는 예전 값도 그대로 고를 수 있게 한다
  function fillSelect(select, values, value) {
    const all = value && !values.includes(value) ? values.concat(value) : values;
    select.replaceChildren(...all.map(v => new Option(v, v)));
    select.value = value || values[0];
  }

  function toInputDate(text) {
    const m = String(text || "").match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/);
    return m ? m[1] + "-" + m[2].padStart(2, "0") + "-" + m[3].padStart(2, "0") : "";
  }

  // 전에 적은 상점은 한 번 눌러 다시 넣는다 (최근 등록 순 5곳)
  function fillRecentPlaces() {
    const places = Array.from(new Set(items.map(x => String((x && x.place) || "").trim()).filter(Boolean))).slice(0, 5);
    dialog.querySelector("[data-recent-places]").replaceChildren(...places.map(place => {
      const button = el("button", "min-h-[44px] max-w-full px-4 rounded-full bg-surface-container text-on-surface font-label-md text-label-md truncate", place);
      button.type = "button";
      button.addEventListener("click", () => { form.elements.place.value = place.slice(0, 30); });
      return button;
    }));
  }

  function open(item) {
    if (dialog.open) return;
    fillRecentPlaces();
    editing = item && item.id ? item : null;
    resetForm();
    fillSelect(form.elements.char, CHARACTERS, editing && editing.char);
    fillSelect(form.elements.type, TYPES, editing && editing.type);
    heading.textContent = editing ? "✏️ 보물 기록 수정" : "🎒 새 보물 등록";
    submitButton.textContent = editing ? "수정한 내용 저장" : "보물함에 넣기";
    if (editing) {
      form.elements.name.value = editing.name || "";
      form.elements.date.value = toInputDate(editing.date);
      form.elements.price.value = typeof editing.price === "number" ? editing.price.toLocaleString("ko-KR") : "";
      form.elements.place.value = editing.place || "";
      form.elements.memo.value = editing.memo || "";
      showPhoto(editing.photo || "");
      showLink(cleanLink(editing.shopLink));
    } else {
      form.elements.date.value = today();
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  removePhoto.addEventListener("click", () => {
    photoJob = Promise.resolve();
    showPhoto("");
  });

  // 사진은 긴 변 480px JPEG로 줄여서 저장 (localStorage 용량 절약)
  function shrink(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 480 / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(); };
      img.src = url;
    });
  }

  ["camera", "album"].forEach(kind => {
    const input = form.elements[kind];
    dialog.querySelector('[data-pick="' + kind + '"]').addEventListener("click", () => input.click());
    input.addEventListener("change", () => {
      const file = input.files[0];
      if (!file) return; // 고르다 취소하면 앞에서 고른 사진 유지
      photoJob = shrink(file).then(showPhoto).catch(() => {
        alert("이 사진 형식은 읽을 수 없어요. JPG나 PNG 사진을 골라 주세요.");
      });
      input.value = "";
    });
  });

  // 가격은 숫자만 받고 쉼표를 붙여 보여 준다
  form.elements.price.addEventListener("input", () => {
    const digits = form.elements.price.value.replace(/\D/g, "").slice(0, 9);
    form.elements.price.value = digits ? Number(digits).toLocaleString("ko-KR") : "";
  });

  let saving = false;
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (saving) return;
    const name = form.elements.name.value.trim();
    if (!name) { form.elements.name.value = ""; form.reportValidity(); return; }
    saving = true;
    const target = editing;
    await photoJob;
    await qrJob;
    const item = {
      id: target ? target.id : "item_" + Date.now(),
      updatedAt: Date.now(),
      name: name,
      char: form.elements.char.value,
      type: form.elements.type.value,
      date: form.elements.date.value.replace(/-/g, "."),
      place: form.elements.place.value.trim(),
      price: form.elements.price.value ? Number(form.elements.price.value.replace(/\D/g, "")) : "",
      memo: form.elements.memo.value.trim(),
      photo: photo,
      shopLink: shopLink,
      comments: target ? comments(items.find(x => x.id === target.id) || target) : []
    };
    if (save(target ? items.map(x => x.id === target.id ? item : x) : [item, ...items])) {
      render();
      dialog.close();
      list.querySelector('[data-user-item="' + item.id + '"]').scrollIntoView({ behavior: "smooth", block: "center" });
    }
    saving = false;
  });

  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  // 창 바깥(어두운 배경)을 누르면 닫기
  dialog.addEventListener("mousedown", e => {
    const r = dialog.getBoundingClientRect();
    const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (e.target === dialog && outside) dialog.close();
  });

  document.getElementById("registerTreasureBtn").addEventListener("click", () => open());
  document.querySelector('[data-path="register-treasure"]').addEventListener("click", e => {
    e.preventDefault();
    open();
  });

  // ---- 백업 ----
  const BACKUP_DATE_KEY = "character_land_last_backup";
  const OTHER_KEYS = {
    favorites: "character_land_favorites",
    theme: "character_land_theme",
    reportLike: "character_land_report_like",
    pollVote: "character_land_poll_vote"
  };

  function readJson(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
  }

  const backup = el("section", "rounded-lg bg-surface-container-lowest p-space-lg shadow-sm flex flex-col gap-space-sm");
  backup.id = "backupSection";
  const lastBackup = el("p", "font-body-sm text-body-sm text-on-surface-variant");

  function showLastBackup() {
    let date = "";
    try { date = localStorage.getItem(BACKUP_DATE_KEY) || ""; } catch (e) {}
    lastBackup.textContent = date ? "마지막으로 백업 파일을 만든 날: " + date : "아직 백업한 적이 없어요.";
  }

  function exportBackup() {
    let theme = null;
    try { theme = localStorage.getItem(OTHER_KEYS.theme); } catch (e) {}
    const data = {
      app: "character_land",
      version: 1,
      exportedAt: new Date().toISOString(),
      treasures: load(),
      favorites: readJson(OTHER_KEYS.favorites) || {},
      theme: theme,
      reportLike: readJson(OTHER_KEYS.reportLike),
      pollVote: readJson(OTHER_KEYS.pollVote)
    };
    const name = "character_land_backup_" + today().replace(/-/g, "") + ".json";
    const file = new File([JSON.stringify(data)], name, { type: "application/json" });
    const done = () => {
      try { localStorage.setItem(BACKUP_DATE_KEY, today().replace(/-/g, ".")); } catch (e) {}
      showLastBackup();
    };
    const download = () => {
      const url = URL.createObjectURL(file);
      const link = el("a");
      link.href = url;
      link.download = name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      done();
    };
    // 휴대폰은 공유 창에서 '파일에 저장'이나 메신저로 보낼 수 있다
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file] }).then(done).catch(e => { if (e.name !== "AbortError") download(); });
    } else {
      download();
    }
  }

  // 파일에서 읽은 값은 그대로 믿지 않고 형식에 맞는 것만 받는다
  function clean(raw, index) {
    if (!raw || typeof raw !== "object") return null;
    const text = (v, max) => typeof v === "string" ? v.slice(0, max) : "";
    const name = text(raw.name, 40).trim();
    if (!name) return null;
    return {
      id: /^[\w-]{1,60}$/.test(raw.id) ? raw.id : "item_" + Date.now() + "_" + index,
      updatedAt: Number.isFinite(raw.updatedAt) ? raw.updatedAt : 0,
      name: name,
      char: text(raw.char, 30),
      type: text(raw.type, 30),
      date: text(raw.date, 20),
      place: text(raw.place, 30),
      price: Number.isFinite(raw.price) && raw.price >= 0 ? Math.round(raw.price) : "",
      memo: text(raw.memo, 500),
      comments: cleanComments(raw.comments),
      shopLink: cleanLink(raw.shopLink),
      photo: /^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(raw.photo) ? raw.photo : ""
    };
  }

  async function importBackup(file) {
    let data = null;
    try { data = JSON.parse(await file.text()); } catch (e) {}
    if (!data || data.app !== "character_land" || !Array.isArray(data.treasures)) {
      alert("캐릭터 랜드 백업 파일이 아니에요.");
      return;
    }
    const merged = new Map(load().map(x => [x.id, x]));
    let added = 0;
    let updated = 0;
    data.treasures.map(clean).filter(Boolean).forEach(item => {
      const old = merged.get(item.id);
      if (!old) {
        added++;
        merged.set(item.id, item);
        return;
      }
      const newer = item.updatedAt > (old.updatedAt || 0);
      const base = newer ? item : old;
      const all = new Map(comments(newer ? old : item).concat(comments(base)).map(c => [c.id, c]));
      if (!newer && all.size === comments(old).length) return;
      updated++;
      merged.set(item.id, Object.assign({}, base, { comments: Array.from(all.values()) }));
    });
    if (!confirm("새 보물 " + added + "개를 추가하고 " + updated + "개를 더 최신 내용으로 바꿉니다.\n지금 있는 기록은 지워지지 않아요. 가져올까요?")) return;
    if (!save(Array.from(merged.values()))) return;
    try {
      // 찜 · 테마 · 투표는 이 기기에 없는 것만 채운다
      if (data.favorites && typeof data.favorites === "object") {
        localStorage.setItem(OTHER_KEYS.favorites, JSON.stringify(Object.assign({}, data.favorites, readJson(OTHER_KEYS.favorites))));
      }
      if (typeof data.theme === "string" && !localStorage.getItem(OTHER_KEYS.theme)) localStorage.setItem(OTHER_KEYS.theme, data.theme);
      ["reportLike", "pollVote"].forEach(k => {
        if (data[k] !== null && data[k] !== undefined && localStorage.getItem(OTHER_KEYS[k]) === null) {
          localStorage.setItem(OTHER_KEYS[k], JSON.stringify(data[k]));
        }
      });
    } catch (e) {}
    alert("가져왔어요.");
    location.reload();
  }

  const picker = el("input");
  picker.type = "file";
  picker.accept = ".json,application/json";
  picker.hidden = true;
  picker.addEventListener("change", () => {
    const file = picker.files[0];
    picker.value = "";
    if (file) importBackup(file);
  });

  function backupButton(className, name, text, action) {
    const button = el("button", "h-12 rounded-full font-label-lg text-label-lg flex items-center justify-center gap-1.5 " + className);
    button.type = "button";
    button.append(icon(name, 20), document.createTextNode(text));
    button.addEventListener("click", action);
    return button;
  }

  const backupButtons = el("div", "grid grid-cols-2 gap-2");
  backupButtons.append(
    backupButton("bg-primary text-on-primary", "download", "백업 저장", exportBackup),
    backupButton("bg-surface-container text-on-surface", "upload", "가져오기", () => picker.click())
  );
  backup.append(
    el("h2", "font-headline-sm text-headline-sm text-on-surface", "💾 기록 백업"),
    el("p", "font-body-sm text-body-sm text-on-surface-variant", "내 보물 기록은 이 기기에만 저장돼요. 가끔 백업 파일을 만들어 두면 폰을 바꿔도 되살릴 수 있어요."),
    backupButtons, lastBackup, picker
  );
  list.after(backup);
  showLastBackup();

  render();

  if (location.hash === "#backup") window.addEventListener("load", () => backup.scrollIntoView({ block: "center" }));
  window.addEventListener("hashchange", () => { if (location.hash === "#backup") backup.scrollIntoView({ block: "center" }); });

  // 다른 화면의 [+ 보물 등록]에서 넘어온 경우
  if (location.hash === "#register") {
    history.replaceState(null, "", location.pathname + location.search);
    open();
  }
})();
