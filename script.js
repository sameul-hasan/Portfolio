// Md. Sameul Hasan - Editorial Portfolio UI Controller

const portfolioData = {
  workflows: [
    {
      id: "everyday-code-idea",
      title: "Everyday Random Code Idea Bot",
      file: "workflows/everyday-code-idea.json",
      summary: "Scheduled daily at 07:30 Asia/Dhaka: chains two Groq LangChain agents (Llama 3.1 8B keyword generator → Llama 3.3 70B project architect) and pushes formatted coding prompts to Telegram.",
      nodes: ["Schedule Trigger (07:30)", "AI Agent 1 (Llama 3.1 8B)", "AI Agent 2 (Llama 3.3 70B)", "Telegram Bot Delivery"]
    },
    {
      id: "news-fetching-bot",
      title: "Hacker News AI Summarizer Pipeline",
      file: "workflows/news-fetching-bot.json",
      summary: "Fetches top Hacker News IDs via HTTP, batches the top 5 stories, queries individual item payloads, summarizes them into strict JSON with Groq Llama 3.3 70B, and exports a structured JSON file.",
      nodes: ["HTTP Request (Top Stories)", "Code Slice (Top 5)", "SplitInBatches Loop", "Item Fetch", "Groq Summarizer", "Convert to JSON File"]
    },
    {
      id: "mailing-bot",
      title: "Gmail AI Triage & Inbox Agent",
      file: "workflows/mailing-bot.json",
      summary: "Chat-triggered LangChain orchestrator backed by Groq LLM, window memory buffer, and a Gmail tool node to fetch and triage recent inbox messages on demand.",
      nodes: ["Chat Trigger", "Groq Chat Model", "Window Buffer Memory", "Gmail Tool (getAll)", "Coordinator AI Agent"]
    },
    {
      id: "research-bot",
      title: "Multi-Agent Research & Document Orchestrator",
      file: "workflows/research-bot.json",
      summary: "Coordinator agent enforcing strict tool delegation to specialized ResearchAgent and DocumentAgent sub-workflows via n8n toolWorkflow nodes.",
      nodes: ["Chat Trigger", "Coordinator AI Agent", "Groq Chat Model", "Buffer Memory", "Sub-Workflow Tool"]
    }
  ],

  projects: [
    {
      id: "slm-canvas",
      title: "SLM Canvas",
      tagline: "Offline React & Tailwind playground powered by quantized SLMs",
      category: "AI & SLMs",
      badges: ["Qwen 2.5 Coder", "Local Inference", "React", "Monaco Editor"],
      summary: "Runs quantized small language models locally to generate, syntax-validate, and preview editable React + Tailwind UI components offline.",
      architecture: "Prompt Input → Quantized SLM Inference → JSX Syntax Validation → Monaco Editor + Live Preview",
      highlights: [
        "Operates completely offline for low-connectivity testing and zero inference cost.",
        "Validates JSX syntax prior to rendering so malformed outputs fail safely.",
        "Pairs Monaco Editor with live preview and reusable component export."
      ],
      github: "https://github.com/sameul-hasan",
      metrics: "Offline-first"
    },
    {
      id: "icadhi-dashboard",
      title: "ICADHI 2026 Operations Dashboard",
      tagline: "Registration, QR check-in, and live congress coordination",
      category: "Web & Full-Stack",
      badges: ["Firebase Auth", "Cloud Firestore", "JavaScript", "QR Engine"],
      summary: "Engineered in one week as Registration Chair to handle attendee signups, QR badge scanning, and live meal/kit tracking for IEEE ICADHI 2026.",
      architecture: "Registration Intake → QR Email Dispatch → Mobile Scanner → Firestore Sync → Ops Dashboard",
      highlights: [
        "Delivered end-to-end within a seven-day pre-conference deadline.",
        "Coordinated 298 congress registrations and streamlined entry queues.",
        "Synchronized real-time attendance, kit, and meal counts across volunteers."
      ],
      github: "https://github.com/sameul-hasan",
      metrics: "298 users"
    },
    {
      id: "shohayok",
      title: 'Shohayok (<span lang="bn">সহায়ক</span>)',
      tagline: "Bilingual university assistant grounded in policy documents",
      category: "AI & Agentic Systems",
      badges: ["Gemini API", "RAG", "Bangla NLP", "ElevenLabs"],
      summary: "Answers Bangla and English student queries strictly from uploaded course outlines, notices, and university policy handbooks.",
      architecture: "PDF / OCR Ingestion → Chunking + Embeddings → Grounded Gemini Retrieval → Optional Audio Playback",
      highlights: [
        "Restricts answers to retrieved institutional documents to prevent hallucinations.",
        "Supports seamless Bangla and English academic Q&A.",
        "Integrates optional ElevenLabs voice synthesis for quick listening."
      ],
      github: "https://github.com/sameul-hasan",
      metrics: "Grounded RAG"
    },
    {
      id: "n8n-agent-workflows",
      title: "Autonomous n8n AI Workflows",
      tagline: "4 multi-step Groq + LangChain automation pipelines",
      category: "AI & Agentic Systems",
      badges: ["n8n", "LangChain Agents", "Groq Llama 3.3", "Gmail & Telegram"],
      summary: "Four production-ready n8n agent pipelines automating daily coding ideas, Hacker News JSON curation, Gmail inbox triage, and research delegation.",
      architecture: "Schedule / Chat Trigger → LangChain Agent (Groq) → Memory + Tool Calls → Telegram / File Output",
      highlights: [
        "All 4 sanitized n8n JSON definitions are inspectable and downloadable right inside this modal.",
        "Chains fast Llama 3.1 8B keyword generation with Llama 3.3 70B structured synthesis.",
        "Covers batch HTTP loops, OAuth Gmail tooling, and sub-workflow orchestration."
      ],
      github: "https://github.com/sameul-hasan",
      metrics: "4 live JSONs",
      hasWorkflowInspector: true
    },
    {
      id: "skinx",
      title: "SkinX Triage Prototype",
      tagline: "Fairness-focused dermatology pre-screening concept",
      category: "AI & HealthTech",
      badges: ["PyTorch", "MedSAM", "U-Net", "EfficientNet-B5"],
      summary: "Hackathon computer-vision pipeline exploring lesion segmentation and domain adaptation across South Asian skin tones for 23 conditions.",
      architecture: "Image Cleanup → Lesion Segmentation (MedSAM / U-Net) → EfficientNet-B5 + DAAN → Triage Output",
      highlights: [
        "Addresses dataset representation gaps on darker Fitzpatrick skin tones.",
        "Combines MedSAM + U-Net segmentation with transfer-learning experiments.",
        "Scoped for low-bandwidth PWA and Telegram triage flows."
      ],
      github: "https://github.com/sameul-hasan",
      metrics: "23 conditions"
    },
    {
      id: "fiftheye-ai",
      title: 'FifthEye AI (<span lang="bn">যাচাই</span>)',
      tagline: "Instructor-in-the-loop paper exam workflow concept",
      category: "AI & Agentic Systems",
      badges: ["Vision LLMs", "RAG", "FastAPI", "EdTech"],
      summary: "Early concept assisting instructors with handwritten exam digitization, rubric-aligned draft feedback, and LMS score export.",
      architecture: "Script Capture → Vision / OCR Extraction → Rubric RAG Matching → Draft Feedback → LMS Export",
      highlights: [
        "Reduces repetitive grading overhead while preserving instructor judgment.",
        "Generates rubric-mapped feedback notes alongside draft score suggestions.",
        "Designed for bilingual Bangla and English academic scripts."
      ],
      github: "https://github.com/sameul-hasan",
      metrics: "Concept"
    }
  ],

  skills: [
    {
      id: "ai",
      title: "AI & Agentic Systems",
      badge: "Applied",
      items: [
        { name: "Quantized SLMs & Local Inference", level: "Applied", desc: "Local Qwen 2.5 Coder execution, prompt constraints, and deterministic JSX validation." },
        { name: "RAG & LLM Orchestration", level: "Applied", desc: "Document-grounded pipelines with Gemini, Groq Llama 3.3, embeddings, and memory buffers." },
        { name: "Workflow Automation (n8n)", level: "4 Pipelines", desc: "Multi-agent tool calling, batch HTTP scraping loops, Telegram/Gmail triggers." },
        { name: "Computer Vision & PyTorch", level: "Intermediate", desc: "Segmentation and transfer learning with MedSAM, U-Net, EfficientNet, and OpenCV." }
      ]
    },
    {
      id: "fullstack",
      title: "Web & Product Engineering",
      badge: "Core",
      items: [
        { name: "Modern HTML, CSS & JavaScript", level: "Core", desc: "Semantic architecture, native <dialog> & CSS layers, Three.js GLSL shaders." },
        { name: "Firebase Auth & Cloud Firestore", level: "Shipped", desc: "Live event operations dashboards, QR check-in systems, and real-time sync." },
        { name: "PHP & Laravel", level: "Certified", desc: "MVC architecture, routing, controllers, and Blade templating." },
        { name: "Figma UI/UX Systems", level: "Certified", desc: "Wireframing, component libraries, and clean developer handoff." }
      ]
    },
    {
      id: "languages",
      title: "Languages & Data",
      badge: "SQL & Python",
      items: [
        { name: "Python", level: "Primary", desc: "PyTorch, FastAPI, NumPy, Pandas, Matplotlib, and automation tooling." },
        { name: "Relational SQL", level: "Certified", desc: "Multi-table joins, subqueries, set operations, and analytical aggregations." },
        { name: "Data Engineering", level: "Certified", desc: "ETL pipeline fundamentals, warehousing concepts, and structured storage." },
        { name: "JavaScript (ES6+), C / C++, Java", level: "Core", desc: "Async browser runtime, data structures in C/C++, and OOP principles in Java." }
      ]
    },
    {
      id: "cloud",
      title: "Cloud, Security & Ops",
      badge: "AWS & Git",
      items: [
        { name: "AWS Cloud Security Foundations", level: "AWS Academy", desc: "IAM policies, shared responsibility architecture, and cloud compliance basics." },
        { name: "Git & GitHub Collaboration", level: "Certified", desc: "Branch workflows, code reviews, merge hygiene, and GitHub Pages deployment." },
        { name: "Docker & Local Stacks", level: "Proficient", desc: "Containerized environments for APIs and self-hosted automation services." },
        { name: "Technical Team Leadership", level: "DIURC", desc: "Leading club workshops, robotics competitions, and multi-team event execution." }
      ]
    }
  ],

  certificates: [
    {
      id: "aws-cloud-security",
      title: "AWS Academy Graduate — Cloud Security Foundations",
      issuer: "Amazon Web Services (AWS) Academy",
      date: "Apr 18, 2026",
      category: "Cloud & Security",
      credentialId: "20 Hours • Training Badge",
      verifyUrl: "https://www.credly.com/go/T3nJkWnB",
      image: "certificates/aws-cloud-security.png",
      width: 1188,
      height: 918,
      skills: ["Cloud Security", "IAM & Compliance", "AWS Architecture"]
    },
    {
      id: "codesignal-php-laravel",
      title: "PHP Laravel Basics",
      issuer: "CodeSignal",
      date: "Apr 16, 2026",
      category: "Web & Design",
      credentialId: "MVC ToDo App Path",
      verifyUrl: "https://codesignal.com/learn/certificates/cmmn9k6mb003mld048eobekyu/courses/664",
      image: "certificates/codesignal-php-laravel.png",
      width: 1002,
      height: 752,
      skills: ["PHP OOP", "Laravel Routing", "Blade Templates"]
    },
    {
      id: "codesignal-webdev",
      title: "Web Development with HTML, CSS, and JavaScript",
      issuer: "CodeSignal",
      date: "Apr 12, 2026",
      category: "Web & Design",
      credentialId: "Full-Stack JS Path",
      verifyUrl: "https://codesignal.com/learn/certificates/cmmn9k6mb003mld048eobekyu/courses/60",
      image: "certificates/codesignal-webdev.png",
      width: 1002,
      height: 752,
      skills: ["HTML5", "CSS3 Responsive", "DOM JavaScript"]
    },
    {
      id: "simplilearn-completion",
      title: "Getting Started with Machine Learning Algorithms",
      issuer: "Simplilearn SkillUP",
      date: "Apr 17, 2026",
      category: "AI & Data",
      credentialId: "Code: 10116607",
      verifyUrl: null,
      image: "certificates/simplilearn-completion.png",
      width: 1263,
      height: 893,
      skills: ["ML Algorithms", "Supervised Models", "Classification"]
    },
    {
      id: "datacamp-joining-sql",
      title: "Joining Data in SQL",
      issuer: "DataCamp",
      date: "Jul 3, 2026",
      category: "Databases & SQL",
      credentialId: "#48,659,453 • 4 HRS",
      verifyUrl: null,
      image: "certificates/datacamp-joining-sql.png",
      width: 1350,
      height: 779,
      skills: ["INNER & OUTER JOIN", "Set Theory", "Relational Queries"]
    },
    {
      id: "datacamp-intermediate-sql",
      title: "Intermediate SQL",
      issuer: "DataCamp",
      date: "Jul 2, 2026",
      category: "Databases & SQL",
      credentialId: "#48,639,037 • 4 HRS",
      verifyUrl: null,
      image: "certificates/datacamp-intermediate-sql.png",
      width: 1350,
      height: 779,
      skills: ["Aggregations", "Subqueries", "Grouping & Filtering"]
    },
    {
      id: "datacamp-intro-sql",
      title: "Introduction to SQL",
      issuer: "DataCamp",
      date: "Jul 1, 2026",
      category: "Databases & SQL",
      credentialId: "#48,485,481 • 2 HRS",
      verifyUrl: null,
      image: "certificates/datacamp-intro-sql.png",
      width: 1350,
      height: 779,
      skills: ["SQL Fundamentals", "Relational Schemas", "Querying"]
    },
    {
      id: "datacamp-data-engineering",
      title: "Understanding Data Engineering",
      issuer: "DataCamp",
      date: "Jun 22, 2026",
      category: "AI & Data",
      credentialId: "#48,277,479 • 2 HRS",
      verifyUrl: null,
      image: "certificates/datacamp-data-engineering.png",
      width: 1350,
      height: 779,
      skills: ["ETL Pipelines", "Data Warehousing", "Data Architecture"]
    },
    {
      id: "datacamp-intermediate-python",
      title: "Intermediate Python",
      issuer: "DataCamp",
      date: "Mar 14, 2026",
      category: "Python & Git",
      credentialId: "#45,323,688 • 4 HRS",
      verifyUrl: null,
      image: "certificates/datacamp-intermediate-python.png",
      width: 1350,
      height: 779,
      skills: ["Pandas", "Matplotlib", "Control Flow"]
    },
    {
      id: "datacamp-machine-learning",
      title: "Understanding Machine Learning",
      issuer: "DataCamp",
      date: "Jan 20, 2026",
      category: "AI & Data",
      credentialId: "#45,349,816 • 2 HRS",
      verifyUrl: null,
      image: "certificates/datacamp-machine-learning.png",
      width: 1350,
      height: 779,
      skills: ["Supervised ML", "Unsupervised ML", "Model Evaluation"]
    },
    {
      id: "datacamp-intro-git",
      title: "Introduction to Git",
      issuer: "DataCamp",
      date: "Jan 20, 2026",
      category: "Python & Git",
      credentialId: "#45,675,182 • 2 HRS",
      verifyUrl: null,
      image: "certificates/datacamp-intro-git.png",
      width: 1350,
      height: 779,
      skills: ["Git Branching", "Merging", "Version History"]
    },
    {
      id: "datacamp-intro-python",
      title: "Introduction to Python",
      issuer: "DataCamp",
      date: "Dec 30, 2025",
      category: "Python & Git",
      credentialId: "#45,288,680 • 4 HRS",
      verifyUrl: null,
      image: "certificates/datacamp-intro-python.png",
      width: 1350,
      height: 779,
      skills: ["Python Basics", "Functions", "NumPy Arrays"]
    },
    {
      id: "udemy-figma",
      title: "Figma from Start to Finish: Design Like a Pro",
      issuer: "Udemy",
      date: "Feb 4, 2025",
      category: "Web & Design",
      credentialId: "UC-92c356ec-4477-4854-b853-276bf3676dff",
      verifyUrl: "https://ude.my/UC-92c356ec-4477-4854-b853-276bf3676dff",
      image: "certificates/udemy-figma.png",
      width: 2400,
      height: 1785,
      skills: ["UI/UX Design", "Prototyping", "Design Systems"]
    }
  ]
};

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const canHoverQuery = window.matchMedia("(hover: hover)");

const state = {
  projectCategory: "All",
  skillCategory: "all",
  certCategory: "All"
};

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function initTypewriter() {
  const el = document.getElementById("typewriter-text");
  if (!el) return;

  const roles = [
    "Software Engineering student at DIU",
    "President, DIU Robotics Club",
    "Full-stack web & Firebase systems builder",
    "Applied AI, RAG & n8n workflow developer"
  ];

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;
  let timerId = 0;

  function schedule(delay) {
    window.clearTimeout(timerId);
    if (reducedMotionQuery.matches || window.__portfolioMotionPaused) return;
    timerId = window.setTimeout(tick, delay);
  }

  function tick() {
    if (reducedMotionQuery.matches || window.__portfolioMotionPaused) return;
    const current = roles[roleIdx];
    charIdx += deleting ? -1 : 1;
    el.textContent = current.slice(0, charIdx);

    let delay = deleting ? 34 : 62;
    if (!deleting && charIdx === current.length) {
      delay = 2000;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 320;
    }
    schedule(delay);
  }

  window.addEventListener("portfolio:motionchange", (event) => {
    if (event.detail?.paused) {
      window.clearTimeout(timerId);
      el.textContent = roles[roleIdx];
      charIdx = roles[roleIdx].length;
      deleting = true;
    } else {
      schedule(900);
    }
  });

  schedule(1800);
}

// Dark-first theme toggle supporting <meta name="color-scheme" content="dark light">
function initThemeToggle() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById("theme-toggle");
  if (!meta || !toggleBtn) return;

  const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");

  const getStoredScheme = () => {
    try {
      const value = localStorage.getItem("color-scheme");
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  };

  const getSystemScheme = () => (mediaQuery.matches ? "light" : "dark");

  const applyStored = (stored) => {
    meta.content = stored ?? "dark light";
  };

  toggleBtn.addEventListener("click", () => {
    const systemScheme = getSystemScheme();
    const currentRendered = getStoredScheme() ?? systemScheme;
    const targetScheme = currentRendered === "dark" ? "light" : "dark";

    if (targetScheme === systemScheme) {
      try {
        localStorage.removeItem("color-scheme");
      } catch {}
      applyStored(null);
    } else {
      try {
        localStorage.setItem("color-scheme", targetScheme);
      } catch {}
      applyStored(targetScheme);
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      applyStored(getStoredScheme());
    }
  });
}

function initScrollspy() {
  const navLinks = document.querySelectorAll(".primary-nav-list a");
  if (!navLinks.length) return;

  if (CSS.supports("scroll-target-group: auto")) {
    const syncAriaCurrent = () => {
      const currentLink = document.querySelector(".primary-nav-list a:target-current");
      navLinks.forEach((link) => {
        link.setAttribute("aria-current", link === currentLink ? "true" : "false");
      });
    };
    syncAriaCurrent();
    document.addEventListener("scrollend", syncAriaCurrent);
    return;
  }

  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("target-current", active);
          link.setAttribute("aria-current", String(active));
        });
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function initNavigationDrawer() {
  const drawer = document.getElementById("nav-drawer");
  const openBtn = document.getElementById("drawer-open");
  const closeBtn = document.getElementById("drawer-close");
  if (!drawer || !openBtn || !closeBtn) return;

  const scroller = drawer.querySelector(".Drawer-scroller");
  const sheet = drawer.querySelector(".Drawer-sheet");
  if (!scroller || !sheet) return;

  let pendingTargetId = null;

  async function openDrawer() {
    drawer.showModal();
    if (!CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
    }
    scroller.scrollTo({ left: 0, behavior: "auto" });
  }

  function closeDrawer() {
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  }

  function onDrawerOpened() {
    openBtn.setAttribute("aria-expanded", "true");
  }

  function onDrawerClosed() {
    if (drawer.open) drawer.close();
    openBtn.setAttribute("aria-expanded", "false");

    if (pendingTargetId) {
      const targetEl = document.getElementById(pendingTargetId);
      pendingTargetId = null;
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
        targetEl.focus({ preventScroll: true });
      }
    }
  }

  if (!CSS.supports("animation-timeline: scroll()")) {
    scroller.addEventListener("scroll", () => {
      const width = sheet.offsetWidth || 1;
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
      drawer.style.setProperty("--drawer-backdrop", ratio.toFixed(3));
    });
  }

  const visibleThreshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 320));
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries.at(-1);
      if (!entry) return;
      if (entry.intersectionRatio < visibleThreshold && drawer.open) {
        onDrawerClosed();
      } else if (entry.intersectionRatio >= 0.98 && drawer.open) {
        onDrawerOpened();
      }
    },
    { root: drawer, threshold: [visibleThreshold, 0.98] }
  );
  observer.observe(sheet);

  openBtn.addEventListener("click", openDrawer);
  closeBtn.addEventListener("click", closeDrawer);

  drawer.addEventListener("click", (event) => {
    if (!sheet.contains(event.target)) closeDrawer();
  });

  drawer.addEventListener("cancel", (event) => {
    if (event.cancelable) {
      event.preventDefault();
      closeDrawer();
    }
  });

  sheet.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      pendingTargetId = link.getAttribute("href").slice(1);
      closeDrawer();
    });
  });
}

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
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
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeTopLayer(dialogEl) {
  if (!dialogEl.open) return;
  if (!supportsTopLayerExit()) {
    dialogEl.setAttribute("data-closing", "");
    const animations = dialogEl.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => window.setTimeout(resolve, 1200))
      ]);
    }
    if (!dialogEl.hasAttribute("data-closing")) return;
    dialogEl.removeAttribute("data-closing");
  }
  dialogEl.close();
}

function initModalController() {
  const modal = document.getElementById("detail-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener("click", () => closeTopLayer(modal));

  modal.addEventListener("cancel", (event) => {
    if (event.cancelable) {
      event.preventDefault();
      closeTopLayer(modal);
    }
  });

  modal.addEventListener("close", () => {
    modal.removeAttribute("data-closing");
    modal.returnValue = "";
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const isOutside = (event) => {
      const rect = modal.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };
    modal.addEventListener("pointerdown", (event) => {
      pressedOutside = isOutside(event);
    });
    modal.addEventListener("pointerup", (event) => {
      if (pressedOutside && isOutside(event)) {
        closeTopLayer(modal);
      }
      pressedOutside = false;
    });
  }
}

function initCardSpatialHover() {
  document.addEventListener(
    "pointermove",
    (event) => {
      if (!canHoverQuery.matches || reducedMotionQuery.matches || window.__portfolioMotionPaused) return;
      const card = event.target.closest(".interactive-card");
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const nx = x / Math.max(rect.width, 1) - 0.5;
      const ny = y / Math.max(rect.height, 1) - 0.5;

      card.style.setProperty("--mx", `${x.toFixed(0)}px`);
      card.style.setProperty("--my", `${y.toFixed(0)}px`);
      card.style.setProperty("--rx", `${(-ny * 3.8).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(nx * 3.8).toFixed(2)}deg`);
    },
    { passive: true }
  );

  document.addEventListener(
    "pointerout",
    (event) => {
      const card = event.target.closest?.(".interactive-card");
      if (!card || card.contains(event.relatedTarget)) return;
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    },
    { passive: true }
  );
}

function renderProjects() {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  const list =
    state.projectCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === state.projectCategory);

  container.innerHTML = list
    .map(
      (project, idx) => `
      <article class="surface-card interactive-card project-card">
        <div class="project-card-top">
          <span>0${idx + 1} / ${escapeHtml(project.category)}</span>
          <span>${escapeHtml(project.metrics)}</span>
        </div>

        <h3 class="project-title">${project.title}</h3>
        <p class="project-tagline">${escapeHtml(project.tagline)}</p>
        <p class="project-summary">${escapeHtml(project.summary)}</p>

        <ul class="tag-list" role="list" aria-label="Technologies used">
          ${project.badges.map((b) => `<li class="tag-chip">${escapeHtml(b)}</li>`).join("")}
        </ul>

        <div class="project-card-footer">
          <button type="button" class="card-action-link" data-open-project="${escapeHtml(project.id)}">
            <span>${project.hasWorkflowInspector ? "Inspect 4 Workflows" : "Case Study"}</span>
            <span aria-hidden="true">→</span>
          </button>
          <a href="${escapeHtml(project.github)}" target="_blank" rel="noreferrer" class="icon-btn" aria-label="View ${escapeHtml(project.title.replace(/<[^>]+>/g, ""))} on GitHub">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
              <path d="M9 18c-4.51 2-5-2-7-2"/>
            </svg>
          </a>
        </div>
      </article>
    `
    )
    .join("");
}

async function loadWorkflowPreview(workflowId) {
  const wf = portfolioData.workflows.find((item) => item.id === workflowId);
  const summaryEl = document.getElementById("wf-summary");
  const nodesEl = document.getElementById("wf-nodes");
  const codeEl = document.getElementById("wf-json-code");
  const downloadEl = document.getElementById("wf-download-link");
  if (!wf || !summaryEl || !nodesEl || !codeEl || !downloadEl) return;

  summaryEl.textContent = wf.summary;
  nodesEl.innerHTML = wf.nodes.map((node) => `<li class="tag-chip">${escapeHtml(node)}</li>`).join("");
  downloadEl.href = wf.file;
  downloadEl.setAttribute("download", wf.file.split("/").pop());
  codeEl.textContent = "Loading sanitized n8n workflow JSON...";

  try {
    const response = await fetch(wf.file);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const parsed = await response.json();
    codeEl.textContent = JSON.stringify(parsed, null, 2);
  } catch {
    codeEl.textContent = JSON.stringify(
      {
        name: wf.title,
        file: wf.file,
        pipelineNodes: wf.nodes,
        note: "Open via http://localhost:8000 to fetch the full bundled JSON file."
      },
      null,
      2
    );
  }
}

function openProjectModal(projectId) {
  const project = portfolioData.projects.find((item) => item.id === projectId);
  const modal = document.getElementById("detail-modal");
  const eyebrow = document.getElementById("modal-eyebrow");
  const title = document.getElementById("modal-title");
  const body = document.getElementById("modal-body");
  if (!project || !modal || !eyebrow || !title || !body) return;

  eyebrow.textContent = `${project.category} • ${project.metrics}`;
  title.innerHTML = project.title;

  const workflowInspectorHtml = project.hasWorkflowInspector
    ? `
      <section>
        <h2 class="modal-section-label">Bundled n8n Workflow Pipelines (Sanitized)</h2>
        <div class="workflow-switcher" role="group" aria-label="Select n8n workflow">
          ${portfolioData.workflows
            .map(
              (wf, idx) => `
              <button type="button" class="filter-chip" data-wf-id="${escapeHtml(wf.id)}" aria-pressed="${idx === 0 ? "true" : "false"}">
                ${escapeHtml(wf.title)}
              </button>
            `
            )
            .join("")}
        </div>
        <p id="wf-summary" class="project-summary"></p>
        <ul id="wf-nodes" class="tag-list" role="list" aria-label="Workflow nodes"></ul>
        <figure class="code-figure" style="margin-top: 0.9rem;">
          <figcaption id="wf-code-caption" class="modal-section-label">Sanitized n8n JSON Definition</figcaption>
          <pre class="code-block-pre" role="region" aria-labelledby="wf-code-caption" tabindex="0"><code id="wf-json-code">Loading...</code></pre>
        </figure>
      </section>
    `
    : "";

  body.innerHTML = `
    <p>${escapeHtml(project.summary)}</p>

    <div>
      <h2 class="modal-section-label">System Flow</h2>
      <p class="modal-arch-box">${escapeHtml(project.architecture)}</p>
    </div>

    <div>
      <h2 class="modal-section-label">Engineering Highlights</h2>
      <ul class="modal-highlights" role="list">
        ${project.highlights.map((item) => `<li><span>${escapeHtml(item)}</span></li>`).join("")}
      </ul>
    </div>

    ${workflowInspectorHtml}

    <div>
      <h2 class="modal-section-label">Technologies</h2>
      <ul class="tag-list" role="list">
        ${project.badges.map((badge) => `<li class="tag-chip">${escapeHtml(badge)}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-footer">
      <div style="display: flex; flex-wrap: wrap; gap: 0.6rem;">
        <a href="${escapeHtml(project.github)}" target="_blank" rel="noreferrer" class="btn btn-primary">GitHub Profile</a>
        ${project.hasWorkflowInspector ? `<a id="wf-download-link" href="${escapeHtml(portfolioData.workflows[0].file)}" download class="btn btn-secondary">Download JSON</a>` : ""}
      </div>
      <button type="button" class="btn btn-ghost" data-close-modal>Close</button>
    </div>
  `;

  modal.showModal();

  if (project.hasWorkflowInspector) {
    loadWorkflowPreview(portfolioData.workflows[0].id);
  }
}

function renderSkills() {
  const container = document.getElementById("skills-display-grid");
  if (!container) return;

  const groups =
    state.skillCategory === "all"
      ? portfolioData.skills
      : portfolioData.skills.filter((g) => g.id === state.skillCategory);

  container.innerHTML = groups
    .map(
      (group) => `
      <article class="skill-domain">
        <div class="skill-domain-head">
          <h3>${escapeHtml(group.title)}</h3>
          <span class="skill-domain-badge">${escapeHtml(group.badge)}</span>
        </div>
        <ul role="list">
          ${group.items
            .map(
              (skill) => `
              <li class="skill-row">
                <div class="skill-row-head">
                  <span class="skill-name">${escapeHtml(skill.name)}</span>
                  <span class="skill-level">${escapeHtml(skill.level)}</span>
                </div>
                <p class="skill-desc">${escapeHtml(skill.desc)}</p>
              </li>
            `
            )
            .join("")}
        </ul>
      </article>
    `
    )
    .join("");
}

function renderCertificates() {
  const container = document.getElementById("certificates-grid");
  if (!container) return;

  const list =
    state.certCategory === "All"
      ? portfolioData.certificates
      : portfolioData.certificates.filter((cert) => cert.category === state.certCategory);

  container.innerHTML = list
    .map(
      (cert) => `
      <article class="surface-card interactive-card cert-card">
        <button type="button" class="cert-thumb-btn" data-open-cert="${escapeHtml(cert.id)}" aria-label="Inspect ${escapeHtml(cert.title)} certificate">
          <img
            src="${escapeHtml(cert.image)}"
            alt="${escapeHtml(cert.title)} certificate issued by ${escapeHtml(cert.issuer)}"
            width="${cert.width}"
            height="${cert.height}"
            loading="lazy"
          >
        </button>

        <div class="cert-body">
          <div class="cert-meta-row">
            <span>${escapeHtml(cert.category)}</span>
            <span>${escapeHtml(cert.date)}</span>
          </div>

          <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
          <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>

          <div class="cert-footer">
            <button type="button" class="card-action-link" data-open-cert="${escapeHtml(cert.id)}">Inspect</button>
            ${
              cert.verifyUrl
                ? `<a href="${escapeHtml(cert.verifyUrl)}" target="_blank" rel="noreferrer" class="card-action-link">Verify ↗</a>`
                : `<span class="skill-level">${escapeHtml(cert.credentialId.split("•")[0].trim())}</span>`
            }
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function openCertificateModal(certId) {
  const cert = portfolioData.certificates.find((item) => item.id === certId);
  const modal = document.getElementById("detail-modal");
  const eyebrow = document.getElementById("modal-eyebrow");
  const title = document.getElementById("modal-title");
  const body = document.getElementById("modal-body");
  if (!cert || !modal || !eyebrow || !title || !body) return;

  eyebrow.textContent = `${cert.issuer} • ${cert.date}`;
  title.textContent = cert.title;

  body.innerHTML = `
    <figure class="modal-cert-image-wrap">
      <img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.title)} certificate" width="${cert.width}" height="${cert.height}">
    </figure>

    <div class="cert-meta-row">
      <span class="badge">${escapeHtml(cert.category)}</span>
      <span class="badge">${escapeHtml(cert.credentialId)}</span>
    </div>

    <ul class="tag-list" role="list">
      ${cert.skills.map((skill) => `<li class="tag-chip">${escapeHtml(skill)}</li>`).join("")}
    </ul>

    <div class="modal-footer">
      ${
        cert.verifyUrl
          ? `<a href="${escapeHtml(cert.verifyUrl)}" target="_blank" rel="noreferrer" class="btn btn-primary">Verify Credential ↗</a>`
          : `<span class="badge">Official Certificate</span>`
      }
      <button type="button" class="btn btn-ghost" data-close-modal>Close</button>
    </div>
  `;

  modal.showModal();
}

function bindFilterGroup(groupId, onSelect) {
  const group = document.getElementById(groupId);
  if (!group) return;

  group.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;

    group.querySelectorAll("button[data-category]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn === button));
    });
    onSelect(button.dataset.category);
  });
}

function initInteractions() {
  const modal = document.getElementById("detail-modal");

  bindFilterGroup("project-filters", (category) => {
    state.projectCategory = category || "All";
    renderProjects();
  });

  bindFilterGroup("skill-filters", (category) => {
    state.skillCategory = category || "all";
    renderSkills();
  });

  bindFilterGroup("certificate-filters", (category) => {
    state.certCategory = category || "All";
    renderCertificates();
  });

  document.addEventListener("click", (event) => {
    const projectBtn = event.target.closest("[data-open-project]");
    if (projectBtn) {
      openProjectModal(projectBtn.dataset.openProject);
      return;
    }

    const certBtn = event.target.closest("[data-open-cert]");
    if (certBtn) {
      openCertificateModal(certBtn.dataset.openCert);
      return;
    }

    const wfBtn = event.target.closest("[data-wf-id]");
    if (wfBtn) {
      const switcher = wfBtn.closest(".workflow-switcher");
      switcher?.querySelectorAll("[data-wf-id]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn === wfBtn));
      });
      loadWorkflowPreview(wfBtn.dataset.wfId);
      return;
    }

    if (event.target.closest("[data-close-modal]") && modal) {
      closeTopLayer(modal);
    }
  });
}

function initUtilities() {
  const copyBtn = document.getElementById("copy-email-btn");
  const copyText = document.getElementById("copy-feedback-text");
  const liveRegion = document.getElementById("copy-status-live");

  if (copyBtn && copyText) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("sameulhasanbd@gmail.com");
        copyText.textContent = "Copied";
        if (liveRegion) liveRegion.textContent = "Email address copied to clipboard.";
        window.setTimeout(() => {
          copyText.textContent = "Copy Email";
          if (liveRegion) liveRegion.textContent = "";
        }, 2000);
      } catch {
        copyText.textContent = "sameulhasanbd@gmail.com";
      }
    });
  }

  const topBtn = document.getElementById("back-to-top-btn");
  if (topBtn) {
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initTypewriter();
  initScrollspy();
  initNavigationDrawer();
  initModalController();
  initCardSpatialHover();
  renderProjects();
  renderSkills();
  renderCertificates();
  initInteractions();
  initUtilities();
});
