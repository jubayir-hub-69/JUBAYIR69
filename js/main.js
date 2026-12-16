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
     Welcome Intro Animation (~2.35s English Studio Intro + FLIP Flight to Hero)
     ------------------------------------------------------------------------ */
  (function initWelcomeIntro() {
    var root = document.documentElement;
    var stage = document.getElementById("introStage");
    var introAvatar = document.getElementById("introAvatar");
    var heroAvatar = document.getElementById("heroAvatar");
    var navAvatar = document.getElementById("navAvatar");
    var skipBtn = document.getElementById("introSkipBtn");
    var backdrop = document.getElementById("introBackdrop");

    if (!stage || !root.classList.contains("intro-active")) return;

    var finished = false;
    var dockTimer = null;
    var endTimer = null;
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function finishImmediately() {
      if (finished) return;
      finished = true;
      clearTimeout(dockTimer);
      clearTimeout(endTimer);
      stage.classList.add("is-Docking");
      root.classList.remove("intro-active");
      stage.style.display = "none";
      document.removeEventListener("keydown", onIntroKey);
    }

    function dockAvatarToHero() {
      if (finished) return;
      if (reduceMotion || !introAvatar) {
        finishImmediately();
        return;
      }

      /* Choose Hero avatar when visible in viewport; fallback to navbar avatar on tiny viewports */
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
      var targetRadius = target === navAvatar ? "50%" : (18 / scale).toFixed(1) + "px";

      stage.classList.add("is-Docking");
      introAvatar.style.transition =
        "transform 0.68s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.68s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease";
      introAvatar.style.transform = "translate3d(" + dx.toFixed(2) + "px, " + dy.toFixed(2) + "px, 0) scale(" + scale.toFixed(4) + ")";
      introAvatar.style.borderRadius = targetRadius;
      introAvatar.style.boxShadow = "0 6px 18px rgba(0,0,0,0.2)";

      endTimer = setTimeout(finishImmediately, 690);
    }

    function onIntroKey(e) {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        finishImmediately();
      }
    }

    if (skipBtn) skipBtn.addEventListener("click", finishImmediately);
    if (backdrop) backdrop.addEventListener("click", dockAvatarToHero);
    document.addEventListener("keydown", onIntroKey);

    if (reduceMotion) {
      stage.classList.add("is-entered");
      dockTimer = setTimeout(finishImmediately, 650);
    } else {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          stage.classList.add("is-entered");
        });
      });
      dockTimer = setTimeout(dockAvatarToHero, 1620);
    }
  })();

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

  /* ------------------------------------------------------------------------
     Theme Persistence (localStorage + View Transitions)
     ------------------------------------------------------------------------ */
  var themeBtn = document.getElementById("themeToggleBtn");
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function setTheme(theme) {
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      if (themeColorMeta) themeColorMeta.setAttribute("content", "#f3f6fb");
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (themeColorMeta) themeColorMeta.setAttribute("content", "#04060f");
    }
    try {
      localStorage.setItem("jh_theme", theme);
    } catch (e) {}
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(theme === "light"));
  }

  function toggleTheme() {
    var next = getTheme() === "light" ? "dark" : "light";
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduce) {
      document.startViewTransition(function () {
        setTheme(next);
      });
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

  function buildProjectCard(project, showOutcome) {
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

    return (
      '<article class="project-card spotlight-card" id="project-' +
      esc(project.id) +
      '">' +
        '<div class="browser-frame">' +
          '<div class="browser-chrome" aria-hidden="true">' +
            '<span class="browser-dots"><i></i><i></i><i></i></span>' +
            '<span class="browser-url">' + esc(project.domain) + "</span>" +
            '<span class="' + badgeClass + '">' + esc(project.status) + "</span>" +
          "</div>" +
          '<div class="browser-viewport">' + renderMediaMarkup(project) + "</div>" +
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

  function renderTierBlock(label, gridClass, items, showOutcome) {
    if (!items.length) return "";
    return (
      '<div class="work-tier">' +
        '<div class="tier-head">' +
          '<span class="tier-label">' + esc(label) + "</span>" +
          '<span class="tier-line" aria-hidden="true"></span>' +
        "</div>" +
        '<div class="' + gridClass + '">' +
          items
            .map(function (p) {
              return buildProjectCard(p, showOutcome);
            })
            .join("") +
        "</div>" +
      "</div>"
    );
  }

  function renderProjects(filterKey) {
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
        renderTierBlock("Featured Projects", "featured-pair-grid", featuredList, true) +
        renderTierBlock("More Live Apps", "projects-grid", liveRest, false) +
        renderTierBlock("Hackathon Repositories", "projects-grid", hackList, false);
    } else {
      var matching = projects.filter(function (p) {
        return Array.isArray(p.categories) && p.categories.indexOf(activeFilter) !== -1;
      });
      workMount.innerHTML =
        '<div class="projects-grid">' +
        matching
          .map(function (p) {
            return buildProjectCard(p, false);
          })
          .join("") +
        "</div>";
    }

    bindSpotlightCards();
    observeOffscreenAnimations();
  }

  var filterTabs = document.querySelectorAll("#projectFilters .filter-tab");
  function activateFilter(key) {
    filterTabs.forEach(function (tab) {
      tab.setAttribute("aria-pressed", String(tab.getAttribute("data-filter") === key));
    });
    renderProjects(key);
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

  renderProjects("all");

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

    caseBody.innerHTML =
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
     Scroll Progress, Accurate Scroll-Spy (+ Resize Sync), Reveal & Off-Screen Pause
     ------------------------------------------------------------------------ */
  var topNav = document.getElementById("topNav");
  var scrollBar = document.getElementById("scrollProgress");
  var backTopBtn = document.getElementById("backTopBtn");
  var spyIds = ["about", "work", "roles", "services", "contact"];
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));

  function updateScrollUI() {
    var scrollY = window.scrollY || window.pageYOffset;
    var docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var progress = Math.min(1, Math.max(0, scrollY / docHeight));

    if (scrollBar) scrollBar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    if (topNav) topNav.classList.toggle("scrolled", scrollY > 18);
    if (backTopBtn) backTopBtn.classList.toggle("visible", scrollY > 560);

    var current = "";
    var offsetLine = 210;
    if (scrollY < 140) {
      current = "";
    } else if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
      current = "contact";
    } else {
      spyIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        var rect = el.getBoundingClientRect();
        if (rect.top <= offsetLine && rect.bottom > 100) {
          current = id;
        }
      });
    }

    navLinks.forEach(function (link) {
      var isActive = current !== "" && link.getAttribute("href") === "#" + current;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  var scrollTicking = false;
  function queueScrollUI() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(function () {
      updateScrollUI();
      scrollTicking = false;
    });
  }

  window.addEventListener("scroll", queueScrollUI, { passive: true });
  window.addEventListener("resize", queueScrollUI, { passive: true });
  updateScrollUI();

  if (backTopBtn) {
    backTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Scroll reveal */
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
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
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

  var ambientBg = document.getElementById("ambientBg");
  document.addEventListener("visibilitychange", function () {
    if (ambientBg) ambientBg.classList.toggle("anim-paused", document.hidden);
  });

  /* Subtle desktop pointer spotlight & magnetic primary CTA */
  function bindSpotlightCards() {
    var canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;
    document.querySelectorAll(".spotlight-card").forEach(function (card) {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }
  bindSpotlightCards();

  (function bindMagneticButtons() {
    var canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduce) return;
    document.querySelectorAll("[data-magnetic]").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - (r.left + r.width / 2)) * 0.16;
        var y = (e.clientY - (r.top + r.height / 2)) * 0.22;
        btn.style.setProperty("--mag-x", x.toFixed(1) + "px");
        btn.style.setProperty("--mag-y", y.toFixed(1) + "px");
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.setProperty("--mag-x", "0px");
        btn.style.setProperty("--mag-y", "0px");
      });
    });
  })();
})();
