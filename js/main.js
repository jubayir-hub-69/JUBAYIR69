/* ==========================================================================
   Main Interactive Controller — Jubayir Haider (@JUBAYIR69)
   Modular, accessible, zero-dependency vanilla JavaScript
   ========================================================================== */

(function () {
  "use strict";

  /* Optional: paste your Web3Forms / Formspree endpoint to submit directly without mail client */
  var CONTACT_CONFIG = {
    endpoint: "",
    recipientEmail: "jubayirhaider56@gmail.com"
  };

  var projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  var activeFilter = "all";
  var activeModal = null;
  var lastFocused = null;
  var toastTimer = null;

  /* ------------------------------------------------------------------------
     Helpers: Toast, Copy to Clipboard, Escaping
     ------------------------------------------------------------------------ */
  var toastEl = document.getElementById("toast");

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
     Live Dhaka Clock (UTC+6) & Dynamic Year
     ------------------------------------------------------------------------ */
  function updateDhakaClock() {
    var el = document.getElementById("dhakaClock");
    if (!el) return;
    try {
      var now = new Date();
      var formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(now);
      el.textContent = formatted.toUpperCase();
    } catch (e) {
      el.textContent = "Dhaka";
    }
  }
  updateDhakaClock();
  setInterval(updateDhakaClock, 30000);

  var yearEl = document.getElementById("copyYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Theme Persistence (localStorage + View Transitions smooth switch)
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
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(theme === "light"));
    }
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
     Bespoke Interactive UI Previews for Projects without Static Screenshots
     ------------------------------------------------------------------------ */
  function renderMediaMarkup(project) {
    var m = project.media || {};
    if (m.type === "image") {
      return (
        '<img src="' +
        esc(m.src) +
        '" alt="' +
        esc(m.alt || project.title) +
        '" width="' +
        esc(m.width || 1200) +
        '" height="' +
        esc(m.height || 620) +
        '" loading="lazy" decoding="async" />'
      );
    }

    if (m.type === "ui-fairbatch") {
      return (
        '<div class="ui-preview ui-fairbatch" aria-hidden="true">' +
          '<div class="ui-preview-head">' +
            '<span>UNIFORM CLEARING ENGINE · FE 26.5</span>' +
            '<span class="ui-pill" style="color:#67e8f9;border-color:rgba(34,211,238,.4)">SEPOLIA LIVE</span>' +
          '</div>' +
          '<div class="ui-fairbatch-center">' +
            '<div class="ui-stat"><small>Clearing Price</small><strong style="color:#a5f3fc">1.000 p*</strong></div>' +
            '<div class="ui-stat"><small>Sandwich MEV</small><strong style="color:#34d399">$0.00</strong></div>' +
            '<div class="ui-stat"><small>Order Modes</small><strong>CoW + FM-AMM</strong></div>' +
          '</div>' +
          '<div class="ui-bar-chart">' +
            '<span style="height:42%"></span><span style="height:68%"></span><span style="height:92%"></span>' +
            '<span style="height:76%"></span><span style="height:100%"></span><span style="height:84%"></span><span style="height:60%"></span>' +
          '</div>' +
          '<div class="ui-fairbatch-flow">' +
            '<span>Direct · Commit-Reveal · EIP-712</span>' +
            '<strong>Zero-Effect Pricing Verified</strong>' +
          '</div>' +
        '</div>'
      );
    }

    if (m.type === "ui-workvault") {
      return (
        '<div class="ui-preview ui-workvault" aria-hidden="true">' +
          '<div class="ui-preview-head">' +
            '<span>LOCAL-FIRST LEDGER · INDEXEDDB</span>' +
            '<span class="ui-pill" style="color:#6ee7b7">USD / BDT</span>' +
          '</div>' +
          '<div class="ui-grid-cards">' +
            '<div class="ui-stat"><small>Net Profit</small><strong style="color:#34d399">$1,268.00</strong></div>' +
            '<div class="ui-stat"><small>Pending Pipeline</small><strong style="color:#fbbf24">$965.00</strong></div>' +
          '</div>' +
          '<div class="ui-bar-chart">' +
            '<span style="height:36%"></span><span style="height:64%"></span><span style="height:54%"></span>' +
            '<span style="height:88%"></span><span style="height:100%"></span><span style="height:74%"></span>' +
          '</div>' +
        '</div>'
      );
    }

    if (m.type === "ui-kratonos") {
      return (
        '<div class="ui-preview ui-kratonos" aria-hidden="true">' +
          '<div class="ui-preview-head">' +
            '<span>AUTONOMOUS POLICY VAULT</span>' +
            '<span class="ui-pill" style="color:#6ee7b7">NEAR v88</span>' +
          '</div>' +
          '<div class="ui-grid-cards">' +
            '<div class="ui-stat"><small>Attestation</small><strong style="color:#a5b4fc">Hardware TEE</strong></div>' +
            '<div class="ui-stat"><small>Execution</small><strong style="color:#34d399">Policy Gated</strong></div>' +
          '</div>' +
          '<div class="ui-fairbatch-flow" style="background:rgba(99,102,241,.14);border-color:rgba(129,140,248,.38);color:#c7d2fe">' +
            '<span>Multi-Agent Treasury Quorum</span>' +
            '<strong>Self-Custodial</strong>' +
          '</div>' +
        '</div>'
      );
    }

    if (m.type === "ui-nixswap") {
      return (
        '<div class="ui-preview ui-nixswap" aria-hidden="true">' +
          '<div class="ui-preview-head">' +
            '<span>OMNICHAIN DEX · COFHE</span>' +
            '<span class="ui-pill" style="color:#d8b4fe">LZ V2</span>' +
          '</div>' +
          '<div class="ui-grid-cards">' +
            '<div class="ui-stat"><small>Intent Privacy</small><strong style="color:#c4b5fd">Encrypted</strong></div>' +
            '<div class="ui-stat"><small>Routes</small><strong style="color:#67e8f9">ARB · BASE · ETH</strong></div>' +
          '</div>' +
          '<div class="ui-fairbatch-flow" style="background:rgba(168,85,247,.14);border-color:rgba(192,132,252,.35);color:#e9d5ff">' +
            '<span>Swap · Bridge · Launchpad</span>' +
            '<strong>500 NIX Faucet</strong>' +
          '</div>' +
        '</div>'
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
          '<div class="ui-fairbatch-flow" style="background:rgba(139,92,246,.14);border-color:rgba(167,139,250,.38);color:#e9d5ff">' +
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
          '<div class="ui-fairbatch-flow">' +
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
            '<img class="ui-chronos-logo" src="' + esc(m.logo) + '" alt="" width="74" height="74" loading="lazy" decoding="async" />' +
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

  /* ------------------------------------------------------------------------
     Render Projects (Featured Slot + Filterable Grid)
     ------------------------------------------------------------------------ */
  var featuredSlot = document.getElementById("featuredProjectSlot");
  var projectsGrid = document.getElementById("projectsGrid");

  function buildProjectCard(project, isFeaturedLayout) {
    var badgeClass =
      project.badgeType === "featured"
        ? "status-badge is-featured"
        : project.badgeType === "hackathon"
        ? "status-badge is-hackathon"
        : "status-badge";

    var stackHtml = project.stack
      .slice(0, isFeaturedLayout ? 6 : 4)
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
      '<article class="project-card spotlight-card' +
      (isFeaturedLayout ? " is-featured-card" : "") +
      '" id="project-' +
      esc(project.id) +
      '">' +
        '<div class="browser-frame">' +
          '<div class="browser-chrome" aria-hidden="true">' +
            '<span class="browser-dots"><i></i><i></i><i></i></span>' +
            '<span class="browser-url">' + esc(project.domain) + "</span>" +
          "</div>" +
          '<span class="' + badgeClass + '">' + esc(project.status) + "</span>" +
          '<div class="browser-viewport">' + renderMediaMarkup(project) + "</div>" +
        "</div>" +
        '<div class="project-body">' +
          '<div class="project-meta-row">' +
            "<span>" + esc(project.chain) + "</span>" +
            "<span>" + esc(project.year) + "</span>" +
          "</div>" +
          '<h3 class="project-title">' + esc(project.title) + "</h3>" +
          '<p class="project-desc">' + esc(project.summary) + "</p>" +
          (isFeaturedLayout && project.outcome
            ? '<p class="project-outcome">' + esc(project.outcome) + "</p>"
            : "") +
          '<div class="stack-row">' + stackHtml + "</div>" +
          '<div class="project-actions">' + liveBtn + githubBtn + caseBtn + "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderProjects(filterKey) {
    if (!featuredSlot || !projectsGrid) return;
    activeFilter = filterKey || "all";

    var matching = projects.filter(function (p) {
      if (activeFilter === "all") return true;
      return Array.isArray(p.categories) && p.categories.indexOf(activeFilter) !== -1;
    });

    if (activeFilter === "all" && matching.length > 0) {
      var featured = matching.find(function (p) {
        return p.featured;
      }) || matching[0];
      var rest = matching.filter(function (p) {
        return p.id !== featured.id;
      });
      featuredSlot.style.display = "";
      featuredSlot.innerHTML = buildProjectCard(featured, true);
      projectsGrid.innerHTML = rest
        .map(function (p) {
          return buildProjectCard(p, false);
        })
        .join("");
    } else {
      featuredSlot.style.display = "none";
      featuredSlot.innerHTML = "";
      projectsGrid.innerHTML = matching
        .map(function (p) {
          return buildProjectCard(p, false);
        })
        .join("");
    }

    bindSpotlightCards();
    observeOffscreenAnimations();
  }

  /* Filter tabs wiring */
  var filterTabs = document.querySelectorAll("#projectFilters .filter-tab");
  function activateFilter(key) {
    filterTabs.forEach(function (tab) {
      var pressed = tab.getAttribute("data-filter") === key;
      tab.setAttribute("aria-pressed", String(pressed));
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
     Accessible Modal System (Focus Trap + Escape + Backdrop Click)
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
    caseKicker.textContent = project.chain + "  ·  " + project.year + "  ·  " + (cs.role || "Builder");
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

  /* Global event delegation for dynamic cards, lightbox, and copy buttons */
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
     Mobile Drawer with Focus Trap & ARIA state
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
    if (!activeModal) document.body.style.overflow = "";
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
     Command Palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  var cmdModal = document.getElementById("cmdModal");
  var cmdInput = document.getElementById("cmdInput");
  var cmdList = document.getElementById("cmdList");
  var openCmdBtn = document.getElementById("openCmdBtn");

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

  function renderCommands(query) {
    if (!cmdList) return;
    var q = (query || "").trim().toLowerCase();
    var filtered = allCommands.filter(function (c) {
      return !q || c.label.toLowerCase().indexOf(q) !== -1 || c.hint.toLowerCase().indexOf(q) !== -1;
    });

    cmdList.innerHTML = "";
    filtered.forEach(function (cmd) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmd-item";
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
  }

  /* Global Keyboard Shortcuts (Escape, Ctrl/Cmd+K, Focus Trap Tab) */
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
     Interactive Contact Brief Form (Zero-Dead-End Submission)
     ------------------------------------------------------------------------ */
  var contactForm = document.getElementById("contactForm");
  var formStatus = document.getElementById("formStatus");
  var formSubmitBtn = document.getElementById("formSubmitBtn");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cfName").value.trim();
      var email = document.getElementById("cfEmail").value.trim();
      var type = document.getElementById("cfType").value;
      var timeline = document.getElementById("cfTimeline").value;
      var message = document.getElementById("cfMessage").value.trim();

      if (!name || !email || !message) {
        showToast("Please fill in your name, email, and brief.");
        if (!name) document.getElementById("cfName").focus();
        else if (!email) document.getElementById("cfEmail").focus();
        else document.getElementById("cfMessage").focus();
        return;
      }

      var formattedBrief =
        "Hi Jubayir,\n\n" +
        "Name: " + name + "\n" +
        "Reply Email: " + email + "\n" +
        "Project Type: " + type + "\n" +
        "Timeline: " + timeline + "\n\n" +
        "Brief:\n" + message;

      if (CONTACT_CONFIG.endpoint) {
        formSubmitBtn.disabled = true;
        formStatus.textContent = "Sending brief...";
        fetch(CONTACT_CONFIG.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: name, email: email, type: type, timeline: timeline, message: message })
        })
          .then(function (res) {
            if (!res.ok) throw new Error("Request failed");
            contactForm.reset();
            formStatus.textContent = "Brief sent successfully — I will reply within 24 hours.";
            showToast("Project brief sent!");
          })
          .catch(function () {
            copyText(formattedBrief, "Network issue — brief copied! Paste it into email.");
            formStatus.textContent = "Copied brief to clipboard as backup.";
          })
          .finally(function () {
            formSubmitBtn.disabled = false;
          });
      } else {
        copyText(formattedBrief, "Brief copied! Opening your email composer...");
        var subject = encodeURIComponent("[" + type + "] Project Inquiry from " + name);
        var body = encodeURIComponent(formattedBrief);
        formStatus.textContent = "Brief copied to clipboard & email composer triggered.";
        window.location.href = "mailto:" + CONTACT_CONFIG.recipientEmail + "?subject=" + subject + "&body=" + body;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Progress, Accurate Scroll-Spy, Reveal & Off-Screen Animation Pause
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

    if (scrollBar) {
      scrollBar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    }
    if (topNav) {
      topNav.classList.toggle("scrolled", scrollY > 18);
    }
    if (backTopBtn) {
      backTopBtn.classList.toggle("visible", scrollY > 560);
    }

    var current = "";
    var offsetLine = 210;
    if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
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
  window.addEventListener(
    "scroll",
    function () {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(function () {
        updateScrollUI();
        scrollTicking = false;
      });
    },
    { passive: true }
  );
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

  /* Pause off-screen CSS preview animations for battery & high FPS */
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
    document.querySelectorAll(".ui-leash, .ui-sentinel").forEach(function (el) {
      animObserver.observe(el);
    });
  }
  observeOffscreenAnimations();

  /* Pause background perspective grid when browser tab is hidden */
  var ambientBg = document.getElementById("ambientBg");
  document.addEventListener("visibilitychange", function () {
    if (ambientBg) {
      ambientBg.classList.toggle("anim-paused", document.hidden);
    }
  });

  /* Subtle desktop pointer spotlight on cards */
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
})();
