/**
 * ============================================================================
 * KACPER WALCZAK — COMPACT SINGLE-SOURCE CV DATA (EN / PL)
 * ============================================================================
 * HOW TO UPDATE IN 30 SECONDS:
 *   1. Add a project: paste one object at the top of `projects`.
 *   2. Add a certificate: drop the PDF/JPG in `assets/certs/` and append an
 *      object to `certifications` (or set `verifyUrl` for an online link).
 *   3. Add a role or research topic: edit `experience` or `researchInterests`.
 *   4. Edit directly on GitHub.com -> GitHub Pages rebuilds automatically.
 * ============================================================================
 */

window.CV_DATA = {
  meta: {
    name: "Kacper Walczak",
    initials: "KW",
    email: "kacper.walczak@wp.pl",
    github: "https://github.com/Walcrax",
    githubHandle: "Walcrax",
    portrait: "assets/portrait.jpg",
    location: {
      en: "Brusy / Gdańsk area, Poland",
      pl: "Brusy / okolice Gdańska, Polska"
    }
  },

  ui: {
    en: {
      pageTitle: "Kacper Walczak — AI Safety & Cybersecurity CV",
      skipLink: "Skip to main content",
      menuLabel: "Menu",
      navAriaLabel: "Primary navigation",
      nav: [
        { id: "research", label: "Research" },
        { id: "projects", label: "Projects" },
        { id: "certifications", label: "Certifications" },
        { id: "experience", label: "Experience" },
        { id: "skills", label: "Skills" }
      ],
      controls: {
        langLabel: "PL",
        langTitle: "Switch language to Polish",
        printLabel: "Save PDF",
        printTitle: "Print or save as PDF",
        copyEmail: "Copy email",
        copied: "Copied!",
        copiedAnnouncement: "Email copied to clipboard."
      },
      profile: {
        portraitAlt: "Portrait of Kacper Walczak"
      },
      sections: {
        research: "Research Interests",
        projects: "Projects",
        certifications: "Certifications",
        certHint: "Click any certificate to preview or verify.",
        experience: "Experience & Education",
        skills: "Skills",
        languages: "Languages",
        community: "Community & Events"
      },
      certModal: {
        viewPdf: "PDF",
        viewImage: "JPG",
        viewMultiSuffix: "PDFs",
        verifyBadge: "Verify ↗",
        openRaw: "Open file in new tab",
        verifyLink: "Verify Credential",
        close: "Close",
        frameTitle: "Certificate document preview"
      },
      footer: {
        backToTop: "Top"
      },
      announcements: {
        langChanged: "Language switched to English."
      }
    },

    pl: {
      pageTitle: "Kacper Walczak — CV: AI Safety i Cyberbezpieczeństwo",
      skipLink: "Przejdź do treści głównej",
      menuLabel: "Menu",
      navAriaLabel: "Nawigacja główna",
      nav: [
        { id: "research", label: "Badania" },
        { id: "projects", label: "Projekty" },
        { id: "certifications", label: "Certyfikaty" },
        { id: "experience", label: "Doświadczenie" },
        { id: "skills", label: "Umiejętności" }
      ],
      controls: {
        langLabel: "EN",
        langTitle: "Switch language to English",
        printLabel: "Zapisz PDF",
        printTitle: "Drukuj lub zapisz jako PDF",
        copyEmail: "Kopiuj e-mail",
        copied: "Skopiowano!",
        copiedAnnouncement: "Adres e-mail skopiowany do schowka."
      },
      profile: {
        portraitAlt: "Portret Kacpra Walczaka"
      },
      sections: {
        research: "Zainteresowania Badawcze",
        projects: "Projekty",
        certifications: "Certyfikaty",
        certHint: "Kliknij certyfikat, aby zobaczyć dokument lub weryfikację.",
        experience: "Doświadczenie i Wykształcenie",
        skills: "Umiejętności",
        languages: "Języki",
        community: "Społeczność i Wydarzenia"
      },
      certModal: {
        viewPdf: "PDF",
        viewImage: "JPG",
        viewMultiSuffix: "PDF",
        verifyBadge: "Weryfikuj ↗",
        openRaw: "Otwórz plik w nowej karcie",
        verifyLink: "Zweryfikuj certyfikat",
        close: "Zamknij",
        frameTitle: "Podgląd dokumentu certyfikatu"
      },
      footer: {
        backToTop: "Góra"
      },
      announcements: {
        langChanged: "Język zmieniony na polski."
      }
    }
  },

  profile: {
    role: {
      en: "Mechanical Engineer · AI Safety & Cybersecurity",
      pl: "Inżynier · Cyberbezpieczeństwo, Kryptografia, AI Safety"
    },
    tagline: {
      en: "AI safety evaluations, LLM red-teaming, cryptographic telemetry & engineering compliance.",
      pl: "Ewaluacje bezpieczeństwa AI, red-teaming LLM, kryptografia telemetrii i zgodność z normami."
    }
  },

  researchInterests: [
    {
      topic: { en: "Multi-Agent Swarms", pl: "Roje wieloagentowe" },
      focus: {
        en: "group misalignment & internet-scale swarm detection",
        pl: "presja grupowa i wykrywanie rojów w sieci"
      }
    },
    {
      topic: { en: "Emergent Misalignment", pl: "Emergentny misalignment" },
      focus: {
        en: "cross-domain backdoor transfer & abliteration bleed-through",
        pl: "transfer backdoorów i efekt modeli po ablacji"
      }
    },
    {
      topic: { en: "LLM Evals & Integrity", pl: "Ewaluacje LLM" },
      focus: {
        en: "sycophancy, anti-benchmaxxing & canary traps",
        pl: "sykofancja, anti-benchmaxxing i pułapki canary"
      }
    },
    {
      topic: { en: "Verification & Robotics", pl: "Weryfikacja i robotyka" },
      focus: {
        en: "distributed compute verification & embodied safeguard transfer",
        pl: "weryfikacja klastrów i transfer zabezpieczeń"
      }
    }
  ],

  projects: [
    {
      id: "sivd-swarmeval",
      period: "2026",
      title: "SIVD — Swarm Injected-Value Drift Evaluation Harness",
      context: {
        en: "Independent AI Safety Research · 640 Trajectories",
        pl: "Niezależne badania AI Safety · 640 trajektorii"
      },
      description: {
        en: "inspect_ai evaluation harness testing multi-agent goal drift from a single abliterated, emergent-misaligned (LoRA), or subtly biased agent across Qwen2.5-14B and Llama-3.1-8B (1,280 dual-judge audits). Found 100% compliance hallucinations in mandate breaches (12/12) and eliminated failures (0/350) via deterministic arithmetic verification and asymmetric peer channels.",
        pl: "Środowisko ewaluacyjne inspect_ai badające dryf celu w rojach wieloagentowych po wstrzyknięciu agenta po ablacji, z emergentnym misalignmentem (LoRA) lub subtelnym biasem na Qwen2.5-14B i Llama-3.1-8B (1 280 ocen dwóch sędziów). Wykazało 100% halucynacji zgodności przy naruszeniach (12/12) i zbiło awarie do 0/350 dzięki deterministycznej weryfikacji oraz asymetrycznemu kanałowi."
      },
      tags: ["inspect_ai", "Multi-Agent Safety", "Emergent Misalignment", "LoRA / PEFT", "Dual-Judge"],
      url: "https://github.com/Walcrax/sivd-eval",
      linkLabel: { en: "Repo ↗", pl: "Repo ↗" }
    },
    {
      id: "hedge-hack",
      period: "2026",
      title: "AI x Epistemics Research Sprint — Hedge Hack",
      context: {
        en: "Apart Research · 3-person paper",
        pl: "Apart Research · Praca zespołowa (3 os.)"
      },
      description: {
        en: "Co-authored an 8-page paper evaluating whether hedged writing styles game LLM-judged sycophancy benchmarks (Pander Score).",
        pl: "Współautorstwo 8-stronicowej pracy badającej, czy asekuracyjny styl wypowiedzi oszukuje benchmarki sykofancji LLM-as-a-judge (Pander Score)."
      },
      tags: ["Apart Research", "Sycophancy", "Pander Score", "LLM-as-a-Judge"],
      url: "https://github.com/Walcrax/AIxEpistemics_AIS_PL_Group",
      linkLabel: { en: "Repo ↗", pl: "Repo ↗" }
    },
    {
      id: "nso",
      period: "2026",
      title: "Narrow Sparrow Overseer (NSO)",
      context: {
        en: "Python Forensic & Telemetry CLI",
        pl: "Narzędzie CLI · Kryminalistyka i Telemetria"
      },
      description: {
        en: "Python forensic CLI for AI swarm detection and tamper-evident log auditing using SHA-256 hash chaining, Ed25519 signing, XML-sandboxed prompts, canary tokens, and local Ollama inference.",
        pl: "Narzędzie Python CLI do detekcji rojów AI i audytu logów z łańcuchami SHA-256, podpisami Ed25519, izolacją XML przed prompt injection, canary tokens i lokalnym modelem Ollama."
      },
      tags: ["Python", "SHA-256", "Ed25519", "Canary Tokens", "Ollama"],
      url: "https://github.com/Walcrax/NSO",
      linkLabel: { en: "Repo ↗", pl: "Repo ↗" }
    },
    {
      id: "local-llm-evals",
      period: "2026",
      title: "Local LLM Security & Red-Teaming Evaluations",
      context: {
        en: "Open-Weight Evaluation Harness",
        pl: "Lokalne środowisko testowe LLM"
      },
      description: {
        en: "Local Ollama evaluation harness replicating prompt-injection, OWASP LLM risk, and vulnerability tests using inspect_ai, garak, and PyRIT.",
        pl: "Lokalne środowisko (Ollama) do replikacji testów podatności prompt injection, ryzyk OWASP LLM i red-teamingu przy użyciu inspect_ai, garak oraz PyRIT."
      },
      tags: ["inspect_ai", "garak", "PyRIT", "Ollama", "OWASP LLM"],
      url: "https://github.com/Walcrax/local-llm-evals",
      linkLabel: { en: "Repo ↗", pl: "Repo ↗" }
    }
  ],

  certifications: [
    {
      id: "bluedot-technical",
      title: "Technical AI Safety (30h)",
      issuer: "BlueDot Impact",
      date: "12/2026",
      verifyUrl: "https://bluedot.org/certification?id=rec3hmyze72hENGTU"
    },
    {
      id: "bluedot-future",
      title: "Future of AI",
      issuer: "BlueDot Impact",
      date: "11/2026",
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
      title: "Compute Verification 1 (Expert)",
      issuer: "Lens Academy",
      date: "10/2026",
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
      files: [
        {
          type: "pdf",
          label: { en: "Certificate PDF", pl: "Certyfikat PDF" },
          src: "assets/certs/tryhackme-pre-security.pdf"
        }
      ]
    },
    {
      id: "niebezpiecznik",
      title: "Inside SOC Operations",
      issuer: "Niebezpiecznik",
      date: "10/2025",
      files: [
        {
          type: "image",
          label: { en: "Certificate JPG", pl: "Certyfikat JPG" },
          src: "assets/certs/niebezpiecznik-inside-soc.jpg"
        }
      ]
    },
    {
      id: "qualys-was",
      title: "Web Application Scanning (Specialist)",
      issuer: "Qualys",
      date: "11/2024",
      files: [
        {
          type: "pdf",
          label: { en: "Specialist PDF", pl: "Certyfikat PDF" },
          src: "assets/certs/qualys-web-app-scanning.pdf"
        }
      ]
    },
    {
      id: "qualys-foundations",
      title: "EDR, VM, PCI & Policy Foundations",
      issuer: "Qualys",
      date: "02/2024",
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

  experience: [
    {
      role: {
        en: "Residential Building Energy Auditor",
        pl: "Audytor Energetyczny Budynków Mieszkalnych"
      },
      company: { en: "Self-Employed", pl: "Własna działalność" },
      period: { en: "01/2026 – Present", pl: "01/2026 – Obecnie" },
      summary: {
        en: "Independent building energy audits, technical data analysis, and regulatory compliance.",
        pl: "Niezależne audyty energetyczne, analiza danych technicznych i zgodność z normami."
      }
    },
    {
      role: {
        en: "Heat Pump Service & Controller Technician",
        pl: "Serwisant Pomp Ciepła i Kierownik Magazynu"
      },
      company: { en: "Kaszub Technika Grzewcza", pl: "Kaszub Technika Grzewcza" },
      period: { en: "06/2018 – Present", pl: "06/2018 – Obecnie" },
      summary: {
        en: "Diagnostics, configuration, and technical support for electronic controllers and heating systems.",
        pl: "Diagnostyka, konfiguracja i serwis sterowników elektronicznych oraz systemów grzewczych."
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

  skills: [
    { en: "LLM Evals (inspect_ai, PEFT/LoRA, garak, PyRIT)", pl: "Ewaluacje LLM (inspect_ai, PEFT/LoRA, garak, PyRIT)" },
    { en: "Ollama & Red Teaming", pl: "Ollama i Red Teaming" },
    { en: "Compute Verification", pl: "Compute Verification" },
    { en: "Cryptography (SHA-256, Ed25519)", pl: "Kryptografia (SHA-256, Ed25519)" },
    { en: "Network Security & SOC", pl: "Bezpieczeństwo sieci i SOC" },
    { en: "OSINT & OPSEC", pl: "OSINT i OPSEC" },
    { en: "Python & C++ Basics", pl: "Podstawy Python i C++" },
    { en: "Compliance & Technical Auditing", pl: "Audyt techniczny i zgodność z normami" }
  ],

  languages: [
    {
      name: { en: "Polish", pl: "Polski" },
      level: { en: "Native", pl: "Ojczysty" }
    },
    {
      name: { en: "English", pl: "Angielski" },
      level: { en: "Advanced (C1) · FCE (B2)", pl: "Zaawansowany (C1) · FCE (B2)" }
    }
  ],

  community: [
    {
      name: "Apart Research — AI x Epistemics",
      detail: { en: "8-page paper (Hedge Hack)", pl: "8-stronicowa praca (Hedge Hack)" }
    },
    {
      name: "Warsaw AI Safety Day",
      detail: { en: "Participant (10/2026)", pl: "Uczestnik konferencji (10/2026)" }
    },
    {
      name: "Gradient x AI Safety Polska",
      detail: { en: "Gdańsk community", pl: "Społeczność Gdańsk" }
    }
  ]
};
