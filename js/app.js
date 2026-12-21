const CATEGORIES = ["All", "Women", "Men", "Unisex", "Curly & Textured"];

    const CORE_FACET_DEFS = [
      { key: "length", label: "Hair Length", options: ["Short", "Medium", "Long"] },
      { key: "gender", label: "Gender", options: ["Women", "Men", "Unisex"] },
      { key: "origin", label: "Culture / Origin", options: ["Western / Classic", "Japanese", "Korean", "Chinese", "Black / Afro-Textured", "Global / Modern"] },
      { key: "hairType", label: "Hair Type", options: ["Straight", "Wavy", "Curly", "Coily / Protective"] }
    ];

    const MORE_FACET_DEFS = [
      { key: "faceShape", label: "Face Shape", options: ["Oval", "Round", "Square", "Heart", "Diamond", "Long"] },
      { key: "maintenance", label: "Maintenance", options: ["Low", "Medium", "High"] },
      { key: "bangs", label: "Bangs / Fringe", options: ["None", "Blunt", "Curtain", "Wispy/See-through", "Side-swept"] },
      { key: "thickness", label: "Hair Thickness", options: ["Fine", "Medium", "Thick"] },
      { key: "vibe", label: "Era / Vibe", options: ["Classic", "Retro", "Trendy", "Edgy", "Formal"] },
      { key: "sideStyle", label: "Side Style", options: ["Scissor-cut", "Taper", "Skin Fade", "Undercut"] },
      { key: "method", label: "Protective / Styling Method", options: ["Cut-only", "Braided", "Twisted", "Locs", "Heat-styled / Perm"] }
    ];

    const ALL_FACET_DEFS = [...CORE_FACET_DEFS, ...MORE_FACET_DEFS];

    const state = {
      category: "All",
      search: "",
      activeModalId: null,
      activeView: "front",
      sideFacing: "right",
      filtersOpen: window.innerWidth >= 720,
      moreFiltersOpen: false,
      facets: {
        length: new Set(),
        gender: new Set(),
        origin: new Set(),
        hairType: new Set(),
        faceShape: new Set(),
        maintenance: new Set(),
        bangs: new Set(),
        thickness: new Set(),
        vibe: new Set(),
        sideStyle: new Set(),
        method: new Set()
      }
    };

    const dom = {
      tabs: document.getElementById("categoryTabs"),
      searchInput: document.getElementById("searchInput"),
      searchClear: document.getElementById("searchClear"),
      filterToggleBtn: document.getElementById("filterToggleBtn"),
      activeFilterBadge: document.getElementById("activeFilterBadge"),
      facetsPanel: document.getElementById("facetsPanel"),
      activePills: document.getElementById("activePills"),
      clearAllBtn: document.getElementById("clearAllBtn"),
      resultsCount: document.getElementById("resultsCount"),
      grid: document.getElementById("galleryGrid"),
      themeToggle: document.getElementById("themeToggle"),
      themeIconSun: document.getElementById("themeIconSun"),
      themeIconMoon: document.getElementById("themeIconMoon"),
      themeLabel: document.getElementById("themeLabel"),
      themeMeta: document.getElementById("theme-color-meta"),
      modal: document.getElementById("detailModal"),
      modalClose: document.getElementById("modalClose"),
      modalViewTabs: document.getElementById("modalViewTabs"),
      modalSvgWrap: document.getElementById("modalSvgWrap"),
      modalFlipRow: document.getElementById("modalFlipRow"),
      modalFlipBtn: document.getElementById("modalFlipBtn"),
      modalFlipLabel: document.getElementById("modalFlipLabel"),
      modalViewNote: document.getElementById("modalViewNote"),
      modalPrev: document.getElementById("modalPrev"),
      modalNext: document.getElementById("modalNext"),
      modalCounter: document.getElementById("modalCounter"),
      modalBadgeRow: document.getElementById("modalBadgeRow"),
      modalTitle: document.getElementById("modalTitle"),
      modalFacetLength: document.getElementById("modalFacetLength"),
      modalFacetGender: document.getElementById("modalFacetGender"),
      modalFacetOrigin: document.getElementById("modalFacetOrigin"),
      modalFacetHairType: document.getElementById("modalFacetHairType"),
      modalFacetBangs: document.getElementById("modalFacetBangs"),
      modalFacetThickness: document.getElementById("modalFacetThickness"),
      modalFacetVibe: document.getElementById("modalFacetVibe"),
      modalFacetSideStyle: document.getElementById("modalFacetSideStyle"),
      modalFacetMethod: document.getElementById("modalFacetMethod"),
      modalCultureNoteWrap: document.getElementById("modalCultureNoteWrap"),
      modalCultureNote: document.getElementById("modalCultureNote"),
      modalDescription: document.getElementById("modalDescription"),
      modalFaceShapes: document.getElementById("modalFaceShapes"),
      modalMaintenanceLevel: document.getElementById("modalMaintenanceLevel"),
      modalTrimCycle: document.getElementById("modalTrimCycle"),
      modalMaintenanceNotes: document.getElementById("modalMaintenanceNotes"),
      modalTip: document.getElementById("modalTip")
    };

    function getActiveFacetCount() {
      return Object.values(state.facets).reduce((sum, s) => sum + s.size, 0);
    }

    function getMoreFacetCount() {
      return MORE_FACET_DEFS.reduce((sum, g) => sum + state.facets[g.key].size, 0);
    }

    function getFilteredStyles() {
      const q = state.search.trim().toLowerCase();
      return HAIRSTYLES.filter((item) => {
        if (state.category !== "All" && item.category !== state.category) return false;
        if (state.facets.length.size > 0 && !state.facets.length.has(item.lengthGroup)) return false;
        if (state.facets.gender.size > 0 && !state.facets.gender.has(item.gender)) return false;
        if (state.facets.origin.size > 0 && !state.facets.origin.has(item.origin)) return false;
        if (state.facets.hairType.size > 0 && !item.hairTypes.some((t) => state.facets.hairType.has(t))) return false;
        if (state.facets.faceShape.size > 0 && !item.faceShapes.some((f) => state.facets.faceShape.has(f))) return false;
        if (state.facets.maintenance.size > 0 && !state.facets.maintenance.has(item.maintenanceGroup)) return false;
        if (state.facets.bangs.size > 0 && !state.facets.bangs.has(item.bangs)) return false;
        if (state.facets.thickness.size > 0 && !item.thickness.some((th) => state.facets.thickness.has(th))) return false;
        if (state.facets.vibe.size > 0 && !item.vibe.some((v) => state.facets.vibe.has(v))) return false;
        if (state.facets.sideStyle.size > 0 && !state.facets.sideStyle.has(item.sideStyle)) return false;
        if (state.facets.method.size > 0 && !state.facets.method.has(item.method)) return false;
        if (!q) return true;
        const haystack = [
          item.name,
          item.category,
          item.gender,
          item.length,
          item.lengthGroup,
          item.origin,
          item.hairTypes.join(" "),
          item.maintenanceLevel,
          item.maintenanceGroup,
          item.trimCycle,
          item.bangs,
          item.thickness.join(" "),
          item.vibe.join(" "),
          item.sideStyle,
          item.method,
          item.summary,
          item.description,
          item.cultureNote || "",
          item.faceShapes.join(" ")
        ].join(" ").toLowerCase();
        return haystack.includes(q);
      });
    }

    function getBadgeClass(category) {
      if (category === "Women") return "badge-women";
      if (category === "Men") return "badge-men";
      if (category === "Curly & Textured") return "badge-curly";
      return "badge-unisex";
    }

    function renderTabs() {
      dom.tabs.innerHTML = CATEGORIES.map((cat) => {
        const count = cat === "All"
          ? HAIRSTYLES.length
          : HAIRSTYLES.filter((h) => h.category === cat).length;
        return `
          <button
            type="button"
            role="tab"
            class="tab-btn"
            aria-selected="${state.category === cat}"
            data-category="${cat}"
          >
            <span>${cat}</span>
            <span class="tab-count">${count}</span>
          </button>
        `;
      }).join("");
    }

    function renderFacetGroup(group) {
      return `
        <div class="facet-group">
          <span class="facet-label">${group.label}</span>
          <div class="facet-chips">
            ${group.options.map((opt) => {
              const pressed = state.facets[group.key].has(opt);
              return `<button type="button" class="facet-chip" data-facet="${group.key}" data-value="${opt}" aria-pressed="${pressed}">${opt}</button>`;
            }).join("")}
          </div>
        </div>
      `;
    }

    function renderActivePills() {
      const pills = [];
      ALL_FACET_DEFS.forEach((group) => {
        state.facets[group.key].forEach((val) => {
          pills.push(`<button type="button" class="active-pill" data-facet="${group.key}" data-value="${val}" aria-label="Remove ${val} filter">${val} <span aria-hidden="true">×</span></button>`);
        });
      });
      dom.activePills.innerHTML = pills.join("");
    }

    function renderFacets() {
      const moreCount = getMoreFacetCount();
      dom.facetsPanel.classList.toggle("collapsed", !state.filtersOpen);
      dom.filterToggleBtn.classList.toggle("active", state.filtersOpen);
      dom.filterToggleBtn.setAttribute("aria-expanded", state.filtersOpen ? "true" : "false");

      dom.facetsPanel.innerHTML = `
        ${CORE_FACET_DEFS.map(renderFacetGroup).join("")}
        <div class="facets-section-divider">
          <button type="button" class="more-filters-toggle" id="moreFiltersBtn" aria-expanded="${state.moreFiltersOpen ? "true" : "false"}">
            <span>More Filters (7)${moreCount > 0 ? ` · ${moreCount} active` : ""}</span>
            <svg class="chevron-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
          <span style="font-size:0.75rem;color:var(--ink-tertiary);">Face shape, bangs, vibe, thickness &amp; method</span>
        </div>
        <div class="more-facets-grid${state.moreFiltersOpen ? "" : " collapsed"}" id="moreFacetsGrid">
          ${MORE_FACET_DEFS.map(renderFacetGroup).join("")}
        </div>
      `;

      const moreBtn = document.getElementById("moreFiltersBtn");
      if (moreBtn) {
        moreBtn.addEventListener("click", () => {
          state.moreFiltersOpen = !state.moreFiltersOpen;
          renderFacets();
        });
      }

      const activeCount = getActiveFacetCount();
      dom.activeFilterBadge.textContent = activeCount;
      dom.activeFilterBadge.classList.toggle("visible", activeCount > 0);
      dom.clearAllBtn.style.display = (activeCount > 0 || state.category !== "All" || state.search.trim().length > 0) ? "inline" : "none";
      renderActivePills();
    }

    function renderGallery() {
      const items = getFilteredStyles();
      const total = items.length;
      dom.resultsCount.textContent = total === 1
        ? "Showing 1 silhouette"
        : `Showing ${total} of ${HAIRSTYLES.length} silhouettes`;

      const activeCount = getActiveFacetCount();
      dom.clearAllBtn.style.display = (activeCount > 0 || state.category !== "All" || state.search.trim().length > 0) ? "inline" : "none";

      if (total === 0) {
        dom.grid.innerHTML = `
          <div class="empty-state">
            <h2>No matching silhouettes</h2>
            <p>Try removing one of your selected filter tags or searching a broader term.</p>
            <button type="button" class="btn-secondary" id="resetFiltersBtn">Reset all filters</button>
          </div>
        `;
        const resetBtn = document.getElementById("resetFiltersBtn");
        if (resetBtn) resetBtn.addEventListener("click", clearAllFilters);
        return;
      }

      function getCultureBadge(origin) {
        if (origin === "Japanese") return `<span class="badge badge-jp">Japanese</span>`;
        if (origin === "Korean") return `<span class="badge badge-kr">Korean</span>`;
        if (origin === "Chinese") return `<span class="badge badge-cn">Chinese</span>`;
        return "";
      }

      dom.grid.innerHTML = items.map((item) => {
        const cBadge = getCultureBadge(item.origin);
        return `
          <button type="button" class="card" data-id="${item.id}" aria-label="View styling notes for ${item.name}">
            <div class="svg-stage"><span class="card-views-badge" aria-hidden="true">3 views</span>${item.svg}</div>
            <div class="card-body">
              <div class="card-top-row">
                <span class="badge ${getBadgeClass(item.category)}">${item.category}</span>
                ${cBadge}
              </div>
              <h2 class="card-title">${item.name}</h2>
              <p class="card-subtitle">${item.summary}</p>
              <div class="card-tags">
                <span class="mini-tag">${item.lengthGroup}</span>
                <span class="mini-tag">${item.vibe[0]}</span>
                ${item.method !== "Cut-only" ? `<span class="mini-tag">${item.method.split(" / ")[0]}</span>` : `<span class="mini-tag">${item.hairTypes[0]}</span>`}
              </div>
            </div>
          </button>
        `;
      }).join("");
    }

    function clearAllFilters() {
      state.category = "All";
      state.search = "";
      dom.searchInput.value = "";
      dom.searchClear.classList.remove("visible");
      Object.values(state.facets).forEach((s) => s.clear());
      renderTabs();
      renderFacets();
      renderGallery();
    }

    function renderModalView(item) {
      if (!item) return;
      const view = state.activeView;
      if (dom.modalViewTabs) {
        dom.modalViewTabs.querySelectorAll(".view-tab-btn").forEach((btn) => {
          btn.setAttribute("aria-selected", btn.dataset.view === view ? "true" : "false");
        });
      }

      if (view === "side" && typeof window.getSideViewSvg === "function") {
        dom.modalSvgWrap.innerHTML = window.getSideViewSvg(item, state.sideFacing);
        const asymNotes = (window.ASYMMETRIC_SIDE_NOTES && window.ASYMMETRIC_SIDE_NOTES[item.id]) || null;
        if (asymNotes) {
          dom.modalFlipRow.style.display = "flex";
          dom.modalFlipLabel.textContent = state.sideFacing === "right" ? "Flip to Left" : "Flip to Right";
          dom.modalViewNote.textContent = state.sideFacing === "right" ? asymNotes.right : asymNotes.left;
        } else {
          dom.modalFlipRow.style.display = "flex";
          dom.modalFlipLabel.textContent = state.sideFacing === "right" ? "Face Left" : "Face Right";
          dom.modalViewNote.textContent = "Symmetric side profile";
        }
      } else if (view === "back" && typeof window.getBackViewSvg === "function") {
        dom.modalSvgWrap.innerHTML = window.getBackViewSvg(item);
        dom.modalFlipRow.style.display = "none";
      } else {
        dom.modalSvgWrap.innerHTML = item.svg;
        dom.modalFlipRow.style.display = "none";
      }
    }

    function openModal(id) {
      const visible = getFilteredStyles();
      const idx = visible.findIndex((item) => item.id === id);
      const item = idx >= 0 ? visible[idx] : HAIRSTYLES.find((h) => h.id === id);
      if (!item) return;

      state.activeModalId = item.id;
      state.sideFacing = "right";
      renderModalView(item);
      dom.modalTitle.textContent = item.name;
      dom.modalBadgeRow.innerHTML = `
        <span class="badge ${getBadgeClass(item.category)}">${item.category}</span>
        ${item.origin === "Japanese" ? `<span class="badge badge-jp">Japanese</span>` : ""}
        ${item.origin === "Korean" ? `<span class="badge badge-kr">Korean</span>` : ""}
        ${item.origin === "Chinese" ? `<span class="badge badge-cn">Chinese</span>` : ""}
        <span class="mini-tag">${item.length}</span>
      `;
      dom.modalFacetLength.textContent = `${item.lengthGroup} · ${item.length}`;
      dom.modalFacetGender.textContent = item.gender;
      dom.modalFacetOrigin.textContent = item.origin;
      dom.modalFacetHairType.textContent = item.hairTypes.join(", ");
      dom.modalFacetBangs.textContent = item.bangs;
      dom.modalFacetThickness.textContent = item.thickness.join(", ");
      dom.modalFacetVibe.textContent = item.vibe.join(", ");
      dom.modalFacetSideStyle.textContent = item.sideStyle;
      dom.modalFacetMethod.textContent = item.method;

      if (item.cultureNote) {
        if (item.origin === "Korean") {
          dom.modalCultureNoteWrap.style.background = "var(--badge-kr-bg)";
          dom.modalCultureNoteWrap.style.color = "var(--badge-kr-ink)";
        } else if (item.origin === "Chinese") {
          dom.modalCultureNoteWrap.style.background = "var(--badge-cn-bg)";
          dom.modalCultureNoteWrap.style.color = "var(--badge-cn-ink)";
        } else {
          dom.modalCultureNoteWrap.style.background = "var(--badge-jp-bg)";
          dom.modalCultureNoteWrap.style.color = "var(--badge-jp-ink)";
        }
        dom.modalCultureNoteWrap.style.display = "block";
        dom.modalCultureNote.textContent = item.cultureNote;
      } else {
        dom.modalCultureNoteWrap.style.display = "none";
      }

      dom.modalDescription.textContent = item.description;
      dom.modalFaceShapes.innerHTML = item.faceShapes
        .map((shape) => `<span class="shape-chip">${shape}</span>`)
        .join("");
      dom.modalMaintenanceLevel.textContent = item.maintenanceLevel;
      dom.modalTrimCycle.textContent = item.trimCycle;
      dom.modalMaintenanceNotes.textContent = item.maintenanceNotes;
      dom.modalTip.textContent = item.tip;

      const listLen = visible.length || HAIRSTYLES.length;
      const displayIdx = idx >= 0 ? idx + 1 : HAIRSTYLES.findIndex((h) => h.id === item.id) + 1;
      dom.modalCounter.textContent = `${displayIdx} / ${listLen}`;
      const disableNav = listLen <= 1;
      dom.modalPrev.disabled = disableNav;
      dom.modalNext.disabled = disableNav;

      dom.modal.classList.add("open");
      dom.modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      dom.modalClose.focus({ preventScroll: true });
    }

    function closeModal() {
      state.activeModalId = null;
      dom.modal.classList.remove("open");
      dom.modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function stepModal(delta) {
      const visible = getFilteredStyles();
      if (visible.length <= 1 || !state.activeModalId) return;
      const currentIdx = visible.findIndex((item) => item.id === state.activeModalId);
      const nextIdx = (currentIdx + delta + visible.length) % visible.length;
      openModal(visible[nextIdx].id);
    }

    function applyTheme(theme) {
      const isDark = theme === "dark";
      document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
      dom.themeIconSun.style.display = isDark ? "block" : "none";
      dom.themeIconMoon.style.display = isDark ? "none" : "block";
      dom.themeLabel.textContent = isDark ? "Light" : "Dark";
      dom.themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      dom.themeMeta.setAttribute("content", isDark ? "#111114" : "#f7f5f0");
      try { localStorage.setItem("hairstyle-theme", theme); } catch (e) {}
    }

    function initTheme() {
      let saved = null;
      try { saved = localStorage.getItem("hairstyle-theme"); } catch (e) {}
      if (saved === "dark" || saved === "light") {
        applyTheme(saved);
      } else {
        const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        applyTheme(prefersDark ? "dark" : "light");
      }
    }

    dom.tabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      state.category = btn.dataset.category;
      renderTabs();
      renderGallery();
    });

    dom.facetsPanel.addEventListener("click", (e) => {
      const chip = e.target.closest(".facet-chip");
      if (!chip) return;
      const { facet, value } = chip.dataset;
      if (state.facets[facet].has(value)) {
        state.facets[facet].delete(value);
      } else {
        state.facets[facet].add(value);
      }
      renderFacets();
      renderGallery();
    });

    dom.activePills.addEventListener("click", (e) => {
      const pill = e.target.closest(".active-pill");
      if (!pill) return;
      const { facet, value } = pill.dataset;
      state.facets[facet].delete(value);
      renderFacets();
      renderGallery();
    });

    dom.filterToggleBtn.addEventListener("click", () => {
      state.filtersOpen = !state.filtersOpen;
      dom.facetsPanel.classList.toggle("collapsed", !state.filtersOpen);
      dom.filterToggleBtn.classList.toggle("active", state.filtersOpen);
      dom.filterToggleBtn.setAttribute("aria-expanded", state.filtersOpen ? "true" : "false");
    });

    dom.clearAllBtn.addEventListener("click", clearAllFilters);

    dom.searchInput.addEventListener("input", () => {
      state.search = dom.searchInput.value;
      dom.searchClear.classList.toggle("visible", state.search.length > 0);
      renderGallery();
    });

    dom.searchClear.addEventListener("click", () => {
      state.search = "";
      dom.searchInput.value = "";
      dom.searchClear.classList.remove("visible");
      renderGallery();
      dom.searchInput.focus();
    });

    dom.grid.addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      if (!card) return;
      openModal(card.dataset.id);
    });

    if (dom.modalViewTabs) {
      dom.modalViewTabs.addEventListener("click", (e) => {
        const btn = e.target.closest(".view-tab-btn");
        if (!btn || !state.activeModalId) return;
        state.activeView = btn.dataset.view;
        const item = HAIRSTYLES.find((h) => h.id === state.activeModalId);
        renderModalView(item);
      });
    }

    if (dom.modalFlipBtn) {
      dom.modalFlipBtn.addEventListener("click", () => {
        if (!state.activeModalId) return;
        state.sideFacing = state.sideFacing === "right" ? "left" : "right";
        const item = HAIRSTYLES.find((h) => h.id === state.activeModalId);
        renderModalView(item);
      });
    }

    dom.modalClose.addEventListener("click", closeModal);
    dom.modalPrev.addEventListener("click", () => stepModal(-1));
    dom.modalNext.addEventListener("click", () => stepModal(1));
    dom.modal.addEventListener("click", (e) => { if (e.target === dom.modal) closeModal(); });

    document.addEventListener("keydown", (e) => {
      if (!state.activeModalId) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") stepModal(-1);
      if (e.key === "ArrowRight") stepModal(1);
      if (e.key === "1") { state.activeView = "front"; renderModalView(HAIRSTYLES.find((h) => h.id === state.activeModalId)); }
      if (e.key === "2") { state.activeView = "side"; renderModalView(HAIRSTYLES.find((h) => h.id === state.activeModalId)); }
      if (e.key === "3") { state.activeView = "back"; renderModalView(HAIRSTYLES.find((h) => h.id === state.activeModalId)); }
      if ((e.key === "f" || e.key === "F") && state.activeView === "side") {
        state.sideFacing = state.sideFacing === "right" ? "left" : "right";
        renderModalView(HAIRSTYLES.find((h) => h.id === state.activeModalId));
      }
    });

    dom.themeToggle.addEventListener("click", () => {
      applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });

    initTheme();
    renderTabs();
    renderFacets();
    renderGallery();
