/**
 * ============================================================================
 * KACPER WALCZAK — COMPACT CV APPLICATION
 * Renders streamlined EN/PL content from window.CV_DATA, manages responsive
 * popover/inline nav, scrollspy, clipboard email copy, and <dialog> cert viewer.
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.CV_DATA;
  if (!DATA) return;

  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(function () {});
  }

  const STORAGE_LANG_KEY = "cv-lang";

  const state = {
    lang: getInitialLang(),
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
    svg.setAttribute("width", String(size || 14));
    svg.setAttribute("height", String(size || 14));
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

    renderHeader(ui);
    renderProfile(ui);
    renderResearch(ui);
    renderProjects(ui);
    renderCertifications(ui);
    renderExperience(ui);
    renderSkillsAndMeta(ui);
    renderFooter(ui);

    const dialog = document.getElementById("cert-dialog");
    if (dialog && dialog.open && state.activeCert) {
      populateCertDialog(state.activeCert, state.activeCertFileIdx);
    }

    measureNavbar();
    setupScrollspy();
  }

  function renderHeader(ui) {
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

    const menu = document.getElementById("site-menu");
    if (menu) {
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
  }

  function renderProfile(ui) {
    const portrait = document.getElementById("profile-portrait");
    if (portrait) portrait.alt = ui.profile.portraitAlt;

    const nameEl = document.getElementById("profile-name");
    if (nameEl) nameEl.textContent = DATA.meta.name;

    const roleEl = document.getElementById("profile-role");
    if (roleEl) roleEl.textContent = t(DATA.profile.role);

    const taglineEl = document.getElementById("profile-tagline");
    if (taglineEl) taglineEl.textContent = t(DATA.profile.tagline);

    const linksWrap = document.getElementById("profile-links");
    if (!linksWrap) return;

    const copyBtn = el("button", {
      type: "button",
      className: "profile-chip copy-email-btn",
      text: ui.controls.copyEmail,
      onClick: function () {
        copyEmail(copyBtn, ui.controls.copyEmail, ui.controls.copied, ui.controls.copiedAnnouncement);
      }
    });

    linksWrap.replaceChildren(
      el("a", {
        href: "mailto:" + DATA.meta.email,
        className: "profile-chip"
      }, [
        createSvgIcon(["M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z", "m22 6-10 7L2 6"], 13),
        el("span", { text: DATA.meta.email })
      ]),
      copyBtn,
      el("a", {
        href: DATA.meta.github,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "profile-chip"
      }, [
        createSvgIcon("M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4", 13),
        el("span", { text: "github.com/" + DATA.meta.githubHandle })
      ]),
      el("span", { className: "profile-chip profile-chip--plain" }, [
        createSvgIcon(["M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z", "M12 10m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"], 13),
        el("span", { text: t(DATA.meta.location) })
      ])
    );
  }

  function renderResearch(ui) {
    const h = document.getElementById("heading-research");
    if (h) h.textContent = ui.sections.research;

    const list = document.getElementById("research-list");
    if (!list) return;

    list.replaceChildren(...DATA.researchInterests.map(function (item) {
      return el("li", null, [
        el("span", { className: "research-topic", text: t(item.topic) }),
        document.createTextNode(t(item.focus))
      ]);
    }));
  }

  function renderProjects(ui) {
    const h = document.getElementById("heading-projects");
    if (h) h.textContent = ui.sections.projects;

    const list = document.getElementById("projects-list");
    if (!list) return;

    list.replaceChildren(...DATA.projects.map(function (proj) {
      return el("article", { className: "project-card" }, [
        el("div", { className: "project-head" }, [
          el("div", { className: "project-title-wrap" }, [
            el("h3", { className: "project-title", text: proj.title }),
            el("span", { className: "project-context", text: t(proj.context) + " · " + proj.period })
          ]),
          proj.url
            ? el("a", {
                href: proj.url,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "project-link",
                text: t(proj.linkLabel)
              })
            : el("span", {
                className: "project-link project-link--status",
                text: t(proj.linkLabel)
              })
        ]),
        el("p", { className: "project-desc", text: t(proj.description) }),
        el("div", { className: "tag-row" }, proj.tags.map(function (tag) {
          return el("span", { className: "pill-tag", text: tag });
        }))
      ]);
    }));
  }

  function renderCertifications(ui) {
    const h = document.getElementById("heading-certifications");
    if (h) h.textContent = ui.sections.certifications;

    const hint = document.getElementById("cert-hint");
    if (hint) hint.textContent = ui.sections.certHint;

    const grid = document.getElementById("certs-grid");
    if (!grid) return;

    grid.replaceChildren(...DATA.certifications.map(function (cert) {
      const hasFiles = Array.isArray(cert.files) && cert.files.length > 0;
      const badgeText = hasFiles
        ? (cert.files.length > 1
          ? cert.files.length + " " + ui.certModal.viewMultiSuffix
          : (cert.files[0].type === "image" ? ui.certModal.viewImage : ui.certModal.viewPdf))
        : ui.certModal.verifyBadge;

      const inner = [
        el("div", { className: "cert-row-info" }, [
          el("h3", { className: "cert-row-title", text: cert.title }),
          el("span", { className: "cert-row-meta", text: cert.issuer + " · " + cert.date })
        ]),
        el("span", { className: "cert-row-badge", text: badgeText })
      ];

      if (hasFiles) {
        return el("button", {
          type: "button",
          className: "cert-row",
          onClick: function () { openCertDialog(cert); }
        }, inner);
      }

      return el("a", {
        href: cert.verifyUrl || "#",
        target: "_blank",
        rel: "noopener noreferrer",
        className: "cert-row"
      }, inner);
    }));
  }

  function renderExperience(ui) {
    const h = document.getElementById("heading-experience");
    if (h) h.textContent = ui.sections.experience;

    const list = document.getElementById("experience-list");
    if (!list) return;

    const expItems = DATA.experience.map(function (role) {
      return el("article", { className: "timeline-item" }, [
        el("div", { className: "timeline-top" }, [
          el("h3", { className: "timeline-title" }, [
            document.createTextNode(t(role.role) + " "),
            el("span", { className: "timeline-company", text: "· " + t(role.company) })
          ]),
          el("span", { className: "timeline-period", text: t(role.period) })
        ]),
        el("p", { className: "timeline-summary", text: t(role.summary) })
      ]);
    });

    const eduItems = DATA.education.map(function (edu) {
      return el("article", { className: "timeline-item" }, [
        el("div", { className: "timeline-top" }, [
          el("h3", { className: "timeline-title" }, [
            document.createTextNode(t(edu.degree) + " "),
            el("span", { className: "timeline-company", text: "· " + t(edu.school) })
          ]),
          el("span", { className: "timeline-period", text: edu.period })
        ])
      ]);
    });

    list.replaceChildren(...expItems, ...eduItems);
  }

  function renderSkillsAndMeta(ui) {
    const hSkills = document.getElementById("heading-skills");
    if (hSkills) hSkills.textContent = ui.sections.skills;

    const skillsRow = document.getElementById("skills-row");
    if (skillsRow) {
      skillsRow.replaceChildren(...DATA.skills.map(function (sk) {
        return el("span", { className: "skill-pill", text: t(sk) });
      }));
    }

    const hLang = document.getElementById("heading-languages");
    if (hLang) hLang.textContent = ui.sections.languages;

    const langList = document.getElementById("languages-list");
    if (langList) {
      langList.replaceChildren(...DATA.languages.map(function (l) {
        return el("li", null, [
          el("strong", { text: t(l.name) }),
          el("span", { text: " — " + t(l.level) })
        ]);
      }));
    }

    const hComm = document.getElementById("heading-community");
    if (hComm) hComm.textContent = ui.sections.community;

    const commList = document.getElementById("community-list");
    if (commList) {
      commList.replaceChildren(...DATA.community.map(function (c) {
        return el("li", null, [
          el("strong", { text: c.name }),
          el("span", { text: " · " + t(c.detail) })
        ]);
      }));
    }
  }

  function renderFooter(ui) {
    const footerInner = document.getElementById("footer-inner");
    if (!footerInner) return;

    footerInner.replaceChildren(
      el("span", null, [
        document.createTextNode("© " + new Date().getFullYear() + " "),
        el("span", { className: "pixel-name", text: DATA.meta.name }),
        document.createTextNode(" · " + DATA.meta.email)
      ]),
      el("a", { href: "#top", className: "footer-top-link" }, [
        createSvgIcon("m18 15-6-6-6 6", 13),
        el("span", { text: ui.footer.backToTop })
      ])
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

    if (footerEl) {
      const links = [
        el("a", {
          href: file.src,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "dialog-link-btn"
        }, [
          createSvgIcon(["M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", "M15 3h6v6", "M10 14 21 3"], 14),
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
          createSvgIcon(["M22 11.08V12a10 10 0 1 1-5.93-9.14", "M22 4 12 14.01l-3-3"], 14),
          el("span", { text: ui.certModal.verifyLink })
        ]));
      }

      footerEl.replaceChildren(...links);
    }
  }

  function initCertDialog() {
    const dialog = document.getElementById("cert-dialog");
    if (!dialog) return;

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

  /* ========================================================================
     CLIPBOARD, NAVBAR, SCROLLSPY & SCROLL PROGRESS
     ======================================================================== */
  function copyEmail(btn, defaultLabel, copiedLabel, announcement) {
    function showDone() {
      btn.textContent = copiedLabel;
      announce(announcement);
      window.setTimeout(function () {
        btn.textContent = defaultLabel;
      }, 2200);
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
    }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

    sections.forEach(function (sec) { spyObserver.observe(sec); });
  }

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
