/* ==========================================================================
   Main Interactive Controller v2 — Jubayir Haider (@JUBAYIR69)
   Welcome Intro FLIP Morph, Auto-Synced Metrics, Symmetric 3-Tier Work,
   Word Reveal, Magnetic CTA, Keyboard Command Palette & Inert Modals
   ========================================================================== */

(function () {
  "use strict";

  var CONTACT_CONFIG = {
    apiEndpoint: "/api/contact",
    web3formsEndpoint: "https://api.web3forms.com/submit",
    web3formsKey: "",
    recipientEmail: "jubayirhaider56@gmail.com",
    requestTimeoutMs: 10000
  };

  var projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  var activeFilter = "all";
  var activeModal = null;
  var lastFocused = null;
  var toastTimer = null;
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var motionPaused = false;
  var heroCountedUp = false;
  var onThemeUpdated = null;

  /* ------------------------------------------------------------------------
     Helpers: Toast, Clipboard, Escaping, Background Inert Lock
     ------------------------------------------------------------------------ */
  var toastEl = document.getElementById("toast");
  var mainEl = document.getElementById("main-content");
  var headerEl = document.getElementById("siteHeader");

  function setPageInert(locked) {
    [mainEl, headerEl].forEach(function (el) {
      if (!el) return;
      if (locked) el.setAttribute("inert", "");
      else el.removeAttribute("inert");
    });
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2600);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(successMsg || "Copied to clipboard");
        },
        function () {
          fallbackCopy(text, successMsg);
        }
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg || "Copied to clipboard");
    } catch (e) {
      showToast("Copy failed — please copy manually");
    }
    document.body.removeChild(ta);
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     Hero Count-Up Animation & Welcome Intro FLIP Morph to 3D Chain Orbit Core
     ------------------------------------------------------------------------ */
  function runHeroCountUp() {
    if (heroCountedUp) return;
    heroCountedUp = true;
    var nodes = document.querySelectorAll("[data-count-up]");
    if (!nodes.length) return;
    if (prefersReducedMotion || motionPaused) return;

    nodes.forEach(function (el) {
      var target = parseInt(el.textContent, 10) || parseInt(el.getAttribute("data-count-up"), 10) || 0;
      if (target <= 0) return;
      var duration = 680;
      var start = performance.now();
      el.textContent = "0";
      function step(now) {
        var progress = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = String(target);
      }
      requestAnimationFrame(step);
    });
  }

  function revealHeroContent() {
    document.documentElement.classList.add("hero-entered");
    runHeroCountUp();
  }

  function runWelcomeIntro(forceReplay) {
    var root = document.documentElement;
    var stage = document.getElementById("introStage");
    var introAvatar = document.getElementById("introAvatar");
    var heroAvatar = document.getElementById("heroAvatar");
    var navAvatar = document.getElementById("navAvatar");
    var skipBtn = document.getElementById("introSkipBtn");
    var backdrop = document.getElementById("introBackdrop");

    if (!stage) {
      revealHeroContent();
      return;
    }

    if (forceReplay) {
      heroCountedUp = false;
      window.scrollTo({ top: 0, behavior: "auto" });
      root.classList.remove("hero-entered");
      root.classList.add("intro-active");
      stage.style.display = "";
      stage.classList.remove("is-entered", "is-Docking");
      if (introAvatar) {
        introAvatar.style.transition = "";
        introAvatar.style.transform = "";
        introAvatar.style.borderRadius = "";
        introAvatar.style.boxShadow = "";
      }
    }

    if (!root.classList.contains("intro-active")) {
      revealHeroContent();
      return;
    }

    var finished = false;
    var dockTimer = null;
    var endTimer = null;

    function finishImmediately() {
      if (finished) return;
      finished = true;
      clearTimeout(dockTimer);
      clearTimeout(endTimer);
      stage.classList.add("is-Docking");
      root.classList.remove("intro-active");
      stage.style.display = "none";
      document.removeEventListener("keydown", onIntroKey);
      try {
        sessionStorage.setItem("jh_intro_seen", "1");
      } catch (e) {}
      revealHeroContent();
    }

    function dockAvatarToHero() {
      if (finished) return;
      if (prefersReducedMotion || !introAvatar) {
        finishImmediately();
        return;
      }

      /* Choose 3D Orbit Hero avatar when visible in viewport; fallback to navbar avatar on tiny viewports */
      var target = heroAvatar;
      if (target) {
        var tr = target.getBoundingClientRect();
        if (tr.width === 0 || tr.top > window.innerHeight - 36 || tr.bottom < 0) {
          target = navAvatar || heroAvatar;
        }
      }

      if (!target) {
        finishImmediately();
        return;
      }

      var from = introAvatar.getBoundingClientRect();
      var to = target.getBoundingClientRect();

      if (from.width === 0 || to.width === 0) {
        finishImmediately();
        return;
      }

      var dx = to.left + to.width / 2 - (from.left + from.width / 2);
      var dy = to.top + to.height / 2 - (from.top + from.height / 2);
      var scale = to.width / from.width;

      stage.classList.add("is-Docking");
      introAvatar.style.transition =
        "transform 0.68s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.68s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease";
      introAvatar.style.transform =
        "translate3d(" + dx.toFixed(2) + "px, " + dy.toFixed(2) + "px, 0) scale(" + scale.toFixed(4) + ")";
      introAvatar.style.borderRadius = "50%";
      introAvatar.style.boxShadow = "0 0 36px rgba(139, 92, 246, 0.45)";

      endTimer = setTimeout(finishImmediately, 690);
    }

    function onIntroKey(e) {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        finishImmediately();
      }
    }

    if (skipBtn) skipBtn.onclick = finishImmediately;
    if (backdrop) backdrop.onclick = dockAvatarToHero;
    document.addEventListener("keydown", onIntroKey);

    if (prefersReducedMotion) {
      stage.classList.add("is-entered");
      dockTimer = setTimeout(finishImmediately, 650);
    } else {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          stage.classList.add("is-entered");
        });
      });
      dockTimer = setTimeout(dockAvatarToHero, 1580);
    }
  }

  /* ------------------------------------------------------------------------
     Platform Shortcut Badge (⌘K on macOS, Ctrl K elsewhere) & Live Clock
     ------------------------------------------------------------------------ */
  var cmdLabelEl = document.getElementById("cmdShortcutLabel");
  if (cmdLabelEl && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || "")) {
    cmdLabelEl.textContent = "⌘K";
  }

  function updateDhakaClocks() {
    var nodes = document.querySelectorAll("[data-dhaka-clock]");
    if (!nodes.length) return;
    var text = "UTC+6";
    try {
      text = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      })
        .format(new Date())
        .toUpperCase();
    } catch (e) {}
    nodes.forEach(function (n) {
      n.textContent = text;
    });
  }
  updateDhakaClocks();
  setInterval(updateDhakaClocks, 30000);

  var yearEl = document.getElementById("copyYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     Auto-Sync All Counts & Resume Lists from window.PORTFOLIO_PROJECTS
     ------------------------------------------------------------------------ */
  function syncPortfolioMetadata() {
    var liveProjects = projects.filter(function (p) {
      return p.kind === "live";
    });
    var hackProjects = projects.filter(function (p) {
      return p.kind === "hackathon";
    });

    var counts = {
      live: liveProjects.length,
      hackathon: hackProjects.length,
      all: projects.length,
      web3: projects.filter(function (p) { return p.categories.indexOf("web3") !== -1; }).length,
      ai: projects.filter(function (p) { return p.categories.indexOf("ai") !== -1; }).length,
      fullstack: projects.filter(function (p) { return p.categories.indexOf("fullstack") !== -1; }).length
    };

    document.querySelectorAll("[data-count]").forEach(function (el) {
      var k = el.getAttribute("data-count");
      if (counts[k] !== undefined) el.textContent = String(counts[k]);
    });

    document.querySelectorAll("[data-count-pad]").forEach(function (el) {
      var k = el.getAttribute("data-count-pad");
      if (counts[k] !== undefined) {
        el.textContent = counts[k] < 10 ? "0" + counts[k] : String(counts[k]);
      }
    });

    document.querySelectorAll("[data-filter-count]").forEach(function (el) {
      var k = el.getAttribute("data-filter-count");
      if (counts[k] !== undefined) el.textContent = String(counts[k]);
    });

    var resumeLive = document.getElementById("resumeLiveList");
    if (resumeLive) {
      resumeLive.innerHTML = liveProjects
        .map(function (p) {
          return (
            "<li><strong>" +
            esc(p.title) +
            (p.domain ? " (" + esc(p.domain) + ")" : "") +
            ":</strong> " +
            esc(p.tagline) +
            ".</li>"
          );
        })
        .join("");
    }

    var resumeHack = document.getElementById("resumeHackList");
    if (resumeHack) {
      var hackItems = hackProjects
        .map(function (p) {
          return "<li><strong>" + esc(p.title) + ":</strong> " + esc(p.tagline) + ".</li>";
        })
        .join("");
      hackItems +=
        "<li><strong>Ecosystem Credentials:</strong> ARC House (Speaker · Architect Tier 1 · Arc Studio Builder) · dTelecom OG Ambassador · Shelby Early Access Developer.</li>";
      resumeHack.innerHTML = hackItems;
    }
  }
  syncPortfolioMetadata();
  runWelcomeIntro(false);

  /* ------------------------------------------------------------------------
     Theme Persistence (localStorage + Zero-Freeze GPU Cross-Dissolve Veil)
     ------------------------------------------------------------------------ */
  var themeBtn = document.getElementById("themeToggleBtn");
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');
  var themeVeil = document.getElementById("themeVeil");
  var themeVeilTimer = null;

  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function setTheme(theme) {
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      if (themeColorMeta) themeColorMeta.setAttribute("content", "#f4f7fc");
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (themeColorMeta) themeColorMeta.setAttribute("content", "#03040a");
    }
    try {
      localStorage.setItem("jh_theme", theme);
    } catch (e) {}
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(theme === "light"));
    if (typeof onThemeUpdated === "function") onThemeUpdated();
  }

  function toggleTheme() {
    var prev = getTheme();
    var next = prev === "light" ? "dark" : "light";

    if (themeVeil && !prefersReducedMotion) {
      clearTimeout(themeVeilTimer);
      themeVeil.classList.remove("is-fading");
      themeVeil.style.background = prev === "light" ? "#f4f7fc" : "#03040a";
      themeVeil.style.opacity = "0.42";
      setTheme(next);
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          themeVeil.classList.add("is-fading");
          themeVeil.style.opacity = "0";
        });
      });
      themeVeilTimer = setTimeout(function () {
        themeVeil.classList.remove("is-fading");
      }, 320);
    } else {
      setTheme(next);
    }

    showToast(next === "light" ? "Light mode enabled" : "Dark mode enabled");
  }

  if (themeBtn) {
    themeBtn.setAttribute("aria-pressed", String(getTheme() === "light"));
    themeBtn.addEventListener("click", toggleTheme);
  }

  /* ------------------------------------------------------------------------
     Render Project Media & Symmetric 3-Tier Projects Architecture
     ------------------------------------------------------------------------ */
  function renderMediaMarkup(project) {
    var m = project.media || {};
    if (m.type === "image") {
      return (
        '<img' +
        (m.panOnHover ? ' class="is-pan-shot"' : "") +
        ' src="' +
        esc(m.src) +
        '" alt="' +
        esc(m.alt || project.title) +
        '" width="' +
        esc(m.width || 1200) +
        '" height="' +
        esc(m.height || 640) +
        '" loading="lazy" decoding="async" />'
      );
    }

    if (m.type === "ui-leash") {
      return (
        '<div class="ui-preview ui-leash" aria-hidden="true">' +
          '<div class="ui-ring-wrap"><span class="ui-ring"></span><span class="ui-ring r2"></span><span class="ui-core-dot"></span></div>' +
          '<div class="ui-preview-head">' +
            '<span>MANDATE JURY · KILL SWITCH</span>' +
            '<span class="ui-pill" style="color:#c4b5fd">33/33 PASS</span>' +
          '</div>' +
          '<div class="ui-status-bar" style="background:rgba(139,92,246,.14);border-color:rgba(167,139,250,.38);color:#e9d5ff">' +
            '<span>GenLayer Studio Next</span>' +
            '<strong>Risk &amp; Revoke</strong>' +
          '</div>' +
        '</div>'
      );
    }

    if (m.type === "ui-sentinel") {
      return (
        '<div class="ui-preview ui-sentinel" aria-hidden="true">' +
          '<div class="ui-radar"><span class="ui-radar-sweep"></span></div>' +
          '<div class="ui-preview-head">' +
            '<span>LOCAL MCP GUARD · TRACK A</span>' +
            '<span class="ui-pill" style="color:#6ee7b7">FAIL-CLOSED</span>' +
          '</div>' +
          '<div class="ui-status-bar">' +
            '<span>Binance Testnet Pinning</span>' +
            '<strong>HITL Confirm: Y</strong>' +
          '</div>' +
        '</div>'
      );
    }

    if (m.type === "ui-chronos") {
      return (
        '<div class="ui-preview ui-chronos" aria-hidden="true">' +
          '<div class="ui-preview-head">' +
            '<span>QWEN LLM · ARBITRUM SEPOLIA</span>' +
            '<span class="ui-pill" style="color:#fcd34d">24/7 LOOP</span>' +
          '</div>' +
          '<div class="ui-chronos-body">' +
            '<img class="ui-chronos-logo" src="' + esc(m.logo) + '" alt="" width="72" height="72" loading="lazy" decoding="async" />' +
            '<div class="ui-chronos-stats">' +
              '<div><span>Cortex</span><b>Qwen LLM</b></div>' +
              '<div><span>Desk</span><b>Bitget + TG</b></div>' +
              '<div><span>Proof</span><b>On-Chain</b></div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    return "";
  }

  function buildProjectCard(project, showOutcome, animateIdx) {
    var badgeClass =
      project.badgeType === "featured"
        ? "status-badge is-featured"
        : project.badgeType === "hackathon"
        ? "status-badge is-hackathon"
        : "status-badge";

    var stackHtml = project.stack
      .slice(0, showOutcome ? 6 : 4)
      .map(function (s) {
        return '<span class="stack-tag">' + esc(s) + "</span>";
      })
      .join("");

    var liveBtn = project.liveUrl
      ? '<a class="btn btn-primary" href="' +
        esc(project.liveUrl) +
        '" target="_blank" rel="noopener noreferrer">Open app</a>'
      : "";

    var githubBtn = project.githubUrl
      ? '<a class="btn" href="' +
        esc(project.githubUrl) +
        '" target="_blank" rel="noopener noreferrer">GitHub</a>'
      : "";

    var caseBtn =
      '<button class="btn btn-ghost" type="button" data-open-case="' +
      esc(project.id) +
      '">Case study</button>';

    var isImageShot = project.media && project.media.type === "image";
    var viewportHtml = isImageShot
      ? '<button class="browser-viewport is-zoomable" type="button" data-lightbox-src="' +
        esc(project.media.src) +
        '" data-lightbox-caption="' +
        esc(project.title + " — " + project.tagline) +
        '" aria-label="Zoom screenshot of ' +
        esc(project.title) +
        '">' +
        renderMediaMarkup(project) +
        '<span class="browser-zoom-tag">Zoom</span></button>'
      : '<div class="browser-viewport">' + renderMediaMarkup(project) + "</div>";

    var enterClass = animateIdx >= 0 ? " card-enter" : "";
    var enterStyle = animateIdx >= 0 ? ' style="--cd:' + Math.min(animateIdx * 42, 260) + 'ms"' : "";

    return (
      '<article class="project-card spotlight-card tilt-card' +
      enterClass +
      '" data-tilt id="project-' +
      esc(project.id) +
      '"' +
      enterStyle +
      ">" +
        '<div class="browser-frame">' +
          '<div class="browser-chrome" aria-hidden="true">' +
            '<span class="browser-dots"><i></i><i></i><i></i></span>' +
            '<span class="browser-url">' + esc(project.domain) + "</span>" +
            '<span class="' + badgeClass + '">' + esc(project.status) + "</span>" +
          "</div>" +
          viewportHtml +
        "</div>" +
        '<div class="project-body">' +
          '<div class="project-chain">' + esc(project.chain) + "</div>" +
          '<h3 class="project-title">' + esc(project.title) + "</h3>" +
          '<p class="project-desc">' + esc(project.summary) + "</p>" +
          (showOutcome && project.outcome
            ? '<p class="project-outcome">' + esc(project.outcome) + "</p>"
            : "") +
          '<div class="stack-row">' + stackHtml + "</div>" +
          '<div class="project-actions">' + liveBtn + githubBtn + caseBtn + "</div>" +
        "</div>" +
      "</article>"
    );
  }

  var workMount = document.getElementById("workMount");
  var projectFiltersEl = document.getElementById("projectFilters");
  var filterIndicator = document.getElementById("filterIndicator");

  function moveSlidingPill(indicator, container, target) {
    if (!indicator || !container) return;
    if (!target || target.offsetWidth === 0) {
      indicator.classList.remove("is-visible");
      return;
    }
    indicator.style.setProperty("--ix", target.offsetLeft + "px");
    indicator.style.setProperty("--iy", target.offsetTop + "px");
    indicator.style.setProperty("--iw", target.offsetWidth + "px");
    indicator.style.setProperty("--ih", target.offsetHeight + "px");
    indicator.classList.add("is-visible");
  }

  function syncFilterIndicator() {
    if (!projectFiltersEl || !filterIndicator) return;
    var activeTab = projectFiltersEl.querySelector('.filter-tab[aria-pressed="true"]');
    moveSlidingPill(filterIndicator, projectFiltersEl, activeTab);
  }

  function renderTierBlock(label, gridClass, items, showOutcome, animateCards) {
    if (!items.length) return "";
    return (
      '<div class="work-tier">' +
        '<div class="tier-head">' +
          '<span class="tier-label">' + esc(label) + "</span>" +
          '<span class="tier-line" aria-hidden="true"></span>' +
        "</div>" +
        '<div class="' + gridClass + '">' +
          items
            .map(function (p, idx) {
              return buildProjectCard(p, showOutcome, animateCards ? idx : -1);
            })
            .join("") +
        "</div>" +
      "</div>"
    );
  }

  function renderProjects(filterKey, animateCards) {
    if (!workMount) return;
    activeFilter = filterKey || "all";

    if (activeFilter === "all") {
      var featuredList = projects.filter(function (p) {
        return p.kind === "live" && p.featured;
      });
      var liveRest = projects.filter(function (p) {
        return p.kind === "live" && !p.featured;
      });
      var hackList = projects.filter(function (p) {
        return p.kind === "hackathon";
      });

      workMount.innerHTML =
        renderTierBlock("Featured Projects", "featured-pair-grid", featuredList, true, animateCards) +
        renderTierBlock("More Live Apps", "projects-grid", liveRest, false, animateCards) +
        renderTierBlock("Hackathon Repositories", "projects-grid", hackList, false, animateCards);
    } else {
      var matching = projects.filter(function (p) {
        return Array.isArray(p.categories) && p.categories.indexOf(activeFilter) !== -1;
      });
      workMount.innerHTML =
        '<div class="projects-grid">' +
        matching
          .map(function (p, idx) {
            return buildProjectCard(p, false, animateCards ? idx : -1);
          })
          .join("") +
        "</div>";
    }

    bindSpotlightCards();
    bindTiltCards();
    observeOffscreenAnimations();
  }

  var filterTabs = document.querySelectorAll("#projectFilters .filter-tab");
  var refreshScrollMetrics = null;
  function activateFilter(key) {
    if (key === activeFilter) return;
    filterTabs.forEach(function (tab) {
      tab.setAttribute("aria-pressed", String(tab.getAttribute("data-filter") === key));
    });
    syncFilterIndicator();
    renderProjects(key, true);
    if (typeof refreshScrollMetrics === "function") {
      requestAnimationFrame(refreshScrollMetrics);
    }
  }

  filterTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activateFilter(tab.getAttribute("data-filter"));
    });
  });

  document.querySelectorAll("[data-filter-jump]").forEach(function (el) {
    el.addEventListener("click", function () {
      activateFilter(el.getAttribute("data-filter-jump"));
    });
  });

  renderProjects("all", false);
  requestAnimationFrame(syncFilterIndicator);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncFilterIndicator).catch(function () {});
  }

  /* ------------------------------------------------------------------------
     Editorial Word-by-Word Heading Reveal Preparation
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-word-reveal]").forEach(function (heading) {
    var text = heading.textContent.trim();
    if (!text) return;
    var words = text.split(/\s+/);
    heading.innerHTML = words
      .map(function (w, idx) {
        return (
          '<span class="word-mask"><span class="word-inner" style="--wd:' +
          idx * 38 +
          'ms">' +
          esc(w) +
          "</span></span>"
        );
      })
      .join(" ");
  });

  /* ------------------------------------------------------------------------
     Accessible Modal System (Focus Trap + Escape + Inert Background)
     ------------------------------------------------------------------------ */
  function getFocusable(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function openModal(modalEl) {
    if (!modalEl) return;
    if (activeModal && activeModal !== modalEl) {
      closeModal(activeModal, true);
    }
    lastFocused = document.activeElement;
    activeModal = modalEl;
    modalEl.classList.add("open");
    modalEl.setAttribute("aria-hidden", "false");
    setPageInert(true);
    document.body.style.overflow = "hidden";

    var focusables = getFocusable(modalEl);
    if (focusables.length > 0) {
      setTimeout(function () {
        focusables[0].focus();
      }, 40);
    }
  }

  function closeModal(modalEl, skipFocusRestore) {
    var target = modalEl || activeModal;
    if (!target) return;
    target.classList.remove("open");
    target.setAttribute("aria-hidden", "true");
    if (target === activeModal) {
      activeModal = null;
      setPageInert(false);
      document.body.style.overflow = "";
    }
    if (!skipFocusRestore && lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeModal(backdrop);
    });
    backdrop.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        closeModal(backdrop);
      });
    });
  });

  /* Case Study Modal */
  var caseModal = document.getElementById("caseModal");
  var caseKicker = document.getElementById("caseModalKicker");
  var caseTitle = document.getElementById("caseModalTitle");
  var caseBody = document.getElementById("caseModalBody");
  var caseFooter = document.getElementById("caseModalFooter");

  function openCaseStudy(projectId) {
    var project = projects.find(function (p) {
      return p.id === projectId;
    });
    if (!project || !caseModal) return;

    var cs = project.caseStudy || {};
    caseKicker.textContent = project.chain + "  ·  " + (cs.role || "Builder");
    caseTitle.textContent = project.title + " — " + project.tagline;

    var stackMarkup = project.stack
      .map(function (s) {
        return '<span class="stack-tag">' + esc(s) + "</span>";
      })
      .join("");

    var highlightsMarkup = (cs.highlights || [])
      .map(function (h) {
        return "<li>" + esc(h) + "</li>";
      })
      .join("");

    var mediaPreviewMarkup =
      '<div class="case-media-frame">' +
        '<div class="browser-chrome" aria-hidden="true">' +
          '<span class="browser-dots"><i></i><i></i><i></i></span>' +
          '<span class="browser-url">' + esc(project.domain) + "</span>" +
          '<span class="status-badge">' + esc(project.status) + "</span>" +
        "</div>" +
        '<div class="browser-viewport">' + renderMediaMarkup(project) + "</div>" +
      "</div>";

    caseBody.innerHTML =
      mediaPreviewMarkup +
      '<div class="case-block"><h3>Problem</h3><p>' + esc(cs.problem) + "</p></div>" +
      '<div class="case-block"><h3>Architecture &amp; Solution</h3><p>' + esc(cs.solution) + "</p></div>" +
      '<div class="case-block"><h3>Key Engineering Highlights</h3><ul class="case-highlights">' + highlightsMarkup + "</ul></div>" +
      '<div class="case-block"><h3>Technology Stack</h3><div class="stack-row" style="margin-bottom:0">' + stackMarkup + "</div></div>";

    var footerBtns = "";
    if (project.liveUrl) {
      footerBtns +=
        '<a class="btn btn-primary" href="' + esc(project.liveUrl) + '" target="_blank" rel="noopener noreferrer">Open Live App</a>';
    }
    if (project.githubUrl) {
      footerBtns +=
        '<a class="btn" href="' + esc(project.githubUrl) + '" target="_blank" rel="noopener noreferrer">View GitHub Repo</a>';
    }
    footerBtns += '<button class="btn btn-ghost" type="button" data-close-case>Close</button>';
    caseFooter.innerHTML = footerBtns;

    var closeCaseBtn = caseFooter.querySelector("[data-close-case]");
    if (closeCaseBtn) {
      closeCaseBtn.addEventListener("click", function () {
        closeModal(caseModal);
      });
    }

    openModal(caseModal);
  }

  /* Resume Modal */
  var resumeModal = document.getElementById("resumeModal");
  var printResumeBtn = document.getElementById("printResumeBtn");

  document.querySelectorAll("[data-open-resume]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      closeDrawer();
      openModal(resumeModal);
    });
  });

  if (printResumeBtn) {
    printResumeBtn.addEventListener("click", function () {
      window.print();
    });
  }

  /* Image Lightbox */
  var lightboxModal = document.getElementById("lightboxModal");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");

  document.addEventListener("click", function (e) {
    var caseTrigger = e.target.closest("[data-open-case]");
    if (caseTrigger) {
      openCaseStudy(caseTrigger.getAttribute("data-open-case"));
      return;
    }

    var lightboxTrigger = e.target.closest("[data-lightbox-src]");
    if (lightboxTrigger && lightboxModal) {
      lightboxImg.src = lightboxTrigger.getAttribute("data-lightbox-src");
      lightboxImg.alt = lightboxTrigger.getAttribute("data-lightbox-caption") || "Verified proof screenshot";
      lightboxCaption.textContent = lightboxTrigger.getAttribute("data-lightbox-caption") || "";
      openModal(lightboxModal);
      return;
    }

    var copyTrigger = e.target.closest("[data-copy]");
    if (copyTrigger) {
      copyText(copyTrigger.getAttribute("data-copy"), copyTrigger.getAttribute("data-copy-label"));
      flashCopiedButton(copyTrigger);
      return;
    }

    var prefillTrigger = e.target.closest("[data-prefill-type]");
    if (prefillTrigger) {
      var select = document.getElementById("cfType");
      if (select) select.value = prefillTrigger.getAttribute("data-prefill-type");
    }
  });

  /* ------------------------------------------------------------------------
     Mobile Drawer with Focus Trap, ARIA & Inert Lock
     ------------------------------------------------------------------------ */
  var openMenuBtn = document.getElementById("openMenuBtn");
  var closeMenuBtn = document.getElementById("closeMenuBtn");
  var sideMenu = document.getElementById("sideMenu");
  var menuOverlay = document.getElementById("menuOverlay");

  function openDrawer() {
    if (!sideMenu) return;
    lastFocused = document.activeElement;
    sideMenu.classList.add("open");
    sideMenu.setAttribute("aria-hidden", "false");
    menuOverlay.classList.add("open");
    menuOverlay.setAttribute("aria-hidden", "false");
    openMenuBtn.setAttribute("aria-expanded", "true");
    setPageInert(true);
    document.body.style.overflow = "hidden";
    setTimeout(function () {
      closeMenuBtn.focus();
    }, 50);
  }

  function closeDrawer() {
    if (!sideMenu || !sideMenu.classList.contains("open")) return;
    sideMenu.classList.remove("open");
    sideMenu.setAttribute("aria-hidden", "true");
    menuOverlay.classList.remove("open");
    menuOverlay.setAttribute("aria-hidden", "true");
    openMenuBtn.setAttribute("aria-expanded", "false");
    if (!activeModal) {
      setPageInert(false);
      document.body.style.overflow = "";
    }
    if (openMenuBtn) openMenuBtn.focus();
  }

  if (openMenuBtn) openMenuBtn.addEventListener("click", openDrawer);
  if (closeMenuBtn) closeMenuBtn.addEventListener("click", closeDrawer);
  if (menuOverlay) menuOverlay.addEventListener("click", closeDrawer);
  if (sideMenu) {
    sideMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });
  }

  /* ------------------------------------------------------------------------
     Command Palette (Ctrl+K / ⌘K + Arrow Up / Down / Enter Keyboard Nav)
     ------------------------------------------------------------------------ */
  var cmdModal = document.getElementById("cmdModal");
  var cmdInput = document.getElementById("cmdInput");
  var cmdList = document.getElementById("cmdList");
  var openCmdBtn = document.getElementById("openCmdBtn");
  var cmdSelectedIdx = 0;
  var cmdFiltered = [];

  var baseCommands = [
    { label: "Jump to About & Stack", hint: "#about", run: function () { location.hash = "#about"; } },
    { label: "Jump to Projects", hint: "#work", run: function () { location.hash = "#work"; } },
    { label: "Jump to Ecosystem Roles", hint: "#roles", run: function () { location.hash = "#roles"; } },
    { label: "Jump to Services & Process", hint: "#services", run: function () { location.hash = "#services"; } },
    { label: "Jump to Contact Form", hint: "#contact", run: function () { location.hash = "#contact"; } },
    { label: "View / Print Resume PDF", hint: "CV", run: function () { openModal(resumeModal); } },
    { label: "Copy Email (jubayirhaider56@gmail.com)", hint: "Copy", run: function () { copyText(CONTACT_CONFIG.recipientEmail, "Email copied"); } },
    { label: "Copy Discord Handle (JUBAYIR69)", hint: "Copy", run: function () { copyText("JUBAYIR69", "Discord handle copied"); } },
    { label: "Toggle Light / Dark Theme", hint: "Theme", run: function () { toggleTheme(); } },
    { label: "Pause / Play Background Motion", hint: "Motion", run: function () { toggleMotionState(); } },
    { label: "Replay Welcome Intro", hint: "Intro", run: function () { runWelcomeIntro(true); } },
    { label: "Open GitHub Profile", hint: "External", run: function () { window.open("https://github.com/jubayir-hub-69", "_blank", "noopener"); } }
  ];

  var projectCommands = projects.map(function (p) {
    return {
      label: "Case Study: " + p.title + " (" + p.chain + ")",
      hint: "Project",
      run: function () {
        openCaseStudy(p.id);
      }
    };
  });

  var allCommands = baseCommands.concat(projectCommands);

  function highlightCmdOption() {
    if (!cmdList) return;
    var items = cmdList.querySelectorAll(".cmd-item");
    items.forEach(function (btn, idx) {
      var active = idx === cmdSelectedIdx;
      btn.classList.toggle("is-selected", active);
      if (active) btn.scrollIntoView({ block: "nearest" });
    });
  }

  function renderCommands(query) {
    if (!cmdList) return;
    var q = (query || "").trim().toLowerCase();
    cmdFiltered = allCommands.filter(function (c) {
      return !q || c.label.toLowerCase().indexOf(q) !== -1 || c.hint.toLowerCase().indexOf(q) !== -1;
    });
    cmdSelectedIdx = 0;

    cmdList.innerHTML = "";
    cmdFiltered.forEach(function (cmd, idx) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmd-item" + (idx === 0 ? " is-selected" : "");
      btn.innerHTML = esc(cmd.label) + "<span>" + esc(cmd.hint) + "</span>";
      btn.addEventListener("click", function () {
        closeModal(cmdModal, true);
        cmd.run();
      });
      li.appendChild(btn);
      cmdList.appendChild(li);
    });
  }

  if (openCmdBtn) {
    openCmdBtn.addEventListener("click", function () {
      cmdInput.value = "";
      renderCommands("");
      openModal(cmdModal);
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener("input", function () {
      renderCommands(cmdInput.value);
    });
    cmdInput.addEventListener("keydown", function (e) {
      if (!cmdFiltered.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx + 1) % cmdFiltered.length;
        highlightCmdOption();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx - 1 + cmdFiltered.length) % cmdFiltered.length;
        highlightCmdOption();
      } else if (e.key === "Enter") {
        e.preventDefault();
        var chosen = cmdFiltered[cmdSelectedIdx];
        if (chosen) {
          closeModal(cmdModal, true);
          chosen.run();
        }
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (activeModal === cmdModal) {
        closeModal(cmdModal);
      } else {
        cmdInput.value = "";
        renderCommands("");
        openModal(cmdModal);
      }
      return;
    }

    if (e.key === "Escape") {
      if (activeModal) {
        closeModal(activeModal);
        return;
      }
      if (sideMenu && sideMenu.classList.contains("open")) {
        closeDrawer();
      }
      return;
    }

    if (e.key === "Tab") {
      var trapContainer = activeModal || (sideMenu && sideMenu.classList.contains("open") ? sideMenu : null);
      if (!trapContainer) return;
      var focusables = getFocusable(trapContainer);
      if (focusables.length === 0) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     Timeout-Safe Contact Form (/api/contact + Optional Web3Forms + Gmail Fallback)
     Includes Accessible Post-Interaction Validation & ARIA Synchronization
     ------------------------------------------------------------------------ */
  var contactForm = document.getElementById("contactForm");
  var formStatus = document.getElementById("formStatus");
  var formSubmitBtn = document.getElementById("formSubmitBtn");
  var formSubmitLabel = document.getElementById("formSubmitLabel");
  var formFallbackBar = document.getElementById("formFallbackBar");
  var formGmailLink = document.getElementById("formGmailLink");
  var formMailtoLink = document.getElementById("formMailtoLink");
  var formCopyAgainBtn = document.getElementById("formCopyAgainBtn");
  var lastSentAt = 0;
  var lastFormattedBrief = "";

  function fetchWithTimeout(url, options, timeoutMs) {
    var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = null;
    var opts = Object.assign({}, options);
    if (controller) {
      opts.signal = controller.signal;
      timer = setTimeout(function () {
        controller.abort();
      }, timeoutMs || 10000);
    }
    return fetch(url, opts).finally(function () {
      if (timer) clearTimeout(timer);
    });
  }

  function isValidEmailAddress(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || "").trim());
  }

  if (contactForm) {
    var requiredFields = [
      document.getElementById("cfName"),
      document.getElementById("cfEmail"),
      document.getElementById("cfMessage")
    ].filter(Boolean);

    var srAnnouncer = document.createElement("div");
    srAnnouncer.setAttribute("aria-live", "polite");
    srAnnouncer.className = "visually-hidden";
    document.body.appendChild(srAnnouncer);
    var srTimer = null;
    var srLastField = null;
    var announcedInvalid = typeof WeakSet !== "undefined" ? new WeakSet() : null;

    function linkFieldError(field, isInvalid) {
      var errorId = field.getAttribute("data-error");
      if (!errorId) return;
      var ids = (field.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter(function (id) {
          return id && id !== errorId;
        });
      if (isInvalid) ids.push(errorId);
      if (ids.length) field.setAttribute("aria-describedby", ids.join(" "));
      else field.removeAttribute("aria-describedby");
    }

    function isFieldValid(field) {
      var val = String(field.value || "").trim();
      if (!val) return false;
      if (field.type === "email") return isValidEmailAddress(val);
      return true;
    }

    function announceFieldError(field) {
      var errorId = field.getAttribute("data-error");
      var errorEl = errorId ? document.getElementById(errorId) : null;
      if (!errorEl) return;
      var labelEl = field.labels && field.labels[0];
      var labelPrefix = labelEl ? labelEl.textContent.replace(/\*/g, "").trim() + ": " : "";
      clearTimeout(srTimer);
      srAnnouncer.textContent = "";
      srLastField = field;
      srTimer = setTimeout(function () {
        srAnnouncer.textContent = labelPrefix + errorEl.textContent.trim();
      }, 450);
    }

    function setFieldValidityState(field, forceShow, shouldAnnounce) {
      var valid = isFieldValid(field);
      var hasNativeUserInvalid = false;
      try {
        hasNativeUserInvalid = field.matches(":user-invalid");
      } catch (err) {}

      if (!valid && (forceShow || hasNativeUserInvalid)) {
        field.setAttribute("aria-invalid", "true");
        linkFieldError(field, true);
        if (shouldAnnounce && (!announcedInvalid || !announcedInvalid.has(field))) {
          announceFieldError(field);
          if (announcedInvalid) announcedInvalid.add(field);
        }
      } else if (valid) {
        field.setAttribute("aria-invalid", "false");
        linkFieldError(field, false);
        if (announcedInvalid) announcedInvalid.delete(field);
        if (srLastField === field) {
          clearTimeout(srTimer);
          srAnnouncer.textContent = "";
        }
      }
      return valid;
    }

    requiredFields.forEach(function (field) {
      field.setAttribute("aria-invalid", "false");
      field.addEventListener("blur", function () {
        if (String(field.value || "").length > 0) {
          setFieldValidityState(field, true, true);
        } else {
          setFieldValidityState(field, false, true);
        }
      });
      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true" && isFieldValid(field)) {
          setFieldValidityState(field, false, false);
        }
      });
    });

    if (formCopyAgainBtn) {
      formCopyAgainBtn.addEventListener("click", function () {
        if (lastFormattedBrief) {
          copyText(lastFormattedBrief, "Brief copied to clipboard");
        }
      });
    }

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var honey = document.getElementById("cfHoney");
      if (honey && honey.value) return;

      var firstInvalid = null;
      requiredFields.forEach(function (field) {
        var ok = setFieldValidityState(field, true, false);
        if (!ok && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        showToast("Please complete the highlighted fields.");
        return;
      }

      var name = document.getElementById("cfName").value.trim();
      var email = document.getElementById("cfEmail").value.trim();
      var type = document.getElementById("cfType").value;
      var timeline = document.getElementById("cfTimeline").value;
      var message = document.getElementById("cfMessage").value.trim();

      var now = Date.now();
      if (now - lastSentAt < 15000) {
        showToast("Message already sent — please wait a moment.");
        return;
      }

      var subjectText = "[" + type + "] Portfolio Brief from " + name;
      var formattedBrief =
        "Hi Jubayir,\n\n" +
        "Name: " + name + "\n" +
        "Reply Email: " + email + "\n" +
        "Project Type: " + type + "\n" +
        "Timeline: " + timeline + "\n\n" +
        "Brief:\n" + message;
      lastFormattedBrief = formattedBrief;

      var gmailUrl =
        "https://mail.google.com/mail/?view=cm&fs=1&to=" +
        encodeURIComponent(CONTACT_CONFIG.recipientEmail) +
        "&su=" +
        encodeURIComponent(subjectText) +
        "&body=" +
        encodeURIComponent(formattedBrief);
      var mailtoUrl =
        "mailto:" +
        CONTACT_CONFIG.recipientEmail +
        "?subject=" +
        encodeURIComponent(subjectText) +
        "&body=" +
        encodeURIComponent(formattedBrief);

      if (formFallbackBar) formFallbackBar.hidden = true;
      formSubmitBtn.disabled = true;
      if (formSubmitLabel) formSubmitLabel.textContent = "Sending...";
      formStatus.style.color = "";
      formStatus.textContent = "Sending your brief...";

      var payload = {
        name: name,
        email: email,
        type: type,
        timeline: timeline,
        message: message
      };

      var sendPromise;
      if (CONTACT_CONFIG.web3formsKey) {
        /* Optional direct Web3Forms browser delivery + parallel /api/contact relay */
        fetchWithTimeout(
          CONTACT_CONFIG.apiEndpoint,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          },
          CONTACT_CONFIG.requestTimeoutMs
        ).catch(function () {});

        sendPromise = fetchWithTimeout(
          CONTACT_CONFIG.web3formsEndpoint,
          {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: CONTACT_CONFIG.web3formsKey,
              subject: subjectText,
              from_name: name,
              replyto: email,
              name: name,
              email: email,
              project_type: type,
              timeline: timeline,
              message: message
            })
          },
          CONTACT_CONFIG.requestTimeoutMs
        ).then(function (res) {
          return res.json().then(function (data) {
            return { delivered: Boolean(res.ok && data && data.success) };
          });
        });
      } else {
        sendPromise = fetchWithTimeout(
          CONTACT_CONFIG.apiEndpoint,
          {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          },
          CONTACT_CONFIG.requestTimeoutMs
        ).then(function (res) {
          return res.json().then(function (data) {
            return {
              delivered: Boolean(res.ok && data && data.ok && data.delivered)
            };
          });
        });
      }

      sendPromise
        .then(function (result) {
          if (result && result.delivered) {
            lastSentAt = Date.now();
            contactForm.reset();
            requiredFields.forEach(function (field) {
              field.setAttribute("aria-invalid", "false");
              linkFieldError(field, false);
            });
            if (formFallbackBar) formFallbackBar.hidden = true;
            formStatus.style.color = "var(--avail-text)";
            formStatus.textContent = "Message sent! I will reply to your email within 24 hours.";
            showToast("Message sent to Jubayir!");
          } else {
            throw new Error("FALLBACK_REQUIRED");
          }
        })
        .catch(function () {
          if (formGmailLink) formGmailLink.href = gmailUrl;
          if (formMailtoLink) formMailtoLink.href = mailtoUrl;
          if (formFallbackBar) formFallbackBar.hidden = false;
          copyText(formattedBrief, "Brief copied! Use 'Open in Gmail' below to send.");
          formStatus.style.color = "var(--accent-2-bright)";
          formStatus.textContent = "Brief copied! Click 'Open in Gmail' below to send in one click.";
        })
        .finally(function () {
          formSubmitBtn.disabled = false;
          if (formSubmitLabel) formSubmitLabel.textContent = "Send brief";
        });
    });
  }

  /* ------------------------------------------------------------------------
     Copy Button Visual Checkmark Feedback
     ------------------------------------------------------------------------ */
  var CHECK_ICON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  function flashCopiedButton(btn) {
    if (!btn) return;
    var svg = btn.querySelector("svg");
    if (!btn.dataset.origSvg && svg) {
      btn.dataset.origSvg = svg.outerHTML;
    }
    btn.classList.add("is-copied");
    if (svg) svg.outerHTML = CHECK_ICON_SVG;
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(function () {
      btn.classList.remove("is-copied");
      var currentSvg = btn.querySelector("svg");
      if (currentSvg && btn.dataset.origSvg) {
        currentSvg.outerHTML = btn.dataset.origSvg;
      }
    }, 1600);
  }

  /* ------------------------------------------------------------------------
     Zero-Reflow Scroll Engine (Native Scroll-Timeline + Cached Section Spy)
     ------------------------------------------------------------------------ */
  var topNav = document.getElementById("topNav");
  var navLinksWrap = document.getElementById("navLinks");
  var navIndicator = document.getElementById("navIndicator");
  var scrollBar = document.getElementById("scrollProgress");
  var backTopBtn = document.getElementById("backTopBtn");
  var spyIds = ["about", "work", "roles", "services", "contact"];
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var supportsScrollTimeline = Boolean(
    !prefersReducedMotion &&
      window.CSS &&
      typeof window.CSS.supports === "function" &&
      window.CSS.supports("animation-timeline", "scroll()")
  );

  var cachedScrollState = {
    maxScroll: 1,
    docHeight: 1,
    viewH: window.innerHeight || 800,
    sections: [],
    navRects: {},
    lastScrollY: window.scrollY || window.pageYOffset || 0,
    lastScrolled: null,
    lastShowTop: null,
    lastSection: null
  };

  function applyCachedNavPill(sectionId) {
    if (!navIndicator) return;
    var rect = sectionId ? cachedScrollState.navRects["#" + sectionId] : null;
    if (!rect || rect.width === 0) {
      navIndicator.classList.remove("is-visible");
      return;
    }
    navIndicator.style.setProperty("--ix", rect.left + "px");
    navIndicator.style.setProperty("--iy", rect.top + "px");
    navIndicator.style.setProperty("--iw", rect.width + "px");
    navIndicator.style.setProperty("--ih", rect.height + "px");
    navIndicator.classList.add("is-visible");
  }

  function measureScrollLayout() {
    var scrollY = window.scrollY || window.pageYOffset || 0;
    cachedScrollState.viewH = window.innerHeight || 800;
    cachedScrollState.docHeight = document.documentElement.scrollHeight || 1;
    cachedScrollState.maxScroll = Math.max(1, cachedScrollState.docHeight - cachedScrollState.viewH);
    cachedScrollState.lastScrollY = scrollY;

    var list = [];
    for (var i = 0; i < spyIds.length; i++) {
      var el = document.getElementById(spyIds[i]);
      if (!el) continue;
      var r = el.getBoundingClientRect();
      list.push({
        id: spyIds[i],
        top: r.top + scrollY,
        bottom: r.bottom + scrollY
      });
    }
    cachedScrollState.sections = list;

    var rects = {};
    for (var j = 0; j < navLinks.length; j++) {
      var link = navLinks[j];
      var href = link.getAttribute("href");
      if (href) {
        rects[href] = {
          left: link.offsetLeft,
          top: link.offsetTop,
          width: link.offsetWidth,
          height: link.offsetHeight
        };
      }
    }
    cachedScrollState.navRects = rects;
    cachedScrollState.lastSection = null;
    updateScrollUI();
  }

  refreshScrollMetrics = measureScrollLayout;

  /* Pure arithmetic scroll update — ZERO DOM geometry reads during scrolling! */
  function updateScrollUI() {
    var scrollY = window.scrollY || window.pageYOffset || 0;
    cachedScrollState.lastScrollY = scrollY;

    if (!supportsScrollTimeline && scrollBar) {
      var progress = Math.min(1, Math.max(0, scrollY / cachedScrollState.maxScroll));
      scrollBar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    }

    var isScrolled = scrollY > 18;
    if (topNav && isScrolled !== cachedScrollState.lastScrolled) {
      cachedScrollState.lastScrolled = isScrolled;
      topNav.classList.toggle("scrolled", isScrolled);
    }

    var showTop = scrollY > 560;
    if (backTopBtn && showTop !== cachedScrollState.lastShowTop) {
      cachedScrollState.lastShowTop = showTop;
      backTopBtn.classList.toggle("visible", showTop);
    }

    var current = "";
    var offsetLine = scrollY + 210;
    if (scrollY < 140) {
      current = "";
    } else if (scrollY + cachedScrollState.viewH >= cachedScrollState.docHeight - 40) {
      current = "contact";
    } else {
      var secs = cachedScrollState.sections;
      for (var i = 0; i < secs.length; i++) {
        if (secs[i].top <= offsetLine && secs[i].bottom > scrollY + 100) {
          current = secs[i].id;
        }
      }
    }

    if (current !== cachedScrollState.lastSection) {
      cachedScrollState.lastSection = current;
      for (var k = 0; k < navLinks.length; k++) {
        var link = navLinks[k];
        var isActive = current !== "" && link.getAttribute("href") === "#" + current;
        link.classList.toggle("is-active", isActive);
        if (isActive) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      }
      applyCachedNavPill(current);
    }
  }

  var scrollTicking = false;
  function queueScrollUI() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(function () {
      scrollTicking = false;
      updateScrollUI();
    });
  }

  var resizeTimer = null;
  function onViewportResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      measureScrollLayout();
      syncFilterIndicator();
    }, 100);
  }

  window.addEventListener("scroll", queueScrollUI, { passive: true });
  window.addEventListener("resize", onViewportResize, { passive: true });
  measureScrollLayout();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measureScrollLayout).catch(function () {});
  }

  if (backTopBtn) {
    backTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Early, Silky Scroll Reveal (triggers just before entering viewport — no late pop-in jump) */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );
    revealEls.forEach(function (el) {
      revealObs.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Pause off-screen CSS preview animations */
  var animObserver = null;
  function observeOffscreenAnimations() {
    if (!("IntersectionObserver" in window)) return;
    if (animObserver) animObserver.disconnect();
    animObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          entry.target.classList.toggle("anim-paused", !entry.isIntersecting);
        });
      },
      { rootMargin: "80px 0px" }
    );
    document.querySelectorAll(".ui-leash, .ui-sentinel, .marquee-rail").forEach(function (el) {
      animObserver.observe(el);
    });
  }
  observeOffscreenAnimations();

  /* ------------------------------------------------------------------------
     Global Motion Pause Toggle + Zero-Reflow GPU Noir Spotlight & 3D Orbit Engine
     Zero full-screen repaints, zero shadowBlur, zero SVG turbulence, zero scroll reflows
     ------------------------------------------------------------------------ */
  var ambientBg = document.getElementById("ambientBg");
  var ambientSpot = document.getElementById("ambientSpot");
  var ambientDotsLit = document.getElementById("ambientDotsLit");
  var ambientGrain = document.getElementById("ambientGrain");
  var motionToggleBtn = document.getElementById("motionToggleBtn");
  var orbitStage = document.getElementById("heroOrbitStage");
  var orbitBack = document.getElementById("orbitBack");
  var orbitFront = document.getElementById("orbitFront");
  var wakeEngine = null;

  /* Bake tiny static 96x96 monochrome noise PNG once (replaces heavy SVG feTurbulence filter) */
  (function bakeStaticGrainTile() {
    if (!ambientGrain) return;
    try {
      var nc = document.createElement("canvas");
      nc.width = 96;
      nc.height = 96;
      var ng = nc.getContext("2d");
      if (!ng) return;
      var img = ng.createImageData(96, 96);
      var d = img.data;
      for (var p = 0; p < d.length; p += 4) {
        var v = (Math.random() * 255) | 0;
        d[p] = v;
        d[p + 1] = v;
        d[p + 2] = v;
        d[p + 3] = 255;
      }
      ng.putImageData(img, 0, 0);
      ambientGrain.style.backgroundImage = "url(" + nc.toDataURL("image/png") + ")";
    } catch (e) {}
  })();

  function syncMotionButtonUI() {
    document.documentElement.classList.toggle("motion-paused", motionPaused);
    if (!motionToggleBtn) return;
    var label = motionPaused ? "Play background animations" : "Pause background animations";
    motionToggleBtn.setAttribute("aria-label", label);
    motionToggleBtn.setAttribute("title", label);
  }

  function toggleMotionState() {
    motionPaused = !motionPaused;
    syncMotionButtonUI();
    if (!motionPaused && typeof wakeEngine === "function") wakeEngine();
    showToast(motionPaused ? "Background animations paused" : "Background animations resumed");
  }

  if (motionToggleBtn) {
    motionToggleBtn.addEventListener("click", toggleMotionState);
    syncMotionButtonUI();
  }

  (function initNoirAndOrbitEngine() {
    var hasOrbit = Boolean(orbitStage && orbitBack && orbitFront);
    var ctxB = hasOrbit ? orbitBack.getContext("2d") : null;
    var ctxF = hasOrbit ? orbitFront.getContext("2d") : null;
    var dotsCtx = ambientDotsLit ? ambientDotsLit.getContext("2d") : null;
    var TAU = Math.PI * 2;
    var DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    var oW = 0;
    var oH = 0;
    var vW = window.innerWidth || 1280;
    var vH = window.innerHeight || 800;
    var orbitDocRect = { left: 0, top: 0, width: 0, height: 0 };
    var orbitVisible = true;
    var time = 0;
    var lastNow = performance.now();
    var rafId = 0;
    var lastSpotX = -9999;
    var lastSpotY = -9999;
    var lastDotX = -9999;
    var lastDotY = -9999;

    var pointer = {
      px: vW * 0.64,
      py: vH * 0.36,
      sx: vW * 0.64,
      sy: vH * 0.36,
      inside: false,
      ox: 0,
      oy: 0,
      otx: 0,
      oty: 0
    };

    /* Pre-bake crisp 64x64 offscreen radial glow sprites (replaces slow shadowBlur) */
    function makeGlowSprite(midColor, coreColor) {
      var c = document.createElement("canvas");
      c.width = 64;
      c.height = 64;
      var g = c.getContext("2d");
      if (!g) return c;
      var grad = g.createRadialGradient(32, 32, 1, 32, 32, 31);
      grad.addColorStop(0, coreColor);
      grad.addColorStop(0.28, midColor);
      grad.addColorStop(0.62, "rgba(139, 92, 246, 0.16)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
      return c;
    }

    var sprites = {
      pulseDark: makeGlowSprite("rgba(103, 232, 249, 0.85)", "#ffffff"),
      pulseLight: makeGlowSprite("rgba(109, 40, 217, 0.65)", "#ede9fe")
    };

    var stars = [];
    for (var i = 0; i < 72; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.45 + Math.random() * 1.0,
        ph: Math.random() * TAU
      });
    }

    /* Pure 3D Geodesic Constellation Nodes + Edges + Traveling Light Pulses */
    var sphereNodes = [];
    var projectedNodes = [];
    var nodeCount = 46;
    var goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (var n = 0; n < nodeCount; n++) {
      var ny = 1 - (n / (nodeCount - 1)) * 2;
      var nr = Math.sqrt(Math.max(0, 1 - ny * ny));
      var nth = n * goldenAngle;
      var radScale = 1.62 + (n % 3) * 0.06;
      sphereNodes.push({
        x: Math.cos(nth) * nr * radScale,
        y: ny * radScale,
        z: Math.sin(nth) * nr * radScale
      });
      projectedNodes.push({ x: 0, y: 0, z: 0, d: 0 });
    }

    var sphereEdges = [];
    var maxDistSq = 1.12;
    for (var a = 0; a < nodeCount; a++) {
      for (var b = a + 1; b < nodeCount; b++) {
        var dx = sphereNodes[a].x - sphereNodes[b].x;
        var dy = sphereNodes[a].y - sphereNodes[b].y;
        var dz = sphereNodes[a].z - sphereNodes[b].z;
        if (dx * dx + dy * dy + dz * dz < maxDistSq) {
          sphereEdges.push([a, b]);
        }
      }
    }

    var energyPulses = [];
    for (var ep = 0; ep < 9; ep++) {
      energyPulses.push({
        edgeIdx: Math.floor(Math.random() * Math.max(1, sphereEdges.length)),
        p: Math.random(),
        speed: 0.35 + Math.random() * 0.45
      });
    }

    /* 3 Tilted 3D Gyroscope Rings with pre-computed trig + cached bloom sprites */
    var rings = [
      {
        r: 1.02,
        tilt: 1.18,
        roll: -0.32,
        sp: 0.52,
        satellites: [
          { kind: "orb", color: "#a78bfa", core: "#f5f3ff", size: 5.5, offset: 0 },
          { kind: "crystal", color: "#67e8f9", core: "#ecfeff", size: 8.5, offset: Math.PI }
        ]
      },
      {
        r: 1.42,
        tilt: 1.08,
        roll: 0.38,
        sp: -0.36,
        satellites: [
          { kind: "crystal", color: "#34d399", core: "#ecfdf5", size: 8.5, offset: 0.4 },
          { kind: "orb", color: "#22d3ee", core: "#ecfeff", size: 5.2, offset: 0.4 + Math.PI }
        ]
      },
      {
        r: 1.82,
        tilt: 1.28,
        roll: -0.1,
        sp: 0.24,
        satellites: [
          { kind: "orb", color: "#c084fc", core: "#faf5ff", size: 5.8, offset: 1.2 },
          { kind: "crystal", color: "#818cf8", core: "#eef2ff", size: 8.2, offset: 1.2 + Math.PI }
        ]
      }
    ];

    var RING_SEGS = 120;
    var cosLut = new Float32Array(RING_SEGS + 1);
    var sinLut = new Float32Array(RING_SEGS + 1);
    for (var sIdx = 0; sIdx <= RING_SEGS; sIdx++) {
      var ang = (sIdx / RING_SEGS) * TAU;
      cosLut[sIdx] = Math.cos(ang);
      sinLut[sIdx] = Math.sin(ang);
    }

    rings.forEach(function (ring) {
      ring.sinT = Math.sin(ring.tilt);
      ring.cosT = Math.cos(ring.tilt);
      ring.sinR = Math.sin(ring.roll);
      ring.cosR = Math.cos(ring.roll);
      ring.satellites.forEach(function (sat) {
        sat.sprite = makeGlowSprite(sat.color, sat.core);
      });
    });

    var palettes = {
      dark: {
        dotLens: ["rgba(165,243,252,0.18)", "rgba(165,243,252,0.44)", "rgba(165,243,252,0.78)"],
        starBands: ["rgba(226,232,255,0.22)", "rgba(226,232,255,0.40)", "rgba(226,232,255,0.60)"],
        edgeBands: ["rgba(167,139,250,0.05)", "rgba(135,186,250,0.13)", "rgba(103,232,249,0.24)"],
        nodeBands: ["rgba(167,139,250,0.22)", "rgba(135,186,250,0.44)", "rgba(103,232,249,0.68)"],
        ringBack: ["rgba(167,139,250,0.17)", "rgba(135,186,250,0.18)", "rgba(103,232,249,0.18)"],
        ringFront: ["rgba(167,139,250,0.48)", "rgba(135,186,250,0.50)", "rgba(103,232,249,0.50)"],
        trailBands: [
          ["rgba(167,139,250,0.14)", "rgba(167,139,250,0.34)", "rgba(167,139,250,0.62)"],
          ["rgba(135,186,250,0.14)", "rgba(135,186,250,0.34)", "rgba(135,186,250,0.62)"],
          ["rgba(103,232,249,0.14)", "rgba(103,232,249,0.34)", "rgba(103,232,249,0.62)"]
        ],
        crystalFill: "rgba(8, 12, 28, 0.78)"
      },
      light: {
        dotLens: ["rgba(109,40,217,0.10)", "rgba(109,40,217,0.26)", "rgba(109,40,217,0.46)"],
        starBands: ["rgba(71,85,105,0.14)", "rgba(71,85,105,0.28)", "rgba(71,85,105,0.44)"],
        edgeBands: ["rgba(109,40,217,0.04)", "rgba(58,92,198,0.10)", "rgba(8,145,178,0.18)"],
        nodeBands: ["rgba(109,40,217,0.18)", "rgba(58,92,198,0.34)", "rgba(8,145,178,0.50)"],
        ringBack: ["rgba(109,40,217,0.13)", "rgba(58,92,198,0.14)", "rgba(8,145,178,0.14)"],
        ringFront: ["rgba(109,40,217,0.36)", "rgba(58,92,198,0.38)", "rgba(8,145,178,0.38)"],
        trailBands: [
          ["rgba(109,40,217,0.11)", "rgba(109,40,217,0.26)", "rgba(109,40,217,0.46)"],
          ["rgba(58,92,198,0.11)", "rgba(58,92,198,0.26)", "rgba(58,92,198,0.46)"],
          ["rgba(8,145,178,0.11)", "rgba(8,145,178,0.26)", "rgba(8,145,178,0.46)"]
        ],
        crystalFill: "rgba(248, 250, 252, 0.88)"
      }
    };

    var activeIsLight = getTheme() === "light";
    var activePalette = activeIsLight ? palettes.light : palettes.dark;
    var pOut = { x: 0, y: 0, z: 0, s: 1 };

    function drawCrystal3D(targetCtx, x, y, size, spin, sat) {
      var h = size * 1.15;
      var w = size * (0.58 + 0.3 * Math.abs(Math.cos(spin)));
      var innerW = w * 0.46;
      var glowSize = size * 4.4;

      targetCtx.drawImage(sat.sprite, x - glowSize * 0.5, y - glowSize * 0.5, glowSize, glowSize);

      targetCtx.save();
      targetCtx.translate(x, y);
      targetCtx.rotate(Math.sin(spin * 0.7) * 0.28);

      targetCtx.beginPath();
      targetCtx.moveTo(0, -h);
      targetCtx.lineTo(w, 0);
      targetCtx.lineTo(0, h);
      targetCtx.lineTo(-w, 0);
      targetCtx.closePath();
      targetCtx.fillStyle = activePalette.crystalFill;
      targetCtx.fill();
      targetCtx.strokeStyle = sat.color;
      targetCtx.lineWidth = 1.35;
      targetCtx.stroke();

      targetCtx.beginPath();
      targetCtx.moveTo(0, -h);
      targetCtx.lineTo(innerW, 0);
      targetCtx.lineTo(0, h);
      targetCtx.moveTo(-w, 0);
      targetCtx.lineTo(w, 0);
      targetCtx.strokeStyle = sat.core;
      targetCtx.globalAlpha *= 0.65;
      targetCtx.lineWidth = 0.9;
      targetCtx.stroke();

      targetCtx.beginPath();
      targetCtx.arc(0, 0, Math.max(1.5, size * 0.22), 0, TAU);
      targetCtx.fillStyle = sat.core;
      targetCtx.globalAlpha = 1;
      targetCtx.fill();
      targetCtx.restore();
    }

    /* Update cached document-space coordinates ONLY on resize / layout settle (NEVER on scroll!) */
    function updateOrbitDocRect() {
      vW = window.innerWidth || 1280;
      vH = window.innerHeight || 800;
      if (hasOrbit) {
        var r = orbitStage.getBoundingClientRect();
        var sy = window.scrollY || window.pageYOffset || 0;
        orbitDocRect.left = r.left;
        orbitDocRect.top = r.top + sy;
        orbitDocRect.width = r.width;
        orbitDocRect.height = r.height;
      }
    }

    function resizeOrbit() {
      if (!hasOrbit) return;
      updateOrbitDocRect();
      oW = Math.max(1, orbitDocRect.width);
      oH = Math.max(1, orbitDocRect.height);
      [orbitBack, orbitFront].forEach(function (c) {
        c.width = Math.round(oW * DPR);
        c.height = Math.round(oH * DPR);
        c.style.width = oW + "px";
        c.style.height = oH + "px";
        var context = c.getContext("2d");
        if (context) context.setTransform(DPR, 0, 0, DPR, 0, 0);
      });
      drawOrbitFrame(time, 0);
    }

    /* Ultra-lightweight 3-band batched glowing dot lens (0.06ms, 0 CSS mask RenderSurfaces) */
    function drawLitDots(sx, sy, force) {
      if (!dotsCtx) return;
      if (!force && Math.abs(sx - lastDotX) < 0.35 && Math.abs(sy - lastDotY) < 0.35) return;
      lastDotX = sx;
      lastDotY = sy;

      dotsCtx.clearRect(0, 0, 320, 320);
      var offX = ((sx - 160) % 24 + 24) % 24;
      var offY = ((sy - 160) % 24 + 24) % 24;
      var startX = 12 - offX;
      var startY = 12 - offY;
      var cols = activePalette.dotLens;

      for (var band = 0; band < 3; band++) {
        var minSq = band === 2 ? 0 : band === 1 ? 3600 : 10000;
        var maxSq = band === 2 ? 3600 : band === 1 ? 10000 : 23104;
        dotsCtx.fillStyle = cols[band];
        dotsCtx.beginPath();
        for (var gx = startX; gx < 320; gx += 24) {
          var dx = gx - 160;
          var dx2 = dx * dx;
          if (dx2 >= maxSq) continue;
          for (var gy = startY; gy < 320; gy += 24) {
            var dy = gy - 160;
            var d2 = dx2 + dy * dy;
            if (d2 >= minSq && d2 < maxSq) {
              dotsCtx.moveTo(gx + 1.35, gy);
              dotsCtx.arc(gx, gy, 1.35, 0, TAU);
            }
          }
        }
        dotsCtx.fill();
      }
    }

    function applySpotlightGPU(sx, sy, forceDots) {
      var moved = Math.abs(sx - lastSpotX) > 0.15 || Math.abs(sy - lastSpotY) > 0.15;
      if (moved) {
        lastSpotX = sx;
        lastSpotY = sy;
        var sxStr = sx.toFixed(1);
        var syStr = sy.toFixed(1);
        if (ambientSpot) {
          ambientSpot.style.transform = "translate3d(" + sxStr + "px," + syStr + "px,0) scale(3.9)";
        }
        if (ambientDotsLit) {
          ambientDotsLit.style.transform = "translate3d(" + sxStr + "px," + syStr + "px,0)";
        }
      }
      if (moved || forceDots) {
        drawLitDots(sx, sy, forceDots);
      }
    }

    function drawOrbitFrame(t, dt) {
      if (!hasOrbit || !ctxB || !ctxF || oW < 2 || oH < 2) return;
      ctxB.clearRect(0, 0, oW, oH);
      ctxF.clearRect(0, 0, oW, oH);

      var pal = activePalette;
      var cx = oW * 0.5;
      var cy = oH * 0.5;
      var U = Math.min(oW * 0.225, oH * 0.315);

      /* 1. Batched starfield (3 fill calls instead of 72) */
      var starOffX = pointer.ox * 10;
      var starOffY = pointer.oy * 7;
      for (var sb = 0; sb < 3; sb++) {
        ctxB.fillStyle = pal.starBands[sb];
        ctxB.beginPath();
        for (var si = 0; si < stars.length; si++) {
          var s = stars[si];
          var tw = Math.abs(Math.sin(t * 0.8 + s.ph));
          var band = tw < 0.34 ? 0 : tw < 0.7 ? 1 : 2;
          if (band !== sb) continue;
          var stX = s.x * oW - starOffX;
          var stY = s.y * oH - starOffY;
          ctxB.moveTo(stX + s.r, stY);
          ctxB.arc(stX, stY, s.r, 0, TAU);
        }
        ctxB.fill();
      }

      /* 2. Rotating 3D Geodesic Constellation Shell */
      var sRy = t * 0.16 + pointer.ox * 0.55;
      var sRx = -0.24 + pointer.oy * 0.32;
      var cosRy = Math.cos(sRy);
      var sinRy = Math.sin(sRy);
      var cosRx = Math.cos(sRx);
      var sinRx = Math.sin(sRx);

      for (var ni = 0; ni < nodeCount; ni++) {
        var sn = sphereNodes[ni];
        var sx1 = sn.x * cosRy + sn.z * sinRy;
        var sz1 = -sn.x * sinRy + sn.z * cosRy;
        var sy2 = sn.y * cosRx - sz1 * sinRx;
        var sz2 = sn.y * sinRx + sz1 * cosRx;
        var sScale = 4.4 / (4.4 + sz2);
        var pn = projectedNodes[ni];
        pn.x = cx + sx1 * U * sScale;
        pn.y = cy + sy2 * U * sScale;
        pn.z = sz2;
        pn.d = sz2 > 1.8 ? 0 : sz2 < -1.8 ? 1 : (1.8 - sz2) / 3.6;
      }

      ctxB.lineWidth = 0.85;
      for (var eb = 0; eb < 3; eb++) {
        ctxB.strokeStyle = pal.edgeBands[eb];
        ctxB.beginPath();
        for (var ei = 0; ei < sphereEdges.length; ei++) {
          var pA = projectedNodes[sphereEdges[ei][0]];
          var pB = projectedNodes[sphereEdges[ei][1]];
          var avgD = (pA.d + pB.d) * 0.5;
          var eBand = avgD < 0.36 ? 0 : avgD < 0.68 ? 1 : 2;
          if (eBand !== eb) continue;
          ctxB.moveTo(pA.x, pA.y);
          ctxB.lineTo(pB.x, pB.y);
        }
        ctxB.stroke();
      }

      for (var nb = 0; nb < 3; nb++) {
        ctxB.fillStyle = pal.nodeBands[nb];
        ctxB.beginPath();
        for (var nj = 0; nj < nodeCount; nj++) {
          var node = projectedNodes[nj];
          var nBand = node.d < 0.36 ? 0 : node.d < 0.68 ? 1 : 2;
          if (nBand !== nb) continue;
          var nr = 0.9 + node.d * 1.4;
          ctxB.moveTo(node.x + nr, node.y);
          ctxB.arc(node.x, node.y, nr, 0, TAU);
        }
        ctxB.fill();
      }

      var pulseSprite = activeIsLight ? sprites.pulseLight : sprites.pulseDark;
      for (var epi = 0; epi < energyPulses.length; epi++) {
        var ep = energyPulses[epi];
        if (dt > 0) {
          ep.p += dt * ep.speed;
          if (ep.p >= 1) {
            ep.p = 0;
            ep.edgeIdx = Math.floor(Math.random() * sphereEdges.length);
          }
        }
        var edge = sphereEdges[ep.edgeIdx];
        if (!edge) continue;
        var aPt = projectedNodes[edge[0]];
        var bPt = projectedNodes[edge[1]];
        var px = aPt.x + (bPt.x - aPt.x) * ep.p;
        var py = aPt.y + (bPt.y - aPt.y) * ep.p;
        var pd = (aPt.d + bPt.d) * 0.5;
        var pSize = 8 + pd * 8;
        ctxB.globalAlpha = 0.38 + pd * 0.62;
        ctxB.drawImage(pulseSprite, px - pSize * 0.5, py - pSize * 0.5, pSize, pSize);
      }
      ctxB.globalAlpha = 1;

      /* 3. Three 3D Tilted Gyroscope Rings — 6 batched strokes total */
      var g = pointer.ox * 0.42;
      var h = pointer.oy * 0.26;
      var cg = Math.cos(g);
      var sg = Math.sin(g);
      var ch = Math.cos(h);
      var sh = Math.sin(h);

      function projectPoint(ring, ca, sa) {
        var x = ring.r * ca;
        var zz = ring.r * sa;
        var y1 = -zz * ring.sinT;
        var z1 = zz * ring.cosT;
        var x2 = x * ring.cosR - y1 * ring.sinR;
        var y2 = x * ring.sinR + y1 * ring.cosR;
        var x3 = x2 * cg + z1 * sg;
        var z3 = -x2 * sg + z1 * cg;
        var y4 = y2 * ch - z3 * sh;
        var z4 = y2 * sh + z3 * ch;
        var scale = 4.2 / (4.2 + z4);
        pOut.x = cx + x3 * U * scale;
        pOut.y = cy + y4 * U * scale;
        pOut.z = z4;
        pOut.s = scale;
      }

      for (var ri = 0; ri < rings.length; ri++) {
        var ring = rings[ri];
        ctxB.strokeStyle = pal.ringBack[ri];
        ctxB.lineWidth = 0.95;
        ctxF.strokeStyle = pal.ringFront[ri];
        ctxF.lineWidth = 1.4;
        ctxB.beginPath();
        ctxF.beginPath();

        projectPoint(ring, cosLut[0], sinLut[0]);
        var prevX = pOut.x;
        var prevY = pOut.y;
        var prevZ = pOut.z;

        for (var k = 1; k <= RING_SEGS; k++) {
          projectPoint(ring, cosLut[k], sinLut[k]);
          var targetPath = pOut.z + prevZ < 0 ? ctxF : ctxB;
          targetPath.moveTo(prevX, prevY);
          targetPath.lineTo(pOut.x, pOut.y);
          prevX = pOut.x;
          prevY = pOut.y;
          prevZ = pOut.z;
        }
        ctxB.stroke();
        ctxF.stroke();

        var trailCols = pal.trailBands[ri];
        var dir = ring.sp >= 0 ? 1 : -1;

        for (var sati = 0; sati < ring.satellites.length; sati++) {
          var sat = ring.satellites[sati];
          var base = t * ring.sp + sat.offset;

          var tailSteps = 15;
          projectPoint(ring, Math.cos(base), Math.sin(base));
          var headX = pOut.x;
          var headY = pOut.y;
          var headZ = pOut.z;
          var headS = pOut.s;
          var txPrev = headX;
          var tyPrev = headY;
          var tzPrev = headZ;

          ctxB.lineCap = "round";
          ctxF.lineCap = "round";
          for (var tb = 2; tb >= 0; tb--) {
            var startStep = (2 - tb) * 5 + 1;
            var endStep = startStep + 4;
            var wBack = (tb === 2 ? 3.2 : tb === 1 ? 2.1 : 1.15) * headS;
            ctxB.strokeStyle = trailCols[tb];
            ctxB.lineWidth = wBack * 0.85;
            ctxF.strokeStyle = trailCols[tb];
            ctxF.lineWidth = wBack;
            ctxB.beginPath();
            ctxF.beginPath();
            for (var ts = startStep; ts <= endStep && ts <= tailSteps; ts++) {
              var ta = base - dir * ts * 0.048;
              projectPoint(ring, Math.cos(ta), Math.sin(ta));
              var tCtx = pOut.z + tzPrev < 0 ? ctxF : ctxB;
              tCtx.moveTo(txPrev, tyPrev);
              tCtx.lineTo(pOut.x, pOut.y);
              txPrev = pOut.x;
              tyPrev = pOut.y;
              tzPrev = pOut.z;
            }
            ctxB.stroke();
            ctxF.stroke();
          }

          var satCtx = headZ < 0 ? ctxF : ctxB;
          satCtx.globalAlpha = headZ < 0 ? 1 : 0.6;
          if (sat.kind === "crystal") {
            drawCrystal3D(satCtx, headX, headY, sat.size * headS, t * 2.1 + sat.offset, sat);
          } else {
            var orbGlow = sat.size * headS * 5.2;
            satCtx.drawImage(sat.sprite, headX - orbGlow * 0.5, headY - orbGlow * 0.5, orbGlow, orbGlow);
            satCtx.fillStyle = sat.core;
            satCtx.beginPath();
            satCtx.arc(headX, headY, sat.size * headS * 0.55, 0, TAU);
            satCtx.fill();
          }
          satCtx.globalAlpha = 1;
        }
      }
    }

    onThemeUpdated = function () {
      activeIsLight = getTheme() === "light";
      activePalette = activeIsLight ? palettes.light : palettes.dark;
      drawOrbitFrame(time, 0);
      applySpotlightGPU(pointer.sx, pointer.sy, true);
    };

    /* Zero getBoundingClientRect() on pointermove OR scroll — pure arithmetic against cached doc coords! */
    window.addEventListener(
      "pointermove",
      function (e) {
        pointer.px = e.clientX;
        pointer.py = e.clientY;
        pointer.inside = true;
        if (hasOrbit && orbitVisible && orbitDocRect.width > 0 && orbitDocRect.height > 0) {
          var liveTop = orbitDocRect.top - cachedScrollState.lastScrollY;
          pointer.otx = Math.max(-1, Math.min(1, ((e.clientX - orbitDocRect.left) / orbitDocRect.width) * 2 - 1));
          pointer.oty = Math.max(-1, Math.min(1, ((e.clientY - liveTop) / orbitDocRect.height) * 2 - 1));
        }
      },
      { passive: true }
    );

    window.addEventListener("resize", updateOrbitDocRect, { passive: true });

    document.addEventListener("pointerleave", function () {
      pointer.inside = false;
      pointer.otx = 0;
      pointer.oty = 0;
    });

    if (hasOrbit && "IntersectionObserver" in window) {
      var orbitObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            orbitVisible = entry.isIntersecting;
          });
        },
        { rootMargin: "120px 0px" }
      );
      orbitObs.observe(orbitStage);
    }

    if (hasOrbit) {
      if ("ResizeObserver" in window) {
        new ResizeObserver(resizeOrbit).observe(orbitStage);
      } else {
        window.addEventListener("resize", resizeOrbit, { passive: true });
      }
      resizeOrbit();
    }

    applySpotlightGPU(pointer.sx, pointer.sy, true);

    function startLoop() {
      if (rafId || document.hidden || motionPaused || prefersReducedMotion) return;
      lastNow = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    wakeEngine = startLoop;

    function tick(now) {
      rafId = 0;
      if (document.hidden || motionPaused || prefersReducedMotion) return;

      var dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      time += dt;

      var spotEase = 1 - Math.exp(-8.5 * dt);
      var targetX = pointer.inside ? pointer.px : vW * (0.54 + 0.24 * Math.sin(time * 0.32));
      var targetY = pointer.inside ? pointer.py : vH * (0.38 + 0.16 * Math.sin(time * 0.54));
      pointer.sx += (targetX - pointer.sx) * spotEase;
      pointer.sy += (targetY - pointer.sy) * spotEase;
      applySpotlightGPU(pointer.sx, pointer.sy, false);

      if (hasOrbit && orbitVisible) {
        var orbitEase = 1 - Math.exp(-5.5 * dt);
        pointer.ox += (pointer.otx - pointer.ox) * orbitEase;
        pointer.oy += (pointer.oty - pointer.oy) * orbitEase;
        drawOrbitFrame(time, dt);
      }

      rafId = requestAnimationFrame(tick);
    }

    document.addEventListener("visibilitychange", function () {
      if (ambientBg) ambientBg.classList.toggle("anim-paused", document.hidden);
      if (!document.hidden) startLoop();
    });

    startLoop();
  })();

  /* RAF-coalesced desktop spotlight border-beam + liquid exponential 3D card tilt */
  function bindSpotlightCards() {
    var canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;
    document.querySelectorAll(".spotlight-card").forEach(function (card) {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      var cachedRect = null;
      var pendingX = 0;
      var pendingY = 0;
      var spotRaf = 0;

      card.addEventListener("pointerenter", function () {
        cachedRect = card.getBoundingClientRect();
      });
      card.addEventListener(
        "pointermove",
        function (e) {
          if (!cachedRect) cachedRect = card.getBoundingClientRect();
          pendingX = e.clientX - cachedRect.left;
          pendingY = e.clientY - cachedRect.top;
          if (!spotRaf) {
            spotRaf = requestAnimationFrame(function () {
              spotRaf = 0;
              card.style.setProperty("--mx", pendingX.toFixed(1) + "px");
              card.style.setProperty("--my", pendingY.toFixed(1) + "px");
            });
          }
        },
        { passive: true }
      );
      card.addEventListener("pointerleave", function () {
        cachedRect = null;
      });
    });
  }
  bindSpotlightCards();

  function bindTiltCards() {
    var canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover || prefersReducedMotion) return;
    document.querySelectorAll("[data-tilt]").forEach(function (card) {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      var cachedRect = null;
      var curRx = 0;
      var curRy = 0;
      var tgtRx = 0;
      var tgtRy = 0;
      var tiltRaf = 0;
      var lastTiltT = 0;
      var hovering = false;

      function stepTilt(now) {
        var dt = lastTiltT ? Math.min(0.05, Math.max(0.001, (now - lastTiltT) / 1000)) : 0.016;
        lastTiltT = now;
        var ease = 1 - Math.exp(-12 * dt);
        curRx += (tgtRx - curRx) * ease;
        curRy += (tgtRy - curRy) * ease;
        card.style.setProperty("--rx", curRx.toFixed(2) + "deg");
        card.style.setProperty("--ry", curRy.toFixed(2) + "deg");
        if (hovering || Math.abs(tgtRx - curRx) > 0.02 || Math.abs(tgtRy - curRy) > 0.02) {
          tiltRaf = requestAnimationFrame(stepTilt);
        } else {
          tiltRaf = 0;
          lastTiltT = 0;
          card.classList.remove("is-tilting");
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
        }
      }

      card.addEventListener("pointerenter", function () {
        if (motionPaused) return;
        cachedRect = card.getBoundingClientRect();
        hovering = true;
        card.classList.add("is-tilting");
        if (!tiltRaf) tiltRaf = requestAnimationFrame(stepTilt);
      });
      card.addEventListener(
        "pointermove",
        function (e) {
          if (motionPaused) return;
          if (!cachedRect) cachedRect = card.getBoundingClientRect();
          if (cachedRect.width === 0 || cachedRect.height === 0) return;
          var nx = Math.max(-1, Math.min(1, ((e.clientX - cachedRect.left) / cachedRect.width) * 2 - 1));
          var ny = Math.max(-1, Math.min(1, ((e.clientY - cachedRect.top) / cachedRect.height) * 2 - 1));
          tgtRx = -ny * 4.2;
          tgtRy = nx * 4.8;
        },
        { passive: true }
      );
      card.addEventListener("pointerleave", function () {
        hovering = false;
        cachedRect = null;
        tgtRx = 0;
        tgtRy = 0;
        if (!tiltRaf) tiltRaf = requestAnimationFrame(stepTilt);
      });
    });
  }
  bindTiltCards();

  (function bindMagneticButtons() {
    var canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover || prefersReducedMotion) return;
    document.querySelectorAll("[data-magnetic]").forEach(function (btn) {
      var cachedRect = null;
      var magRaf = 0;
      var mx = 0;
      var my = 0;
      btn.addEventListener("pointerenter", function () {
        cachedRect = btn.getBoundingClientRect();
      });
      btn.addEventListener(
        "pointermove",
        function (e) {
          if (motionPaused) return;
          if (!cachedRect) cachedRect = btn.getBoundingClientRect();
          mx = (e.clientX - (cachedRect.left + cachedRect.width / 2)) * 0.16;
          my = (e.clientY - (cachedRect.top + cachedRect.height / 2)) * 0.22;
          if (!magRaf) {
            magRaf = requestAnimationFrame(function () {
              magRaf = 0;
              btn.style.setProperty("--mag-x", mx.toFixed(1) + "px");
              btn.style.setProperty("--mag-y", my.toFixed(1) + "px");
            });
          }
        },
        { passive: true }
      );
      btn.addEventListener("pointerleave", function () {
        cachedRect = null;
        btn.style.setProperty("--mag-x", "0px");
        btn.style.setProperty("--mag-y", "0px");
      });
    });
  })();
})();
