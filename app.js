// Character Land - Stitch Design Integration JS
document.addEventListener("DOMContentLoaded", () => {
  // 1. Tab Navigation
  const tabButtons = document.querySelectorAll(".nav-tab-btn");
  const tabPanes = {
    dex: document.getElementById("pane-dex"),
    trend: document.getElementById("pane-trend"),
    brands: document.getElementById("pane-brands"),
    treasure: document.getElementById("pane-treasure")
  };

  function switchTab(tabKey) {
    tabButtons.forEach(btn => {
      const isTarget = btn.getAttribute("data-tab") === tabKey;
      const icon = btn.querySelector(".material-symbols-outlined");

      if (isTarget) {
        btn.classList.add("text-primary", "font-bold");
        btn.classList.remove("text-on-surface-variant");
        if (icon) icon.style.fontVariationSettings = "'FILL' 1";
      } else {
        btn.classList.remove("text-primary", "font-bold");
        btn.classList.add("text-on-surface-variant");
        if (icon) icon.style.fontVariationSettings = "'FILL' 0";
      }
    });

    Object.keys(tabPanes).forEach(key => {
      const pane = tabPanes[key];
      if (pane) {
        if (key === tabKey) {
          pane.classList.remove("hidden");
          pane.classList.add("flex");
        } else {
          pane.classList.add("hidden");
          pane.classList.remove("flex");
        }
      }
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      switchTab(target);
    });
  });

  // 2. Character Dex Search & Filter
  const searchInput = document.getElementById("characterSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  const filterChips = document.querySelectorAll("#pane-dex .filter-chip");
  const characterCards = document.querySelectorAll("#pane-dex .character-card");
  const countBadge = document.getElementById("characterCountBadge");
  const noResults = document.getElementById("noResultsState");
  const resetBtn = document.getElementById("resetSearchFilterBtn");

  let currentDexFilter = "all";

  function applyDexFilters() {
    if (!searchInput) return;
    const query = (searchInput.value || "").trim().toLowerCase();
    let visibleCount = 0;

    characterCards.forEach(card => {
      const category = card.getAttribute("data-category") || "";
      const nameKeywords = (card.getAttribute("data-name") || "").toLowerCase();

      const matchesCategory = currentDexFilter === "all" || category === currentDexFilter;
      const matchesQuery = !query || nameKeywords.includes(query);

      if (matchesCategory && matchesQuery) {
        card.classList.remove("hidden");
        card.classList.add("flex");
        visibleCount++;
      } else {
        card.classList.add("hidden");
        card.classList.remove("flex");
      }
    });

    if (countBadge) {
      countBadge.textContent = `${visibleCount}개 캐릭터`;
    }

    if (noResults) {
      if (visibleCount === 0) {
        noResults.classList.remove("hidden");
        noResults.classList.add("flex");
      } else {
        noResults.classList.add("hidden");
        noResults.classList.remove("flex");
      }
    }

    if (clearBtn) {
      if (query.length > 0) {
        clearBtn.classList.remove("hidden");
      } else {
        clearBtn.classList.add("hidden");
      }
    }
  }

  if (filterChips.length > 0) {
    filterChips.forEach(chip => {
      chip.addEventListener("click", () => {
        filterChips.forEach(c => {
          c.classList.remove("bg-primary", "text-on-primary", "shadow-[0_4px_12px_rgba(168,50,85,0.3)]", "active");
          c.classList.add("bg-surface-container-lowest", "text-on-surface");
        });
        chip.classList.remove("bg-surface-container-lowest", "text-on-surface");
        chip.classList.add("bg-primary", "text-on-primary", "shadow-[0_4px_12px_rgba(168,50,85,0.3)]", "active");

        currentDexFilter = chip.getAttribute("data-filter") || "all";
        applyDexFilters();
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", applyDexFilters);
  }
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      applyDexFilters();
      searchInput.focus();
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      currentDexFilter = "all";
      filterChips.forEach(c => {
        if (c.getAttribute("data-filter") === "all") {
          c.classList.add("bg-primary", "text-on-primary", "shadow-[0_4px_12px_rgba(168,50,85,0.3)]", "active");
          c.classList.remove("bg-surface-container-lowest", "text-on-surface");
        } else {
          c.classList.remove("bg-primary", "text-on-primary", "shadow-[0_4px_12px_rgba(168,50,85,0.3)]", "active");
          c.classList.add("bg-surface-container-lowest", "text-on-surface");
        }
      });
      applyDexFilters();
    });
  }

  // Heart toggle buttons in Dex cards
  document.querySelectorAll("#pane-dex .heart-toggle").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const icon = btn.querySelector(".material-symbols-outlined");
      const isFilled = icon && icon.style.fontVariationSettings && icon.style.fontVariationSettings.includes("'FILL' 1");

      if (isFilled) {
        icon.style.fontVariationSettings = "'FILL' 0";
        btn.classList.remove("text-primary");
        btn.classList.add("text-outline-variant");
      } else {
        if (icon) icon.style.fontVariationSettings = "'FILL' 1";
        btn.classList.add("text-primary");
        btn.classList.remove("text-outline-variant");

        btn.style.transform = "scale(1.35)";
        setTimeout(() => {
          btn.style.transform = "scale(1)";
        }, 180);
      }
    });
  });

  // 3. Brands Tab Filter & Hearts
  const brandFilterBtns = document.querySelectorAll(".brand-filter-btn");
  const brandCards = document.querySelectorAll(".brand-card");

  brandFilterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      brandFilterBtns.forEach(b => {
        b.classList.remove("bg-primary", "text-on-primary", "shadow-sm");
        b.classList.add("bg-surface-container-high", "text-on-surface");
      });
      btn.classList.add("bg-primary", "text-on-primary", "shadow-sm");
      btn.classList.remove("bg-surface-container-high", "text-on-surface");

      const filter = btn.getAttribute("data-filter");
      brandCards.forEach(card => {
        if (filter === "all" || card.getAttribute("data-category") === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  document.querySelectorAll(".brand-heart-btn").forEach(heartBtn => {
    heartBtn.addEventListener("click", e => {
      e.stopPropagation();
      const icon = heartBtn.querySelector(".material-symbols-outlined");
      const isFilled = icon && icon.style.fontVariationSettings && icon.style.fontVariationSettings.includes("'FILL' 1");
      if (isFilled) {
        icon.style.fontVariationSettings = "'FILL' 0";
        heartBtn.classList.remove("text-primary");
        heartBtn.classList.add("text-on-surface-variant");
      } else {
        if (icon) icon.style.fontVariationSettings = "'FILL' 1";
        heartBtn.classList.add("text-primary");
        heartBtn.classList.remove("text-on-surface-variant");
        heartBtn.style.transform = "scale(1.25)";
        setTimeout(() => {
          heartBtn.style.transform = "scale(1)";
        }, 180);
      }
    });
  });

  // 4. Trend Tab Accordion, Poll, Like, Copy
  window.toggleAccordion = function (id) {
    const content = document.getElementById("content-" + id);
    const icon = document.getElementById("icon-" + id);
    if (!content || !icon) return;

    const isHidden = content.classList.contains("hidden");

    document.querySelectorAll('#termsAccordion [id^="content-"]').forEach(el => {
      el.classList.add("hidden");
    });
    document.querySelectorAll('#termsAccordion [id^="icon-"]').forEach(el => {
      el.textContent = "expand_more";
      el.classList.remove("rotate-180");
    });

    if (isHidden) {
      content.classList.remove("hidden");
      icon.textContent = "expand_less";
    }
  };

  let voted = false;
  window.castVote = function (button, percentage) {
    if (voted) return;
    voted = true;

    const allButtons = document.querySelectorAll(".poll-btn");
    allButtons.forEach(btn => {
      const tag = btn.querySelector(".result-tag");
      if (tag) tag.classList.remove("opacity-0");
      btn.classList.remove("hover:bg-primary-fixed/20");
      btn.disabled = true;
    });

    button.classList.add("bg-primary-fixed/40", "font-bold");
    const msg = document.getElementById("voteMessage");
    if (msg) msg.classList.remove("hidden");
  };

  let isLiked = false;
  window.handleLike = function (btn) {
    isLiked = !isLiked;
    const icon = document.getElementById("likeIcon");
    const count = document.getElementById("likeCount");
    let current = parseInt((count.innerText || "1200").replace(/,/g, ""), 10);

    if (isLiked) {
      if (icon) {
        icon.textContent = "favorite";
        icon.style.fontVariationSettings = "'FILL' 1";
      }
      if (count) count.innerText = (current + 1).toLocaleString();
      btn.classList.add("text-primary");
    } else {
      if (icon) {
        icon.textContent = "favorite_border";
        icon.style.fontVariationSettings = "'FILL' 0";
      }
      if (count) count.innerText = (current - 1).toLocaleString();
      btn.classList.remove("text-primary");
    }
  };

  window.copyLink = function (btn) {
    navigator.clipboard?.writeText(window.location.href);
    const originalText = btn.innerHTML;
    btn.innerHTML = `<span class="material-symbols-outlined text-[18px] text-primary">check</span><span>복사 완료!</span>`;
    setTimeout(() => {
      btn.innerHTML = originalText;
    }, 1800);
  };

  // 5. Treasure Tab Reactions & LocalStorage Collection Management
  window.handleReaction = function (btn, message) {
    const originalText = btn.innerHTML;
    btn.innerHTML = `<span class="material-symbols-outlined text-[14px] text-primary">check_circle</span> <span class="text-primary font-bold">${message}</span>`;
    btn.classList.add("bg-primary-fixed");
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.classList.remove("bg-primary-fixed");
    }, 2000);
  };

  // Treasure Modal Management
  const registerModal = document.getElementById("registerModal");
  const openRegisterModalBtn = document.getElementById("openRegisterModalBtn");
  const openRegisterModalBtnInTreasure = document.getElementById("openRegisterModalBtnInTreasure");
  const closeRegisterModalBtn = document.getElementById("closeRegisterModalBtn");
  const cancelRegisterBtn = document.getElementById("cancelRegisterBtn");
  const registerGoodsForm = document.getElementById("registerGoodsForm");
  const treasureCardsContainer = document.getElementById("treasureCardsContainer");

  function openModal() {
    if (registerModal) {
      registerModal.classList.remove("hidden");
      registerModal.classList.add("flex");
    }
  }

  function closeModal() {
    if (registerModal) {
      registerModal.classList.add("hidden");
      registerModal.classList.remove("flex");
      if (registerGoodsForm) registerGoodsForm.reset();
    }
  }

  if (openRegisterModalBtn) openRegisterModalBtn.addEventListener("click", openModal);
  if (openRegisterModalBtnInTreasure) openRegisterModalBtnInTreasure.addEventListener("click", openModal);
  if (closeRegisterModalBtn) closeRegisterModalBtn.addEventListener("click", closeModal);
  if (cancelRegisterBtn) cancelRegisterBtn.addEventListener("click", closeModal);

  if (registerModal) {
    registerModal.addEventListener("click", e => {
      if (e.target === registerModal) closeModal();
    });
  }

  // Load custom items from localStorage
  const savedGoodsKey = "character_land_user_treasures";
  let userGoods = JSON.parse(localStorage.getItem(savedGoodsKey) || "[]");

  function renderCustomGoodsItem(item) {
    const article = document.createElement("article");
    article.className = "rounded-lg bg-surface-container-lowest p-space-md shadow-[0_6px_20px_-2px_rgba(220,185,195,0.22)] flex flex-col gap-space-sm transition-transform active:scale-[0.99] border-2 border-primary-fixed/60";
    article.innerHTML = `
      <div class="flex gap-space-md items-start">
        <div class="relative w-24 h-24 rounded-lg bg-primary-fixed/20 shrink-0 overflow-hidden shadow-inner flex items-center justify-center text-3xl">
          🧸
        </div>
        <div class="flex flex-col flex-1 min-w-0 gap-1">
          <div class="flex items-center justify-between gap-1">
            <span class="px-2 py-0.5 rounded-full bg-primary-fixed text-primary font-label-sm text-label-sm font-bold w-fit">
              내 보물 · ${item.char}
            </span>
            <span class="text-on-surface-variant font-label-sm text-label-sm">${item.date || "방금 전"}</span>
          </div>
          <h2 class="font-headline-sm text-headline-sm text-on-surface truncate font-bold">${item.name}</h2>
          <span class="font-label-sm text-label-sm text-secondary font-bold">${item.type}</span>
          <p class="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-0.5">
            "${item.memo || "소중한 우리가족 캐릭터 보물이에요!"}"
          </p>
        </div>
      </div>
      <div class="flex items-center justify-between pt-1 border-t border-surface-container">
        <span class="font-label-sm text-label-sm text-primary flex items-center gap-1 font-bold">
          <span class="material-symbols-outlined text-[16px]">verified</span> 우리 가족 애착 보물
        </span>
        <button type="button" class="px-3 py-1.5 rounded-full bg-surface-container hover:bg-primary-fixed text-on-surface font-label-sm text-label-sm active:scale-95 transition-all flex items-center gap-1" onclick="handleReaction(this, '추억 기록됨!')">
          <span>🥰 대화해봤어요</span>
        </button>
      </div>
    `;
    if (treasureCardsContainer) {
      treasureCardsContainer.insertBefore(article, treasureCardsContainer.firstChild);
    }
  }

  // Render previously stored items
  userGoods.forEach(item => renderCustomGoodsItem(item));

  if (registerGoodsForm) {
    registerGoodsForm.addEventListener("submit", e => {
      e.preventDefault();
      const nameInput = document.getElementById("modalGoodsName");
      const charInput = document.getElementById("modalGoodsChar");
      const typeInput = document.getElementById("modalGoodsType");
      const memoInput = document.getElementById("modalGoodsMemo");

      const newItem = {
        id: "item_" + Date.now(),
        name: nameInput.value.trim(),
        char: charInput.value,
        type: typeInput.value,
        memo: memoInput.value.trim(),
        date: new Date().toLocaleDateString("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit" }).replace(/ /g, "")
      };

      userGoods.unshift(newItem);
      localStorage.setItem(savedGoodsKey, JSON.stringify(userGoods));

      renderCustomGoodsItem(newItem);
      closeModal();
      switchTab("treasure");
    });
  }

  // Header Heart Feedback
  const headerHeartBtn = document.getElementById("headerHeartBtn");
  if (headerHeartBtn) {
    headerHeartBtn.addEventListener("click", () => {
      const icon = headerHeartBtn.querySelector(".material-symbols-outlined");
      if (icon) {
        icon.style.fontVariationSettings = "'FILL' 1";
        headerHeartBtn.classList.add("text-primary");
        headerHeartBtn.style.transform = "scale(1.3)";
        setTimeout(() => {
          headerHeartBtn.style.transform = "scale(1)";
        }, 200);
      }
    });
  }
});
