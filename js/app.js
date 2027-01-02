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
    const THEME_STORAGE_KEY = "color-scheme";
    const THEME_META = document.querySelector('meta[name="color-scheme"]');
    const THEME_COLOR_META = document.querySelector('meta[name="theme-color"]');
    const darkSchemeQuery = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
    const FILTER_KEYS = ["all", "flagships", "productivity", "media"];
    const FOCUS_KEYS = ["all", "m365", "automation", "sysadmin"];
    const SVG_NS = "http://www.w3.org/2000/svg";
    const TOPO_EDGES = [
        ["dc01", "network"],
        ["adcs", "network"],
        ["compute", "network"],
        ["messaging", "network"],
        ["dc01", "adcs"],
        ["dc01", "compute"],
        ["adcs", "messaging"]
    ];

    const initialFocus = resolveInitialFocus();

    const state = {
        lang: resolveInitialLang(),
        activeFocus: initialFocus,
        activeTopoNode: resolveTopologyNodeForFocus(initialFocus),
        activeFilter: "all",
        cardImageIndex: {},
        brokenSrcs: new Set(),
        lightbox: {
            isOpen: false,
            appId: null,
            imageIndex: 0,
            lastFocused: null
        },
        drawer: {
            isOpen: false,
            appId: null,
            lastFocused: null
        },
        githubMeta: null,
        palette: {
            isOpen: false,
            query: "",
            activeIndex: 0,
            filteredItems: [],
            lastFocused: null
        }
    };

    let copyToastTimer = null;
    let copyBtnTimer = null;
    let lastCopyMessage = "";
    let supportsDisplayTransition;

    /* ---------- DOM References ---------- */
    const els = {
        langToggle: document.getElementById("lang-toggle"),
        themeToggle: document.getElementById("theme-toggle"),
        cmdkTrigger: document.getElementById("cmdk-trigger"),
        cmdkTriggerKbd: document.getElementById("cmdk-trigger-kbd"),
        cmdkDialog: document.getElementById("cmdk-dialog"),
        cmdkInput: document.getElementById("cmdk-input"),
        cmdkClose: document.getElementById("cmdk-close"),
        cmdkList: document.getElementById("cmdk-list"),
        cmdkEmpty: document.getElementById("cmdk-empty"),
        heroLinks: document.getElementById("hero-links"),
        focusBar: document.getElementById("focus-bar"),
        copyToast: document.getElementById("copy-toast"),
        filterBar: document.getElementById("filter-bar"),
        appsGrid: document.getElementById("apps-grid"),
        homelabTopology: document.getElementById("homelab-topology"),
        homelabGrid: document.getElementById("homelab-grid"),
        homelabChecklist: document.getElementById("homelab-checklist"),
        whyGrid: document.getElementById("why-grid"),
        experienceTimeline: document.getElementById("experience-timeline"),
        certsEducation: document.getElementById("certs-education"),
        expDownloadPdf: document.getElementById("exp-download-pdf"),
        contactCard: document.getElementById("contact-card"),
        resumeTablist: document.getElementById("resume-tablist"),
        tabResume: document.getElementById("tab-resume"),
        tabLetter: document.getElementById("tab-letter"),
        panelResume: document.getElementById("panel-resume"),
        panelLetter: document.getElementById("panel-letter"),
        resumeDocRoot: document.getElementById("resume-doc-root"),
        letterDocRoot: document.getElementById("letter-doc-root"),
        resumeDownloadPdf: document.getElementById("resume-download-pdf"),
        resumePrintBtn: document.getElementById("resume-print-btn"),
        skillsGrid: document.getElementById("skills-grid"),
        kbLinks: document.getElementById("kb-links"),
        footerMeta: document.getElementById("footer-meta"),
        lightbox: document.getElementById("lightbox"),
        lightboxTitle: document.getElementById("lightbox-title"),
        lightboxCounter: document.getElementById("lightbox-counter"),
        lightboxImg: document.getElementById("lightbox-img"),
        lightboxCaption: document.getElementById("lightbox-caption"),
        lightboxRepo: document.getElementById("lightbox-repo"),
        lightboxClose: document.getElementById("lightbox-close"),
        lightboxPrev: document.getElementById("lightbox-prev"),
        lightboxNext: document.getElementById("lightbox-next"),
        caseDrawer: document.getElementById("case-drawer"),
        caseDrawerRole: document.getElementById("case-drawer-role"),
        caseDrawerTitle: document.getElementById("case-drawer-title"),
        caseDrawerClose: document.getElementById("case-drawer-close"),
        caseDrawerStack: document.getElementById("case-drawer-stack"),
        caseDrawerProblem: document.getElementById("case-drawer-problem"),
        caseDrawerArchitecture: document.getElementById("case-drawer-architecture"),
        caseDrawerSafety: document.getElementById("case-drawer-safety"),
        caseDrawerRepo: document.getElementById("case-drawer-repo")
    };

    /* ---------- Color Scheme (Two-State Dark / Light Override) ---------- */
    function getSystemScheme() {
        return darkSchemeQuery && darkSchemeQuery.matches ? "dark" : "light";
    }

    function getStoredScheme() {
        try {
            const val = localStorage.getItem(THEME_STORAGE_KEY);
            return val === "dark" || val === "light" ? val : null;
        } catch (_) {
            return null;
        }
    }

    function getEffectiveScheme() {
        return getStoredScheme() || getSystemScheme();
    }

    function applyColorScheme(storedValue) {
        if (THEME_META) {
            THEME_META.content = storedValue === "dark" || storedValue === "light" ? storedValue : "light dark";
        }
        const effective = storedValue === "dark" || storedValue === "light" ? storedValue : getSystemScheme();
        if (THEME_COLOR_META) {
            THEME_COLOR_META.content = effective === "light" ? "#f4f8ff" : "#060913";
        }
    }

    function toggleColorScheme() {
        const system = getSystemScheme();
        const target = getEffectiveScheme() === "dark" ? "light" : "dark";
        let nextStored = null;

        if (target !== system) {
            nextStored = target;
            try {
                localStorage.setItem(THEME_STORAGE_KEY, target);
            } catch (_) {
                // Ignore storage restrictions; still apply for this session
            }
        } else {
            try {
                localStorage.removeItem(THEME_STORAGE_KEY);
            } catch (_) {
                // Ignore storage restrictions
            }
        }

        applyColorScheme(nextStored);
    }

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

    function resolveInitialFocus() {
        const params = new URLSearchParams(window.location.search);
        const paramFocus = (params.get("focus") || "").toLowerCase();
        if (FOCUS_KEYS.includes(paramFocus) && DATA.focusModes && DATA.focusModes[paramFocus]) {
            return paramFocus;
        }
        return "all";
    }

    function resolveTopologyNodeForFocus(focusKey) {
        if (focusKey === "m365") return "messaging";
        if (focusKey === "automation") return "compute";
        if (focusKey === "sysadmin") return "dc01";
        return "dc01";
    }

    function createSvgEl(tag, attrs) {
        const node = document.createElementNS(SVG_NS, tag);
        if (attrs) {
            Object.entries(attrs).forEach(([k, v]) => {
                if (v !== undefined && v !== null) node.setAttribute(k, String(v));
            });
        }
        return node;
    }

    function getActiveFocusConfig() {
        if (DATA.focusModes && DATA.focusModes[state.activeFocus]) {
            return DATA.focusModes[state.activeFocus];
        }
        return (DATA.focusModes && DATA.focusModes.all) || {
            label: { en: "All", fr: "Vue d’ensemble" },
            banner: { en: "", fr: "" },
            priorityApps: [],
            homelabIndices: [],
            skillGroupIndices: []
        };
    }

    function syncUrlParams() {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", state.lang);
        if (state.activeFocus && state.activeFocus !== "all") {
            url.searchParams.set("focus", state.activeFocus);
        } else {
            url.searchParams.delete("focus");
        }
        window.history.replaceState({}, "", url.toString());
    }

    function getShareableUrl() {
        syncUrlParams();
        return window.location.href;
    }

    function canTransitionDisplay() {
        if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
        if (!window.CSS || !window.CSS.supports || !window.CSS.supports("transition-behavior", "allow-discrete") || !document.body) {
            return false;
        }
        const probe = document.createElement("div");
        probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
        document.body.appendChild(probe);
        getComputedStyle(probe).display;
        probe.style.display = "none";
        supportsDisplayTransition = getComputedStyle(probe).display === "block";
        probe.remove();
        return supportsDisplayTransition;
    }

    function supportsTopLayerExit() {
        return Boolean(
            window.CSS &&
            window.CSS.supports &&
            window.CSS.supports("overlay", "auto") &&
            canTransitionDisplay()
        );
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
        const isResumePage = document.body.getAttribute("data-page") === "resume";
        document.documentElement.lang = state.lang === "fr" ? "fr-CA" : "en";
        document.title = isResumePage && strings.resumePage
            ? strings.resumePage.pageTitle
            : strings.pageTitle;

        document.querySelectorAll("[data-i18n]").forEach((node) => {
            const key = node.getAttribute("data-i18n");
            const val = getNested(strings, key);
            if (typeof val === "string") {
                node.textContent = val;
            }
        });

        document.querySelectorAll("a[data-preserve-lang]").forEach((link) => {
            const rawHref = link.getAttribute("href") || "";
            if (!rawHref || rawHref.startsWith("#")) return;
            try {
                const targetUrl = new URL(rawHref, window.location.href);
                targetUrl.searchParams.set("lang", state.lang);
                link.setAttribute("href", targetUrl.pathname + targetUrl.search + targetUrl.hash);
            } catch (_) {
                // Keep original href
            }
        });

        if (els.langToggle) {
            els.langToggle.setAttribute("aria-label", strings.langToggleAria);
            els.langToggle.querySelectorAll(".lang-pill").forEach((pill) => {
                pill.classList.toggle("is-active", pill.getAttribute("data-lang") === state.lang);
            });
        }

        if (els.cmdkTrigger && strings.palette) {
            els.cmdkTrigger.setAttribute("aria-label", strings.palette.triggerLabel);
        }
        if (els.cmdkInput && strings.palette) {
            els.cmdkInput.placeholder = strings.palette.placeholder;
        }
        if (els.cmdkClose && strings.palette) {
            els.cmdkClose.setAttribute("aria-label", strings.palette.closeAria);
        }
        if (els.resumeTablist && strings.resumePage) {
            els.resumeTablist.setAttribute("aria-label", strings.resumePage.tablistAria);
        }
        updatePdfLinks();
    }

    function updatePdfLinks() {
        if (!DATA.profile || !DATA.profile.resumePdf) return;
        const href = DATA.profile.resumePdf[state.lang] || DATA.profile.resumePdf.en;
        const filename = href.split("/").pop() || "Jonathan-Decelles-Resume.pdf";
        [els.expDownloadPdf, els.resumeDownloadPdf].forEach((node) => {
            if (!node) return;
            node.setAttribute("href", href);
            node.setAttribute("download", filename);
        });
    }

    async function copyTextWithToast(text, successMsg, button, labelWhenCopied, defaultLabel) {
        let ok = false;
        try {
            if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
                await navigator.clipboard.writeText(text);
                ok = true;
            } else {
                ok = legacyCopy(text);
            }
        } catch (_) {
            ok = legacyCopy(text);
        }

        if (button) {
            button.removeAttribute("data-copied");
            button.removeAttribute("data-failed");
            button.setAttribute(ok ? "data-copied" : "data-failed", "");
            if (labelWhenCopied) {
                button.textContent = ok ? `✓ ${labelWhenCopied}` : defaultLabel;
            }
            setTimeout(() => {
                if (!button.isConnected) return;
                button.removeAttribute("data-copied");
                button.removeAttribute("data-failed");
                if (defaultLabel) button.textContent = defaultLabel;
            }, 2200);
        }

        showCopyToast(ok ? successMsg : t().focus.copyFailed, ok);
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

        const resumeBtn = createEl("a", "btn btn-secondary btn-sm", t().actions.viewResume);
        resumeBtn.href = `./resume.html?lang=${state.lang}`;
        els.heroLinks.appendChild(resumeBtn);

        if (DATA.profile && DATA.profile.resumePdf) {
            const pdfHref = DATA.profile.resumePdf[state.lang] || DATA.profile.resumePdf.en;
            const pdfBtn = createEl("a", "btn btn-secondary btn-sm");
            pdfBtn.href = pdfHref;
            pdfBtn.setAttribute("download", pdfHref.split("/").pop());
            const pdfIcon = createEl("span", "", "⬇");
            pdfIcon.setAttribute("aria-hidden", "true");
            pdfBtn.appendChild(pdfIcon);
            pdfBtn.appendChild(createEl("span", "", t().actions.downloadPdf));
            els.heroLinks.appendChild(pdfBtn);
        }

        const printBtn = createEl("button", "btn btn-secondary btn-sm hero-print-btn");
        printBtn.type = "button";
        const printIcon = createEl("span", "", "🖨️");
        printIcon.setAttribute("aria-hidden", "true");
        printBtn.appendChild(printIcon);
        printBtn.appendChild(createEl("span", "", t().actions.printPdf));
        printBtn.addEventListener("click", () => {
            if (state.lightbox.isOpen) closeLightbox();
            if (state.drawer.isOpen) closeCaseDrawer(true);
            window.print();
        });
        els.heroLinks.appendChild(printBtn);
    }

    /* ---------- Render Role Focus Bar & Copy Link ---------- */
    function legacyCopy(text) {
        const previousFocus = document.activeElement;
        const field = document.createElement("textarea");
        field.value = text;
        field.setAttribute("readonly", "");
        field.style.cssText = "position:fixed;inset-block-start:0;opacity:0;";
        document.body.appendChild(field);
        field.select();
        try {
            return document.execCommand("copy");
        } catch (_) {
            return false;
        } finally {
            field.remove();
            if (previousFocus && typeof previousFocus.focus === "function") {
                previousFocus.focus({ preventScroll: true });
            }
        }
    }

    function showCopyToast(message, ok) {
        if (!els.copyToast) return;
        clearTimeout(copyToastTimer);

        let text = message;
        if (text === lastCopyMessage) {
            text += "\u00A0";
        }
        lastCopyMessage = text;

        els.copyToast.classList.toggle("is-error", !ok);
        els.copyToast.textContent = "";
        els.copyToast.classList.add("is-visible");
        requestAnimationFrame(() => {
            els.copyToast.textContent = text;
        });

        copyToastTimer = setTimeout(() => {
            els.copyToast.classList.remove("is-visible", "is-error");
            els.copyToast.textContent = "";
        }, 2600);
    }

    async function copyTailoredLink(button) {
        const strings = t().focus;
        const url = getShareableUrl();
        let ok = false;

        try {
            if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
                await navigator.clipboard.writeText(url);
                ok = true;
            } else {
                ok = legacyCopy(url);
            }
        } catch (_) {
            ok = legacyCopy(url);
        }

        if (button) {
            clearTimeout(copyBtnTimer);
            button.removeAttribute("data-copied");
            button.removeAttribute("data-failed");
            button.setAttribute(ok ? "data-copied" : "data-failed", "");
            button.textContent = ok ? `✓ ${strings.copiedShort}` : strings.copyLink;
            copyBtnTimer = setTimeout(() => {
                if (!button.isConnected) return;
                button.removeAttribute("data-copied");
                button.removeAttribute("data-failed");
                button.textContent = t().focus.copyLink;
            }, 2200);
        }

        showCopyToast(ok ? strings.copySuccess : strings.copyFailed, ok);
    }

    function renderFocusBar() {
        if (!els.focusBar || !DATA.focusModes) return;
        els.focusBar.replaceChildren();
        const strings = t().focus;

        const row = createEl("div", "focus-bar-row");
        row.appendChild(createEl("span", "focus-bar-label", strings.label));

        const pills = createEl("div", "focus-pills");
        pills.setAttribute("role", "group");
        pills.setAttribute("aria-label", strings.ariaGroup);

        FOCUS_KEYS.forEach((key) => {
            const cfg = DATA.focusModes[key];
            if (!cfg) return;
            const label = (cfg.label && (cfg.label[state.lang] || cfg.label.en)) || key;
            const btn = createEl("button", "focus-pill", label);
            btn.type = "button";
            const isActive = state.activeFocus === key;
            btn.setAttribute("aria-pressed", String(isActive));
            if (isActive) btn.classList.add("is-active");

            btn.addEventListener("click", () => {
                if (state.activeFocus === key) return;
                state.activeFocus = key;
                state.activeFilter = "all";
                state.activeTopoNode = resolveTopologyNodeForFocus(key);
                syncUrlParams();
                renderFocusBar();
                renderFilters();
                renderApps();
                updateTopologySelection();
                renderHomelab();
                renderSkillsAndKb();
            });

            pills.appendChild(btn);
        });

        row.appendChild(pills);

        const copyBtn = createEl("button", "focus-copy-btn", strings.copyLink);
        copyBtn.type = "button";
        copyBtn.addEventListener("click", () => copyTailoredLink(copyBtn));
        row.appendChild(copyBtn);

        els.focusBar.appendChild(row);

        if (state.activeFocus !== "all") {
            const activeCfg = getActiveFocusConfig();
            const bannerText = activeCfg.banner && (activeCfg.banner[state.lang] || activeCfg.banner.en);
            if (bannerText) {
                els.focusBar.appendChild(createEl("p", "focus-banner", bannerText));
            }
        }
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
        const focusCfg = getActiveFocusConfig();
        const hasFocus = state.activeFocus !== "all";
        const priorityList = hasFocus && Array.isArray(focusCfg.priorityApps) ? focusCfg.priorityApps : [];
        const priorityIndex = new Map(priorityList.map((id, idx) => [id, idx]));

        const filtered =
            state.activeFilter === "all"
                ? DATA.apps.slice()
                : DATA.apps.filter((app) => app.category === state.activeFilter);

        const ordered = hasFocus
            ? filtered
                .map((app, origIdx) => ({
                    app,
                    origIdx,
                    rank: priorityIndex.has(app.id) ? priorityIndex.get(app.id) : Number.MAX_SAFE_INTEGER
                }))
                .sort((a, b) => (a.rank !== b.rank ? a.rank - b.rank : a.origIdx - b.origIdx))
                .map((entry) => entry.app)
            : filtered;

        const topMatchIds = new Set(
            hasFocus
                ? ordered
                    .filter((app) => priorityIndex.has(app.id))
                    .slice(0, 3)
                    .map((app) => app.id)
                : []
        );

        ordered.forEach((app) => {
            const isTopMatch = topMatchIds.has(app.id);
            const card = createEl("article", isTopMatch ? "app-card is-focus-match" : "app-card");
            card.setAttribute("data-app-id", app.id);

            const media = createEl("div", "app-media");
            renderAppMedia(media, app);
            card.appendChild(media);

            const body = createEl("div", "app-body");

            const headerRow = createEl("div", "app-header-row");
            headerRow.appendChild(createEl("h3", "app-title", app.name));

            const badges = createEl("div", "app-header-badges");
            if (isTopMatch) {
                badges.appendChild(createEl("span", "app-match-badge", `★ ${strings.focus.topMatch}`));
            }
            const catClass =
                app.category === "flagships" ? "app-category-tag is-flagship" : "app-category-tag";
            badges.appendChild(createEl("span", catClass, strings.categories[app.category] || app.category));
            headerRow.appendChild(badges);
            body.appendChild(headerRow);

            body.appendChild(createEl("p", "app-summary", app.summary[state.lang] || app.summary.en));

            const tagList = createEl("ul", "tag-list");
            app.stack.forEach((tech) => {
                tagList.appendChild(createEl("li", "tag-pill", tech));
            });
            body.appendChild(tagList);

            const repoMeta = state.githubMeta && state.githubMeta.repos && state.githubMeta.repos[app.id];
            if (repoMeta) {
                const metaRow = createEl("div", "app-meta");
                if (typeof repoMeta.pushedAt === "string" && /^\d{4}-\d{2}/.test(repoMeta.pushedAt)) {
                    const ym = repoMeta.pushedAt.slice(0, 7);
                    metaRow.appendChild(
                        createEl("span", "app-meta-pill", `${strings.meta.updatedPrefix} ${ym}`)
                    );
                }
                if (typeof repoMeta.latestRelease === "string" && repoMeta.latestRelease.trim()) {
                    metaRow.appendChild(
                        createEl("span", "app-meta-pill app-meta-pill-release", repoMeta.latestRelease.trim())
                    );
                }
                if (typeof repoMeta.stars === "number" && repoMeta.stars > 0) {
                    const starPill = createEl("span", "app-meta-pill app-meta-pill-stars", `★ ${repoMeta.stars}`);
                    starPill.setAttribute("aria-label", `${repoMeta.stars} ${strings.meta.starsAria}`);
                    metaRow.appendChild(starPill);
                }
                if (metaRow.childNodes.length > 0) {
                    body.appendChild(metaRow);
                }
            }

            body.appendChild(createEl("p", "print-only app-print-repo", app.repo));

            const actions = createEl("div", "app-actions");
            actions.appendChild(createExternalLink(app.repo, "btn btn-primary btn-sm", strings.actions.viewGitHub));

            if (app.caseStudy) {
                const archBtn = createEl("button", "btn btn-secondary btn-sm", strings.actions.architecture);
                archBtn.type = "button";
                archBtn.setAttribute("aria-haspopup", "dialog");
                archBtn.addEventListener("click", () => openCaseDrawer(app.id, archBtn));
                actions.appendChild(archBtn);
            }

            body.appendChild(actions);

            card.appendChild(body);
            els.appsGrid.appendChild(card);
        });
    }

    /* ---------- Interactive Homelab SVG Topology Map ---------- */
    function wrapSvgLabel(text, maxChars) {
        const limit = maxChars || 22;
        const words = String(text || "").split(/\s+/).filter(Boolean);
        const lines = [];
        let current = "";
        words.forEach((word) => {
            if (!current) {
                current = word;
            } else if ((current + " " + word).length <= limit) {
                current += " " + word;
            } else {
                lines.push(current);
                current = word;
            }
        });
        if (current) lines.push(current);
        if (lines.length > 2) {
            return [lines[0], lines.slice(1).join(" ")];
        }
        return lines;
    }

    function buildTopoPathD(fromNode, toNode) {
        const halfW = 113;
        const halfH = 37;
        const dx = toNode.x - fromNode.x;
        const dy = toNode.y - fromNode.y;

        if (dy === 0) {
            const x1 = fromNode.x + Math.sign(dx) * halfW;
            const x2 = toNode.x - Math.sign(dx) * halfW;
            return `M ${x1} ${fromNode.y} L ${x2} ${toNode.y}`;
        }
        if (dx === 0) {
            const y1 = fromNode.y + Math.sign(dy) * halfH;
            const y2 = toNode.y - Math.sign(dy) * halfH;
            return `M ${fromNode.x} ${y1} L ${toNode.x} ${y2}`;
        }

        const startX = fromNode.x + (dx > 0 ? halfW : -halfW);
        const endX = toNode.x + (dx > 0 ? -halfW : halfW);
        const startY = fromNode.y + (dy > 0 ? 10 : -10);
        const endY = toNode.y + (dy > 0 ? -12 : 12);
        const midX = (startX + endX) / 2;
        return `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;
    }

    function populateTopoInspector(inspectorEl, node) {
        if (!inspectorEl || !node) return;
        const strings = t().topology;
        inspectorEl.replaceChildren();

        const head = createEl("div", "topo-inspector-head");
        const titleWrap = createEl("div", "topo-inspector-title-wrap");
        titleWrap.appendChild(createEl("span", "topo-inspector-layer", (node.layer && (node.layer[state.lang] || node.layer.en)) || ""));
        const title = createEl("h4", "topo-inspector-title");
        const iconSpan = createEl("span", "topo-inspector-icon", node.icon || "");
        iconSpan.setAttribute("aria-hidden", "true");
        title.appendChild(iconSpan);
        title.appendChild(createEl("span", "", (node.label && (node.label[state.lang] || node.label.en)) || node.id));
        titleWrap.appendChild(title);
        head.appendChild(titleWrap);
        head.appendChild(createEl("span", "topo-inspector-kicker", strings.inspectorHeading));
        inspectorEl.appendChild(head);

        inspectorEl.appendChild(
            createEl("p", "topo-inspector-summary", (node.summary && (node.summary[state.lang] || node.summary.en)) || "")
        );

        const ul = createEl("ul", "topo-inspector-list");
        const details = (node.details && (node.details[state.lang] || node.details.en)) || [];
        details.forEach((line) => {
            ul.appendChild(createEl("li", "", line));
        });
        inspectorEl.appendChild(ul);

        const cmdsWrap = createEl("div", "topo-inspector-cmds");
        cmdsWrap.appendChild(createEl("span", "topo-cmds-label", strings.commandsHeading));
        const cmdList = createEl("ul", "tag-list");
        (node.commands || []).forEach((cmd) => {
            cmdList.appendChild(createEl("li", "tag-pill topo-cmd-pill", cmd));
        });
        cmdsWrap.appendChild(cmdList);
        inspectorEl.appendChild(cmdsWrap);
    }

    function updateTopologySelection() {
        const nodes = Array.isArray(DATA.homelabTopology) ? DATA.homelabTopology : [];
        if (!els.homelabTopology || !nodes.length) return;

        const selected = nodes.find((n) => n.id === state.activeTopoNode) || nodes[0];
        state.activeTopoNode = selected.id;

        els.homelabTopology.querySelectorAll(".topo-node").forEach((nodeEl) => {
            const isActive = nodeEl.getAttribute("data-node-id") === selected.id;
            nodeEl.classList.toggle("is-active", isActive);
            nodeEl.setAttribute("aria-pressed", String(isActive));
        });

        els.homelabTopology.querySelectorAll(".topo-link-group").forEach((linkEl) => {
            const from = linkEl.getAttribute("data-from");
            const to = linkEl.getAttribute("data-to");
            linkEl.classList.toggle("is-active-link", from === selected.id || to === selected.id);
        });

        const inspector = els.homelabTopology.querySelector("#topo-inspector");
        populateTopoInspector(inspector, selected);
    }

    function selectTopologyNode(nodeId) {
        state.activeTopoNode = nodeId;
        updateTopologySelection();
    }

    function renderHomelabTopology() {
        const nodes = Array.isArray(DATA.homelabTopology) ? DATA.homelabTopology : [];
        if (!els.homelabTopology || !nodes.length) return;

        els.homelabTopology.replaceChildren();
        const strings = t().topology;
        const nodeMap = new Map(nodes.map((n) => [n.id, n]));
        const selected = nodeMap.get(state.activeTopoNode) || nodes[0];
        state.activeTopoNode = selected.id;

        const header = createEl("div", "topo-header");
        header.appendChild(createEl("h3", "topo-heading", strings.title));
        header.appendChild(createEl("p", "topo-hint", strings.hint));
        els.homelabTopology.appendChild(header);

        const layout = createEl("div", "topo-layout");
        const canvasWrap = createEl("div", "topo-canvas-wrap");
        const svg = createSvgEl("svg", {
            class: "topo-svg",
            viewBox: "0 0 920 310",
            role: "group",
            "aria-label": strings.svgLabel
        });

        const edgesGroup = createSvgEl("g", { class: "topo-edges", "aria-hidden": "true" });
        TOPO_EDGES.forEach(([fromId, toId]) => {
            const fromNode = nodeMap.get(fromId);
            const toNode = nodeMap.get(toId);
            if (!fromNode || !toNode) return;
            const d = buildTopoPathD(fromNode, toNode);
            const group = createSvgEl("g", {
                class: fromId === selected.id || toId === selected.id ? "topo-link-group is-active-link" : "topo-link-group",
                "data-from": fromId,
                "data-to": toId
            });
            group.appendChild(createSvgEl("path", { class: "topo-link-base", d }));
            group.appendChild(createSvgEl("path", { class: "topo-link-pulse", d }));
            edgesGroup.appendChild(group);
        });
        svg.appendChild(edgesGroup);

        const nodesGroup = createSvgEl("g", { class: "topo-nodes" });
        nodes.forEach((node) => {
            const isActive = node.id === selected.id;
            const labelText = (node.label && (node.label[state.lang] || node.label.en)) || node.id;
            const layerText = (node.layer && (node.layer[state.lang] || node.layer.en)) || "";

            const g = createSvgEl("g", {
                class: isActive ? "topo-node is-active" : "topo-node",
                role: "button",
                tabindex: "0",
                "data-node-id": node.id,
                "aria-pressed": String(isActive),
                "aria-label": `${labelText} — ${layerText}`,
                transform: `translate(${node.x}, ${node.y})`
            });

            g.appendChild(createSvgEl("rect", {
                class: "topo-node-bg",
                x: -113,
                y: -37,
                width: 226,
                height: 74,
                rx: 14
            }));

            const layerEl = createSvgEl("text", {
                class: "topo-node-layer",
                x: 0,
                y: -15,
                "text-anchor": "middle",
                "aria-hidden": "true"
            });
            layerEl.textContent = layerText;
            g.appendChild(layerEl);

            const labelEl = createSvgEl("text", {
                class: "topo-node-label",
                x: 0,
                y: 5,
                "text-anchor": "middle",
                "aria-hidden": "true"
            });
            const lines = wrapSvgLabel(`${node.icon ? node.icon + " " : ""}${labelText}`, 24);
            lines.forEach((line, lineIdx) => {
                const tspan = createSvgEl("tspan", {
                    x: 0,
                    dy: lineIdx === 0 ? (lines.length === 1 ? "0.35em" : "0") : "1.22em"
                });
                tspan.textContent = line;
                labelEl.appendChild(tspan);
            });
            g.appendChild(labelEl);

            g.addEventListener("click", () => selectTopologyNode(node.id));
            g.addEventListener("keydown", (ev) => {
                if (ev.key === "Enter") {
                    ev.preventDefault();
                    selectTopologyNode(node.id);
                } else if (ev.key === " ") {
                    ev.preventDefault();
                }
            });
            g.addEventListener("keyup", (ev) => {
                if (ev.key === " ") {
                    selectTopologyNode(node.id);
                }
            });

            nodesGroup.appendChild(g);
        });
        svg.appendChild(nodesGroup);
        canvasWrap.appendChild(svg);
        layout.appendChild(canvasWrap);

        const inspector = createEl("div", "topo-inspector");
        inspector.id = "topo-inspector";
        inspector.setAttribute("aria-live", "polite");
        populateTopoInspector(inspector, selected);
        layout.appendChild(inspector);

        els.homelabTopology.appendChild(layout);
    }

    /* ---------- Recruiter Sections: Why Hire Me, Experience, Certs, Checklist, Contact & Resume ---------- */
    function renderWhyHireMe() {
        if (!els.whyGrid || !Array.isArray(DATA.whyHireMe)) return;
        els.whyGrid.replaceChildren();
        DATA.whyHireMe.forEach((item) => {
            const card = createEl("article", "why-card");
            const icon = createEl("div", "why-card-icon", item.icon || "★");
            icon.setAttribute("aria-hidden", "true");
            card.appendChild(icon);
            card.appendChild(createEl("h3", "why-card-title", item.title[state.lang] || item.title.en));
            card.appendChild(createEl("p", "why-card-text", item.text[state.lang] || item.text.en));
            els.whyGrid.appendChild(card);
        });
    }

    function renderExperienceAndCredentials() {
        if (els.experienceTimeline && Array.isArray(DATA.experience)) {
            els.experienceTimeline.replaceChildren();
            DATA.experience.forEach((job) => {
                const card = createEl("article", "exp-card");
                const head = createEl("div", "exp-header");
                head.appendChild(createEl("h3", "exp-role", job.role[state.lang] || job.role.en));
                head.appendChild(createEl("span", "exp-period", job.period[state.lang] || job.period.en));
                card.appendChild(head);
                card.appendChild(createEl("p", "exp-company", `${job.company} • ${job.location}`));
                if (job.context) {
                    card.appendChild(createEl("p", "exp-context", job.context[state.lang] || job.context.en));
                }
                const ul = createEl("ul", "exp-list");
                (job.bullets[state.lang] || job.bullets.en).forEach((line) => {
                    ul.appendChild(createEl("li", "", line));
                });
                card.appendChild(ul);
                els.experienceTimeline.appendChild(card);
            });
        }

        if (els.certsEducation) {
            els.certsEducation.replaceChildren();
            const strings = t();

            if (Array.isArray(DATA.certifications)) {
                const certsPanel = createEl("div", "creds-panel");
                certsPanel.appendChild(createEl("h3", "creds-heading", strings.sections.certsTitle));
                const grid = createEl("div", "cert-grid");
                DATA.certifications.forEach((cert) => {
                    const card = createEl("div", "cert-card");
                    const top = createEl("div", "cert-card-top");
                    top.appendChild(createEl("span", "cert-code", cert.code));
                    top.appendChild(createEl("span", "cert-status-badge", cert.status[state.lang] || cert.status.en));
                    card.appendChild(top);
                    card.appendChild(createEl("span", "cert-name", cert.name[state.lang] || cert.name.en));
                    card.appendChild(createEl("span", "cert-meta", `${cert.provider} • ${cert.period}`));
                    grid.appendChild(card);
                });
                certsPanel.appendChild(grid);
                els.certsEducation.appendChild(certsPanel);
            }

            if (Array.isArray(DATA.education)) {
                const eduPanel = createEl("div", "creds-panel");
                eduPanel.appendChild(createEl("h3", "creds-heading", strings.sections.educationTitle));
                const list = createEl("ul", "edu-list");
                DATA.education.forEach((edu) => {
                    const li = createEl("li", "edu-item");
                    const left = createEl("div");
                    left.appendChild(createEl("span", "edu-program", edu.program[state.lang] || edu.program.en));
                    left.appendChild(createEl("span", "edu-school", edu.school[state.lang] || edu.school.en));
                    li.appendChild(left);
                    li.appendChild(createEl("span", "edu-period", edu.period));
                    list.appendChild(li);
                });
                eduPanel.appendChild(list);
                els.certsEducation.appendChild(eduPanel);
            }
        }
    }

    function renderHomelabChecklist() {
        if (!els.homelabChecklist || !DATA.homelabChecklist) return;
        els.homelabChecklist.replaceChildren();
        els.homelabChecklist.appendChild(
            createEl("h3", "homelab-checklist-title", t().sections.homelabChecklistTitle)
        );
        const ul = createEl("ul", "homelab-checklist-grid");
        (DATA.homelabChecklist[state.lang] || DATA.homelabChecklist.en).forEach((line) => {
            ul.appendChild(createEl("li", "", line));
        });
        els.homelabChecklist.appendChild(ul);
    }

    function renderContactCard() {
        if (!els.contactCard || !DATA.profile) return;
        els.contactCard.replaceChildren();
        const p = DATA.profile;
        const strings = t();

        const watermark = createEl("span", "contact-card-watermark", "IT");
        watermark.setAttribute("aria-hidden", "true");
        els.contactCard.appendChild(watermark);

        const top = createEl("div", "contact-card-top");
        top.appendChild(createEl("h3", "contact-name", p.fullName));
        top.appendChild(createEl("p", "contact-role", p.roleHeadline[state.lang] || p.roleHeadline.en));
        top.appendChild(createEl("p", "contact-location", `📍 ${p.location[state.lang] || p.location.en}`));
        els.contactCard.appendChild(top);

        const grid = createEl("div", "contact-grid");
        const list = createEl("ul", "contact-list");

        const addRow = (iconText, href, displayText, isMail, withCopy) => {
            const li = createEl("li", "contact-row");
            const badge = createEl("span", "contact-icon-badge", iconText);
            badge.setAttribute("aria-hidden", "true");
            li.appendChild(badge);
            if (isMail) {
                const a = createEl("a", "contact-link", displayText);
                a.href = href;
                li.appendChild(a);
            } else {
                li.appendChild(createExternalLink(href, "contact-link", displayText));
            }
            if (withCopy) {
                const copyBtn = createEl("button", "contact-copy-btn", strings.actions.copyEmail);
                copyBtn.type = "button";
                copyBtn.addEventListener("click", () =>
                    copyTextWithToast(p.email, strings.actions.emailCopied, copyBtn, strings.focus.copiedShort, strings.actions.copyEmail)
                );
                li.appendChild(copyBtn);
            }
            list.appendChild(li);
        };

        addRow("✉", `mailto:${p.email}`, p.email, true, true);
        addRow("in", p.linkedin, p.linkedin, false, false);
        addRow("⌥", p.github, p.github, false, false);
        addRow("☁", p.msLearn, p.msLearn, false, false);
        addRow("🔗", p.googleSites, p.googleSites, false, false);
        grid.appendChild(list);

        const actions = createEl("div", "contact-actions");
        const resumeLink = createEl("a", "btn btn-primary btn-sm", strings.actions.viewResume);
        resumeLink.href = `./resume.html?lang=${state.lang}`;
        actions.appendChild(resumeLink);

        const pdfHref = p.resumePdf[state.lang] || p.resumePdf.en;
        const pdfLink = createEl("a", "btn btn-secondary btn-sm");
        pdfLink.href = pdfHref;
        pdfLink.setAttribute("download", pdfHref.split("/").pop());
        const dlIcon = createEl("span", "", "⬇");
        dlIcon.setAttribute("aria-hidden", "true");
        pdfLink.appendChild(dlIcon);
        pdfLink.appendChild(createEl("span", "", strings.actions.downloadPdf));
        actions.appendChild(pdfLink);
        grid.appendChild(actions);

        els.contactCard.appendChild(grid);

        const strip = createEl("div", "contact-specialty-strip");
        const shield = createEl("span", "contact-specialty-icon", "🛡");
        shield.setAttribute("aria-hidden", "true");
        strip.appendChild(shield);
        strip.appendChild(createEl("span", "", (p.specialtyStrip || []).join("  •  ")));
        els.contactCard.appendChild(strip);
    }

    function setResumeTab(docName, moveFocus) {
        if (!els.tabResume || !els.tabLetter || !els.panelResume || !els.panelLetter) return;
        const isLetter = docName === "letter";

        els.tabResume.setAttribute("aria-selected", String(!isLetter));
        els.tabResume.tabIndex = isLetter ? -1 : 0;
        els.tabLetter.setAttribute("aria-selected", String(isLetter));
        els.tabLetter.tabIndex = isLetter ? 0 : -1;

        if (isLetter) {
            els.panelResume.setAttribute("hidden", "until-found");
            els.panelResume.removeAttribute("tabindex");
            els.panelLetter.removeAttribute("hidden");
            els.panelLetter.setAttribute("tabindex", "0");
            if (moveFocus) els.tabLetter.focus();
        } else {
            els.panelLetter.setAttribute("hidden", "until-found");
            els.panelLetter.removeAttribute("tabindex");
            els.panelResume.removeAttribute("hidden");
            els.panelResume.setAttribute("tabindex", "0");
            if (moveFocus) els.tabResume.focus();
        }

        const url = new URL(window.location.href);
        url.searchParams.set("doc", isLetter ? "letter" : "resume");
        window.history.replaceState({}, "", url.toString());
    }

    function renderResumePage() {
        if (document.body.getAttribute("data-page") !== "resume" || !DATA.profile) return;
        const p = DATA.profile;
        const rp = t().resumePage;
        const strings = t();

        // 1. Resume Document
        if (els.resumeDocRoot) {
            els.resumeDocRoot.replaceChildren();

            const head = createEl("header", "resume-doc-header");
            head.appendChild(createEl("h2", "resume-doc-name", p.fullName));
            head.appendChild(createEl("p", "resume-doc-headline", p.roleHeadline[state.lang] || p.roleHeadline.en));

            const links = createEl("div", "resume-doc-links");
            const mail = createEl("a", "", p.email);
            mail.href = `mailto:${p.email}`;
            links.appendChild(mail);
            links.appendChild(createEl("span", "", "•"));
            links.appendChild(createEl("span", "", p.location[state.lang] || p.location.en));
            links.appendChild(createEl("span", "", "•"));
            links.appendChild(createExternalLink(p.linkedin, "", "linkedin.com/in/JonathanDecelles"));
            links.appendChild(createEl("span", "", "•"));
            links.appendChild(createExternalLink(p.github, "", "github.com/JDecelles1990"));
            links.appendChild(createEl("span", "", "•"));
            links.appendChild(createExternalLink(p.portfolio, "", "JDecelles1990.github.io"));
            head.appendChild(links);
            els.resumeDocRoot.appendChild(head);

            // Summary
            const sumSec = createEl("section", "resume-section");
            sumSec.appendChild(createEl("h3", "resume-section-title", rp.summaryHeading));
            sumSec.appendChild(createEl("p", "resume-summary-text", p.resumeSummary[state.lang] || p.resumeSummary.en));
            els.resumeDocRoot.appendChild(sumSec);

            // Experience
            const expSec = createEl("section", "resume-section");
            expSec.appendChild(createEl("h3", "resume-section-title", rp.experienceHeading));
            (DATA.experience || []).forEach((job) => {
                const wrap = createEl("div", "resume-exp-item");
                const row = createEl("div", "exp-header");
                row.appendChild(createEl("strong", "exp-role", `${job.role[state.lang] || job.role.en} — ${job.company}`));
                row.appendChild(createEl("span", "exp-period", job.period[state.lang] || job.period.en));
                wrap.appendChild(row);
                wrap.appendChild(createEl("p", "exp-context", `${job.location} • ${job.context[state.lang] || job.context.en}`));
                const ul = createEl("ul", "exp-list");
                (job.bullets[state.lang] || job.bullets.en).forEach((b) => ul.appendChild(createEl("li", "", b)));
                wrap.appendChild(ul);
                expSec.appendChild(wrap);
            });
            els.resumeDocRoot.appendChild(expSec);

            // Skills
            const skillSec = createEl("section", "resume-section");
            skillSec.appendChild(createEl("h3", "resume-section-title", rp.skillsHeading));
            const sWrap = createEl("div", "resume-skills-list");
            (DATA.skillGroups || []).forEach((g) => {
                const line = createEl("div");
                line.appendChild(createEl("strong", "", `${g.title[state.lang] || g.title.en}: `));
                line.appendChild(createEl("span", "", g.skills.join(", ")));
                sWrap.appendChild(line);
            });
            skillSec.appendChild(sWrap);
            els.resumeDocRoot.appendChild(skillSec);

            // Certifications (In Progress)
            const certSec = createEl("section", "resume-section");
            certSec.appendChild(createEl("h3", "resume-section-title", rp.certsHeading));
            const cGrid = createEl("div", "cert-grid");
            (DATA.certifications || []).forEach((cert) => {
                const c = createEl("div", "cert-card");
                const top = createEl("div", "cert-card-top");
                top.appendChild(createEl("span", "cert-code", cert.code));
                top.appendChild(createEl("span", "cert-status-badge", cert.status[state.lang] || cert.status.en));
                c.appendChild(top);
                c.appendChild(createEl("span", "cert-name", cert.name[state.lang] || cert.name.en));
                c.appendChild(createEl("span", "cert-meta", `${cert.provider} • ${cert.period}`));
                cGrid.appendChild(c);
            });
            certSec.appendChild(cGrid);
            els.resumeDocRoot.appendChild(certSec);

            // Education
            const eduSec = createEl("section", "resume-section");
            eduSec.appendChild(createEl("h3", "resume-section-title", rp.educationHeading));
            const eList = createEl("ul", "edu-list");
            (DATA.education || []).forEach((edu) => {
                const li = createEl("li", "edu-item");
                const left = createEl("div");
                left.appendChild(createEl("span", "edu-program", edu.program[state.lang] || edu.program.en));
                left.appendChild(createEl("span", "edu-school", edu.school[state.lang] || edu.school.en));
                li.appendChild(left);
                li.appendChild(createEl("span", "edu-period", edu.period));
                eList.appendChild(li);
            });
            eduSec.appendChild(eList);
            els.resumeDocRoot.appendChild(eduSec);

            // Flagship Projects
            const projSec = createEl("section", "resume-section");
            projSec.appendChild(createEl("h3", "resume-section-title", rp.projectsHeading));
            const pGrid = createEl("div", "resume-proj-grid");
            (DATA.apps || []).filter((a) => a.category === "flagships" || a.id === "f9sidebar" || a.id === "timespace").forEach((app) => {
                const item = createEl("div", "resume-proj-item");
                item.appendChild(createExternalLink(app.repo, "", `${app.name} ↗`));
                item.appendChild(createEl("p", "", app.summary[state.lang] || app.summary.en));
                pGrid.appendChild(item);
            });
            projSec.appendChild(pGrid);
            els.resumeDocRoot.appendChild(projSec);

            // Homelab Highlights
            const labSec = createEl("section", "resume-section");
            labSec.appendChild(createEl("h3", "resume-section-title", rp.homelabHeading));
            const labUl = createEl("ul", "exp-list");
            (DATA.homelabChecklist[state.lang] || DATA.homelabChecklist.en).forEach((line) => {
                labUl.appendChild(createEl("li", "", line));
            });
            labSec.appendChild(labUl);
            els.resumeDocRoot.appendChild(labSec);
        }

        // 2. Cover Letter Document
        if (els.letterDocRoot && DATA.coverLetter) {
            els.letterDocRoot.replaceChildren();
            const cl = DATA.coverLetter;

            const toolbar = createEl("div", "letter-toolbar");
            const copyBtn = createEl("button", "btn btn-secondary btn-sm", strings.actions.copyLetter);
            copyBtn.type = "button";
            copyBtn.addEventListener("click", () => {
                const text = [
                    `${rp.coverSubjectLabel} ${cl.subject[state.lang] || cl.subject.en}`,
                    "",
                    cl.salutation[state.lang] || cl.salutation.en,
                    "",
                    ...(cl.paragraphs[state.lang] || cl.paragraphs.en),
                    "",
                    cl.closing[state.lang] || cl.closing.en,
                    p.fullName,
                    p.email,
                    p.linkedin
                ].join("\n\n");
                copyTextWithToast(text, strings.actions.letterCopied, copyBtn, strings.focus.copiedShort, strings.actions.copyLetter);
            });
            toolbar.appendChild(copyBtn);
            els.letterDocRoot.appendChild(toolbar);

            const head = createEl("header", "resume-doc-header");
            head.appendChild(createEl("h2", "resume-doc-name", p.fullName));
            head.appendChild(createEl("p", "resume-doc-headline", p.roleHeadline[state.lang] || p.roleHeadline.en));
            const links = createEl("div", "resume-doc-links");
            links.appendChild(createEl("span", "", p.email));
            links.appendChild(createEl("span", "", "•"));
            links.appendChild(createEl("span", "", p.location[state.lang] || p.location.en));
            links.appendChild(createEl("span", "", "•"));
            links.appendChild(createEl("span", "", p.linkedin));
            head.appendChild(links);
            els.letterDocRoot.appendChild(head);

            els.letterDocRoot.appendChild(
                createEl("p", "letter-subject", `${rp.coverSubjectLabel} ${cl.subject[state.lang] || cl.subject.en}`)
            );

            const body = createEl("div", "letter-body");
            body.appendChild(createEl("p", "", cl.salutation[state.lang] || cl.salutation.en));
            (cl.paragraphs[state.lang] || cl.paragraphs.en).forEach((para) => {
                body.appendChild(createEl("p", "", para));
            });
            const sign = createEl("p", "letter-signoff");
            sign.appendChild(document.createTextNode(cl.closing[state.lang] || cl.closing.en));
            sign.appendChild(document.createElement("br"));
            sign.appendChild(createEl("strong", "", p.fullName));
            body.appendChild(sign);
            els.letterDocRoot.appendChild(body);
        }
    }

    /* ---------- Render Homelab ---------- */
    function renderHomelab() {
        if (!els.homelabGrid) return;
        els.homelabGrid.replaceChildren();
        const focusCfg = getActiveFocusConfig();
        const highlightSet = new Set(
            state.activeFocus !== "all" && Array.isArray(focusCfg.homelabIndices)
                ? focusCfg.homelabIndices
                : []
        );

        DATA.homelab.forEach((block, idx) => {
            const card = createEl(
                "article",
                highlightSet.has(idx) ? "homelab-card is-focus-highlight" : "homelab-card"
            );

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
            const focusCfg = getActiveFocusConfig();
            const highlightSet = new Set(
                state.activeFocus !== "all" && Array.isArray(focusCfg.skillGroupIndices)
                    ? focusCfg.skillGroupIndices
                    : []
            );

            DATA.skillGroups.forEach((group, idx) => {
                const card = createEl(
                    "article",
                    highlightSet.has(idx) ? "skill-card is-focus-highlight" : "skill-card"
                );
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
        if (state.palette.isOpen) {
            closeCommandPalette(true);
        }
        if (state.drawer.isOpen) {
            closeCaseDrawer(true);
        }
        document.dispatchEvent(new CustomEvent("jd:overlay-open"));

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

    /* ---------- Case-Study Slide-Over <dialog> Drawer ---------- */
    function getDrawerApp() {
        return DATA.apps.find((a) => a.id === state.drawer.appId && a.caseStudy) || null;
    }

    function updateCaseDrawerView() {
        const app = getDrawerApp();
        if (!app || !els.caseDrawer) return;
        const cs = app.caseStudy;
        const strings = t();

        els.caseDrawerRole.textContent = (cs.roleTag && (cs.roleTag[state.lang] || cs.roleTag.en)) || "";
        els.caseDrawerTitle.textContent = app.name;
        els.caseDrawerClose.setAttribute("aria-label", strings.actions.closeDrawer);

        els.caseDrawerStack.replaceChildren();
        (app.stack || []).forEach((tech) => {
            els.caseDrawerStack.appendChild(createEl("li", "tag-pill", tech));
        });

        els.caseDrawerProblem.textContent = (cs.problem && (cs.problem[state.lang] || cs.problem.en)) || "";

        els.caseDrawerArchitecture.replaceChildren();
        ((cs.architecture && (cs.architecture[state.lang] || cs.architecture.en)) || []).forEach((item) => {
            els.caseDrawerArchitecture.appendChild(createEl("li", "", item));
        });

        els.caseDrawerSafety.replaceChildren();
        ((cs.safety && (cs.safety[state.lang] || cs.safety.en)) || []).forEach((item) => {
            els.caseDrawerSafety.appendChild(createEl("li", "", item));
        });

        els.caseDrawerRepo.href = app.repo;
        els.caseDrawerRepo.textContent = strings.actions.viewGitHub;
    }

    function openCaseDrawer(appId, triggerEl) {
        if (!els.caseDrawer) return;
        const app = DATA.apps.find((a) => a.id === appId && a.caseStudy);
        if (!app) return;

        if (state.palette.isOpen) {
            closeCommandPalette(true);
        }
        if (state.lightbox.isOpen) {
            closeLightbox();
        }
        document.dispatchEvent(new CustomEvent("jd:overlay-open"));

        state.drawer.appId = appId;
        state.drawer.lastFocused = triggerEl || document.activeElement;
        state.drawer.isOpen = true;

        updateCaseDrawerView();
        els.caseDrawer.removeAttribute("data-closing");

        if (!els.caseDrawer.open) {
            els.caseDrawer.showModal();
        }
        els.caseDrawerClose.focus();
    }

    async function closeCaseDrawer(immediate) {
        if (!els.caseDrawer || !els.caseDrawer.open) return;

        if (immediate || supportsTopLayerExit()) {
            els.caseDrawer.removeAttribute("data-closing");
            els.caseDrawer.close();
            return;
        }

        if (els.caseDrawer.hasAttribute("data-closing")) return;
        els.caseDrawer.setAttribute("data-closing", "");

        const animations =
            typeof els.caseDrawer.getAnimations === "function"
                ? els.caseDrawer.getAnimations({ subtree: true })
                : [];
        if (animations.length > 0) {
            await Promise.race([
                Promise.allSettled(animations.map((a) => a.finished)),
                new Promise((resolve) => setTimeout(resolve, 450))
            ]);
        }

        if (!els.caseDrawer.hasAttribute("data-closing")) return;
        els.caseDrawer.removeAttribute("data-closing");
        if (els.caseDrawer.open) {
            els.caseDrawer.close();
        }
    }

    /* ---------- GitHub Repo Metadata Sync ---------- */
    function renderFooterMeta() {
        if (!els.footerMeta) return;
        const gen = state.githubMeta && state.githubMeta.generatedAt;
        if (typeof gen === "string" && /^\d{4}-\d{2}-\d{2}/.test(gen)) {
            els.footerMeta.textContent = `${t().meta.syncedPrefix} ${gen.slice(0, 10)}`;
            els.footerMeta.hidden = false;
        } else {
            els.footerMeta.hidden = true;
            els.footerMeta.textContent = "";
        }
    }

    async function loadGithubMeta() {
        if (window.location.protocol === "file:" || typeof window.fetch !== "function") {
            return;
        }
        try {
            const resp = await fetch("./js/github-meta.json", { cache: "no-cache" });
            if (!resp.ok) return;
            const parsed = await resp.json();
            if (!parsed || typeof parsed !== "object" || !parsed.repos || typeof parsed.repos !== "object") {
                return;
            }
            state.githubMeta = parsed;
            renderApps();
            renderFooterMeta();
        } catch (_) {
            // Fail silently with zero console errors
        }
    }

    /* ---------- Ctrl+K Command Palette ---------- */
    function normalizeSearch(str) {
        return String(str || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase();
    }

    function isSubsequence(needle, haystack) {
        let i = 0;
        for (let j = 0; j < haystack.length && i < needle.length; j++) {
            if (haystack[j] === needle[i]) i++;
        }
        return i === needle.length;
    }

    function scoreCommandItem(item, tokens) {
        if (tokens.length === 0) return 1;
        const titleNorm = normalizeSearch(item.title);
        const searchNorm = normalizeSearch(item.keywords);
        let total = 0;
        for (const tok of tokens) {
            if (titleNorm.startsWith(tok)) {
                total += 12;
            } else if (titleNorm.includes(tok)) {
                total += 8;
            } else if (searchNorm.includes(tok)) {
                total += 4;
            } else if (tok.length >= 2 && isSubsequence(tok, titleNorm)) {
                total += 2;
            } else {
                return 0;
            }
        }
        return total;
    }

    function jumpToAppCard(appId) {
        const app = DATA.apps.find((a) => a.id === appId);
        if (!app) return;
        if (state.activeFilter !== "all" && state.activeFilter !== app.category) {
            state.activeFilter = "all";
            renderFilters();
            renderApps();
        }
        const card = els.appsGrid && els.appsGrid.querySelector(`[data-app-id="${appId}"]`);
        if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
            card.classList.add("is-jump-flash");
            setTimeout(() => card.classList.remove("is-jump-flash"), 1400);
        }
    }

    function jumpToTopologyNode(nodeId) {
        state.activeTopoNode = nodeId;
        updateTopologySelection();
        const section = document.getElementById("homelab-topology") || document.getElementById("homelab");
        if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        setTimeout(() => {
            const nodeEl = els.homelabTopology && els.homelabTopology.querySelector(`.topo-node[data-node-id="${nodeId}"]`);
            if (nodeEl && typeof nodeEl.focus === "function") {
                nodeEl.focus({ preventScroll: true });
            }
        }, 120);
    }

    function openExternalUrl(url) {
        window.open(url, "_blank", "noopener,noreferrer");
    }

    function buildCommandItems() {
        const strings = t().palette;
        const groups = strings.groups;
        const badges = strings.itemBadges;
        const cmds = strings.commands;
        const items = [];

        // 1. Apps (jump, Architecture drawer for flagships, GitHub repo)
        DATA.apps.forEach((app) => {
            const stackText = (app.stack || []).join(" ");
            const kw = `${app.name} ${app.id} ${app.category} ${stackText} ${app.summary.en} ${app.summary.fr}`;
            items.push({
                id: `app-jump-${app.id}`,
                group: "apps",
                groupLabel: groups.apps,
                icon: "🧩",
                title: app.name,
                subtitle: (app.stack || []).slice(0, 3).join(" • "),
                badge: badges.jumpApp,
                keywords: `${kw} app application`,
                run: () => jumpToAppCard(app.id)
            });

            if (app.caseStudy) {
                items.push({
                    id: `app-arch-${app.id}`,
                    group: "apps",
                    groupLabel: groups.apps,
                    icon: "🛡️",
                    title: `${cmds.openArchPrefix} ${app.name}`,
                    subtitle: app.caseStudy.roleTag[state.lang] || app.caseStudy.roleTag.en,
                    badge: badges.architecture,
                    keywords: `${kw} architecture safety security securite case study`,
                    run: () => openCaseDrawer(app.id, els.cmdkTrigger)
                });
            }

            items.push({
                id: `app-repo-${app.id}`,
                group: "apps",
                groupLabel: groups.apps,
                icon: "↗",
                title: `${cmds.openRepoPrefix} ${app.name}`,
                subtitle: app.repo,
                badge: badges.openRepo,
                keywords: `${kw} github repo repository depot code source`,
                run: () => openExternalUrl(app.repo)
            });
        });

        // 2. Homelab Topology Nodes
        (DATA.homelabTopology || []).forEach((node) => {
            const nodeTitle = node.label[state.lang] || node.label.en;
            const nodeLayer = node.layer[state.lang] || node.layer.en;
            const kw = [
                node.id,
                node.label.en,
                node.label.fr,
                node.layer.en,
                node.layer.fr,
                node.summary.en,
                node.summary.fr,
                (node.commands || []).join(" ")
            ].join(" ");
            items.push({
                id: `topo-${node.id}`,
                group: "homelab",
                groupLabel: groups.homelab,
                icon: node.icon || "🖥️",
                title: nodeTitle,
                subtitle: nodeLayer,
                badge: badges.topologyNode,
                keywords: `${kw} homelab lab topology topologie server`,
                run: () => jumpToTopologyNode(node.id)
            });
        });

        // 3. Role Focus Lenses
        FOCUS_KEYS.forEach((key) => {
            const cfg = DATA.focusModes && DATA.focusModes[key];
            if (!cfg) return;
            items.push({
                id: `focus-${key}`,
                group: "focus",
                groupLabel: groups.focus,
                icon: "🎯",
                title: cfg.label[state.lang] || cfg.label.en,
                subtitle: cfg.banner[state.lang] || cfg.banner.en,
                badge: badges.focusLens,
                keywords: `${key} ${cfg.label.en} ${cfg.label.fr} ${cfg.banner.en} ${cfg.banner.fr} focus lens role recruteur`,
                run: () => {
                    state.activeFocus = key;
                    state.activeFilter = "all";
                    state.activeTopoNode = resolveTopologyNodeForFocus(key);
                    syncUrlParams();
                    renderFocusBar();
                    renderFilters();
                    renderApps();
                    updateTopologySelection();
                    renderHomelab();
                    renderSkillsAndKb();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }
            });
        });

        // 4. Quick Actions & Direct External Links
        items.push(
            {
                id: "act-lang",
                group: "actions",
                groupLabel: groups.actions,
                icon: "🌐",
                title: cmds.switchLang,
                subtitle: "EN / FR-CA",
                badge: badges.action,
                keywords: "switch language lang changer langue english french francais anglais en fr",
                run: () => toggleLanguage()
            },
            {
                id: "act-theme",
                group: "actions",
                groupLabel: groups.actions,
                icon: "🌓",
                title: cmds.toggleTheme,
                subtitle: "Dark / Light",
                badge: badges.action,
                keywords: "switch theme dark light mode sombre clair appearance apparence color scheme",
                run: () => toggleColorScheme()
            },
            {
                id: "act-fx",
                group: "actions",
                groupLabel: groups.actions,
                icon: "✨",
                title: cmds.toggleFx,
                subtitle: "Aurora & 3D Tilt",
                badge: badges.action,
                keywords: "toggle neon fx aurora animation eco reduced motion effets",
                run: () => {
                    const fxBtn = document.getElementById("fx-toggle");
                    if (fxBtn) fxBtn.click();
                }
            },
            {
                id: "act-copy",
                group: "actions",
                groupLabel: groups.actions,
                icon: "📋",
                title: cmds.copyLink,
                subtitle: "?lang= & ?focus=",
                badge: badges.action,
                keywords: "copy url link share tailored copier lien partage",
                run: () => copyTailoredLink(null)
            },
            {
                id: "act-print",
                group: "actions",
                groupLabel: groups.actions,
                icon: "🖨️",
                title: cmds.printPdf,
                subtitle: "window.print()",
                badge: badges.action,
                keywords: "print pdf save resume imprimer exporter",
                run: () => setTimeout(() => window.print(), 60)
            },
            {
                id: "act-resume",
                group: "actions",
                groupLabel: groups.actions,
                icon: "📄",
                title: cmds.openResume,
                subtitle: "resume.html (CV + Cover Letter)",
                badge: badges.action,
                keywords: "resume cv cover letter lettre presentation download pdf",
                run: () => {
                    window.location.href = `./resume.html?lang=${state.lang}`;
                }
            },
            {
                id: "act-email",
                group: "actions",
                groupLabel: groups.actions,
                icon: "✉",
                title: cmds.copyEmail,
                subtitle: DATA.profile ? DATA.profile.email : "",
                badge: badges.action,
                keywords: "copy email courriel mail contact hotmail",
                run: () => {
                    if (DATA.profile) {
                        copyTextWithToast(DATA.profile.email, t().actions.emailCopied, null, "", "");
                    }
                }
            },
            {
                id: "act-exp",
                group: "actions",
                groupLabel: groups.actions,
                icon: "💼",
                title: cmds.jumpExperience,
                subtitle: "Hilo Tech • Shaw / Rogers • Certs",
                badge: badges.action,
                keywords: "experience employment history hilo tech shaw rogers certifications education",
                run: () => {
                    const sec = document.getElementById("experience");
                    if (sec) sec.scrollIntoView({ behavior: "smooth" });
                    else window.location.href = `./index.html?lang=${state.lang}#experience`;
                }
            },
            {
                id: "act-contact",
                group: "actions",
                groupLabel: groups.actions,
                icon: "📇",
                title: cmds.jumpContact,
                subtitle: "Email • LinkedIn • GitHub",
                badge: badges.action,
                keywords: "contact card linkedin github email courriel",
                run: () => {
                    const sec = document.getElementById("contact");
                    if (sec) sec.scrollIntoView({ behavior: "smooth" });
                    else window.location.href = `./index.html?lang=${state.lang}#contact`;
                }
            },
            {
                id: "act-mochi",
                group: "actions",
                groupLabel: groups.actions,
                icon: "🐱",
                title: cmds.toggleMochi,
                subtitle: "Mochi Companion",
                badge: badges.action,
                keywords: "mochi cat buddy companion mascot show hide afficher masquer",
                run: () => document.dispatchEvent(new CustomEvent("jd:toggle-mochi"))
            },
            {
                id: "ext-github",
                group: "actions",
                groupLabel: groups.actions,
                icon: "↗",
                title: cmds.githubProfile,
                subtitle: "https://github.com/JDecelles1990",
                badge: badges.external,
                keywords: "github profile profil repositories code",
                run: () => openExternalUrl("https://github.com/JDecelles1990")
            },
            {
                id: "ext-linkedin",
                group: "actions",
                groupLabel: groups.actions,
                icon: "↗",
                title: cmds.linkedinProfile,
                subtitle: "https://www.linkedin.com/in/JonathanDecelles",
                badge: badges.external,
                keywords: "linkedin profile profil network",
                run: () => openExternalUrl("https://www.linkedin.com/in/JonathanDecelles")
            },
            {
                id: "ext-mslearn",
                group: "actions",
                groupLabel: groups.actions,
                icon: "↗",
                title: cmds.msLearn,
                subtitle: "https://learn.microsoft.com/en-us/users/JonathanDecelles1990",
                badge: badges.external,
                keywords: "microsoft learn az-900 azure certifications",
                run: () => openExternalUrl("https://learn.microsoft.com/en-us/users/JonathanDecelles1990")
            },
            {
                id: "ext-kb",
                group: "actions",
                groupLabel: groups.actions,
                icon: "↗",
                title: cmds.googleSitesKb,
                subtitle: "https://sites.google.com/view/jonathandecelles/home",
                badge: badges.external,
                keywords: "google sites kb knowledge base base de connaissances docs",
                run: () => openExternalUrl("https://sites.google.com/view/jonathandecelles/home")
            }
        );

        return items;
    }

    function setActiveCommandIndex(idx) {
        const list = state.palette.filteredItems;
        if (!els.cmdkList || !list.length) {
            if (els.cmdkInput) els.cmdkInput.removeAttribute("aria-activedescendant");
            return;
        }
        const bounded = ((idx % list.length) + list.length) % list.length;
        state.palette.activeIndex = bounded;

        els.cmdkList.querySelectorAll(".cmdk-option").forEach((opt) => {
            const optIdx = Number(opt.getAttribute("data-index"));
            const isSel = optIdx === bounded;
            opt.classList.toggle("is-selected", isSel);
            opt.setAttribute("aria-selected", String(isSel));
            if (isSel) {
                if (els.cmdkInput) els.cmdkInput.setAttribute("aria-activedescendant", opt.id);
                opt.scrollIntoView({ block: "nearest" });
            }
        });
    }

    function executeCommandItem(item) {
        if (!item) return;
        closeCommandPalette(true);
        item.run();
    }

    function renderCommandResults() {
        if (!els.cmdkList || !els.cmdkEmpty) return;
        const queryNorm = normalizeSearch(state.palette.query).trim();
        const tokens = queryNorm ? queryNorm.split(/\s+/).filter(Boolean) : [];
        const allItems = buildCommandItems();

        const scored = allItems
            .map((item, origIdx) => ({ item, origIdx, score: scoreCommandItem(item, tokens) }))
            .filter((entry) => entry.score > 0);

        if (tokens.length > 0) {
            scored.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.origIdx - b.origIdx));
        }

        const filtered = scored.map((entry) => entry.item);
        state.palette.filteredItems = filtered;
        els.cmdkList.replaceChildren();

        if (!filtered.length) {
            els.cmdkEmpty.hidden = false;
            state.palette.activeIndex = 0;
            if (els.cmdkInput) els.cmdkInput.removeAttribute("aria-activedescendant");
            return;
        }

        els.cmdkEmpty.hidden = true;
        let lastGroup = "";
        filtered.forEach((item, idx) => {
            if (tokens.length === 0 && item.group !== lastGroup) {
                lastGroup = item.group;
                const heading = createEl("div", "cmdk-group-heading", item.groupLabel);
                heading.setAttribute("aria-hidden", "true");
                els.cmdkList.appendChild(heading);
            }

            const opt = createEl("div", "cmdk-option");
            opt.id = `cmdk-opt-${idx}`;
            opt.setAttribute("role", "option");
            opt.setAttribute("data-index", String(idx));
            opt.setAttribute("aria-selected", "false");

            const main = createEl("div", "cmdk-option-main");
            const icon = createEl("span", "cmdk-option-icon", item.icon || "•");
            icon.setAttribute("aria-hidden", "true");
            main.appendChild(icon);

            const textWrap = createEl("div", "cmdk-option-text");
            textWrap.appendChild(createEl("span", "cmdk-option-title", item.title));
            if (item.subtitle) {
                textWrap.appendChild(createEl("span", "cmdk-option-sub", item.subtitle));
            }
            main.appendChild(textWrap);
            opt.appendChild(main);

            if (item.badge) {
                opt.appendChild(createEl("span", "cmdk-option-badge", item.badge));
            }

            opt.addEventListener("pointerenter", () => setActiveCommandIndex(idx));
            opt.addEventListener("click", () => executeCommandItem(item));
            els.cmdkList.appendChild(opt);
        });

        setActiveCommandIndex(0);
    }

    function openCommandPalette(triggerEl) {
        if (!els.cmdkDialog) return;

        if (state.lightbox.isOpen) {
            closeLightbox();
        }
        if (state.drawer.isOpen) {
            closeCaseDrawer(true);
        }
        document.dispatchEvent(new CustomEvent("jd:overlay-open"));

        state.palette.lastFocused = triggerEl || document.activeElement;
        state.palette.isOpen = true;
        state.palette.query = "";
        if (els.cmdkInput) {
            els.cmdkInput.value = "";
        }

        renderCommandResults();
        els.cmdkDialog.removeAttribute("data-closing");
        if (!els.cmdkDialog.open) {
            els.cmdkDialog.showModal();
        }
        if (els.cmdkInput) {
            els.cmdkInput.focus();
        }
    }

    async function closeCommandPalette(immediate) {
        if (!els.cmdkDialog || !els.cmdkDialog.open) return;

        if (immediate || supportsTopLayerExit()) {
            els.cmdkDialog.removeAttribute("data-closing");
            els.cmdkDialog.close();
            return;
        }

        if (els.cmdkDialog.hasAttribute("data-closing")) return;
        els.cmdkDialog.setAttribute("data-closing", "");

        const animations =
            typeof els.cmdkDialog.getAnimations === "function"
                ? els.cmdkDialog.getAnimations({ subtree: true })
                : [];
        if (animations.length > 0) {
            await Promise.race([
                Promise.allSettled(animations.map((a) => a.finished)),
                new Promise((resolve) => setTimeout(resolve, 400))
            ]);
        }

        if (!els.cmdkDialog.hasAttribute("data-closing")) return;
        els.cmdkDialog.removeAttribute("data-closing");
        if (els.cmdkDialog.open) {
            els.cmdkDialog.close();
        }
    }

    /* ---------- Full Render & Events ---------- */
    function renderAll() {
        applyStaticTranslations();
        renderHeroLinks();
        renderWhyHireMe();
        renderExperienceAndCredentials();
        renderFocusBar();
        renderFilters();
        renderApps();
        renderHomelabTopology();
        renderHomelab();
        renderHomelabChecklist();
        renderSkillsAndKb();
        renderContactCard();
        renderResumePage();
        renderFooterMeta();
        if (state.lightbox.isOpen) {
            updateLightboxView();
        }
        if (state.drawer.isOpen) {
            updateCaseDrawerView();
        }
        if (state.palette.isOpen) {
            renderCommandResults();
        }
    }

    function toggleLanguage() {
        state.lang = state.lang === "en" ? "fr" : "en";
        try {
            localStorage.setItem(STORAGE_KEY, state.lang);
        } catch (_) {
            // Ignore storage restrictions
        }
        syncUrlParams();
        renderAll();
        document.dispatchEvent(new CustomEvent("jd:lang-change", { detail: { lang: state.lang } }));
    }

    function bindEvents() {
        if (els.langToggle) {
            els.langToggle.addEventListener("click", toggleLanguage);
        }

        if (els.themeToggle) {
            els.themeToggle.addEventListener("click", toggleColorScheme);
        }

        window.addEventListener("storage", (ev) => {
            if (ev.key === THEME_STORAGE_KEY) {
                applyColorScheme(getStoredScheme());
            }
        });

        if (darkSchemeQuery) {
            const onSystemSchemeChange = () => {
                applyColorScheme(getStoredScheme());
            };
            if (typeof darkSchemeQuery.addEventListener === "function") {
                darkSchemeQuery.addEventListener("change", onSystemSchemeChange);
            } else if (typeof darkSchemeQuery.addListener === "function") {
                darkSchemeQuery.addListener(onSystemSchemeChange);
            }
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

        if (els.caseDrawerClose) {
            els.caseDrawerClose.addEventListener("click", () => closeCaseDrawer(false));
        }

        if (els.caseDrawer) {
            els.caseDrawer.addEventListener("cancel", (ev) => {
                ev.preventDefault();
                closeCaseDrawer(false);
            });

            els.caseDrawer.addEventListener("close", () => {
                els.caseDrawer.removeAttribute("data-closing");
                els.caseDrawer.returnValue = "";
                const toRestore = state.drawer.lastFocused;
                state.drawer.isOpen = false;
                state.drawer.lastFocused = null;
                if (toRestore && toRestore.isConnected && typeof toRestore.focus === "function") {
                    toRestore.focus({ preventScroll: true });
                }
            });

            // Light-dismiss fallback for browsers without <dialog closedby="any">
            if (!("closedBy" in HTMLDialogElement.prototype)) {
                const isOutside = (ev, dialog) => {
                    const r = dialog.getBoundingClientRect();
                    return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
                };
                let pressedOutside = false;
                els.caseDrawer.addEventListener("pointerdown", (ev) => {
                    pressedOutside = isOutside(ev, els.caseDrawer);
                });
                els.caseDrawer.addEventListener("pointerup", (ev) => {
                    if (pressedOutside && isOutside(ev, els.caseDrawer)) {
                        closeCaseDrawer(false);
                    }
                    pressedOutside = false;
                });
            }
        }

        if (els.resumePrintBtn) {
            els.resumePrintBtn.addEventListener("click", () => window.print());
        }

        if (els.tabResume && els.tabLetter && els.panelResume && els.panelLetter) {
            const initialDoc = (new URLSearchParams(window.location.search).get("doc") || "").toLowerCase();
            setResumeTab(initialDoc === "letter" ? "letter" : "resume", false);

            els.tabResume.addEventListener("click", () => setResumeTab("resume", false));
            els.tabLetter.addEventListener("click", () => setResumeTab("letter", false));
            els.panelResume.addEventListener("beforematch", () => setResumeTab("resume", false));
            els.panelLetter.addEventListener("beforematch", () => setResumeTab("letter", false));

            els.resumeTablist.addEventListener("keydown", (ev) => {
                if (ev.key === "ArrowRight" || ev.key === "ArrowLeft" || ev.key === "Home" || ev.key === "End") {
                    ev.preventDefault();
                    if (ev.key === "Home") {
                        setResumeTab("resume", true);
                    } else if (ev.key === "End") {
                        setResumeTab("letter", true);
                    } else {
                        const currentlyLetter = els.tabLetter.getAttribute("aria-selected") === "true";
                        setResumeTab(currentlyLetter ? "resume" : "letter", true);
                    }
                }
            });
        }

        if (els.cmdkTriggerKbd) {
            const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || "");
            els.cmdkTriggerKbd.textContent = isApple ? "⌘K" : "Ctrl+K";
        }

        if (els.cmdkTrigger) {
            els.cmdkTrigger.addEventListener("click", () => openCommandPalette(els.cmdkTrigger));
        }
        if (els.cmdkClose) {
            els.cmdkClose.addEventListener("click", () => closeCommandPalette(false));
        }
        if (els.cmdkInput) {
            els.cmdkInput.addEventListener("input", () => {
                state.palette.query = els.cmdkInput.value;
                renderCommandResults();
            });
            els.cmdkInput.addEventListener("keydown", (ev) => {
                if (ev.key === "ArrowDown") {
                    ev.preventDefault();
                    setActiveCommandIndex(state.palette.activeIndex + 1);
                } else if (ev.key === "ArrowUp") {
                    ev.preventDefault();
                    setActiveCommandIndex(state.palette.activeIndex - 1);
                } else if (ev.key === "Home") {
                    ev.preventDefault();
                    setActiveCommandIndex(0);
                } else if (ev.key === "End") {
                    ev.preventDefault();
                    setActiveCommandIndex(state.palette.filteredItems.length - 1);
                } else if (ev.key === "Enter") {
                    const active = state.palette.filteredItems[state.palette.activeIndex];
                    if (active) {
                        ev.preventDefault();
                        executeCommandItem(active);
                    }
                }
            });
        }
        if (els.cmdkDialog) {
            els.cmdkDialog.addEventListener("cancel", (ev) => {
                ev.preventDefault();
                closeCommandPalette(false);
            });
            els.cmdkDialog.addEventListener("close", () => {
                els.cmdkDialog.removeAttribute("data-closing");
                els.cmdkDialog.returnValue = "";
                const toRestore = state.palette.lastFocused;
                state.palette.isOpen = false;
                state.palette.lastFocused = null;
                if (toRestore && toRestore.isConnected && typeof toRestore.focus === "function") {
                    toRestore.focus({ preventScroll: true });
                }
            });
            if (!("closedBy" in HTMLDialogElement.prototype)) {
                const isOutside = (ev, dialog) => {
                    const r = dialog.getBoundingClientRect();
                    return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
                };
                let pressedOutside = false;
                els.cmdkDialog.addEventListener("pointerdown", (ev) => {
                    pressedOutside = isOutside(ev, els.cmdkDialog);
                });
                els.cmdkDialog.addEventListener("pointerup", (ev) => {
                    if (pressedOutside && isOutside(ev, els.cmdkDialog)) {
                        closeCommandPalette(false);
                    }
                    pressedOutside = false;
                });
            }
        }

        document.addEventListener("keydown", (ev) => {
            // Global Ctrl+K / Cmd+K shortcut
            if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
                ev.preventDefault();
                if (state.palette.isOpen) {
                    closeCommandPalette(false);
                } else {
                    openCommandPalette(document.activeElement);
                }
                return;
            }

            // "/" shortcut when not typing in an input or inside another open overlay
            if (ev.key === "/" && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
                const target = ev.target;
                const isEditable =
                    target &&
                    (target.tagName === "INPUT" ||
                        target.tagName === "TEXTAREA" ||
                        target.tagName === "SELECT" ||
                        target.isContentEditable);
                if (!isEditable && !state.palette.isOpen && !state.drawer.isOpen && !state.lightbox.isOpen) {
                    ev.preventDefault();
                    openCommandPalette(document.activeElement);
                    return;
                }
            }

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
    applyColorScheme(getStoredScheme());
    bindEvents();
    renderAll();
    loadGithubMeta();
})();

/* ==========================================================================
   Cyber Neon Aurora FX Controller (Event-Delegated, Idle-Pausing rAF)
   ========================================================================== */
(() => {
    "use strict";

    const FX_STORAGE_KEY = "jd_portfolio_fx";
    const prefersReduced =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchDevice =
        window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

    let fxEnabled = resolveInitialFx();
    let rafId = null;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    function resolveInitialFx() {
        if (prefersReduced) return false;
        try {
            const saved = localStorage.getItem(FX_STORAGE_KEY);
            if (saved === "off") return false;
            if (saved === "on") return true;
        } catch (_) {
            // Ignore storage restrictions
        }
        return true;
    }

    // 1. Create backdrop cursor aurora element
    const aurora = document.createElement("div");
    aurora.className = "cursor-aurora";
    aurora.setAttribute("aria-hidden", "true");
    document.body.prepend(aurora);

    // 2. Inject compact ✨ FX toggle beside EN/FR without editing index.html
    const langToggle = document.getElementById("lang-toggle");
    let fxBtn = null;

    if (langToggle && langToggle.parentNode) {
        let controls = langToggle.parentNode;
        if (!(controls.classList && controls.classList.contains("nav-controls"))) {
            controls = document.createElement("div");
            controls.className = "nav-controls";
            langToggle.parentNode.insertBefore(controls, langToggle);
            controls.appendChild(langToggle);
        }

        fxBtn = document.createElement("button");
        fxBtn.type = "button";
        fxBtn.id = "fx-toggle";
        fxBtn.className = "fx-toggle";
        fxBtn.addEventListener("click", () => {
            fxEnabled = !fxEnabled;
            try {
                localStorage.setItem(FX_STORAGE_KEY, fxEnabled ? "on" : "off");
            } catch (_) {
                // Ignore storage restrictions
            }
            applyFxState();
        });

        controls.insertBefore(fxBtn, langToggle);
    }

    function applyFxState() {
        document.body.classList.toggle("fx-reduced", !fxEnabled);
        if (!fxEnabled) {
            aurora.classList.remove("is-visible");
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        }
        if (fxBtn) {
            fxBtn.classList.toggle("is-off", !fxEnabled);
            fxBtn.setAttribute("aria-pressed", String(fxEnabled));
            fxBtn.textContent = fxEnabled ? "✨ FX" : "💤 FX";
            fxBtn.title = fxEnabled ? "Disable neon aurora animations" : "Enable neon aurora animations";
        }
    }

    // 3. Smooth interpolated backdrop aurora (auto-stops when pointer settles)
    function animateAurora() {
        if (!fxEnabled || document.hidden) {
            rafId = null;
            return;
        }

        currentX += (targetX - currentX) * 0.14;
        currentY += (targetY - currentY) * 0.14;
        aurora.style.transform = `translate3d(${currentX - 280}px, ${currentY - 280}px, 0)`;

        const dist = Math.abs(targetX - currentX) + Math.abs(targetY - currentY);
        if (dist > 0.6) {
            rafId = requestAnimationFrame(animateAurora);
        } else {
            rafId = null;
        }
    }

    // 4. Delegated pointer tracking for backdrop + per-card spotlight
    if (!isTouchDevice) {
        document.addEventListener(
            "pointermove",
            (ev) => {
                if (!fxEnabled) return;

                targetX = ev.clientX;
                targetY = ev.clientY;
                if (!aurora.classList.contains("is-visible")) {
                    aurora.classList.add("is-visible");
                }
                if (rafId === null) {
                    rafId = requestAnimationFrame(animateAurora);
                }

                const card = ev.target && ev.target.closest
                    ? ev.target.closest(".app-card, .homelab-card, .skill-card, .hero-card, .topo-panel")
                    : null;
                if (card) {
                    const rect = card.getBoundingClientRect();
                    card.style.setProperty("--mx", `${ev.clientX - rect.left}px`);
                    card.style.setProperty("--my", `${ev.clientY - rect.top}px`);
                }
            },
            { passive: true }
        );

        document.addEventListener("pointerleave", () => {
            aurora.classList.remove("is-visible");
        });
    }

    // 5. Delegated colorful click ripple + global dual-theme click burst
    document.addEventListener("pointerdown", (ev) => {
        if (!fxEnabled) return;
        const btn = ev.target && ev.target.closest
            ? ev.target.closest(".btn, .filter-btn, .focus-pill, .focus-copy-btn, .cmdk-trigger, .theme-toggle, .fx-toggle, .lang-toggle")
            : null;
        if (btn) {
            const rect = btn.getBoundingClientRect();
            const ripple = document.createElement("span");
            ripple.className = "btn-ripple";
            ripple.style.left = `${ev.clientX - rect.left}px`;
            ripple.style.top = `${ev.clientY - rect.top}px`;
            btn.appendChild(ripple);
            ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
        }

        // Global radial click burst (adapts between Dark Neon Shockwave & Light Prism Bloom)
        if (typeof ev.clientX !== "number" || typeof ev.clientY !== "number") return;
        const burst = document.createElement("div");
        burst.className = "fx-click-burst";
        burst.setAttribute("aria-hidden", "true");
        burst.style.left = `${ev.clientX}px`;
        burst.style.top = `${ev.clientY}px`;

        const ringInner = document.createElement("span");
        ringInner.className = "fx-click-ring";
        burst.appendChild(ringInner);

        const ringOuter = document.createElement("span");
        ringOuter.className = "fx-click-ring fx-click-ring-outer";
        burst.appendChild(ringOuter);

        const sparkCount = 6;
        for (let i = 0; i < sparkCount; i++) {
            const spark = document.createElement("span");
            spark.className = `fx-click-spark fx-spark-${(i % 3) + 1}`;
            const angle = (360 / sparkCount) * i + Math.round((Math.random() - 0.5) * 20);
            const dist = 28 + Math.round(Math.random() * 18);
            spark.style.setProperty("--spark-angle", `${angle}deg`);
            spark.style.setProperty("--spark-dist", `${dist}px`);
            burst.appendChild(spark);
        }

        document.body.appendChild(burst);
        setTimeout(() => burst.remove(), 680);
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden && rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    });

    applyFxState();
})();

/* ==========================================================================
   3D Magnetic Glass Tilt Controller (App Cards, Synced with ✨ FX Toggle)
   ========================================================================== */
(() => {
    "use strict";

    const isTouchDevice =
        window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    const MAX_TILT_DEG = 5.5;
    const MAX_MAGNET_PX = 4;

    let activeCard = null;
    let pendingEvent = null;
    let tiltRaf = null;

    function resetCard(card) {
        if (!card) return;
        card.classList.remove("is-tilting");
        card.style.removeProperty("--tilt-x");
        card.style.removeProperty("--tilt-y");
        card.style.removeProperty("--mag-x");
        card.style.removeProperty("--mag-y");
        card.style.removeProperty("--glare-x");
        card.style.removeProperty("--glare-y");
    }

    function applyTiltFrame() {
        tiltRaf = null;
        if (!pendingEvent) return;

        const ev = pendingEvent;
        pendingEvent = null;

        if (
            document.body.classList.contains("fx-reduced") ||
            document.querySelector("dialog[open], .lightbox:not([hidden])")
        ) {
            resetCard(activeCard);
            activeCard = null;
            return;
        }

        const card = ev.target && ev.target.closest ? ev.target.closest(".app-card") : null;
        if (card !== activeCard) {
            resetCard(activeCard);
            activeCard = card;
        }

        if (!activeCard) return;

        const rect = activeCard.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        // Normalized pointer position (-0.5 to +0.5)
        const nx = Math.max(-0.5, Math.min(0.5, (ev.clientX - rect.left) / rect.width - 0.5));
        const ny = Math.max(-0.5, Math.min(0.5, (ev.clientY - rect.top) / rect.height - 0.5));

        // Magnetic attract: hovered edge lifts gently toward the pointer
        const tiltX = (ny * 2 * MAX_TILT_DEG).toFixed(2);
        const tiltY = (-nx * 2 * MAX_TILT_DEG).toFixed(2);
        const magX = (nx * 2 * MAX_MAGNET_PX).toFixed(2);
        const magY = (ny * 2 * MAX_MAGNET_PX).toFixed(2);
        const glareX = `${((nx + 0.5) * 100).toFixed(1)}%`;
        const glareY = `${((ny + 0.5) * 100).toFixed(1)}%`;

        activeCard.classList.add("is-tilting");
        activeCard.style.setProperty("--tilt-x", `${tiltX}deg`);
        activeCard.style.setProperty("--tilt-y", `${tiltY}deg`);
        activeCard.style.setProperty("--mag-x", `${magX}px`);
        activeCard.style.setProperty("--mag-y", `${magY}px`);
        activeCard.style.setProperty("--glare-x", glareX);
        activeCard.style.setProperty("--glare-y", glareY);
    }

    document.addEventListener(
        "pointermove",
        (ev) => {
            pendingEvent = ev;
            if (tiltRaf === null) {
                tiltRaf = requestAnimationFrame(applyTiltFrame);
            }
        },
        { passive: true }
    );

    function clearActiveTilt() {
        pendingEvent = null;
        if (tiltRaf !== null) {
            cancelAnimationFrame(tiltRaf);
            tiltRaf = null;
        }
        resetCard(activeCard);
        activeCard = null;
    }

    document.addEventListener("pointerleave", clearActiveTilt);
    document.addEventListener("jd:overlay-open", clearActiveTilt);
    window.addEventListener("blur", clearActiveTilt);

    // Clear immediately if the user clicks the ✨ FX toggle while hovering
    document.addEventListener("click", (ev) => {
        if (ev.target && ev.target.closest && ev.target.closest("#fx-toggle")) {
            if (document.body.classList.contains("fx-reduced")) {
                clearActiveTilt();
            }
        }
    });
})();

/* ==========================================================================
   Playful Mochi Bottom-Edge Companion (Landing Page Only, Eco-FX Aware)
   Packed 8x7 sprite sheet: 96x104 source tiles rendered at 72x78
   Rows: 0=idle(6), 1=run-right(8), 2=run-left(8), 3=wave(4),
         4=jump(5), 5=look-0..157.5(8), 6=look-180..337.5(8)
   ========================================================================== */
(() => {
    "use strict";

    if (document.body.getAttribute("data-page") === "resume") return;
    if (!window.PORTFOLIO_DATA) return;

    const MOCHI_STORAGE_KEY = "jd_portfolio_mochi";
    const CELL_W = 72;
    const CELL_H = 78;
    const ROWS = {
        idle: { row: 0, frames: 6 },
        runRight: { row: 1, frames: 8 },
        runLeft: { row: 2, frames: 8 },
        wave: { row: 3, frames: 4 },
        jump: { row: 4, frames: 5 }
    };

    const getLang = () => (document.documentElement.lang.startsWith("fr") ? "fr" : "en");
    const getStrings = () => {
        const d = window.PORTFOLIO_DATA;
        return (d.i18n[getLang()] && d.i18n[getLang()].mochi) || d.i18n.en.mochi;
    };
    const getTips = () => {
        const tips = window.PORTFOLIO_DATA.mochiTips;
        return (tips && (tips[getLang()] || tips.en)) || [];
    };

    let dismissed = false;
    try {
        dismissed = localStorage.getItem(MOCHI_STORAGE_KEY) === "off";
    } catch (_) {
        dismissed = false;
    }

    const wrap = document.createElement("div");
    wrap.className = "mochi-wrap";
    wrap.hidden = dismissed;

    const bubble = document.createElement("div");
    bubble.className = "mochi-bubble";
    bubble.setAttribute("role", "status");
    bubble.setAttribute("aria-live", "polite");

    const actor = document.createElement("div");
    actor.className = "mochi-actor";

    const spriteBtn = document.createElement("button");
    spriteBtn.type = "button";
    spriteBtn.className = "mochi-sprite-btn";
    spriteBtn.setAttribute("aria-label", getStrings().ariaLabel);

    const sprite = document.createElement("span");
    sprite.className = "mochi-sprite";
    sprite.setAttribute("aria-hidden", "true");
    spriteBtn.appendChild(sprite);

    const dismissBtn = document.createElement("button");
    dismissBtn.type = "button";
    dismissBtn.className = "mochi-dismiss-btn";
    dismissBtn.textContent = "×";
    dismissBtn.setAttribute("aria-label", getStrings().dismissAria);

    actor.appendChild(spriteBtn);
    actor.appendChild(dismissBtn);
    wrap.appendChild(bubble);
    wrap.appendChild(actor);
    document.body.appendChild(wrap);

    let x = 28;
    let targetX = 28;
    let mode = "wave";
    let frame = 0;
    let tipIdx = 0;
    let modeTimer = null;
    let bubbleTimer = null;
    let walkInterval = null;
    let animInterval = null;
    let lookRow = 5;
    let lookCol = 0;
    let isHovering = false;
    let lastPointerTime = 0;

    function setFrame(row, col) {
        sprite.style.backgroundPosition = `-${col * CELL_W}px -${row * CELL_H}px`;
    }

    function applyPosition() {
        const maxX = Math.max(20, window.innerWidth - CELL_W - 28);
        x = Math.max(16, Math.min(maxX, x));
        wrap.style.transform = `translate3d(${Math.round(x)}px, 0, 0)`;
    }

    function showBubble(text, ms) {
        clearTimeout(bubbleTimer);
        bubble.textContent = text;
        bubble.classList.add("is-visible");
        bubbleTimer = setTimeout(() => {
            bubble.classList.remove("is-visible");
        }, ms || 4200);
    }

    function isActiveAllowed() {
        if (dismissed || document.hidden) return false;
        if (document.body.classList.contains("fx-reduced")) return false;
        if (window.innerWidth <= 700) return false;
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
        return true;
    }

    function playOneShot(nextMode, nextFollowMode) {
        clearTimeout(modeTimer);
        mode = nextMode;
        frame = 0;
        const cfg = ROWS[nextMode] || ROWS.idle;
        modeTimer = setTimeout(() => {
            mode = nextFollowMode || "idle";
            frame = 0;
        }, cfg.frames * 150 + 80);
    }

    function tickAnimation() {
        if (!isActiveAllowed()) return;

        if (mode === "runRight" || mode === "runLeft") {
            const step = mode === "runRight" ? 6 : -6;
            x += step;
            if ((mode === "runRight" && x >= targetX) || (mode === "runLeft" && x <= targetX)) {
                x = targetX;
                mode = "idle";
                frame = 0;
            }
            applyPosition();
        }

        if (mode === "look") {
            setFrame(lookRow, lookCol);
            if (Date.now() - lastPointerTime > 2600) {
                mode = "idle";
                frame = 0;
            }
            return;
        }

        const cfg = ROWS[mode] || ROWS.idle;
        setFrame(cfg.row, frame % cfg.frames);
        frame = (frame + 1) % cfg.frames;
    }

    function startLoops() {
        if (animInterval) return;
        animInterval = setInterval(tickAnimation, 150);
        walkInterval = setInterval(() => {
            if (!isActiveAllowed() || isHovering || mode !== "idle") return;
            const maxX = Math.max(80, window.innerWidth - CELL_W - 44);
            const candidate = 24 + Math.random() * (maxX - 24);
            if (Math.abs(candidate - x) < 90) return;
            targetX = candidate;
            mode = targetX > x ? "runRight" : "runLeft";
            frame = 0;
        }, 18000);
    }

    spriteBtn.addEventListener("click", () => {
        const tips = getTips();
        if (tips.length) {
            showBubble(tips[tipIdx % tips.length], 4600);
            tipIdx += 1;
        }
        playOneShot("jump", "wave");
        setTimeout(() => {
            if (mode === "wave") playOneShot("wave", "idle");
        }, ROWS.jump.frames * 150 + 120);
    });

    dismissBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        dismissed = true;
        wrap.hidden = true;
        try {
            localStorage.setItem(MOCHI_STORAGE_KEY, "off");
        } catch (_) {
            // Ignore storage restrictions
        }
    });

    actor.addEventListener("pointerenter", () => {
        isHovering = true;
    });
    actor.addEventListener("pointerleave", () => {
        isHovering = false;
    });

    document.addEventListener(
        "pointermove",
        (ev) => {
            if (!isActiveAllowed() || mode === "runRight" || mode === "runLeft" || mode === "jump" || mode === "wave") {
                return;
            }
            const rect = sprite.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = ev.clientX - cx;
            const dy = ev.clientY - cy;
            const dist = Math.hypot(dx, dy);
            if (dist < 42 || dist > 560) return;

            // Clockwise angle from straight up (0 deg = up, 90 deg = right, 180 deg = down, 270 deg = left)
            const deg = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;
            const sector = Math.round(deg / 22.5) % 16;
            lookRow = sector < 8 ? 5 : 6;
            lookCol = sector % 8;
            lastPointerTime = Date.now();
            mode = "look";
            setFrame(lookRow, lookCol);
        },
        { passive: true }
    );

    document.addEventListener("jd:toggle-mochi", () => {
        dismissed = !dismissed;
        wrap.hidden = dismissed;
        try {
            localStorage.setItem(MOCHI_STORAGE_KEY, dismissed ? "off" : "on");
        } catch (_) {
            // Ignore storage restrictions
        }
        if (!dismissed) {
            applyPosition();
            playOneShot("wave", "idle");
            showBubble(getStrings().welcomeTip, 4200);
        }
    });

    document.addEventListener("jd:lang-change", () => {
        spriteBtn.setAttribute("aria-label", getStrings().ariaLabel);
        dismissBtn.setAttribute("aria-label", getStrings().dismissAria);
    });

    window.addEventListener("resize", applyPosition);

    applyPosition();
    setFrame(ROWS.wave.row, 0);
    startLoops();

    if (isActiveAllowed()) {
        playOneShot("wave", "idle");
        setTimeout(() => {
            if (isActiveAllowed()) showBubble(getStrings().welcomeTip, 4800);
        }, 700);
    }
})();