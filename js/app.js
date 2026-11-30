/**
 * ============================================================================
 * KACPER WALCZAK — INTERACTIVE CV APPLICATION
 * Renders all bilingual content from window.CV_DATA, implements responsive
 * popover/inline navbar, native CSS scrollspy + IntersectionObserver fallback,
 * domain filtering, 7-track skill equalizer, cumulative matrix, and native
 * <dialog> certificate preview modal.
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.CV_DATA;
  if (!DATA) return;

  // Conditional Popover Polyfill (per modern-web-guidance navbar guide)
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(function () {});
  }

  const STORAGE_LANG_KEY = "cv-lang";

  const state = {
    lang: getInitialLang(),
    filter: "all",
    selectedTrack: null,
    statsAnimated: false,
    activeCert: null,
    activeCertFileIdx: 0
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "en" || saved === "pl") return saved;
    } catch (e) {}
    return document.documentElement.lang === "pl" ? "pl" : "en";
  }

  function t(val) {
    if (val == null) return "";
    if (typeof val === "string") return val;
    return val[state.lang] || val.en || "";
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        const value = attrs[key];
        if (value == null || value === false) return;
        if (key === "className") {
          node.className = value;
        } else if (key === "text") {
          node.textContent = value;
        } else if (key === "style" && typeof value === "object") {
          Object.keys(value).forEach(function (prop) {
            node.style.setProperty(prop, value[prop]);
          });
        } else if (key.indexOf("on") === 0 && typeof value === "function") {
          node.addEventListener(key.slice(2).toLowerCase(), value);
        } else {
          node.setAttribute(key, value === true ? "" : String(value));
        }
      });
    }
    if (children != null) {
      const list = Array.isArray(children) ? children : [children];
      list.forEach(function (child) {
        if (child == null || child === false) return;
        if (typeof child === "string" || typeof child === "number") {
          node.appendChild(document.createTextNode(String(child)));
        } else {
          node.appendChild(child);
        }
      });
    }
    return node;
  }

  function announce(msg) {
    const region = document.getElementById("live-announcer");
    if (!region) return;
    region.textContent = "";
    window.setTimeout(function () {
      region.textContent = msg;
    }, 30);
  }

  function createSvgIcon(pathD, size) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", String(size || 16));
    svg.setAttribute("height", String(size || 16));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    const paths = Array.isArray(pathD) ? pathD : [pathD];
    paths.forEach(function (d) {
      const p = document.createElementNS(ns, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return svg;
  }

  /* ========================================================================
     RENDERING
     ======================================================================== */
  function renderAll() {
    const ui = DATA.ui[state.lang];
    document.documentElement.lang = state.lang;
    document.title = ui.pageTitle;

    renderHeaderControls(ui);
    renderNav(ui);
    renderHero(ui);
    renderAbout(ui);
    renderProjects(ui);
    renderExperience(ui);
    renderCertifications(ui);
    renderResearch(ui);
    renderSkills(ui);
    renderContactAndFooter(ui);

    // If modal happens to be open during language toggle, refresh its labels
    const dialog = document.getElementById("cert-dialog");
    if (dialog && dialog.open && state.activeCert) {
      populateCertDialog(state.activeCert, state.activeCertFileIdx);
    }

    applyDomainFilter();
    applyTrackHighlight();
    setupRevealObserver();
    measureNavbar();
    setupScrollspy();
  }

  function renderHeaderControls(ui) {
    const skip = document.getElementById("skip-link");
    if (skip) skip.textContent = ui.skipLink;

    const nav = document.getElementById("primary-nav");
    if (nav) nav.setAttribute("aria-label", ui.navAriaLabel);

    const menuLabel = document.getElementById("menu-button-label");
    if (menuLabel) menuLabel.textContent = ui.menuLabel;

    const langBtn = document.getElementById("lang-toggle");
    const langLabel = document.getElementById("lang-toggle-label");
    if (langBtn && langLabel) {
      langLabel.textContent = ui.controls.langLabel;
      langBtn.title = ui.controls.langTitle;
      langBtn.setAttribute("aria-label", ui.controls.langTitle);
    }

    const printBtn = document.getElementById("nav-print-btn");
    const printLabel = document.getElementById("nav-print-label");
    if (printBtn && printLabel) {
      printLabel.textContent = ui.controls.printLabel;
      printBtn.title = ui.controls.printTitle;
    }
  }

  function renderNav(ui) {
    const menu = document.getElementById("site-menu");
    if (!menu) return;
    menu.replaceChildren();
    ui.nav.forEach(function (item) {
      const link = el("a", {
        href: "#" + item.id,
        text: item.label,
        onClick: function () {
          if (menu.hasAttribute("popover") && typeof menu.hidePopover === "function") {
            try { menu.hidePopover(); } catch (e) {}
          }
        }
      });
      menu.appendChild(el("li", null, link));
    });
  }

  function renderHero(ui) {
    const portrait = document.getElementById("hero-portrait");
    if (portrait) portrait.alt = ui.hero.portraitAlt;

    const ctaPrimary = document.getElementById("hero-cta-primary");
    if (ctaPrimary) ctaPrimary.replaceChildren(el("span", { text: ui.hero.ctaPrimary }));

    const ctaGithub = document.getElementById("hero-cta-github");
    if (ctaGithub) {
      ctaGithub.href = DATA.meta.github;
      ctaGithub.replaceChildren(el("span", { text: ui.hero.ctaSecondary }));
    }

    const titleEl = document.getElementById("hero-title");
    if (titleEl) {
      const parts = t(DATA.hero.role).split("|");
      titleEl.replaceChildren();
      if (parts.length === 2) {
        titleEl.appendChild(document.createTextNode(parts[0].trim() + " "));
        titleEl.appendChild(el("span", { className: "title-sep", text: "|" }));
        titleEl.appendChild(document.createTextNode(" " + parts[1].trim()));
      } else {
        titleEl.textContent = t(DATA.hero.role);
      }
    }

    const taglineEl = document.getElementById("hero-tagline");
    if (taglineEl) taglineEl.textContent = t(DATA.hero.tagline);

    const tagsWrap = document.getElementById("hero-focus-tags");
    if (tagsWrap) {
      tagsWrap.replaceChildren();
      DATA.hero.focusTags.forEach(function (tag) {
        tagsWrap.appendChild(el("span", { className: "focus-chip", text: tag }));
      });
    }

    const statsWrap = document.getElementById("hero-stats");
    if (statsWrap) {
      const currentYear = new Date().getFullYear();
      const yearsCount = Math.max(1, currentYear - DATA.meta.careerStartYear);
      const stats = [
        { value: yearsCount, suffix: "+", label: ui.hero.yearsLabel },
        { value: DATA.projects.length, suffix: "", label: ui.hero.projectsLabel },
        { value: DATA.certifications.length, suffix: "", label: ui.hero.certsLabel }
      ];

      statsWrap.replaceChildren();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      stats.forEach(function (st) {
        const dd = el("dd", { className: "stat-value", text: (state.statsAnimated || reduceMotion) ? st.value + st.suffix : "0" + st.suffix });
        const dt = el("dt", { className: "stat-label", text: st.label });
        const item = el("div", { className: "stat-item" }, [dd, dt]);
        statsWrap.appendChild(item);

        if (!state.statsAnimated && !reduceMotion) {
          animateCounter(dd, st.value, st.suffix);
        }
      });
      state.statsAnimated = true;
    }

    const metaStrip = document.getElementById("hero-meta-strip");
    if (metaStrip) {
      metaStrip.replaceChildren(
        el("span", { className: "meta-pill" }, [
          createSvgIcon(["M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z", "M12 10m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"], 15),
          t(DATA.meta.location)
        ]),
        el("span", { className: "meta-pill" }, [
          createSvgIcon(["M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z", "m22 6-10 7L2 6"], 15),
          el("a", { href: "mailto:" + DATA.meta.email, text: DATA.meta.email })
        ]),
        el("span", { className: "meta-pill" }, [
          createSvgIcon("M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4", 15),
          el("a", { href: DATA.meta.github, target: "_blank", rel: "noopener noreferrer", text: "github.com/" + DATA.meta.githubHandle })
        ])
      );
    }

    const printHeader = document.getElementById("print-only-header");
    if (printHeader) {
      printHeader.replaceChildren(
        el("span", { text: DATA.meta.name }),
        el("span", { text: DATA.meta.email }),
        el("span", { text: DATA.meta.github }),
        el("span", { text: t(DATA.meta.location) })
      );
    }
  }

  function animateCounter(targetEl, targetNum, suffix) {
    const duration = 650;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      targetEl.textContent = Math.round(eased * targetNum) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function renderSectionHeader(secInfo) {
    const children = [
      el("p", { className: "section-eyebrow", text: secInfo.eyebrow }),
      el("h2", { className: "section-title", text: secInfo.title })
    ];
    if (secInfo.subtitle) {
      children.push(el("p", { className: "section-subtitle", text: secInfo.subtitle }));
    }
    return el("div", { className: "section-header" }, children);
  }

  function renderAbout(ui) {
    const sec = ui.sections.about;
    const wm = document.getElementById("wm-about");
    if (wm) wm.textContent = sec.watermark;

    const container = document.getElementById("about-container");
    if (!container) return;

    const proseCard = el(
      "div",
      { className: "card-surface about-prose reveal-item" },
      DATA.about.paragraphs[state.lang].map(function (p) { return el("p", { text: p }); })
    );

    const langItems = DATA.about.languages.map(function (l) {
      return el("li", null, [
        el("span", { className: "list-strong", text: t(l.name) }),
        el("span", { className: "list-muted", text: t(l.level) })
      ]);
    });

    const commItems = DATA.about.community.map(function (c) {
      return el("li", null, [
        el("span", { className: "list-strong", text: c.name }),
        el("span", { className: "list-muted", text: t(c.detail) })
      ]);
    });

    const metaCol = el("div", { className: "about-meta-col" }, [
      el("div", { className: "card-surface reveal-item" }, [
        el("h3", { className: "mini-heading", text: sec.languagesTitle }),
        el("ul", { className: "clean-list" }, langItems)
      ]),
      el("div", { className: "card-surface reveal-item" }, [
        el("h3", { className: "mini-heading", text: sec.communityTitle }),
        el("ul", { className: "clean-list" }, commItems)
      ])
    ]);

    const pillarsGrid = el(
      "div",
      { className: "pillars-grid" },
      DATA.about.pillars.map(function (pillar) {
        return el("article", { className: "card-surface pillar-card reveal-item" }, [
          el("h3", { text: t(pillar.title) }),
          el("p", { text: t(pillar.desc) })
        ]);
      })
    );

    container.replaceChildren(
      renderSectionHeader(sec),
      el("div", { className: "about-layout" }, [proseCard, metaCol]),
      pillarsGrid
    );
  }

  function renderProjects(ui) {
    const sec = ui.sections.projects;
    const wm = document.getElementById("wm-projects");
    if (wm) wm.textContent = sec.watermark;

    const headerWrap = document.getElementById("projects-header");
    if (headerWrap) headerWrap.replaceWith(el("div", { id: "projects-header", className: "section-header" }, [
      el("p", { className: "section-eyebrow", text: sec.eyebrow }),
      el("h2", { className: "section-title", text: sec.title }),
      el("p", { className: "section-subtitle", text: sec.subtitle })
    ]));

    // Filter Bar
    const filterBar = document.getElementById("domain-filter-bar");
    if (filterBar) {
      filterBar.setAttribute("aria-label", ui.filters.label);
      const filterKeys = ["all", "ai-safety", "cybersec", "engineering"];
      filterBar.replaceChildren(
        el("span", { className: "filter-label", text: ui.filters.label }),
        ...filterKeys.map(function (key) {
          return el("button", {
            type: "button",
            className: "filter-pill",
            "aria-pressed": state.filter === key ? "true" : "false",
            text: ui.filters[key],
            onClick: function () {
              state.filter = key;
              renderProjectsFilterState();
              applyDomainFilter();
              announce(ui.announcements.filterChanged + " " + ui.filters[key]);
            }
          });
        })
      );
    }

    const list = document.getElementById("projects-list");
    if (!list) return;
    list.replaceChildren();

    const total = DATA.projects.length;
    DATA.projects.forEach(function (proj, idx) {
      const trackMap = {};
      proj.tracks.forEach(function (tr) { trackMap[tr.id] = tr.level; });
      const trackIds = proj.tracks.map(function (tr) { return tr.id; });

      const eqBars = el("div", { className: "equalizer-bars", "aria-hidden": "true" }, DATA.skillTracks.map(function (st) {
        const lvl = trackMap[st.id] || 0;
        const cls = "eq-track" + (lvl ? " is-active level-" + lvl : "");
        return el("div", {
          className: cls,
          style: { "--track-color": st.color, "--track-glow": st.glow },
          title: t(st.label)
        }, [
          el("span", { className: "eq-node" }),
          el("span", { className: "eq-fill" })
        ]);
      }));

      const eqPanel = el("aside", { className: "equalizer-panel" }, [
        eqBars,
        el("p", { className: "eq-caption", text: sec.equalizerCaption })
      ]);

      const linkBtns = proj.links.map(function (lnk) {
        return el("a", {
          href: lnk.url,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "tilted-btn tilted-btn--primary"
        }, [el("span", { text: t(lnk.label) })]);
      });

      const card = el("article", { className: "card-surface project-card" }, [
        el("div", { className: "project-top" }, [
          el("h3", { className: "project-title" }, [
            el("span", { className: "project-index", text: (idx + 1) + "/" + total }),
            t(proj.title)
          ]),
          el("span", { className: "project-period", text: "— " + proj.period + " —" })
        ]),
        el("p", { className: "project-subtitle", text: t(proj.subtitle) }),
        el("p", { className: "project-desc", text: t(proj.description) }),
        el("ul", { className: "project-highlights", "aria-label": sec.highlightsLabel },
          proj.highlights[state.lang].map(function (b) { return el("li", { text: b }); })
        ),
        el("div", { className: "project-footer" }, [
          el("div", { className: "tag-list" }, proj.tags.map(function (tg) {
            return el("span", { className: "tech-tag", text: tg });
          })),
          ...linkBtns
        ])
      ]);

      const cardWrap = el("div", { className: "project-card-wrap" }, [
        el("div", { className: "project-year-bg", "aria-hidden": "true", text: proj.yearLabel }),
        card
      ]);

      const row = el("div", {
        className: "project-row filterable-item trackable-item reveal-item",
        "data-domains": proj.domains.join(","),
        "data-tracks": trackIds.join(",")
      }, [eqPanel, cardWrap]);

      list.appendChild(row);
    });

    list.appendChild(el("p", {
      id: "projects-empty",
      className: "empty-state is-filtered-out",
      text: sec.emptyFilter
    }));
  }

  function renderProjectsFilterState() {
    const buttons = document.querySelectorAll("#domain-filter-bar .filter-pill");
    const keys = ["all", "ai-safety", "cybersec", "engineering"];
    buttons.forEach(function (btn, idx) {
      btn.setAttribute("aria-pressed", state.filter === keys[idx] ? "true" : "false");
    });
  }

  function renderExperience(ui) {
    const sec = ui.sections.experience;
    const wm = document.getElementById("wm-experience");
    if (wm) wm.textContent = sec.watermark;

    const container = document.getElementById("experience-container");
    if (!container) return;

    const expStack = el("div", { className: "exp-stack", id: "experience-list" }, [
      el("h3", { className: "mini-heading", text: sec.expTitle }),
      ...DATA.experience.map(function (role) {
        return el("article", {
          className: "card-surface filterable-item trackable-item reveal-item",
          "data-domains": role.domains.join(","),
          "data-tracks": role.tracks.join(",")
        }, [
          el("div", { className: "role-header" }, [
            el("h4", { className: "role-title", text: t(role.role) }),
            el("span", { className: "role-period", text: t(role.period) })
          ]),
          el("p", { className: "role-company", text: t(role.company) }),
          el("ul", { className: "role-bullets" },
            role.bullets[state.lang].map(function (b) { return el("li", { text: b }); })
          )
        ]);
      }),
      el("p", {
        id: "experience-empty",
        className: "empty-state is-filtered-out",
        text: sec.emptyFilter
      })
    ]);

    const eduStack = el("div", { className: "exp-stack" }, [
      el("h3", { className: "mini-heading", text: sec.eduTitle }),
      ...DATA.education.map(function (edu) {
        return el("article", { className: "card-surface edu-card reveal-item" }, [
          el("h4", { text: t(edu.degree) }),
          el("p", { className: "edu-school", text: t(edu.school) }),
          el("p", { className: "edu-period", text: edu.period })
        ]);
      })
    ]);

    container.replaceChildren(
      renderSectionHeader(sec),
      el("div", { className: "exp-edu-grid" }, [expStack, eduStack])
    );
  }

  function renderCertifications(ui) {
    const sec = ui.sections.certifications;
    const wm = document.getElementById("wm-certifications");
    if (wm) wm.textContent = sec.watermark;

    const container = document.getElementById("certifications-container");
    if (!container) return;

    const grid = el("div", { className: "certs-grid", id: "certs-grid" }, DATA.certifications.map(function (cert) {
      const hasFiles = Array.isArray(cert.files) && cert.files.length > 0;
      const btnLabel = hasFiles
        ? (cert.files.length > 1
          ? ui.certModal.viewMultiPrefix + " (" + cert.files.length + ")"
          : ui.certModal.viewSingle)
        : "";

      const actionsRow = hasFiles
        ? el("div", { className: "cert-actions" }, [
            el("button", {
              type: "button",
              className: "cert-view-btn",
              onClick: function () { openCertDialog(cert); }
            }, [
              createSvgIcon(["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M16 13H8", "M16 17H8"], 14),
              el("span", { text: btnLabel })
            ]),
            cert.verifyUrl
              ? el("span", { className: "cert-verify-badge", text: "✓ Verified ID" })
              : null
          ])
        : el("div", { className: "cert-actions" });

      return el("article", {
        className: "card-surface cert-card filterable-item trackable-item reveal-item" + (hasFiles ? " cert-card--clickable" : ""),
        "data-domains": cert.domains.join(","),
        "data-tracks": cert.tracks.join(","),
        onClick: hasFiles ? function (e) {
          if (e.target.closest("button, a")) return;
          openCertDialog(cert);
        } : null
      }, [
        el("div", { className: "cert-top" }, [
          el("span", { className: "cert-issuer", text: cert.issuer }),
          el("span", { className: "cert-date", text: cert.date })
        ]),
        el("h3", { className: "cert-title", text: cert.title }),
        el("p", { className: "cert-note", text: t(cert.note) }),
        actionsRow
      ]);
    }));

    container.replaceChildren(
      renderSectionHeader(sec),
      grid,
      el("p", {
        id: "certs-empty",
        className: "empty-state is-filtered-out",
        text: sec.emptyFilter
      })
    );
  }

  /* ========================================================================
     NATIVE MODAL <dialog> CERTIFICATE VIEWER
     ======================================================================== */
  function openCertDialog(cert) {
    const dialog = document.getElementById("cert-dialog");
    if (!dialog || !cert || !cert.files || !cert.files.length) return;
    state.activeCert = cert;
    state.activeCertFileIdx = 0;
    populateCertDialog(cert, 0);
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  function populateCertDialog(cert, fileIdx) {
    const ui = DATA.ui[state.lang];
    const metaEl = document.getElementById("cert-dialog-meta");
    const titleEl = document.getElementById("cert-dialog-title");
    const closeBtn = document.getElementById("cert-dialog-close");
    const tabsEl = document.getElementById("cert-dialog-tabs");
    const frameEl = document.getElementById("cert-dialog-frame");
    const imgEl = document.getElementById("cert-dialog-img");
    const footerEl = document.getElementById("cert-dialog-footer");

    const file = cert.files[fileIdx] || cert.files[0];

    if (metaEl) metaEl.textContent = cert.issuer + " · " + cert.date;
    if (titleEl) titleEl.textContent = cert.title;
    if (closeBtn) closeBtn.setAttribute("aria-label", ui.certModal.close);

    // Multi-file tabs (e.g. Qualys 4 foundation certs)
    if (tabsEl) {
      if (cert.files.length > 1) {
        tabsEl.hidden = false;
        tabsEl.replaceChildren(...cert.files.map(function (f, idx) {
          return el("button", {
            type: "button",
            role: "tab",
            className: "cert-tab-btn",
            "aria-selected": idx === fileIdx ? "true" : "false",
            text: t(f.label),
            onClick: function () {
              state.activeCertFileIdx = idx;
              populateCertDialog(cert, idx);
            }
          });
        }));
      } else {
        tabsEl.hidden = true;
        tabsEl.replaceChildren();
      }
    }

    // Viewer: PDF iframe vs JPG image
    if (frameEl && imgEl) {
      frameEl.title = ui.certModal.frameTitle + ": " + cert.title;
      if (file.type === "image") {
        frameEl.hidden = true;
        frameEl.src = "about:blank";
        imgEl.hidden = false;
        imgEl.src = file.src;
        imgEl.alt = cert.title + " — " + cert.issuer;
      } else {
        imgEl.hidden = true;
        imgEl.alt = "";
        imgEl.removeAttribute("src");
        frameEl.hidden = false;
        frameEl.src = file.src + "#view=FitH";
      }
    }

    // Footer links
    if (footerEl) {
      const links = [
        el("a", {
          href: file.src,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "dialog-link-btn"
        }, [
          createSvgIcon(["M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", "M15 3h6v6", "M10 14 21 3"], 15),
          el("span", { text: ui.certModal.openRaw })
        ])
      ];

      if (cert.verifyUrl) {
        links.push(el("a", {
          href: cert.verifyUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "dialog-link-btn dialog-link-btn--verify"
        }, [
          createSvgIcon(["M22 11.08V12a10 10 0 1 1-5.93-9.14", "M22 4 12 14.01l-3-3"], 15),
          el("span", { text: ui.certModal.verifyLink })
        ]));
      }

      footerEl.replaceChildren(
        el("div", { className: "cert-footer-links" }, links)
      );
    }
  }

  function initCertDialog() {
    const dialog = document.getElementById("cert-dialog");
    if (!dialog) return;

    // Reset returnValue and clear iframe/img on close (per dialog guide)
    dialog.addEventListener("close", function () {
      dialog.returnValue = "";
      state.activeCert = null;
      const frame = document.getElementById("cert-dialog-frame");
      const img = document.getElementById("cert-dialog-img");
      if (frame) frame.src = "about:blank";
      if (img) {
        img.hidden = true;
        img.alt = "";
        img.removeAttribute("src");
      }
    });

    // Safari / fallback for closedby="any" (per dialog guide: require BOTH pointerdown & pointerup outside)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = function (e) {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", function (e) {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener("pointerup", function (e) {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      });
    }
  }

  function renderResearch(ui) {
    const sec = ui.sections.research;
    const wm = document.getElementById("wm-research");
    if (wm) wm.textContent = sec.watermark;

    const container = document.getElementById("research-container");
    if (!container) return;

    const grid = el("div", { className: "research-grid" }, DATA.researchInterests.map(function (item) {
      return el("article", { className: "card-surface research-card reveal-item" }, [
        el("span", { className: "research-tag", text: t(item.tag) }),
        el("h3", { text: t(item.title) }),
        el("p", { text: t(item.summary) })
      ]);
    }));

    container.replaceChildren(renderSectionHeader(sec), grid);
  }

  function renderSkills(ui) {
    const sec = ui.sections.skills;
    const wm = document.getElementById("wm-skills");
    if (wm) wm.textContent = sec.watermark;

    const container = document.getElementById("skills-container");
    if (!container) return;

    const counts = {};
    DATA.skillTracks.forEach(function (st) { counts[st.id] = 0; });
    DATA.projects.forEach(function (p) {
      p.tracks.forEach(function (tr) { counts[tr.id] = (counts[tr.id] || 0) + 1; });
    });
    DATA.experience.forEach(function (r) {
      r.tracks.forEach(function (id) { counts[id] = (counts[id] || 0) + 1; });
    });
    DATA.certifications.forEach(function (c) {
      c.tracks.forEach(function (id) { counts[id] = (counts[id] || 0) + 1; });
    });

    const cols = DATA.skillTracks.map(function (st) {
      const dotCount = Math.min(8, Math.max(1, counts[st.id] || 1));
      const dots = [];
      for (let i = 0; i < dotCount; i++) {
        dots.push(el("span", { className: "matrix-dot" }));
      }
      return el("button", {
        type: "button",
        className: "matrix-col",
        "aria-pressed": state.selectedTrack === st.id ? "true" : "false",
        "aria-label": t(st.label) + " (" + counts[st.id] + ")",
        style: { "--track-color": st.color, "--track-glow": st.glow },
        onClick: function () { toggleTrack(st.id, t(st.label), ui); }
      }, [
        el("div", { className: "matrix-dots", "aria-hidden": "true" }, dots),
        el("span", { className: "matrix-count", text: String(counts[st.id]) })
      ]);
    });

    const legendBtns = DATA.skillTracks.map(function (st) {
      return el("button", {
        type: "button",
        className: "legend-btn",
        "aria-pressed": state.selectedTrack === st.id ? "true" : "false",
        style: { "--track-color": st.color },
        onClick: function () { toggleTrack(st.id, t(st.label), ui); }
      }, [
        el("span", { className: "legend-swatch", "aria-hidden": "true" }),
        t(st.label)
      ]);
    });

    if (state.selectedTrack) {
      legendBtns.push(el("button", {
        type: "button",
        className: "legend-btn",
        text: sec.clearTrack,
        onClick: function () {
          state.selectedTrack = null;
          renderSkills(ui);
          applyTrackHighlight();
        }
      }));
    }

    const matrixPanel = el("div", { className: "card-surface matrix-panel reveal-item" }, [
      el("h3", { className: "mini-heading", text: sec.matrixTitle }),
      el("p", { className: "matrix-hint", text: sec.matrixHint }),
      el("div", { className: "matrix-columns" }, cols),
      el("div", { className: "matrix-legend" }, legendBtns)
    ]);

    const groupsStack = el("div", { className: "skill-groups-stack" }, [
      ...DATA.skills.groups.map(function (grp) {
        return el("article", {
          className: "card-surface skill-group-card trackable-item reveal-item",
          "data-tracks": grp.trackId
        }, [
          el("h3", { text: t(grp.title) }),
          el("ul", { className: "skill-bullets" },
            grp.items.map(function (it) { return el("li", { text: t(it) }); })
          )
        ]);
      }),
      el("article", { className: "card-surface skill-group-card reveal-item" }, [
        el("h3", { text: sec.interestsTitle }),
        el("div", { className: "interests-row" },
          DATA.skills.interests[state.lang].map(function (intLabel) {
            return el("span", { className: "tech-tag", text: intLabel });
          })
        )
      ])
    ]);

    container.replaceChildren(
      renderSectionHeader(sec),
      el("div", { className: "skills-layout" }, [matrixPanel, groupsStack])
    );
  }

  function toggleTrack(trackId, trackLabel, ui) {
    state.selectedTrack = state.selectedTrack === trackId ? null : trackId;
    renderSkills(ui);
    applyTrackHighlight();
    if (state.selectedTrack) {
      announce(ui.announcements.trackSelected + " " + trackLabel);
    }
  }

  function renderContactAndFooter(ui) {
    const sec = ui.sections.contact;
    const wm = document.getElementById("wm-contact");
    if (wm) wm.textContent = sec.watermark;

    const contactWrap = document.getElementById("contact-container");
    if (contactWrap) {
      const toast = el("span", {
        id: "copy-toast",
        className: "copy-toast is-filtered-out",
        text: sec.copiedMsg
      });

      const card = el("div", { className: "card-surface contact-card reveal-item" }, [
        el("p", { className: "contact-lead", text: sec.lead }),
        el("div", { className: "contact-details" }, [
          el("span", { text: DATA.meta.email }),
          el("span", { text: "github.com/" + DATA.meta.githubHandle }),
          el("span", { text: t(DATA.meta.location) })
        ]),
        el("div", { className: "contact-actions" }, [
          el("a", {
            href: "mailto:" + DATA.meta.email,
            className: "tilted-btn tilted-btn--primary"
          }, [el("span", { text: sec.emailBtn })]),
          el("button", {
            type: "button",
            className: "tilted-btn tilted-btn--secondary",
            onClick: function () { copyEmail(toast, sec.copiedMsg); }
          }, [el("span", { text: sec.copyBtn })]),
          el("a", {
            href: DATA.meta.github,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "tilted-btn tilted-btn--secondary"
          }, [el("span", { text: sec.githubBtn })]),
          el("button", {
            type: "button",
            className: "tilted-btn tilted-btn--secondary",
            onClick: function () { window.print(); }
          }, [el("span", { text: sec.printBtn })])
        ]),
        toast
      ]);

      contactWrap.replaceChildren(renderSectionHeader(sec), card);
    }

    const footerInner = document.getElementById("footer-inner");
    if (footerInner) {
      footerInner.replaceChildren(
        el("p", { className: "footer-note", text: "© " + new Date().getFullYear() + " " + DATA.meta.name + " · " + sec.footerNote }),
        el("a", { href: "#hero", className: "go-up-btn" }, [
          createSvgIcon("m18 15-6-6-6 6", 18),
          el("span", { text: sec.backToTop })
        ])
      );
    }
  }

  /* ========================================================================
     FILTERING, TRACK HIGHLIGHTING & CLIPBOARD
     ======================================================================== */
  function applyDomainFilter() {
    const items = document.querySelectorAll(".filterable-item");
    items.forEach(function (item) {
      if (state.filter === "all") {
        item.classList.remove("is-filtered-out");
        return;
      }
      const domains = (item.getAttribute("data-domains") || "").split(",");
      const match = domains.indexOf(state.filter) !== -1;
      item.classList.toggle("is-filtered-out", !match);
    });

    toggleEmptyState("#projects-list .filterable-item", "projects-empty");
    toggleEmptyState("#experience-list .filterable-item", "experience-empty");
    toggleEmptyState("#certs-grid .filterable-item", "certs-empty");
  }

  function toggleEmptyState(selector, emptyId) {
    const emptyEl = document.getElementById(emptyId);
    if (!emptyEl) return;
    const nodes = document.querySelectorAll(selector);
    let visible = 0;
    nodes.forEach(function (n) {
      if (!n.classList.contains("is-filtered-out")) visible++;
    });
    emptyEl.classList.toggle("is-filtered-out", visible > 0);
  }

  function applyTrackHighlight() {
    const items = document.querySelectorAll(".trackable-item");
    items.forEach(function (item) {
      if (!state.selectedTrack) {
        item.classList.remove("is-track-dimmed", "is-track-matched");
        return;
      }
      const tracks = (item.getAttribute("data-tracks") || "").split(",");
      const match = tracks.indexOf(state.selectedTrack) !== -1;
      item.classList.toggle("is-track-matched", match);
      item.classList.toggle("is-track-dimmed", !match);
    });
  }

  function copyEmail(toastEl, msg) {
    function showDone() {
      if (toastEl) {
        toastEl.classList.remove("is-filtered-out");
        window.setTimeout(function () {
          toastEl.classList.add("is-filtered-out");
        }, 2800);
      }
      announce(msg);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(DATA.meta.email).then(showDone).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      const ta = document.createElement("textarea");
      ta.value = DATA.meta.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      showDone();
    }
  }

  /* ========================================================================
     RESPONSIVE NAVBAR MEASUREMENT (per modern-web-guidance navbar guide)
     ======================================================================== */
  let navResizeObserver = null;
  let lastHeaderWidth = 0;

  function measureNavbar() {
    const header = document.getElementById("site-header");
    const inner = document.getElementById("header-inner");
    const menu = document.getElementById("site-menu");
    if (!header || !inner || !menu) return;

    const wasOpen = menu.matches(":popover-open") || menu.classList.contains(":popover-open");
    header.classList.add("is-measuring");
    header.classList.add("is-wide");
    menu.removeAttribute("popover");

    const fits = inner.scrollWidth <= inner.clientWidth;

    if (fits) {
      header.classList.add("is-wide");
      menu.removeAttribute("popover");
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      if (wasOpen && typeof menu.showPopover === "function") {
        try { menu.showPopover(); } catch (e) {}
      }
    }

    requestAnimationFrame(function () {
      header.classList.remove("is-measuring");
    });
  }

  function initNavbarObserver() {
    const header = document.getElementById("site-header");
    const menu = document.getElementById("site-menu");
    if (!header || !menu || typeof ResizeObserver === "undefined") {
      measureNavbar();
      return;
    }

    navResizeObserver = new ResizeObserver(function () {
      const w = header.clientWidth;
      const isWide = header.classList.contains("is-wide");
      if (isWide || w > lastHeaderWidth) {
        measureNavbar();
      }
      lastHeaderWidth = w;
    });
    navResizeObserver.observe(header);
    navResizeObserver.observe(menu);
  }

  /* ========================================================================
     SCROLLSPY (native scroll-target-group + IntersectionObserver fallback)
     ======================================================================== */
  let spyObserver = null;
  let activeScrollendHandler = null;

  function setupScrollspy() {
    const navLinks = Array.from(document.querySelectorAll("#site-menu a"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (!navLinks.length || !sections.length) return;

    if (activeScrollendHandler) {
      document.removeEventListener("scrollend", activeScrollendHandler);
      activeScrollendHandler = null;
    }

    if (CSS.supports("scroll-target-group: auto")) {
      activeScrollendHandler = function () {
        const currentLink = document.querySelector("#site-menu a:target-current");
        navLinks.forEach(function (link) {
          link.setAttribute("aria-current", link === currentLink ? "true" : "false");
        });
      };
      activeScrollendHandler();
      document.addEventListener("scrollend", activeScrollendHandler);
      return;
    }

    if (spyObserver) spyObserver.disconnect();
    spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach(function (link) {
            const active = link.getAttribute("href") === "#" + id;
            link.classList.toggle("target-current", active);
            link.setAttribute("aria-current", active ? "true" : "false");
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    sections.forEach(function (sec) { spyObserver.observe(sec); });
  }

  /* ========================================================================
     SCROLL PROGRESS & REVEAL FALLBACKS
     ======================================================================== */
  function setupScrollProgressFallback() {
    if (CSS.supports("animation-timeline", "scroll()")) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;

    const update = function () {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = "scaleX(" + pct + ")";
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  let revealObserver = null;

  function setupRevealObserver() {
    if (CSS.supports("(animation-timeline: view()) and (animation-range: entry)")) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

    const items = document.querySelectorAll(".reveal-item");
    if (!items.length || typeof IntersectionObserver === "undefined") return;

    if (revealObserver) revealObserver.disconnect();
    items.forEach(function (item) {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        item.classList.add("js-reveal-visible");
      } else {
        item.classList.add("js-reveal-pending");
      }
    });

    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("js-reveal-pending");
          entry.target.classList.add("js-reveal-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    items.forEach(function (item) {
      if (item.classList.contains("js-reveal-pending")) {
        revealObserver.observe(item);
      }
    });
  }

  /* ========================================================================
     GLOBAL EVENT LISTENERS
     ======================================================================== */
  function toggleLanguage() {
    state.lang = state.lang === "en" ? "pl" : "en";
    try { localStorage.setItem(STORAGE_LANG_KEY, state.lang); } catch (e) {}
    renderAll();
    announce(DATA.ui[state.lang].announcements.langChanged);
  }

  function init() {
    renderAll();
    initNavbarObserver();
    initCertDialog();
    setupScrollProgressFallback();

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.addEventListener("click", toggleLanguage);

    const printBtn = document.getElementById("nav-print-btn");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
