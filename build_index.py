import os
from bs4 import BeautifulSoup

def get_inner_html(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        soup = BeautifulSoup(f.read(), 'html.parser')
    main = soup.find('main')
    inner_div = main.find('div')
    
    if '_2' in file_path:
        # find the section with articles
        for sec in inner_div.find_all('section'):
            if sec.find('article'):
                sec['id'] = 'treasureCardsContainer'
                break
        # also find the register treasure button inside screen 2
        for btn in inner_div.find_all('button'):
            if '등록하기' in btn.get_text():
                btn['id'] = 'openRegisterModalBtnInTreasure'

    # Remove any existing nav bars if present inside
    for nav in inner_div.find_all('nav'):
        nav.decompose()
    return ''.join(str(c) for c in inner_div.children)

dex_html = get_inner_html('E:/Antigravity/character_land/stitch/_3/code.html')
trend_html = get_inner_html('E:/Antigravity/character_land/stitch/_4/code.html')
brands_html = get_inner_html('E:/Antigravity/character_land/stitch/_1/code.html')
collection_html = get_inner_html('E:/Antigravity/character_land/stitch/_2/code.html')

template = f"""<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"/>
  <title>캐릭터 랜드 (Character Land) - 캐릭터 도감 &amp; 트렌드 인사이트</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin=""/>
  <link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:ital,opsz,wght@0,6..12,400..800;1,6..12,400..800&family=Plus+Jakarta+Sans:ital,wght@0,400..800;1,400..800&display=swap" rel="stylesheet"/>
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
  <script src="https://cdn.tailwindcss.com"></script>
  <script id="tailwind-config">
    tailwind.config = {{
      darkMode: "class",
      theme: {{
        extend: {{
          colors: {{
            "surface-dim": "#dbdad6",
            "tertiary-fixed-dim": "#e3c459",
            "on-error-container": "#93000a",
            "background": "#fbf9f5",
            "surface-tint": "#a83255",
            "on-tertiary-fixed": "#231b00",
            "inverse-surface": "#30312e",
            "inverse-primary": "#ffb1c0",
            "on-surface-variant": "#564145",
            "surface-container-highest": "#e4e2de",
            "primary-container": "#ff7597",
            "error-container": "#ffdad6",
            "surface-container-low": "#f5f3ef",
            "on-tertiary-container": "#453700",
            "on-secondary-fixed-variant": "#004c6c",
            "surface-container-lowest": "#ffffff",
            "surface-bright": "#fbf9f5",
            "secondary-fixed-dim": "#84cfff",
            "surface-variant": "#e4e2de",
            "secondary-container": "#76cafe",
            "surface-container": "#efeeea",
            "outline": "#8a7175",
            "tertiary": "#715c00",
            "surface-container-high": "#eae8e4",
            "on-secondary": "#ffffff",
            "on-secondary-fixed": "#001e2e",
            "surface": "#fbf9f5",
            "secondary-fixed": "#c7e7ff",
            "on-primary": "#ffffff",
            "on-surface": "#1b1c1a",
            "on-primary-container": "#740430",
            "on-tertiary": "#ffffff",
            "primary-fixed": "#ffd9df",
            "error": "#ba1a1a",
            "inverse-on-surface": "#f2f0ed",
            "primary": "#a83255",
            "on-error": "#ffffff",
            "on-background": "#1b1c1a",
            "primary-fixed-dim": "#ffb1c0",
            "secondary": "#00658e",
            "tertiary-fixed": "#ffe179",
            "on-secondary-container": "#005478",
            "on-tertiary-fixed-variant": "#554500",
            "outline-variant": "#ddbfc3",
            "tertiary-container": "#bca038",
            "on-primary-fixed-variant": "#88183e",
            "on-primary-fixed": "#3f0016"
          }},
          borderRadius: {{
            "DEFAULT": "1rem",
            "lg": "2rem",
            "xl": "3rem",
            "full": "9999px"
          }},
          spacing: {{
            "space-xl": "1.75rem",
            "space-2xl": "2.5rem",
            "space-md": "0.875rem",
            "space-sm": "0.5rem",
            "margin": "1.5rem",
            "space-xs": "0.25rem",
            "gutter-mobile": "0.75rem",
            "space-lg": "1.25rem",
            "gutter": "1rem",
            "margin-mobile": "1rem"
          }},
          fontFamily: {{
            "label-md": ["Nunito Sans", "맑은 고딕", "sans-serif"],
            "body-lg": ["Nunito Sans", "맑은 고딕", "sans-serif"],
            "display-lg": ["Plus Jakarta Sans", "맑은 고딕", "sans-serif"],
            "label-sm": ["Nunito Sans", "맑은 고딕", "sans-serif"],
            "label-lg": ["Nunito Sans", "맑은 고딕", "sans-serif"],
            "body-sm": ["Nunito Sans", "맑은 고딕", "sans-serif"],
            "headline-sm": ["Plus Jakarta Sans", "맑은 고딕", "sans-serif"],
            "display-lg-mobile": ["Plus Jakarta Sans", "맑은 고딕", "sans-serif"],
            "headline-lg": ["Plus Jakarta Sans", "맑은 고딕", "sans-serif"],
            "headline-md": ["Plus Jakarta Sans", "맑은 고딕", "sans-serif"],
            "body-md": ["Nunito Sans", "맑은 고딕", "sans-serif"]
          }},
          fontSize: {{
            "label-md": ["12px", {{ "lineHeight": "16px", "fontWeight": "700" }}],
            "body-lg": ["16px", {{ "lineHeight": "24px", "fontWeight": "600" }}],
            "display-lg": ["36px", {{ "lineHeight": "44px", "fontWeight": "800" }}],
            "label-sm": ["11px", {{ "lineHeight": "14px", "fontWeight": "700" }}],
            "label-lg": ["14px", {{ "lineHeight": "18px", "fontWeight": "700" }}],
            "body-sm": ["12px", {{ "lineHeight": "17px", "fontWeight": "500" }}],
            "headline-sm": ["18px", {{ "lineHeight": "24px", "fontWeight": "700" }}],
            "display-lg-mobile": ["28px", {{ "lineHeight": "36px", "fontWeight": "800" }}],
            "headline-lg": ["26px", {{ "lineHeight": "34px", "fontWeight": "700" }}],
            "headline-md": ["20px", {{ "lineHeight": "28px", "fontWeight": "700" }}],
            "body-md": ["14px", {{ "lineHeight": "20px", "fontWeight": "500" }}]
          }}
        }}
      }}
    }};
  </script>
  <style>
    @layer base {{
      html, body {{
        width: 100%;
        margin: 0;
        padding: 0;
      }}
      body {{
        overscroll-behavior: none;
      }}
      .pb-safe {{
        padding-bottom: env(safe-area-inset-bottom, 0px);
      }}
      .pt-safe {{
        padding-top: env(safe-area-inset-top, 0px);
      }}
    }}
    ::-webkit-scrollbar {{
      display: none;
    }}
    .no-scrollbar::-webkit-scrollbar {{
      display: none;
    }}
    .no-scrollbar {{
      -ms-overflow-style: none;
      scrollbar-width: none;
    }}
    .tab-content {{
      display: none;
    }}
    .tab-content.active {{
      display: flex;
    }}
    .modal-backdrop {{
      background-color: rgba(27, 28, 26, 0.45);
      backdrop-filter: blur(8px);
    }}
  </style>
</head>
<body class="bg-surface text-on-surface font-body-md text-body-md flex flex-col min-h-screen antialiased selection:bg-primary-fixed">

  <!-- 상단 공통 헤더 (Stitch 디자인) -->
  <header class="fixed top-0 w-full z-40 pt-safe bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
    <div class="max-w-2xl mx-auto h-16 px-margin-mobile flex items-center justify-between gap-space-sm">
      <div class="flex items-center gap-space-xs">
        <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-fixed/60 text-on-primary-fixed">
          <span class="material-symbols-outlined text-[18px] text-primary animate-pulse">auto_awesome</span>
          <span class="font-headline-sm text-headline-sm tracking-tight text-primary font-bold">캐릭터 랜드</span>
        </div>
      </div>
      <div class="flex items-center gap-space-xs">
        <button id="openRegisterModalBtn" type="button" class="h-10 px-3.5 rounded-full bg-primary-container text-on-primary-container font-label-md text-label-md flex items-center gap-1.5 shadow-[0_4px_16px_rgba(255,117,151,0.25)] active:scale-95 transition-transform duration-150">
          <span class="material-symbols-outlined text-[18px]">add_circle</span>
          <span class="font-bold">보물 등록</span>
        </button>
        <button id="headerHeartBtn" aria-label="하트 알림" class="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary active:scale-95 transition-all" type="button">
          <span class="material-symbols-outlined text-[22px]">favorite</span>
        </button>
        <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-sm text-on-primary">
          <span class="material-symbols-outlined text-[18px]">person</span>
        </div>
      </div>
    </div>
  </header>

  <!-- 메인 탭 컨텐츠 래퍼 (최대 너비 672px max-w-2xl 중앙 정렬) -->
  <main class="flex-1 w-full max-w-2xl mx-auto pt-16 pb-28 bg-surface min-h-screen">
    
    <!-- 탭 1: 캐릭터 도감 (_3) -->
    <div id="pane-dex" class="tab-content active flex-col w-full">
      {dex_html}
    </div>

    <!-- 탭 2: 트렌드 & KBS 뉴스 (_4) -->
    <div id="pane-trend" class="tab-content flex-col w-full px-margin-mobile pb-space-2xl gap-space-lg">
      {trend_html}
    </div>

    <!-- 탭 3: 브랜드 명가 (_1) -->
    <div id="pane-brands" class="tab-content flex-col w-full px-margin-mobile pb-space-2xl gap-space-lg">
      {brands_html}
    </div>

    <!-- 탭 4: 우리 집 보물함 (_2) -->
    <div id="pane-treasure" class="tab-content flex-col w-full px-margin-mobile pb-space-2xl gap-space-lg">
      {collection_html}
    </div>

  </main>

  <!-- 하단 플로팅 네비게이션 바 (Stitch Bottom Bar) -->
  <nav class="fixed bottom-0 left-0 right-0 z-40 pb-safe bg-surface/90 backdrop-blur-xl border-t border-outline-variant/30 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
    <div class="max-w-2xl mx-auto flex items-center justify-around h-16 px-2">
      <button type="button" class="nav-tab-btn flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] text-primary font-bold active:scale-95 transition-transform duration-150" data-tab="dex">
        <span class="material-symbols-outlined text-[22px]" style="font-variation-settings: 'FILL' 1;">menu_book</span>
        <span class="font-label-sm text-label-sm">도감</span>
      </button>
      <button type="button" class="nav-tab-btn flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] text-on-surface-variant hover:text-primary active:scale-95 transition-transform duration-150" data-tab="trend">
        <span class="material-symbols-outlined text-[22px]">newspaper</span>
        <span class="font-label-sm text-label-sm">트렌드</span>
      </button>
      <button type="button" class="nav-tab-btn flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] text-on-surface-variant hover:text-primary active:scale-95 transition-transform duration-150" data-tab="brands">
        <span class="material-symbols-outlined text-[22px]">domain</span>
        <span class="font-label-sm text-label-sm">브랜드</span>
      </button>
      <button type="button" class="nav-tab-btn flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] text-on-surface-variant hover:text-primary active:scale-95 transition-transform duration-150" data-tab="treasure">
        <span class="material-symbols-outlined text-[22px]">backpack</span>
        <span class="font-label-sm text-label-sm">보물함</span>
      </button>
    </div>
  </nav>

  <!-- 보물 등록 모달 다이얼로그 (Stitch 톤앤매너 완벽 적용) -->
  <div id="registerModal" class="fixed inset-0 z-50 hidden items-end sm:items-center justify-center p-0 sm:p-4 modal-backdrop">
    <div class="w-full max-w-lg bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-space-lg shadow-[0_16px_40px_rgba(0,0,0,0.18)] max-h-[90vh] overflow-y-auto no-scrollbar flex flex-col gap-space-md animate-in slide-in-from-bottom duration-200">
      <div class="flex items-center justify-between pb-1 border-b border-surface-container">
        <div class="flex items-center gap-2">
          <span class="text-2xl">🎒</span>
          <div>
            <h3 class="font-headline-sm text-headline-sm text-on-surface">우리 집 보물 등록</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant">아이의 소중한 애착 인형 &amp; 굿즈를 남겨주세요</p>
          </div>
        </div>
        <button id="closeRegisterModalBtn" type="button" class="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface active:scale-95">
          <span class="material-symbols-outlined text-[20px]">close</span>
        </button>
      </div>

      <form id="registerGoodsForm" class="flex flex-col gap-space-md pt-1">
        <div class="flex flex-col gap-1.5">
          <label class="font-label-md text-label-md text-on-surface font-bold">굿즈 이름 *</label>
          <input type="text" id="modalGoodsName" required placeholder="예: 치이카와 초밥 마스코트 키링" class="w-full px-3.5 py-2.5 rounded-full border border-outline-variant bg-surface focus:outline-none focus:ring-2 focus:ring-primary text-body-md text-on-surface"/>
        </div>

        <div class="grid grid-cols-2 gap-space-sm">
          <div class="flex flex-col gap-1.5">
            <label class="font-label-md text-label-md text-on-surface font-bold">캐릭터 선택</label>
            <select id="modalGoodsChar" class="w-full px-3.5 py-2.5 rounded-full border border-outline-variant bg-surface focus:outline-none focus:ring-2 focus:ring-primary text-body-md text-on-surface">
              <option value="치이카와">치이카와</option>
              <option value="하치와레">하치와레</option>
              <option value="우사기">우사기</option>
              <option value="시나모롤">시나모롤</option>
              <option value="쿠로미">쿠로미</option>
              <option value="포차코">포차코</option>
              <option value="모몬가">모몬가</option>
              <option value="쿠리만쥬">쿠리만쥬</option>
              <option value="잔망루피">잔망루피</option>
              <option value="기타">기타 캐릭터</option>
            </select>
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="font-label-md text-label-md text-on-surface font-bold">소장 구분</label>
            <select id="modalGoodsType" class="w-full px-3.5 py-2.5 rounded-full border border-outline-variant bg-surface focus:outline-none focus:ring-2 focus:ring-primary text-body-md text-on-surface">
              <option value="마스코트 키링">마스코트 키링</option>
              <option value="봉제인형 / 쿠션">봉제인형 / 쿠션</option>
              <option value="피규어 / 블라인드박스">피규어 / 박스</option>
              <option value="스티커 / 아크릴 / 굿즈">스티커 / 아크릴</option>
            </select>
          </div>
        </div>

        <div class="flex flex-col gap-1.5">
          <label class="font-label-md text-label-md text-on-surface font-bold">소장 사연 &amp; 아이의 말</label>
          <textarea id="modalGoodsMemo" rows="3" placeholder="예: 생일 선물로 팝업스토어에서 데려온 최애 인형! 매일 유치원 가방에 달고 가요." class="w-full px-3.5 py-2.5 rounded-2xl border border-outline-variant bg-surface focus:outline-none focus:ring-2 focus:ring-primary text-body-md text-on-surface"></textarea>
        </div>

        <div class="flex items-center justify-end gap-2 pt-2">
          <button type="button" id="cancelRegisterBtn" class="px-4 py-2.5 rounded-full bg-surface-container text-on-surface font-label-md text-label-md">취소</button>
          <button type="submit" class="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-md active:scale-95">보물함에 저장 ✨</button>
        </div>
      </form>
    </div>
  </div>

  <script src="app.js"></script>
</body>
</html>
"""

with open('E:/Antigravity/character_land/index.html', 'w', encoding='utf-8') as f:
    f.write(template)

print('Generated index.html successfully! Size:', len(template))
