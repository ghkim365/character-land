// 캐릭터 랜드 공유 카드: 내 보물을 이미지로 만들어 카카오톡 · 인스타그램 · 페이스북 등으로 보낸다
(function () {
  const W = 1080;
  const H = 1350; // 인스타그램 세로 비율 4:5
  const FONT = '-apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 지금 고른 테마의 색을 카드에도 쓴다
  function color(token) {
    const v = getComputedStyle(document.documentElement).getPropertyValue("--c-" + token).trim();
    return "rgb(" + v.split(/\s+/).join(",") + ")";
  }

  // 한글은 띄어쓰기 없이도 이어지므로 글자 단위로 줄을 나눈다
  function wrap(ctx, text, width, maxLines) {
    const lines = [];
    let line = "";
    for (const ch of Array.from(text)) {
      if (ch === "\n" || ctx.measureText(line + ch).width > width) {
        lines.push(line);
        line = ch === "\n" || ch === " " ? "" : ch;
      } else {
        line += ch;
      }
    }
    if (line) lines.push(line);
    if (lines.length > maxLines) {
      lines.length = maxLines;
      let last = lines[maxLines - 1];
      while (last && ctx.measureText(last + "…").width > width) last = last.slice(0, -1);
      lines[maxLines - 1] = last + "…";
    }
    return lines;
  }

  function loadImage(src) {
    return new Promise(resolve => {
      if (!src) return resolve(null);
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function box(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  async function draw(item, withPurchase) {
    const photo = await loadImage(item.photo);
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    ctx.textBaseline = "top";

    ctx.fillStyle = color("primary-fixed");
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = color("surface-container-lowest");
    box(ctx, 40, 40, W - 80, H - 80, 56);
    ctx.fill();

    ctx.fillStyle = color("primary");
    ctx.font = "700 40px " + FONT;
    ctx.fillText("✨ 나의 캐릭터 보물", 90, 90);

    // 사진 (잘리지 않게 칸 안에 맞춤)
    const px = 90, py = 165, pw = 900, ph = 700;
    ctx.save();
    box(ctx, px, py, pw, ph, 40);
    ctx.clip();
    ctx.fillStyle = color("surface-container");
    ctx.fillRect(px, py, pw, ph);
    if (photo) {
      const scale = Math.min(pw / photo.width, ph / photo.height);
      const w = photo.width * scale, h = photo.height * scale;
      ctx.drawImage(photo, px + (pw - w) / 2, py + (ph - h) / 2, w, h);
    } else {
      ctx.font = "240px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText("🧸", W / 2, py + 220);
      ctx.textAlign = "left";
    }
    ctx.restore();

    let y = 895;
    ctx.fillStyle = color("on-surface");
    ctx.font = "800 58px " + FONT;
    wrap(ctx, item.name, 900, 1).forEach(line => { ctx.fillText(line, 90, y); });
    y += 78;

    ctx.fillStyle = color("on-surface-variant");
    ctx.font = "500 32px " + FONT;
    const info = [item.char, item.date].filter(Boolean).join("  ·  ");
    wrap(ctx, info, 900, 1).forEach(line => { ctx.fillText(line, 90, y); });
    y += 50;

    if (withPurchase) {
      const price = typeof item.price === "number" ? item.price.toLocaleString("ko-KR") + "원" : "";
      const purchase = [item.place, price].filter(Boolean).join("  ·  ");
      if (purchase) {
        wrap(ctx, purchase, 900, 1).forEach(line => { ctx.fillText(line, 90, y); });
        y += 50;
      }
    }

    if (item.memo) {
      y += 14;
      ctx.fillStyle = color("on-surface");
      ctx.font = "500 36px " + FONT;
      wrap(ctx, item.memo, 900, Math.max(1, Math.floor((1215 - y) / 52))).forEach(line => {
        ctx.fillText(line, 90, y);
        y += 52;
      });
    }

    ctx.fillStyle = color("primary");
    ctx.font = "700 30px " + FONT;
    ctx.textAlign = "right";
    ctx.fillText("캐릭터 랜드", W - 90, 1230);

    return new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error("toBlob")), "image/jpeg", 0.92));
  }

  function caption(item) {
    const tag = text => "#" + text.replace(/\(.*?\)/g, "").replace(/[^0-9A-Za-z가-힣_]/g, "");
    const tags = ["#캐릭터랜드", item.char && item.char !== "기타" ? tag(item.char) : ""].filter(t => t.length > 1);
    return [item.name, item.memo, tags.join(" ")].filter(Boolean).join("\n");
  }

  function open(item) {
    const dialog = el("dialog", "w-[calc(100%-2rem)] max-w-sm max-h-[90vh] overflow-y-auto rounded-lg bg-surface-container-lowest text-on-surface p-space-lg shadow-2xl backdrop:bg-black/40");
    dialog.setAttribute("aria-label", "보물 공유하기");

    const head = el("div", "flex items-center justify-between mb-space-sm");
    const close = el("button", "w-11 h-11 rounded-full bg-surface-container flex items-center justify-center");
    close.type = "button";
    close.setAttribute("aria-label", "닫기");
    close.appendChild(el("span", "material-symbols-outlined text-[20px]", "close"));
    close.addEventListener("click", () => dialog.close());
    head.append(el("h2", "font-headline-sm text-headline-sm", "📤 보물 공유하기"), close);

    const preview = el("img", "w-full rounded bg-surface-container aspect-[4/5]");
    preview.alt = item.name + " 공유 카드 미리보기";

    const option = el("label", "flex items-center gap-2 min-h-[44px] font-body-md text-body-md");
    const check = el("input", "w-5 h-5");
    check.type = "checkbox";
    option.append(check, document.createTextNode("구매 가격·상점도 보이기"));

    function action(className, icon, text, run) {
      const button = el("button", "w-full h-12 rounded-full font-label-lg text-label-lg flex items-center justify-center gap-1.5 disabled:opacity-50 " + className);
      button.type = "button";
      button.append(el("span", "material-symbols-outlined text-[20px]", icon), el("span", "", text));
      button.addEventListener("click", run);
      return button;
    }

    const status = el("p", "font-body-sm text-body-sm text-primary text-center min-h-[17px]");
    status.setAttribute("aria-live", "polite");

    let file = null;
    let url = "";
    let turn = 0;

    function canShare() {
      return Boolean(file && navigator.canShare && navigator.canShare({ files: [file] }));
    }

    // 아이폰은 누른 즉시 공유 창을 열어야 하므로 카드를 미리 만들어 둔다
    const send = action("bg-primary text-on-primary", "ios_share", "카톡·인스타·페북으로 보내기", () => {
      navigator.share({ files: [file] }).catch(e => {
        if (e.name !== "AbortError") status.textContent = "공유 창을 열지 못했어요. 이미지를 저장해서 올려 주세요.";
      });
    });
    const save = action("bg-surface-container text-on-surface", "download", "이미지 저장", () => {
      const link = el("a");
      link.href = url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      status.textContent = "이미지를 저장했어요. 원하는 앱에서 올려 주세요.";
    });
    const copy = action("bg-surface-container text-on-surface", "content_copy", "소개 글 복사", () => {
      const done = () => { status.textContent = "복사했어요. 게시글에 붙여 넣으세요."; };
      const fail = () => { status.textContent = "복사하지 못했어요."; };
      if (navigator.clipboard) navigator.clipboard.writeText(caption(item)).then(done, fail);
      else fail();
    });

    const help = el("p", "font-body-sm text-body-sm text-on-surface-variant");

    async function refresh() {
      const mine = ++turn;
      file = null;
      send.disabled = save.disabled = true;
      try {
        const blob = await draw(item, check.checked);
        if (mine !== turn) return;
        file = new File([blob], "character_land_card.jpg", { type: "image/jpeg" });
        if (url) URL.revokeObjectURL(url);
        url = URL.createObjectURL(blob);
        preview.src = url;
        send.disabled = save.disabled = false;
        send.hidden = !canShare();
        help.textContent = canShare()
          ? "보내기를 누른 뒤 공유 창에서 앱을 고르세요. 인스타그램·페이스북에 글도 넣으려면 먼저 '소개 글 복사'를 눌러 두세요."
          : "이 브라우저에서는 바로 보내기를 쓸 수 없어요. 이미지를 저장한 뒤 카톡·인스타그램·페이스북에 올려 주세요.";
      } catch (e) {
        status.textContent = "공유 카드를 만들지 못했어요.";
      }
    }
    check.addEventListener("change", refresh);

    const body = el("div", "flex flex-col gap-space-sm");
    body.append(preview, option, send, save, copy, status, help);
    dialog.append(head, body);
    dialog.addEventListener("close", () => {
      turn++;
      if (url) URL.revokeObjectURL(url);
      dialog.remove();
    });
    document.body.appendChild(dialog);
    dialog.showModal();
    refresh();
  }

  window.CharacterShare = { open, draw, caption };
})();
