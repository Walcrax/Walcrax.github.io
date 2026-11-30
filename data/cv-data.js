/**
 * ============================================================================
 * KACPER WALCZAK — SINGLE-SOURCE CV DATA (EN / PL)
 * ============================================================================
 * HOW TO UPDATE YOUR CV IN 30 SECONDS:
 *   1. Add a new project? Copy one object inside `projects` below and paste it
 *      at the top of the `projects` array. Everything (stats, numbering 1/N,
 *      equalizer bars, filters, skill matrix, and print PDF) updates automatically!
 *   2. Add a certification? Put its PDF or JPG in `assets/certs/` and append an
 *      object to `certifications` with `files: [{ type: "pdf", label: ..., src: "assets/certs/..." }]`.
 *   3. Add a role or research idea? Append an object to `experience` or `researchInterests`.
 *   4. You can edit this file directly on GitHub.com (pencil icon -> Commit)
 *      and GitHub Pages will rebuild your live site automatically.
 * ============================================================================
 */

window.CV_DATA = {
  meta: {
    name: "Kacper Walczak",
    initials: "KW",
    email: "kacper.walczak@wp.pl",
    github: "https://github.com/Walcrax",
    githubHandle: "Walcrax",
    careerStartYear: 2018,
    lastUpdated: "2026-11",
    portrait: "assets/portrait.jpg",
    location: {
      en: "Brusy / Gdańsk area, Poland",
      pl: "Brusy / okolice Gdańska, Polska"
    }
  },

  /**
   * 7 color-coded skill tracks used for the project equalizers
   * and the cumulative skill matrix in the Skills section.
   */
  skillTracks: [
    {
      id: "ai-safety",
      color: "#2ee59d",
      glow: "rgba(46, 229, 157, 0.7)",
      label: { en: "AI Safety & Alignment", pl: "AI Safety & Alignment" }
    },
    {
      id: "red-teaming",
      color: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.7)",
      label: { en: "Red Teaming & Evals", pl: "Red Teaming & Ewaluacje" }
    },
    {
      id: "crypto",
      color: "#a78bfa",
      glow: "rgba(167, 139, 250, 0.7)",
      label: { en: "Crypto & Verification", pl: "Kryptografia & Weryfikacja" }
    },
    {
      id: "security",
      color: "#10b981",
      glow: "rgba(16, 185, 129, 0.7)",
      label: { en: "Cybersec, SOC & OSINT", pl: "Cyberbezp., SOC & OSINT" }
    },
    {
      id: "code",
      color: "#f59e0b",
      glow: "rgba(245, 158, 11, 0.7)",
      label: { en: "Python, C++ & Tooling", pl: "Python, C++ & Automatyzacja" }
    },
    {
      id: "compliance",
      color: "#2dd4bf",
      glow: "rgba(45, 212, 191, 0.7)",
      label: { en: "Auditing & Compliance", pl: "Audyt & Zgodność z Normami" }
    },
    {
      id: "comms",
      color: "#fb923c",
      glow: "rgba(251, 146, 60, 0.7)",
      label: { en: "Technical Communication", pl: "Komunikacja Techniczna" }
    }
  ],

  ui: {
    en: {
      pageTitle: "Kacper Walczak — AI Safety, Cybersecurity & Engineering CV",
      skipLink: "Skip to main content",
      menuLabel: "Menu",
      navAriaLabel: "Primary navigation",
      nav: [
        { id: "hero", label: "Home" },
        { id: "about", label: "About" },
        { id: "projects", label: "Projects" },
        { id: "experience", label: "Experience" },
        { id: "certifications", label: "Certifications" },
        { id: "research", label: "Research" },
        { id: "skills", label: "Skills" },
        { id: "contact", label: "Contact" }
      ],
      controls: {
        langLabel: "PL",
        langTitle: "Switch language to Polish",
        printLabel: "Save PDF",
        printTitle: "Print or save as PDF"
      },
      hero: {
        portraitAlt: "Portrait of Kacper Walczak",
        ctaPrimary: "Let's talk",
        ctaSecondary: "GitHub",
        yearsLabel: "years technical experience",
        projectsLabel: "AI safety & security projects",
        certsLabel: "security & AI certifications"
      },
      filters: {
        label: "Filter by focus area:",
        all: "All",
        "ai-safety": "AI Safety & Evals",
        cybersec: "Cybersecurity & Crypto",
        engineering: "Engineering & Audits"
      },
      certModal: {
        viewSingle: "View Certificate",
        viewMultiPrefix: "View Certificates",
        openRaw: "Open file in new tab",
        verifyLink: "Verify Credential",
        close: "Close",
        frameTitle: "Certificate document preview"
      },
      sections: {
        about: {
          watermark: "ABOUT",
          eyebrow: "Profile & Direction",
          title: "About Me",
          pillarsTitle: "Core Focus Pillars",
          languagesTitle: "Languages",
          communityTitle: "Community & Events"
        },
        projects: {
          watermark: "PROJECTS",
          eyebrow: "Hands-On Technical Work",
          title: "AI Safety & Security Projects",
          subtitle: "Replicating evaluations, building cryptographic telemetry tools, and researching sycophancy benchmarks.",
          equalizerCaption: "Active Skill Tracks",
          highlightsLabel: "Key Implementations",
          emptyFilter: "No projects match the current filter."
        },
        experience: {
          watermark: "EXPERIENCE",
          eyebrow: "Engineering & Compliance Track Record",
          title: "Professional Experience & Education",
          eduTitle: "Education",
          expTitle: "Work History",
          emptyFilter: "No roles match the current filter."
        },
        certifications: {
          watermark: "CERTIFIED",
          eyebrow: "Verified Training & Courses",
          title: "Certifications & Fellowships",
          subtitle: "Click any certificate card to preview the full credential document or verify it online.",
          emptyFilter: "No certifications match the current filter."
        },
        research: {
          watermark: "RESEARCH",
          eyebrow: "Exploratory Notes & Open Questions",
          title: "Research Interests & Lab Notes",
          subtitle: "Active hypotheses and open questions gathered from Warsaw AI Safety Day, Lens Academy, and self-directed red-teaming."
        },
        skills: {
          watermark: "MATRIX",
          eyebrow: "Capability Overview",
          title: "Skills & Cumulative Matrix",
          matrixTitle: "Career Skill Matrix",
          matrixHint: "Click any skill track to highlight matching projects and certifications across the page.",
          clearTrack: "Show all tracks",
          categoriesTitle: "Competencies",
          interestsTitle: "Personal Interests"
        },
        contact: {
          watermark: "CONTACT",
          eyebrow: "Open to AI Safety, Evals & Security Roles",
          title: "Let's Connect",
          lead: "Interested in collaborating on AI safety evaluations, red teaming, compute verification, or cybersecurity engineering—especially with teams and initiatives in Poland and Europe.",
          emailBtn: "Send Email",
          copyBtn: "Copy Email",
          copiedMsg: "Email copied to clipboard!",
          githubBtn: "Visit GitHub",
          printBtn: "Print / Save PDF",
          backToTop: "Back to top",
          footerNote: "Hosted cleanly as static HTML/CSS/JS — easy to update via data/cv-data.js."
        }
      },
      announcements: {
        langChanged: "Language switched to English.",
        filterChanged: "Showing items for",
        trackSelected: "Highlighting skill track:"
      }
    },

    pl: {
      pageTitle: "Kacper Walczak — CV: AI Safety, Cyberbezpieczeństwo i Inżynieria",
      skipLink: "Przejdź do treści głównej",
      menuLabel: "Menu",
      navAriaLabel: "Nawigacja główna",
      nav: [
        { id: "hero", label: "Start" },
        { id: "about", label: "O mnie" },
        { id: "projects", label: "Projekty" },
        { id: "experience", label: "Doświadczenie" },
        { id: "certifications", label: "Certyfikaty" },
        { id: "research", label: "Badania" },
        { id: "skills", label: "Umiejętności" },
        { id: "contact", label: "Kontakt" }
      ],
      controls: {
        langLabel: "EN",
        langTitle: "Switch language to English",
        printLabel: "Zapisz PDF",
        printTitle: "Drukuj lub zapisz jako PDF"
      },
      hero: {
        portraitAlt: "Portret Kacpra Walczaka",
        ctaPrimary: "Porozmawiajmy",
        ctaSecondary: "GitHub",
        yearsLabel: "lat doświadczenia technicznego",
        projectsLabel: "projekty AI safety i security",
        certsLabel: "certyfikaty security i AI"
      },
      filters: {
        label: "Filtruj obszar:",
        all: "Wszystkie",
        "ai-safety": "AI Safety & Ewaluacje",
        cybersec: "Cyberbezpieczeństwo & Krypto",
        engineering: "Inżynieria & Audyty"
      },
      certModal: {
        viewSingle: "Zobacz certyfikat",
        viewMultiPrefix: "Zobacz certyfikaty",
        openRaw: "Otwórz plik w nowej karcie",
        verifyLink: "Zweryfikuj certyfikat",
        close: "Zamknij",
        frameTitle: "Podgląd dokumentu certyfikatu"
      },
      sections: {
        about: {
          watermark: "O MNIE",
          eyebrow: "Profil i Kierunek Rozwoju",
          title: "O mnie",
          pillarsTitle: "Główne Obszary",
          languagesTitle: "Języki",
          communityTitle: "Społeczność i Wydarzenia"
        },
        projects: {
          watermark: "PROJEKTY",
          eyebrow: "Praktyczna Praca Techniczna",
          title: "Projekty AI Safety i Bezpieczeństwa",
          subtitle: "Replikacja ewaluacji LLM, kryptograficzna weryfikacja telemetrii oraz badania nad sykofancją modeli.",
          equalizerCaption: "Aktywne ścieżki umiejętności",
          highlightsLabel: "Kluczowe elementy",
          emptyFilter: "Brak projektów dla wybranego filtra."
        },
        experience: {
          watermark: "KARIERA",
          eyebrow: "Inżynieria i Zgodność z Normami",
          title: "Doświadczenie i Wykształcenie",
          eduTitle: "Wykształcenie",
          expTitle: "Doświadczenie zawodowe",
          emptyFilter: "Brak pozycji dla wybranego filtra."
        },
        certifications: {
          watermark: "CERTYFIKATY",
          eyebrow: "Ukończone Szkolenia i Kursy",
          title: "Certyfikaty i Programy",
          subtitle: "Kliknij dowolną kartę certyfikatu, aby wyświetlić pełny dokument lub zweryfikować go online.",
          emptyFilter: "Brak certyfikatów dla wybranego filtra."
        },
        research: {
          watermark: "BADANIA",
          eyebrow: "Notatki Badawcze i Hipotezy",
          title: "Zainteresowania Badawcze",
          subtitle: "Kierunki eksperymentów i otwarte pytania badawcze zebrane podczas Warsaw AI Safety Day, kursów Lens Academy oraz własnego red-teamingu."
        },
        skills: {
          watermark: "MATRYCA",
          eyebrow: "Przegląd Kompetencji",
          title: "Umiejętności i Matryca Kariery",
          matrixTitle: "Skumulowana matryca umiejętności",
          matrixHint: "Kliknij dowolną ścieżkę umiejętności, aby podświetlić powiązane projekty i certyfikaty.",
          clearTrack: "Pokaż wszystkie",
          categoriesTitle: "Kompetencje",
          interestsTitle: "Zainteresowania"
        },
        contact: {
          watermark: "KONTAKT",
          eyebrow: "Otwarty na współpracę w AI Safety i Security",
          title: "Kontakt",
          lead: "Chętnie nawiążę współpracę przy ewaluacjach bezpieczeństwa AI, red-teamingu, weryfikacji mocy obliczeniowej lub inżynierii cyberbezpieczeństwa — szczególnie w zespołach i inicjatywach w Polsce i Europie.",
          emailBtn: "Wyślij e-mail",
          copyBtn: "Kopiuj e-mail",
          copiedMsg: "Adres e-mail skopiowany do schowka!",
          githubBtn: "Profil GitHub",
          printBtn: "Drukuj / Zapisz PDF",
          backToTop: "Wróć na górę",
          footerNote: "Statyczna strona HTML/CSS/JS — łatwa aktualizacja w pliku data/cv-data.js."
        }
      },
      announcements: {
        langChanged: "Język zmieniony na polski.",
        filterChanged: "Filtrowanie według:",
        trackSelected: "Podświetlono ścieżkę umiejętności:"
      }
    }
  },

  hero: {
    role: {
      en: "Mechanical Engineer | AI Safety & Cybersecurity",
      pl: "Inżynier | Cyberbezpieczeństwo, Kryptografia, AI Safety"
    },
    tagline: {
      en: "Transitioning analytical engineering rigor, regulatory compliance, and IT security training into AI Alignment, Red Teaming, and Cryptographic Verification.",
      pl: "Łączę inżynieryjną dokładność, weryfikację zgodności z normami oraz szkolenia z cyberbezpieczeństwa z rozwojem w obszarze AI Safety, Red Teamingu i kryptografii."
    },
    focusTags: ["AI Safety", "Red Teaming", "LLM Evals", "Cryptography", "Compute Verification"]
  },

  about: {
    paragraphs: {
      en: [
        "I am a Gdańsk University of Technology mechanical engineer and independent building energy auditor actively transitioning into AI safety, behavioral evaluations, and cybersecurity.",
        "Fascinated by how much of modern AI model behavior remains poorly understood—and how safety often lags behind capability—I combine hands-on security training (Lens Academy, Securitum, Niebezpiecznik, TryHackMe, BlueDot Impact) with practical open-source LLM testing, cryptographic log auditing, and collaborative research."
      ],
      pl: [
        "Jestem inżynierem po Politechnice Gdańskiej oraz samodzielnym audytorem energetycznym, rozwijającym się w obszarze bezpieczeństwa AI (AI Safety), cyberbezpieczeństwa i kryptograficznej weryfikacji danych.",
        "Fascynuje mnie to, jak wiele obszarów działania współczesnych modeli pozostaje niezbadanych. Łączę zdyscyplinowane podejście inżynieryjne i pracę z normami technicznymi ze szkoleniami security (Lens Academy, Securitum, Niebezpiecznik, TryHackMe, BlueDot Impact), praktycznym testowaniem lokalnych modeli LLM oraz współtworzeniem badań."
      ]
    },
    pillars: [
      {
        title: { en: "AI Safety & Behavioral Evals", pl: "AI Safety i Ewaluacje Behawioralne" },
        desc: {
          en: "Red-teaming local open-weight models (Ollama), replicating prompt-injection and sycophancy benchmarks with inspect_ai, garak, and PyRIT.",
          pl: "Red-teaming lokalnych modeli open-source (Ollama), replikacja testów podatności (prompt injection) i ewaluacja sykofancji przy użyciu inspect_ai, garak i PyRIT."
        }
      },
      {
        title: { en: "Cryptography & Telemetry Integrity", pl: "Kryptografia i Integralność Danych" },
        desc: {
          en: "Designing tamper-evident audit trails with SHA-256 hash chaining, Ed25519 digital signatures, canary tokens, and compute verification concepts.",
          pl: "Budowa narzędzi nadzoru z łańcuchami skrótów SHA-256, podpisami Ed25519, tokenami canary oraz wiedzą z zakresu weryfikacji klastrów obliczeniowych AI."
        }
      },
      {
        title: { en: "Engineering Rigor & Translation", pl: "Inżynieria i Komunikacja Ryzyka" },
        desc: {
          en: "6+ years diagnosing electronic control systems and conducting regulatory audits—translating complex technical risks into clear, actionable terms.",
          pl: "Wieloletnia diagnostyka sterowników i audyty zgodności z normami prawnymi — umiejętność przekładania złożonych ryzyk technicznych na przystępny język."
        }
      }
    ],
    languages: [
      {
        name: { en: "Polish", pl: "Polski" },
        level: { en: "Native", pl: "Ojczysty" }
      },
      {
        name: { en: "English", pl: "Angielski" },
        level: { en: "Advanced (C1) · FCE (B2) Certified", pl: "Zaawansowany (C1) · Certyfikat FCE (B2)" }
      }
    ],
    community: [
      {
        name: "Apart Research — AI x Epistemics Sprint",
        detail: { en: "Co-authored 8-page paper (Hedge Hack)", pl: "Współautorstwo 8-stronicowej pracy (Hedge Hack)" }
      },
      {
        name: "Warsaw AI Safety Day",
        detail: { en: "Participant & research networking (10/2026)", pl: "Uczestnik konferencji i sesji badawczych (10/2026)" }
      },
      {
        name: "Gradient x AI Safety Polska (Gdańsk)",
        detail: { en: "Active community member", pl: "Udział w spotkaniach społeczności AI Safety" }
      }
    ]
  },

  projects: [
    {
      id: "hedge-hack",
      period: "2026",
      yearLabel: "2026",
      domains: ["ai-safety"],
      tracks: [
        { id: "ai-safety", level: 3 },
        { id: "red-teaming", level: 3 },
        { id: "code", level: 2 },
        { id: "comms", level: 3 }
      ],
      title: {
        en: "AI x Epistemics Research Sprint — Hedge Hack",
        pl: "AI x Epistemics Research Sprint — Hedge Hack"
      },
      subtitle: {
        en: "Apart Research · 3-Person Collaborative Paper",
        pl: "Apart Research · Zespołowy projekt badawczy (3 osoby)"
      },
      description: {
        en: "Co-authored an 8-page empirical research paper investigating whether hedged, cautious writing styles systematically game LLM-as-a-judge sycophancy benchmarks (Pander Score).",
        pl: "Współautorstwo 8-stronicowej pracy badawczej analizującej, czy asekuracyjny (hedged) styl wypowiedzi potrafi systematycznie oszukiwać benchmarki sykofancji oceniane przez modele LLM (Pander Score)."
      },
      highlights: {
        en: [
          "Evaluated judge-model vulnerability to stylistic hedging vs. factual disagreement",
          "Designed reproducible evaluation prompts and structured scoring comparisons",
          "Co-wrote methodology, analysis, and safety implications in an 8-page paper"
        ],
        pl: [
          "Zbadano podatność modeli oceniających (LLM-as-a-judge) na asekuracyjną stylistykę odpowiedzi",
          "Przygotowano powtarzalne prompty ewaluacyjne i porównania metryk Pander Score",
          "Współtworzono opis metodologii, analizę wyników oraz wnioski dla bezpieczeństwa AI"
        ]
      },
      tags: ["Apart Research", "Sycophancy", "Pander Score", "LLM-as-a-Judge", "Benchmark Integrity"],
      links: [
        { label: { en: "Repository", pl: "Repozytorium" }, url: "https://github.com/Walcrax/AIxEpistemics_AIS_PL_Group" }
      ]
    },
    {
      id: "nso",
      period: "2026",
      yearLabel: "2026",
      domains: ["ai-safety", "cybersec"],
      tracks: [
        { id: "ai-safety", level: 3 },
        { id: "crypto", level: 3 },
        { id: "security", level: 3 },
        { id: "code", level: 3 }
      ],
      title: {
        en: "Narrow Sparrow Overseer (NSO)",
        pl: "Narrow Sparrow Overseer (NSO)"
      },
      subtitle: {
        en: "Cryptographic Telemetry & AI Swarm Forensics CLI",
        pl: "Kryptograficzna weryfikacja telemetrii i detekcja rojów AI"
      },
      description: {
        en: "Python forensic CLI tool built for AI swarm detection and tamper-evident log auditing, combining cryptographic evidence sealing with hardened local LLM inspection.",
        pl: "Narzędzie CLI w języku Python do wykrywania aktywności rojów agentów AI oraz audytu logów, łączące kryptograficzne plombowanie dowodów cyfrowych z utwardzoną analizą lokalnego modelu LLM."
      },
      highlights: {
        en: [
          "SHA-256 hash chaining & Ed25519 cryptographic signing for log non-repudiation",
          "XML-sandboxed prompt boundaries to defend against indirect prompt injection",
          "Canary / honeytoken traps paired with local Ollama inference"
        ],
        pl: [
          "Łańcuchy skrótów SHA-256 oraz podpisy cyfrowe Ed25519 gwarantujące integralność i niezaprzeczalność logów",
          "Izolacja promptów w strukturze XML chroniąca przed atakami indirect prompt injection",
          "Pułapki typu canary token oraz lokalne wnioskowanie za pomocą Ollama"
        ]
      },
      tags: ["Python", "SHA-256", "Ed25519", "Prompt Injection Defense", "Canary Tokens", "Ollama"],
      links: [
        { label: { en: "Repository", pl: "Repozytorium" }, url: "https://github.com/Walcrax/NSO" }
      ]
    },
    {
      id: "local-llm-evals",
      period: "2026",
      yearLabel: "2026",
      domains: ["ai-safety", "cybersec"],
      tracks: [
        { id: "ai-safety", level: 3 },
        { id: "red-teaming", level: 3 },
        { id: "security", level: 2 },
        { id: "code", level: 2 }
      ],
      title: {
        en: "Local LLM Security & Red-Teaming Evaluations",
        pl: "Lokalne ewaluacje bezpieczeństwa i Red-Teaming LLM"
      },
      subtitle: {
        en: "Open-Weight Model Testing Harness (Ollama)",
        pl: "Środowisko testowe dla otwartych modeli językowych"
      },
      description: {
        en: "Configured a reproducible local testing environment using Ollama to replicate practical red-teaming and vulnerability evaluations against open-weight models.",
        pl: "Konfiguracja lokalnego środowiska testowego (Ollama) oraz praktyczne testy podatności i bezpieczeństwa modeli językowych z wykorzystaniem wiodących frameworków open-source."
      },
      highlights: {
        en: [
          "Hands-on vulnerability probing with inspect_ai, garak, and Microsoft PyRIT",
          "Evaluated prompt injection vectors and OWASP Top 10 for LLM risks",
          "Structured workflow for replicating published safety & robustness studies locally"
        ],
        pl: [
          "Praktyczne testy podatności z użyciem narzędzi inspect_ai, garak oraz PyRIT",
          "Analiza wektorów prompt injection oraz ryzyk zgodnych ze standardem OWASP dla LLM",
          "Powtarzalny warsztat do lokalnej replikacji publikowanych badań nad bezpieczeństwem modeli"
        ]
      },
      tags: ["inspect_ai", "garak", "PyRIT", "Ollama", "OWASP LLM", "Red Teaming"],
      links: [
        { label: { en: "Repository", pl: "Repozytorium" }, url: "https://github.com/Walcrax/local-llm-evals" }
      ]
    }
  ],

  experience: [
    {
      id: "energy-auditor",
      period: { en: "01/2026 – Present", pl: "01/2026 – Obecnie" },
      domains: ["engineering"],
      tracks: ["compliance", "comms", "code"],
      role: {
        en: "Residential Building Energy Auditor",
        pl: "Audytor Energetyczny Budynków Mieszkalnych"
      },
      company: {
        en: "Self-Employed",
        pl: "Własna działalność gospodarcza"
      },
      bullets: {
        en: [
          "Conducting independent building energy audits, technical measurements, and system parameter data analysis.",
          "Verifying compliance of technical solutions with engineering standards and legal regulations, and authoring formal audit documentation.",
          "Advising clients and translating complex regulatory and engineering requirements into clear, actionable recommendations."
        ],
        pl: [
          "Przeprowadzanie niezależnych audytów technicznych oraz szczegółowa analiza danych i parametrów systemowych.",
          "Weryfikacja zgodności badanych rozwiązań z obowiązującymi normami technicznymi i przepisami prawa oraz opracowywanie dokumentacji audytowej.",
          "Doradztwo dla klientów oraz przystępne tłumaczenie złożonych wymagań technicznych i regulacyjnych."
        ]
      }
    },
    {
      id: "heat-pump-tech",
      period: { en: "06/2018 – Present", pl: "06/2018 – Obecnie" },
      domains: ["engineering"],
      tracks: ["compliance", "comms", "code"],
      role: {
        en: "Heat Pump Service & Controller Technician",
        pl: "Serwisant Pomp Ciepła i Kierownik Magazynu"
      },
      company: {
        en: "Kaszub Technika Grzewcza",
        pl: "Kaszub Technika Grzewcza"
      },
      bullets: {
        en: [
          "Diagnostics, configuration, and field servicing of electronic controllers and modern heating systems.",
          "Advising end users and providing accessible technical support during system commissioning and operation."
        ],
        pl: [
          "Diagnostyka, konfiguracja i serwisowanie sterowników elektronicznych oraz nowoczesnych systemów techniki grzewczej.",
          "Bezpośrednie wsparcie techniczne klientów, zarządzanie magazynem oraz doradztwo przy wdrażaniu rozwiązań technicznych."
        ]
      }
    }
  ],

  education: [
    {
      degree: {
        en: "B.Eng. in Mechanical Engineering",
        pl: "Inżynier — Mechanika i Budowa Maszyn"
      },
      school: {
        en: "Gdańsk University of Technology",
        pl: "Politechnika Gdańska"
      },
      period: "2019 – 2023"
    }
  ],

  certifications: [
    {
      id: "bluedot",
      title: "Future of AI",
      issuer: "BlueDot Impact",
      date: "11/2026",
      domains: ["ai-safety"],
      tracks: ["ai-safety", "comms"],
      note: {
        en: "AI trajectory, governance, technical alignment foundations, and societal risk analysis.",
        pl: "Rozwój AI, governance, podstawy technicznego alignmentu oraz analiza ryzyk systemowych."
      },
      verifyUrl: "https://bluedot.org/certification?id=recAROBncWZpohwog",
      files: [
        {
          type: "pdf",
          label: { en: "Certificate PDF", pl: "Certyfikat PDF" },
          src: "assets/certs/bluedot-future-of-ai.pdf"
        }
      ]
    },
    {
      id: "lens-academy",
      title: "Compute Verification 1 (Expert) & AI Safety Fundamentals",
      issuer: "Lens Academy",
      date: "10/2026",
      domains: ["ai-safety", "cybersec"],
      tracks: ["ai-safety", "crypto", "compliance"],
      note: {
        en: "Hardware & compute governance, verifiable training runs, and AI safety fundamentals.",
        pl: "Weryfikacja mocy obliczeniowej (hardware/compute governance) oraz fundamenty AI Safety."
      },
      verifyUrl: "https://lensacademy.org/certificate/h1zC8cLnD2H8f12B9ge0rg",
      files: [
        {
          type: "pdf",
          label: { en: "Expert Credential PDF", pl: "Certyfikat Expert PDF" },
          src: "assets/certs/lens-compute-verification-expert.pdf"
        }
      ]
    },
    {
      id: "securitum",
      title: "OSINT & OPSEC Fundamentals",
      issuer: "Securitum",
      date: "05/2026",
      domains: ["cybersec"],
      tracks: ["security", "compliance"],
      note: {
        en: "Open-source intelligence gathering methodologies and operational security hygiene.",
        pl: "Metodyka białego wywiadu (OSINT) oraz zasady bezpieczeństwa operacyjnego (OPSEC)."
      },
      files: [
        {
          type: "pdf",
          label: { en: "Certificate PDF", pl: "Certyfikat PDF" },
          src: "assets/certs/securitum-osint-opsec.pdf"
        }
      ]
    },
    {
      id: "tryhackme",
      title: "Pre Security Learning Path",
      issuer: "TryHackMe",
      date: "02/2026",
      domains: ["cybersec"],
      tracks: ["security", "code"],
      note: {
        en: "19h+ hands-on path covering networking, Linux/Windows internals, and web security.",
        pl: "Ponad 19h praktycznej ścieżki: sieci komputerowe, systemy Linux/Windows oraz bezpieczeństwo webowe."
      },
      files: [
        {
          type: "pdf",
          label: { en: "Certificate PDF (THM-UEUVNAE0XM)", pl: "Certyfikat PDF (THM-UEUVNAE0XM)" },
          src: "assets/certs/tryhackme-pre-security.pdf"
        }
      ]
    },
    {
      id: "niebezpiecznik",
      title: "Inside SOC Operations",
      issuer: "Niebezpiecznik",
      date: "10/2025",
      domains: ["cybersec"],
      tracks: ["security", "crypto"],
      note: {
        en: "Security Operations Center workflows, log triage, incident response, and threat detection.",
        pl: "Operacje SOC, analiza logów, obsługa incydentów bezpieczeństwa i detekcja zagrożeń."
      },
      files: [
        {
          type: "image",
          label: { en: "Certificate Image", pl: "Certyfikat (obraz)" },
          src: "assets/certs/niebezpiecznik-inside-soc.jpg"
        }
      ]
    },
    {
      id: "qualys-was",
      title: "Qualys Certified Specialist — Web Application Scanning",
      issuer: "Qualys",
      date: "11/2024",
      domains: ["cybersec"],
      tracks: ["security", "red-teaming"],
      note: {
        en: "Certified Specialist exam covering automated web app vulnerability scanning and OWASP detection (8h).",
        pl: "Egzamin Qualys Certified Specialist obejmujący automatyczne skanowanie aplikacji webowych i detekcję podatności OWASP (8h)."
      },
      files: [
        {
          type: "pdf",
          label: { en: "Specialist Certificate PDF", pl: "Certyfikat Specialist PDF" },
          src: "assets/certs/qualys-web-app-scanning.pdf"
        }
      ]
    },
    {
      id: "qualys",
      title: "EDR, VM & Compliance Foundations",
      issuer: "Qualys",
      date: "02/2024",
      domains: ["cybersec", "engineering"],
      tracks: ["security", "compliance"],
      note: {
        en: "4 foundation certifications: Endpoint Detection & Response, Vulnerability Management, PCI Compliance, and Policy Compliance.",
        pl: "4 certyfikaty bazowe: Endpoint Detection & Response (EDR), Vulnerability Management, PCI Compliance oraz Policy Compliance."
      },
      files: [
        {
          type: "pdf",
          label: { en: "EDR Foundation", pl: "EDR Foundation" },
          src: "assets/certs/qualys-edr-foundation.pdf"
        },
        {
          type: "pdf",
          label: { en: "Vulnerability Mgmt", pl: "Vulnerability Mgmt" },
          src: "assets/certs/qualys-vm-foundation.pdf"
        },
        {
          type: "pdf",
          label: { en: "PCI Compliance", pl: "PCI Compliance" },
          src: "assets/certs/qualys-pci-compliance-foundation.pdf"
        },
        {
          type: "pdf",
          label: { en: "Policy Compliance", pl: "Policy Compliance" },
          src: "assets/certs/qualys-policy-compliance-foundation.pdf"
        }
      ]
    }
  ],

  researchInterests: [
    {
      id: "swarms",
      tag: { en: "Multi-Agent Systems", pl: "Systemy Wieloagentowe" },
      title: {
        en: "Swarm Mapping, Spy Injection & Group Misalignment",
        pl: "Mapowanie rojów AI i dynamika presji grupowej"
      },
      summary: {
        en: "Comparing solo model behavior against multi-agent swarms—testing whether peer dynamics amplify misaligned actions, contrasting emergent vs. forced hierarchies, and building internet-scale swarm detection.",
        pl: "Porównywanie zachowań pojedynczych modeli oraz rojów agentów: badanie wpływu dynamiki grupowej na eskalację niepożądanych działań, analiza struktur emergentnych i wykrywanie aktywności rojów w sieci."
      }
    },
    {
      id: "emergent-misalignment",
      tag: { en: "Alignment & Safety", pl: "Alignment i Bezpieczeństwo" },
      title: {
        en: "Cross-Domain Misbehavior & Abliterated Bleed-Through",
        pl: "Transfer złych zachowań i efekt modeli po ablacji"
      },
      summary: {
        en: "Investigating how narrow training misbehavior (e.g., controller backdoors) or cybersecurity-focused uncensoring (abliteration) bleeds into unrelated domains, general persona drift, and subliminal preference transfer.",
        pl: "Badanie, jak trening niepożądanych zachowań w wąskiej domenie (np. backdoory sterowników) lub zdjęcie blokad pod kątem cyberbezpieczeństwa przenosi się na inne obszary i ogólną personę modelu."
      }
    },
    {
      id: "evals-tokens",
      tag: { en: "Evals & Interpretability", pl: "Ewaluacje i Interpretowalność" },
      title: {
        en: "Anti-Benchmaxxing, Token Drives & Canary Traps",
        pl: "Przeciwdziałanie benchmaxxingowi i pułapki canary"
      },
      summary: {
        en: "Tracing whether harmful token patterns come from training data or emergent reasoning, probing latent model drives (propensity inference), and hardening evals with honeytokens and non-gaming metrics.",
        pl: "Analiza źródeł szkodliwych wzorców tokenowych, badanie ukrytych preferencji modeli (propensity inference) oraz zabezpieczanie ewaluacji przed przeuczaniem za pomocą honeytokenów."
      }
    },
    {
      id: "compute-robotics",
      tag: { en: "Verification & Embodied AI", pl: "Weryfikacja i Robotyka" },
      title: {
        en: "Distributed Compute Verification & Robotics Safeguards",
        pl: "Weryfikacja klastrów i transfer zabezpieczeń do robotyki"
      },
      summary: {
        en: "Exploring verification challenges for decentralized small compute clusters and why text-LLM safeguards fail to transfer reliably into physical robotic actuation.",
        pl: "Wyzwania weryfikacji rozproszonych, małych klastrów obliczeniowych oraz przyczyny, dla których zabezpieczenia tekstowych modeli LLM nie przenoszą się automatycznie na systemy robotyczne."
      }
    }
  ],

  skills: {
    groups: [
      {
        title: { en: "AI Safety & Red Teaming", pl: "AI Safety i Red Teaming" },
        trackId: "ai-safety",
        items: [
          { en: "LLM Behavioral Evals (inspect_ai, garak, PyRIT)", pl: "Ewaluacje behawioralne LLM (inspect_ai, garak, PyRIT)" },
          { en: "Local Model Testing (Ollama)", pl: "Testowanie modeli lokalnych (Ollama)" },
          { en: "Prompt Injection & OWASP LLM Risks", pl: "Obrona przed Prompt Injection i ryzyka OWASP LLM" },
          { en: "AI Compute Verification", pl: "Weryfikacja mocy obliczeniowej AI (Compute Verification)" }
        ]
      },
      {
        title: { en: "Cybersecurity & Cryptography", pl: "Cyberbezpieczeństwo i Kryptografia" },
        trackId: "crypto",
        items: [
          { en: "Cryptographic Integrity (SHA-256, Ed25519, PKI basics)", pl: "Integralność kryptograficzna (SHA-256, Ed25519, podstawy PKI)" },
          { en: "Network Security, WAS & SOC Triage", pl: "Bezpieczeństwo sieci, skanowanie WAS i operacje SOC" },
          { en: "OSINT & OPSEC Fundamentals", pl: "Biały wywiad (OSINT) i bezpieczeństwo operacyjne (OPSEC)" },
          { en: "Vulnerability Management & Policy Compliance", pl: "Zarządzanie podatnościami i zgodność z normami" }
        ]
      },
      {
        title: { en: "Engineering, Code & Communication", pl: "Inżynieria, Programowanie i Komunikacja" },
        trackId: "code",
        items: [
          { en: "Python & C++ Basics · Process Automation", pl: "Podstawy Python i C++ · Automatyzacja procesów" },
          { en: "Data Analysis & Rapid Domain Learning", pl: "Analiza danych i szybkie przyswajanie nowej wiedzy" },
          { en: "Technical Documentation & Regulatory Audits", pl: "Dokumentacja techniczna i audyty regulacyjne" },
          { en: "Explaining Complex Concepts Clearly", pl: "Przystępne tłumaczenie zagadnień technicznych" }
        ]
      }
    ],
    interests: {
      en: [
        "AI Safety & Risk Awareness",
        "Cybersecurity & Red Teaming",
        "Process Automation",
        "Classic Car Restoration"
      ],
      pl: [
        "Bezpieczeństwo AI (AI Safety)",
        "Cyberbezpieczeństwo, kryptografia i Red Teaming",
        "Automatyzacja procesów",
        "Renowacja klasycznych samochodów"
      ]
    }
  }
};
