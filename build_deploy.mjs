// 웹에 올릴 공개용 폴더(deploy/)를 만든다.  실행: node build_deploy.mjs
// - 필요한 파일만 골라 담는다 (plan, docx, 백업 폴더, 뉴스 캡처는 담지 않는다)
// - 캐릭터를 그린 이미지는 담지 않고, 소재만 나타내는 자체 그림(SVG)으로 바꾼다
// - 방송사 이름이 들어간 문구를 바꾸고, 비공식 안내문을 넣는다
// 원본 화면은 고치지 않는다.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, "deploy");
const MARK = "build_info.txt";
const PAGES = ["index.html", "tab1_brands.html", "tab2_treasure.html", "tab3_dex.html", "tab4_trend.html"];
const FILES = ["common.js", "data.js", "treasure.js", "share.js", "theme.js", "pwa.js", "manifest.json", "service-worker.js", "responsive.css"];
const FOLDERS = ["assets/vendor", "assets/icons"];

// 이름: [배경 위쪽 색, 배경 아래쪽 색, 소재 그림]  — 캐릭터의 얼굴이나 몸은 그리지 않는다
const ART = {
  dex_01: ["#ffe3ea", "#ffc2d1", "✨"], dex_02: ["#fdeef0", "#f9d3da", "🌿"], dex_03: ["#dff1ff", "#b5ddfa", "🎸"],
  dex_04_crop: ["#fff6c9", "#ffe27a", "⚡"], dex_05: ["#ffe6cc", "#fdbf85", "🌰"], dex_06_crop: ["#e8f2ff", "#c3d9fb", "☁️"],
  dex_07: ["#ece0fb", "#c9b2ee", "🎀"], dex_08: ["#ffe4ec", "#ffbcd0", "🌸"], dex_09: ["#dcf5ee", "#b3e6d9", "💧"],
  brand_01: ["#ffe4ec", "#ffc9d8", "☁️"], brand_02: ["#efe6fa", "#d3c1f0", "👜"], brand_03: ["#fdebd8", "#f8d2ac", "💰"],
  brand_04: ["#f3efe2", "#e2d9bd", "🌿"], brand_05: ["#fff0d6", "#fbd592", "🍜"], brand_06: ["#fff6cc", "#fde38a", "💡"],
  brand_07: ["#f4e9df", "#e0c9b2", "🍬"], brand_08: ["#dfe4f2", "#b4bedd", "🤖"], brand_09: ["#e2f3fb", "#bfe2f4", "🎁"],
  brand_10: ["#ffe2e8", "#fbbcc8", "💼"], brand_11: ["#e6f6df", "#c6e8b6", "🍀"], brand_12: ["#f6ecdc", "#e8d3ac", "🎧"],
  treasure_01: ["#ffe6e6", "#ffc4c4", "🧺"], treasure_02: ["#e1f0ff", "#bcdcfb", "🎸"],
  treasure_03: ["#e9ecfb", "#c5ccf2", "🌙"], treasure_04: ["#ffe4ee", "#ffc3da", "🔑"],
};

const svg = ([top, bottom, mark]) => `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
<rect width="400" height="400" fill="url(#g)"/>
<circle cx="200" cy="200" r="104" fill="#fff" opacity=".65"/>
<g fill="#fff" opacity=".85"><circle cx="92" cy="112" r="9"/><circle cx="318" cy="136" r="6"/><circle cx="104" cy="304" r="6"/><circle cx="300" cy="288" r="11"/></g>
<text x="200" y="204" font-size="112" text-anchor="middle" dominant-baseline="central" font-family="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif">${mark}</text>
</svg>
`;

const NOTICE = `<p class="px-margin-mobile py-space-md text-center font-body-sm text-body-sm text-on-surface-variant">개인이 만든 비공식 팬 페이지예요. 캐릭터와 브랜드의 이름 · 상표 권리는 각 권리자에게 있으며, 해당 회사들과 관계가 없습니다. 그림은 소재를 나타낸 아이콘입니다. <a class="underline" href="licenses.txt">사용한 오픈소스</a></p>`;

const LICENSES = `이 페이지가 함께 배포하는 오픈소스

- Tailwind CSS (MIT) - Copyright (c) Tailwind Labs, Inc.  https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE
- jsQR 1.4.0 (Apache-2.0)  https://github.com/cozmo/jsQR/blob/master/LICENSE
- Material Symbols (Apache-2.0)  https://github.com/google/material-design-icons/blob/master/LICENSE
- Nunito Sans (SIL Open Font License 1.1)  https://github.com/googlefonts/NunitoSans/blob/main/OFL.txt
- Plus Jakarta Sans (SIL Open Font License 1.1)  https://github.com/tokotype/PlusJakartaSans/blob/master/OFL.txt
`;

// 공개용에서만 바꾸는 문구. 원문을 못 찾으면 만들기를 중단한다.
const TEXT = {
  "index.html": [["KBS 뉴스광장 방영 기념: 전 세계를 사로잡은 ‘스파이럴 큐트’ 캐릭터 IP의 인기 비결 집중 분석!", "전 세계를 사로잡은 ‘스파이럴 큐트’ 캐릭터의 인기 비결"]],
  "tab4_trend.html": [["KBS 뉴스광장 트렌드 기획 심층 분석", "캐릭터 트렌드 살펴보기"]],
  "data.js": [
    ["뉴스 캡처에도 등장한 인기 절정 악마 코스튬", "작은 날개를 단 악마 코스튬"],
    ["뉴스 캡처의 SNS 영상에 나온 '피크닉 마스코트'의 주인공입니다.", "피크닉 마스코트로도 만날 수 있는 캐릭터입니다."],
    ["KBS 뉴스광장 심층 분석 요약", "캐릭터 인기의 배경"],
  ],
};
TEXT["tab3_dex.html"] = TEXT["index.html"];

function replaceOnce(file, text, from, to) {
  if (text.split(from).length !== 2) throw new Error(`${file}: 바꿀 문구를 한 번만 찾아야 합니다 - ${from}`);
  return text.replace(from, () => to);
}

// 먼저 모든 내용을 만들고, 문제가 없을 때만 폴더를 새로 쓴다
const made = new Map();
for (const file of [...PAGES, ...FILES]) {
  let text = fs.readFileSync(path.join(root, file), "utf8");
  for (const [from, to] of TEXT[file] || []) text = replaceOnce(file, text, from, to);
  if (PAGES.includes(file)) {
    text = text.replace(/assets\/stitch\/([a-z0-9_]+)\.jpg/g, (m, name) => {
      if (!ART[name]) throw new Error(`${file}: 대체 그림이 없는 이미지 - ${name}`);
      return `assets/art/${name}.svg`;
    });
    text = text.replace(/\sdata-alt="[^"]*"/g, "");
    text = replaceOnce(file, text, "</main>", NOTICE + "</main>");
    text = replaceOnce(file, text, '<meta charset="utf-8"/>', '<meta charset="utf-8"/><meta name="robots" content="noindex, nofollow"/>');
  }
  if (/assets\/(stitch|images)|KBS|뉴스광장|뉴스 캡처/.test(text)) throw new Error(`${file}: 공개하면 안 되는 내용이 남아 있습니다`);
  made.set(file, text);
}
for (const [name, art] of Object.entries(ART)) made.set(`assets/art/${name}.svg`, svg(art));
made.set("licenses.txt", LICENSES);
made.set("robots.txt", "User-agent: *\nDisallow: /\n");
made.set(MARK, "build_deploy.mjs 가 만든 폴더입니다. 직접 고치지 말고 다시 만드세요.\n");

if (fs.existsSync(out)) {
  if (!fs.existsSync(path.join(out, MARK))) throw new Error("deploy 폴더가 이 도구로 만든 것이 아니어서 지우지 않습니다");
  fs.rmSync(out, { recursive: true });
}
for (const [file, text] of made) {
  fs.mkdirSync(path.dirname(path.join(out, file)), { recursive: true });
  fs.writeFileSync(path.join(out, file), text);
}
for (const folder of FOLDERS) fs.cpSync(path.join(root, folder), path.join(out, folder), { recursive: true });
console.log("deploy 폴더를 만들었습니다:", out);
