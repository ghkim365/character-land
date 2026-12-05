// ==========================================
// Character Land (캐릭터 랜드) PWA & 설치 안내 매니저
// - Android / Desktop: beforeinstallprompt 네이티브 설치 지원
// - iOS (Safari / 인앱 브라우저): 맞춤형 홈 화면 추가 안내
// - 공통: 안드로이드 & 아이폰 설치 매뉴얼 모달 제공
// ==========================================
(function () {
  let deferredPrompt = null;

  const isStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

  const ua = window.navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isSafari = isIOS && /Safari/i.test(ua) && !/CriOS|FxiOS|OPiOS|EdgiOS|KAKAOTALK|NAVER|FBAN|FBAV|Line/i.test(ua);

  // 1. Service Worker 등록
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js').catch((err) => {
        console.warn('SW registration failed:', err);
      });
    });
  }

  // 2. Android / Desktop 설치 프롬프트 캡처
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    updateInstallUI();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    updateInstallUI();
    showPwaToast('🎉 캐릭터 랜드 앱이 홈 화면에 설치되었습니다!');
  });

  function showPwaToast(msg) {
    const old = document.getElementById('cl-pwa-toast');
    if (old) old.remove();
    const t = document.createElement('div');
    t.id = 'cl-pwa-toast';
    t.style.cssText =
      'position:fixed;bottom:92px;left:50%;transform:translateX(-50%);z-index:10000;background:#1b1c1a;color:#fff;padding:10px 18px;border-radius:999px;font-size:13px;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.22);white-space:nowrap;';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2800);
  }

  // 3. 스타일 주입
  function ensureStyles() {
    if (document.getElementById('cl-pwa-styles')) return;
    const style = document.createElement('style');
    style.id = 'cl-pwa-styles';
    style.textContent = `
      #cl-ios-prompt {
        position: fixed; bottom: 84px; left: 50%; transform: translateX(-50%);
        width: calc(100% - 28px); max-width: 420px; z-index: 9998;
        background: #fff; border: 1px solid #f0dbe0; border-radius: 20px;
        box-shadow: 0 16px 40px rgba(168,50,85,.18); padding: 18px;
        font-family: -apple-system, 'Pretendard', 'Malgun Gothic', sans-serif;
        animation: clPwaUp .28s ease-out forwards;
      }
      @keyframes clPwaUp { from { opacity:0; transform:translate(-50%,20px);} to { opacity:1; transform:translate(-50%,0);} }
      #cl-pwa-fab {
        position: fixed; right: 16px; bottom: 82px; z-index: 9990;
        display: flex; align-items: center; gap: 6px;
        background: #a83255; color: #fff; border: 0; border-radius: 999px;
        padding: 10px 14px; font-size: 12px; font-weight: 700; cursor: pointer;
        box-shadow: 0 6px 18px rgba(168,50,85,.32);
      }
      #cl-pwa-fab:hover { filter: brightness(1.06); }
      #cl-pwa-modal-bg {
        position: fixed; inset: 0; z-index: 9999; background: rgba(27,28,26,.55);
        backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; padding: 16px;
      }
      #cl-pwa-modal {
        background: #fff; width: 100%; max-width: 440px; max-height: 88vh; overflow-y: auto;
        border-radius: 22px; padding: 20px; box-shadow: 0 20px 48px rgba(0,0,0,.24);
        font-family: -apple-system, 'Pretendard', 'Malgun Gothic', sans-serif; color: #1b1c1a;
      }
      .cl-pwa-tabs { display: flex; gap: 6px; background: #f5f3ef; padding: 4px; border-radius: 12px; margin: 12px 0 14px; }
      .cl-pwa-tab { flex: 1; border: 0; background: transparent; padding: 8px 10px; border-radius: 9px; font-size: 13px; font-weight: 700; color: #564145; cursor: pointer; }
      .cl-pwa-tab.active { background: #fff; color: #a83255; box-shadow: 0 2px 6px rgba(0,0,0,.07); }
      .cl-pwa-step { display: flex; gap: 10px; align-items: flex-start; background: #fbf9f5; padding: 10px 12px; border-radius: 12px; margin-bottom: 8px; font-size: 13px; line-height: 1.5; }
      .cl-pwa-num { width: 22px; height: 22px; border-radius: 999px; background: #ffd9df; color: #a83255; font-weight: 800; font-size: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px; }
    `;
    document.head.appendChild(style);
  }

  // 4. iOS 자동 설치 안내 배너 (YakSsoog 방식)
  function initIosInstallPrompt() {
    if (!isIOS || isStandalone()) return;
    const until = localStorage.getItem('cl_ios_prompt_dismissed_until');
    if (until && Date.now() < parseInt(until, 10)) return;
    if (document.getElementById('cl-ios-prompt')) return;

    ensureStyles();
    const div = document.createElement('div');
    div.id = 'cl-ios-prompt';

    window.dismissClIosPrompt = function (dontShow) {
      if (dontShow) {
        localStorage.setItem('cl_ios_prompt_dismissed_until', String(Date.now() + 3 * 24 * 60 * 60 * 1000));
      }
      const el = document.getElementById('cl-ios-prompt');
      if (el) el.remove();
    };

    if (isSafari) {
      div.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="font-size:14px;color:#1b1c1a;">📱 아이폰 홈 화면에 추가하기</strong>
          <button onclick="dismissClIosPrompt(false)" style="border:0;background:transparent;font-size:18px;cursor:pointer;color:#8a7175;">&times;</button>
        </div>
        <p style="font-size:12.5px;color:#564145;margin:0 0 10px;line-height:1.5;">
          캐릭터 랜드를 앱처럼 바로 열려면 <b>Safari</b>에서 아래 순서대로 추가해 보세요!
        </p>
        <div class="cl-pwa-step"><span class="cl-pwa-num">1</span><span>하단 툴바의 <b>공유 버튼 (📤)</b>을 누릅니다.</span></div>
        <div class="cl-pwa-step"><span class="cl-pwa-num">2</span><span>메뉴를 올려 <b>'홈 화면에 추가'</b>를 누른 뒤 <b>'추가'</b>를 탭합니다.</span></div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;">
          <button onclick="dismissClIosPrompt(true)" style="border:0;background:transparent;font-size:11.5px;color:#8a7175;text-decoration:underline;cursor:pointer;">3일 동안 보지 않기</button>
          <button onclick="dismissClIosPrompt(false)" style="border:0;background:#a83255;color:#fff;font-size:12px;font-weight:700;padding:7px 14px;border-radius:10px;cursor:pointer;">확인</button>
        </div>
      `;
    } else {
      div.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="font-size:14px;color:#ba1a1a;">⚠️ Safari 브라우저로 열어주세요</strong>
          <button onclick="dismissClIosPrompt(false)" style="border:0;background:transparent;font-size:18px;cursor:pointer;color:#8a7175;">&times;</button>
        </div>
        <p style="font-size:12.5px;color:#564145;margin:0 0 10px;line-height:1.5;">
          아이폰에서는 <b>Safari 브라우저</b>에서만 홈 화면 앱 설치(PWA)가 가능합니다.
        </p>
        <div class="cl-pwa-step"><span class="cl-pwa-num">1</span><span>아래 버튼으로 현재 주소를 복사합니다.</span></div>
        <div class="cl-pwa-step"><span class="cl-pwa-num">2</span><span><b>Safari 앱</b>을 열고 주소창에 붙여넣어 접속한 뒤 <b>공유(📤) → 홈 화면에 추가</b>를 선택하세요.</span></div>
        <div style="display:flex;gap:8px;margin-top:10px;">
          <button id="cl-copy-url-btn" style="flex:1;border:1px solid #ddbfc3;background:#fbf9f5;color:#a83255;font-size:12px;font-weight:700;padding:8px;border-radius:10px;cursor:pointer;">주소 복사하기</button>
          <button onclick="dismissClIosPrompt(false)" style="border:0;background:#a83255;color:#fff;font-size:12px;font-weight:700;padding:8px 14px;border-radius:10px;cursor:pointer;">확인</button>
        </div>
        <div style="margin-top:8px;text-align:left;">
          <button onclick="dismissClIosPrompt(true)" style="border:0;background:transparent;font-size:11.5px;color:#8a7175;text-decoration:underline;cursor:pointer;">3일 동안 보지 않기</button>
        </div>
      `;
    }

    document.body.appendChild(div);
    const copyBtn = document.getElementById('cl-copy-url-btn');
    if (copyBtn) {
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          showPwaToast('📋 주소가 복사되었습니다. Safari에 붙여넣어 주세요!');
        } catch {
          prompt('아래 주소를 복사해 Safari에서 열어주세요:', window.location.href);
        }
      };
    }
  }

  // 5. 안드로이드 & 아이폰 통합 설치 매뉴얼 모달
  window.openPwaGuideModal = function (defaultTab) {
    ensureStyles();
    const old = document.getElementById('cl-pwa-modal-bg');
    if (old) old.remove();

    const activeTab = defaultTab || (isIOS ? 'ios' : 'android');
    const bg = document.createElement('div');
    bg.id = 'cl-pwa-modal-bg';
    bg.innerHTML = `
      <div id="cl-pwa-modal" role="dialog" aria-modal="true" aria-label="앱 설치 안내">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:16px;">📱 앱으로 설치하기 (PWA)</strong>
          <button id="cl-pwa-close" style="border:0;background:#f5f3ef;width:30px;height:30px;border-radius:999px;font-size:18px;cursor:pointer;color:#564145;">&times;</button>
        </div>
        <p style="font-size:12.5px;color:#564145;margin:6px 0 0;">홈 화면에 추가하면 일반 앱처럼 전체 화면으로 빠르게 열 수 있어요.</p>
        <div class="cl-pwa-tabs">
          <button class="cl-pwa-tab ${activeTab === 'android' ? 'active' : ''}" data-os="android">🤖 안드로이드폰</button>
          <button class="cl-pwa-tab ${activeTab === 'ios' ? 'active' : ''}" data-os="ios">🍎 아이폰 (Safari)</button>
        </div>
        <div id="cl-pwa-pane-android" style="display:${activeTab === 'android' ? 'block' : 'none'};">
          ${deferredPrompt ? `<button id="cl-native-install-btn" style="width:100%;border:0;background:#a83255;color:#fff;font-size:13.5px;font-weight:800;padding:12px;border-radius:12px;cursor:pointer;margin-bottom:12px;">✨ 지금 바로 홈 화면에 설치하기</button>` : ''}
          <div class="cl-pwa-step"><span class="cl-pwa-num">1</span><span><b>Chrome</b> 또는 <b>삼성 인터넷</b> 브라우저로 접속합니다.</span></div>
          <div class="cl-pwa-step"><span class="cl-pwa-num">2</span><span>우측 상단 <b>메뉴(⋮)</b> 또는 하단 메뉴(≡)를 누릅니다.</span></div>
          <div class="cl-pwa-step"><span class="cl-pwa-num">3</span><span><b>'앱 설치'</b> 또는 <b>'홈 화면에 추가'</b>를 누르면 바탕화면에 아이콘이 생깁니다.</span></div>
        </div>
        <div id="cl-pwa-pane-ios" style="display:${activeTab === 'ios' ? 'block' : 'none'};">
          <div class="cl-pwa-step"><span class="cl-pwa-num">1</span><span>반드시 <b>Safari 브라우저</b>로 접속합니다. (카카오톡·크롬에서는 설치 메뉴가 보이지 않아요)</span></div>
          <div class="cl-pwa-step"><span class="cl-pwa-num">2</span><span>화면 하단 가운데의 <b>공유 버튼 (📤)</b>을 누릅니다.</span></div>
          <div class="cl-pwa-step"><span class="cl-pwa-num">3</span><span>메뉴를 아래로 스크롤해 <b>'홈 화면에 추가'</b>를 선택하고 우측 상단 <b>'추가'</b>를 누릅니다.</span></div>
        </div>
      </div>
    `;

    bg.addEventListener('click', (e) => {
      if (e.target === bg) bg.remove();
    });
    document.body.appendChild(bg);

    document.getElementById('cl-pwa-close').onclick = () => bg.remove();
    bg.querySelectorAll('.cl-pwa-tab').forEach((btn) => {
      btn.onclick = () => {
        bg.querySelectorAll('.cl-pwa-tab').forEach((b) => b.classList.toggle('active', b === btn));
        document.getElementById('cl-pwa-pane-android').style.display = btn.dataset.os === 'android' ? 'block' : 'none';
        document.getElementById('cl-pwa-pane-ios').style.display = btn.dataset.os === 'ios' ? 'block' : 'none';
      };
    });

    const nativeBtn = document.getElementById('cl-native-install-btn');
    if (nativeBtn) {
      nativeBtn.onclick = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        bg.remove();
        updateInstallUI();
      };
    }
  };

  // 6. 설치 플로팅 버튼 (이미 앱으로 실행 중이면 숨김)
  function updateInstallUI() {
    ensureStyles();
    let fab = document.getElementById('cl-pwa-fab');
    if (isStandalone()) {
      if (fab) fab.remove();
      return;
    }
    if (!fab) {
      fab = document.createElement('button');
      fab.id = 'cl-pwa-fab';
      fab.type = 'button';
      fab.onclick = () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          deferredPrompt.userChoice.then(() => {
            deferredPrompt = null;
            updateInstallUI();
          });
        } else {
          window.openPwaGuideModal();
        }
      };
      document.body.appendChild(fab);
    }
    fab.innerHTML = deferredPrompt ? '📲 앱 설치' : '📱 앱 설치 안내';
  }

  function init() {
    updateInstallUI();
    initIosInstallPrompt();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

