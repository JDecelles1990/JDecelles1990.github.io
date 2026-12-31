/* ==========================================================================
   Jonathan Decelles — Portfolio Engine (Vanilla JS)
   Reads window.PORTFOLIO_DATA from ./js/data.js
   ========================================================================== */

(() => {
    "use strict";

    const DATA = window.PORTFOLIO_DATA;
    if (!DATA) {
        console.error("PORTFOLIO_DATA not found. Check that ./js/data.js loads before ./js/app.js.");
        return;
    }

    const STORAGE_KEY = "jd_portfolio_lang";
    const FILTER_KEYS = ["all", "flagships", "productivity", "media"];

    const state = {
        lang: resolveInitialLang(),
        activeFilter: "all",
        cardImageIndex: {},
        brokenSrcs: new Set(),
        lightbox: {
            isOpen: false,
            appId: null,
            imageIndex: 0,
            lastFocused: null
        }
    };

    /* ---------- DOM References ---------- */
    const els = {
        langToggle: document.getElementById("lang-toggle"),
        heroLinks: document.getElementById("hero-links"),
        filterBar: document.getElementById("filter-bar"),
        appsGrid: document.getElementById("apps-grid"),
        homelabGrid: document.getElementById("homelab-grid"),
        skillsGrid: document.getElementById("skills-grid"),
        kbLinks: document.getElementById("kb-links"),
        lightbox: document.getElementById("lightbox"),
        lightboxTitle: document.getElementById("lightbox-title"),
        lightboxCounter: document.getElementById("lightbox-counter"),
        lightboxImg: document.getElementById("lightbox-img"),
        lightboxCaption: document.getElementById("lightbox-caption"),
        lightboxRepo: document.getElementById("lightbox-repo"),
        lightboxClose: document.getElementById("lightbox-close"),
        lightboxPrev: document.getElementById("lightbox-prev"),
        lightboxNext: document.getElementById("lightbox-next")
    };

    /* ---------- Helpers ---------- */
    function resolveInitialLang() {
        const params = new URLSearchParams(window.location.search);
        const paramLang = (params.get("lang") || "").toLowerCase();
        if (paramLang === "fr" || paramLang === "en") {
            try {
                localStorage.setItem(STORAGE_KEY, paramLang);
            } catch (_) {
                // Ignore storage restrictions
            }
            return paramLang;
        }

        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === "fr" || saved === "en") return saved;
        } catch (_) {
            // Ignore storage restrictions
        }
        return "en";
    }

    function getNested(obj, dottedKey) {
        return dottedKey.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
    }

    function t() {
        return DATA.i18n[state.lang] || DATA.i18n.en;
    }

    function createEl(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = text;
        return node;
    }

    function createExternalLink(href, className, text) {
        const a = createEl("a", className, text);
        a.href = href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        return a;
    }

    /* ---------- Static i18n Updates ---------- */
    function applyStaticTranslations() {
        const strings = t();
        document.documentElement.lang = state.lang === "fr" ? "fr-CA" : "en";
        document.title = strings.pageTitle;

        document.querySelectorAll("[data-i18n]").forEach((node) => {
            const key = node.getAttribute("data-i18n");
            const val = getNested(strings, key);
            if (typeof val === "string") {
                node.textContent = val;
            }
        });

        if (els.langToggle) {
            els.langToggle.setAttribute("aria-label", strings.langToggleAria);
            els.langToggle.querySelectorAll(".lang-pill").forEach((pill) => {
                pill.classList.toggle("is-active", pill.getAttribute("data-lang") === state.lang);
            });
        }
    }

    /* ---------- Render Hero Links ---------- */
    function renderHeroLinks() {
        if (!els.heroLinks) return;
        els.heroLinks.replaceChildren();

        DATA.heroLinks.forEach((item) => {
            if (!item.url || !item.url.trim()) return;
            const variantClass = item.variant === "primary" ? "btn btn-primary" : "btn btn-secondary";
            const label = item.label[state.lang] || item.label.en;
            els.heroLinks.appendChild(createExternalLink(item.url, variantClass, label));
        });
    }

    /* ---------- Render Category Filters ---------- */
    function renderFilters() {
        if (!els.filterBar) return;
        els.filterBar.replaceChildren();
        const strings = t();

        FILTER_KEYS.forEach((key) => {
            const count =
                key === "all"
                    ? DATA.apps.length
                    : DATA.apps.filter((app) => app.category === key).length;

            const btn = createEl("button", "filter-btn", `${strings.filters[key]} (${count})`);
            btn.type = "button";
            btn.setAttribute("role", "tab");
            btn.setAttribute("aria-selected", String(state.activeFilter === key));
            if (state.activeFilter === key) btn.classList.add("is-active");

            btn.addEventListener("click", () => {
                state.activeFilter = key;
                renderFilters();
                renderApps();
            });

            els.filterBar.appendChild(btn);
        });
    }

    /* ---------- App Card Media & Fallback ---------- */
    function buildFallbackNode(app) {
        const strings = t();
        const wrap = createEl("div", "app-fallback");
        wrap.appendChild(createEl("span", "app-fallback-title", app.name));
        wrap.appendChild(createEl("span", "app-fallback-sub", strings.actions.fallbackLabel));
        return wrap;
    }

    function renderAppMedia(mediaEl, app) {
        mediaEl.replaceChildren();
        const strings = t();
        const images = Array.isArray(app.images) ? app.images : [];
        const activeIdx = Math.min(state.cardImageIndex[app.id] || 0, Math.max(0, images.length - 1));
        const currentImg = images[activeIdx];

        if (!currentImg || !currentImg.src || state.brokenSrcs.has(currentImg.src)) {
            mediaEl.appendChild(buildFallbackNode(app));
            return;
        }

        const mediaBtn = createEl("button", "app-media-btn");
        mediaBtn.type = "button";
        mediaBtn.setAttribute("aria-label", `${app.name} — ${strings.actions.openGallery}`);

        const img = createEl("img", "app-thumb");
        img.src = currentImg.src;
        img.alt = (currentImg.caption && currentImg.caption[state.lang]) || app.name;
        img.loading = "lazy";
        img.decoding = "async";

        img.addEventListener("error", () => {
            state.brokenSrcs.add(currentImg.src);
            renderAppMedia(mediaEl, app);
        });

        mediaBtn.appendChild(img);
        mediaBtn.appendChild(createEl("span", "app-zoom-hint", `🔍 ${strings.actions.zoomHint}`));

        if (images.length > 1) {
            mediaBtn.appendChild(createEl("span", "app-gallery-badge", `${activeIdx + 1}/${images.length}`));
        }

        mediaBtn.addEventListener("click", () => openLightbox(app.id, activeIdx));
        mediaEl.appendChild(mediaBtn);

        if (images.length > 1) {
            const strip = createEl("div", "app-thumb-strip");
            images.forEach((_, idx) => {
                const dot = createEl("button", "app-thumb-dot");
                dot.type = "button";
                dot.setAttribute("aria-label", `${app.name} ${idx + 1}/${images.length}`);
                if (idx === activeIdx) dot.classList.add("is-active");
                dot.addEventListener("click", (ev) => {
                    ev.stopPropagation();
                    state.cardImageIndex[app.id] = idx;
                    renderAppMedia(mediaEl, app);
                });
                strip.appendChild(dot);
            });
            mediaEl.appendChild(strip);
        }
    }

    /* ---------- Render App Cards ---------- */
    function renderApps() {
        if (!els.appsGrid) return;
        els.appsGrid.replaceChildren();
        const strings = t();

        const filtered =
            state.activeFilter === "all"
                ? DATA.apps
                : DATA.apps.filter((app) => app.category === state.activeFilter);

        filtered.forEach((app) => {
            const card = createEl("article", "app-card");

            const media = createEl("div", "app-media");
            renderAppMedia(media, app);
            card.appendChild(media);

            const body = createEl("div", "app-body");

            const headerRow = createEl("div", "app-header-row");
            headerRow.appendChild(createEl("h3", "app-title", app.name));

            const catClass =
                app.category === "flagships" ? "app-category-tag is-flagship" : "app-category-tag";
            headerRow.appendChild(createEl("span", catClass, strings.categories[app.category] || app.category));
            body.appendChild(headerRow);

            body.appendChild(createEl("p", "app-summary", app.summary[state.lang] || app.summary.en));

            const tagList = createEl("ul", "tag-list");
            app.stack.forEach((tech) => {
                tagList.appendChild(createEl("li", "tag-pill", tech));
            });
            body.appendChild(tagList);

            const actions = createEl("div", "app-actions");
            actions.appendChild(createExternalLink(app.repo, "btn btn-primary btn-sm", strings.actions.viewGitHub));
            body.appendChild(actions);

            card.appendChild(body);
            els.appsGrid.appendChild(card);
        });
    }

    /* ---------- Render Homelab ---------- */
    function renderHomelab() {
        if (!els.homelabGrid) return;
        els.homelabGrid.replaceChildren();

        DATA.homelab.forEach((block) => {
            const card = createEl("article", "homelab-card");

            const icon = createEl("div", "homelab-icon", block.icon);
            icon.setAttribute("aria-hidden", "true");
            card.appendChild(icon);

            card.appendChild(createEl("h3", "homelab-title", block.title[state.lang] || block.title.en));

            const ul = createEl("ul", "homelab-list");
            (block.items[state.lang] || block.items.en).forEach((line) => {
                ul.appendChild(createEl("li", "", line));
            });
            card.appendChild(ul);

            els.homelabGrid.appendChild(card);
        });
    }

    /* ---------- Render Skills & KB Strip ---------- */
    function renderSkillsAndKb() {
        if (els.skillsGrid) {
            els.skillsGrid.replaceChildren();
            DATA.skillGroups.forEach((group) => {
                const card = createEl("article", "skill-card");
                card.appendChild(createEl("h3", "skill-card-title", group.title[state.lang] || group.title.en));

                const list = createEl("ul", "tag-list");
                group.skills.forEach((skill) => {
                    list.appendChild(createEl("li", "tag-pill", skill));
                });
                card.appendChild(list);

                els.skillsGrid.appendChild(card);
            });
        }

        if (els.kbLinks) {
            els.kbLinks.replaceChildren();
            const kbCopy = t().kbStrip;

            const textWrap = createEl("div");
            textWrap.appendChild(createEl("h3", "kb-strip-title", kbCopy.title));
            textWrap.appendChild(createEl("p", "kb-strip-sub", kbCopy.subtitle));

            const btnWrap = createEl("div", "kb-strip-actions");
            btnWrap.appendChild(createExternalLink(DATA.kbLinks.readmeEn, "btn btn-secondary btn-sm", kbCopy.readmeEn));
            btnWrap.appendChild(createExternalLink(DATA.kbLinks.readmeFr, "btn btn-secondary btn-sm", kbCopy.readmeFr));
            btnWrap.appendChild(createExternalLink(DATA.kbLinks.googleSites, "btn btn-primary btn-sm", kbCopy.googleSites));

            els.kbLinks.appendChild(textWrap);
            els.kbLinks.appendChild(btnWrap);
        }
    }

    /* ---------- Accessible Screenshot Lightbox ---------- */
    function getLightboxApp() {
        return DATA.apps.find((a) => a.id === state.lightbox.appId) || null;
    }

    function updateLightboxView() {
        const app = getLightboxApp();
        if (!app) return;

        const validImages = (app.images || []).filter((img) => img.src && !state.brokenSrcs.has(img.src));
        if (validImages.length === 0) {
            closeLightbox();
            return;
        }

        const idx = ((state.lightbox.imageIndex % validImages.length) + validImages.length) % validImages.length;
        state.lightbox.imageIndex = idx;

        const imgObj = validImages[idx];
        const captionText = (imgObj.caption && imgObj.caption[state.lang]) || app.name;

        els.lightboxTitle.textContent = app.name;
        els.lightboxCounter.textContent = validImages.length > 1 ? `${idx + 1} / ${validImages.length}` : "";
        els.lightboxImg.src = imgObj.src;
        els.lightboxImg.alt = captionText;
        els.lightboxCaption.textContent = captionText;
        els.lightboxRepo.href = app.repo;
        els.lightboxRepo.textContent = t().actions.viewGitHub;

        const showNav = validImages.length > 1;
        els.lightboxPrev.hidden = !showNav;
        els.lightboxNext.hidden = !showNav;
    }

    function openLightbox(appId, startIndex) {
        state.lightbox.appId = appId;
        state.lightbox.imageIndex = startIndex || 0;
        state.lightbox.lastFocused = document.activeElement;
        state.lightbox.isOpen = true;

        updateLightboxView();
        els.lightbox.hidden = false;
        document.body.classList.add("modal-open");
        els.lightboxClose.focus();
    }

    function closeLightbox() {
        if (!state.lightbox.isOpen) return;
        state.lightbox.isOpen = false;
        els.lightbox.hidden = true;
        els.lightboxImg.src = "";
        document.body.classList.remove("modal-open");

        if (state.lightbox.lastFocused && typeof state.lightbox.lastFocused.focus === "function") {
            state.lightbox.lastFocused.focus();
        }
    }

    function stepLightbox(delta) {
        if (!state.lightbox.isOpen) return;
        state.lightbox.imageIndex += delta;
        updateLightboxView();
    }

    /* ---------- Full Render & Events ---------- */
    function renderAll() {
        applyStaticTranslations();
        renderHeroLinks();
        renderFilters();
        renderApps();
        renderHomelab();
        renderSkillsAndKb();
        if (state.lightbox.isOpen) {
            updateLightboxView();
        }
    }

    function toggleLanguage() {
        state.lang = state.lang === "en" ? "fr" : "en";
        try {
            localStorage.setItem(STORAGE_KEY, state.lang);
        } catch (_) {
            // Ignore storage restrictions
        }
        const url = new URL(window.location.href);
        url.searchParams.set("lang", state.lang);
        window.history.replaceState({}, "", url.toString());
        renderAll();
    }

    function bindEvents() {
        if (els.langToggle) {
            els.langToggle.addEventListener("click", toggleLanguage);
        }

        if (els.lightboxClose) {
            els.lightboxClose.addEventListener("click", closeLightbox);
        }
        if (els.lightboxPrev) {
            els.lightboxPrev.addEventListener("click", () => stepLightbox(-1));
        }
        if (els.lightboxNext) {
            els.lightboxNext.addEventListener("click", () => stepLightbox(1));
        }

        document.querySelectorAll("[data-close-lightbox]").forEach((node) => {
            node.addEventListener("click", closeLightbox);
        });

        document.addEventListener("keydown", (ev) => {
            if (!state.lightbox.isOpen) return;
            if (ev.key === "Escape") {
                closeLightbox();
            } else if (ev.key === "ArrowLeft") {
                stepLightbox(-1);
            } else if (ev.key === "ArrowRight") {
                stepLightbox(1);
            }
        });
    }

    /* ---------- Init ---------- */
    bindEvents();
    renderAll();
})();