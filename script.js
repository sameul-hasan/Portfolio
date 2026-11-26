// Md. Sameul Hasan - Result-Driven Compact Portfolio Controller

const portfolioData = {
  experience: [
    {
      id: "diurc-president",
      period: "CURRENT",
      title: "President",
      org: "DIU Robotics Club (DIURC)",
      result: "Club Leadership",
      summary: "Directing technical workshops, hardware & AI project tracks, inter-university competition prep, and engineering volunteer teams at Daffodil International University."
    },
    {
      id: "icadhi-chair",
      period: "2026",
      title: "Registration Chair & Systems Builder",
      org: "IEEE ICADHI 2026 Congress",
      result: "298 Users · 7d",
      summary: "Built and deployed a Firebase Auth + Cloud Firestore QR check-in operations platform in one week, managing 298 congress registrations, kits, meals, and entry queues."
    },
    {
      id: "nasa-space-apps",
      period: "TEAM PHOENIX",
      title: "Hackathon Builder",
      org: "NASA Space Apps Challenge — Barishal",
      result: "GLOBE Challenge",
      summary: "Designed and prototyped an interactive environmental science protocol game under rapid 48-hour hackathon constraints."
    },
    {
      id: "diu-swe",
      period: "B.SC. SWE",
      title: "Software Engineering Student",
      org: "Daffodil International University (FSIT)",
      result: "CGPA 3.66 / 4.00",
      summary: "Focused on software architecture, relational SQL databases, algorithms, applied machine learning, and cloud security foundations."
    }
  ],

  projects: [
    {
      id: "icadhi-dashboard",
      title: "ICADHI 2026 Operations Dashboard",
      tagline: "Registration, QR check-in, and live congress coordination",
      category: "Web & Full-Stack",
      resultBadge: "298 users · 7d build",
      badges: ["Firebase Auth", "Cloud Firestore", "JavaScript", "QR Engine", "FCM"],
      summary: "Shipped a full-stack operations platform in 7 days to replace manual spreadsheets with instant QR badge check-in and real-time kit/meal tracking for IEEE ICADHI 2026.",
      architecture: "Registration Intake → QR Email Dispatch → Mobile Scanner → Firestore Sync → Live Ops Dashboard",
      highlights: [
        "Delivered end-to-end inside a strict 7-day pre-conference deadline.",
        "Coordinated 298 congress registrations with zero manual lookup bottlenecks.",
        "Synchronized live attendance, meal, and kit counts across on-site volunteers."
      ],
      github: "https://github.com/sameul-hasan"
    },
    {
      id: "slm-canvas",
      title: "SLM Canvas",
      tagline: "Offline React & Tailwind playground powered by quantized SLMs",
      category: "AI & SLMs",
      resultBadge: "100% offline · $0 API",
      badges: ["Qwen 2.5 Coder", "Local Inference", "React", "Tailwind CSS", "Monaco Editor"],
      summary: "Local-first playground running quantized Qwen 2.5 Coder models on-device to generate, syntax-validate, and live-preview React + Tailwind components without cloud APIs.",
      architecture: "Prompt Input → Local Quantized SLM → JSX Syntax Validator → Monaco Editor + Live Preview",
      highlights: [
        "Runs fully offline for low-connectivity workflows and $0 inference cost.",
        "Pre-render JSX syntax validation catches broken generated code early.",
        "Integrates Monaco Editor with instant preview and clean component file export."
      ],
      github: "https://github.com/sameul-hasan"
    },
    {
      id: "skinx",
      title: "SkinX Triage Prototype",
      tagline: "Bias-aware dermatology pre-screening for South Asian skin tones",
      category: "AI & HealthTech",
      resultBadge: "23 conditions · CV",
      badges: ["PyTorch", "MedSAM", "U-Net", "EfficientNet-B5", "DAAN"],
      summary: "Hackathon computer-vision pipeline pairing MedSAM/U-Net lesion segmentation with DAAN domain adaptation to reduce diagnostic bias across 23 skin conditions.",
      architecture: "Image Cleanup → Segmentation (MedSAM / U-Net) → EfficientNet-B5 + DAAN → Triage Output",
      highlights: [
        "Targeted dataset bias on darker South Asian Fitzpatrick skin tones.",
        "Benchmarked MedSAM + U-Net segmentation paired with domain-adapted classification.",
        "Designed around lightweight PWA and Telegram delivery for low-bandwidth access."
      ],
      github: "https://github.com/sameul-hasan"
    }
  ],

  skills: [
    { id: "qslm", domain: "ai", name: "Quantized SLMs", level: "Local Inference", desc: "On-device Qwen 2.5 Coder prompting, constraints, and JSX validation." },
    { id: "cv", domain: "ai", name: "PyTorch & Vision", level: "23-Class CV", desc: "MedSAM, U-Net, EfficientNet-B5, and DAAN domain adaptation experiments." },
    { id: "ml", domain: "ai", name: "ML Foundations", level: "2 Certs", desc: "Supervised/unsupervised pipelines, classification, and model evaluation." },
    { id: "dataeng", domain: "ai", name: "Data Engineering", level: "DataCamp", desc: "ETL pipelines, warehousing concepts, and structured dataset preparation." },

    { id: "webcore", domain: "fullstack", name: "HTML5, CSS3 & JS", level: "CodeSignal", desc: "Semantic UI, CSS layers, native <dialog>, Three.js GLSL shaders." },
    { id: "firebase", domain: "fullstack", name: "Firebase Suite", level: "298 Users", desc: "Firebase Auth, Cloud Firestore real-time sync, and FCM workflows." },
    { id: "laravel", domain: "fullstack", name: "PHP & Laravel", level: "CodeSignal", desc: "MVC controllers, routing, Blade templates, and relational CRUD." },
    { id: "figma", domain: "fullstack", name: "Figma UI/UX", level: "Udemy", desc: "Design systems, wireframing, component architecture, and handoff." },

    { id: "python", domain: "languages", name: "Python", level: "2 Certs", desc: "PyTorch, NumPy, Pandas, Matplotlib, and FastAPI scripting." },
    { id: "sql", domain: "languages", name: "Relational SQL", level: "3 Certs", desc: "Multi-table joins, subqueries, set operations, and aggregations." },
    { id: "js", domain: "languages", name: "JavaScript (ES6+)", level: "Primary", desc: "Async browser flows, WebGL shader integration, and modular DOM UI." },
    { id: "ccpp", domain: "languages", name: "C / C++ & Java", level: "Academic", desc: "Memory management, algorithms, and object-oriented software design." },

    { id: "aws", domain: "cloud", name: "AWS Cloud Security", level: "AWS Academy", desc: "20-hour AWS Academy Graduate covering IAM, compliance, and security." },
    { id: "git", domain: "cloud", name: "Git & GitHub", level: "DataCamp", desc: "Branching, merging, pull requests, and GitHub Pages deployment." },
    { id: "docker", domain: "cloud", name: "Docker & Containers", level: "Proficient", desc: "Reproducible local environments for backend and web services." },
    { id: "ops", domain: "cloud", name: "Team Operations", level: "DIURC Pres.", desc: "Coordinating engineering club tracks, workshops, and live events." }
  ],

  certificates: [
    {
      id: "aws-cloud-security",
      title: "AWS Academy Graduate — Cloud Security Foundations",
      issuer: "AWS Academy",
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
  expandedExpId: "diurc-president",
  expandedProjectId: "icadhi-dashboard",
  projectCategory: "All",
  skillCategory: "ai",
  certCategory: "All",
  certGridExpanded: false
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
    "Local SLM & computer vision developer"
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

// Auto-hiding header fallback when container scroll-state is unsupported (content-first-noise-reduction)
function initAutoHideHeaderFallback() {
  if (CSS.supports("container-type", "scroll-state")) return;
  const bar = document.getElementById("navbar");
  if (!bar) return;

  let lastY = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const y = Math.max(0, Math.min(window.scrollY, maxY));
      if (y === lastY) return;
      bar.classList.toggle("is-hidden", y > lastY && y > bar.offsetHeight);
      lastY = y;
    },
    { passive: true }
  );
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

function initScrollReveal() {
  const targets = document.querySelectorAll("[data-scroll-reveal]");
  if (!targets.length) return;

  if (reducedMotionQuery.matches) {
    targets.forEach((el) => el.classList.add("is-inview"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-inview");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -60px 0px", threshold: 0.05 }
  );

  targets.forEach((el) => observer.observe(el));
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
  if (!dialogEl?.open) return;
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

function bindModalLightDismiss(modal, closeBtn) {
  if (!modal) return;
  closeBtn?.addEventListener("click", () => closeTopLayer(modal));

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

function initModalControllers() {
  bindModalLightDismiss(
    document.getElementById("detail-modal"),
    document.getElementById("modal-close-btn")
  );
  bindModalLightDismiss(
    document.getElementById("cmd-modal"),
    document.getElementById("cmd-close-btn")
  );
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
      card.style.setProperty("--rx", `${(-ny * 3.5).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(nx * 3.5).toFixed(2)}deg`);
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

// Render Compact Expandable Experience Rows
function renderExperience() {
  const container = document.getElementById("experience-accordion");
  if (!container) return;

  container.innerHTML = portfolioData.experience
    .map((item) => {
      const expanded = state.expandedExpId === item.id;
      return `
        <article class="accordion-item" data-expanded="${expanded}" data-exp-item="${escapeHtml(item.id)}">
          <button
            type="button"
            class="accordion-trigger"
            aria-expanded="${expanded}"
            aria-controls="exp-panel-${escapeHtml(item.id)}"
            data-toggle-exp="${escapeHtml(item.id)}"
          >
            <div class="acc-left">
              <span class="acc-index">${escapeHtml(item.period)}</span>
              <span class="acc-title">${escapeHtml(item.title)}</span>
              <span class="acc-sub">${escapeHtml(item.org)}</span>
            </div>
            <div class="acc-right">
              <span class="result-pill">${escapeHtml(item.result)}</span>
              <span class="acc-plus" aria-hidden="true">+</span>
            </div>
          </button>

          <div id="exp-panel-${escapeHtml(item.id)}" class="accordion-panel" ${expanded ? "" : "inert"}>
            <div class="accordion-panel-inner">
              <p class="acc-desc">${escapeHtml(item.summary)}</p>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// Render Compact Accordion Projects (3 Projects)
function renderProjects() {
  const container = document.getElementById("projects-accordion");
  if (!container) return;

  const list =
    state.projectCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === state.projectCategory);

  if (list.length && !list.some((p) => p.id === state.expandedProjectId)) {
    state.expandedProjectId = list[0].id;
  }

  container.innerHTML = list
    .map((project, idx) => {
      const expanded = state.expandedProjectId === project.id;
      return `
        <article class="accordion-item" data-expanded="${expanded}" data-project-item="${escapeHtml(project.id)}">
          <button
            type="button"
            class="accordion-trigger"
            aria-expanded="${expanded}"
            aria-controls="proj-panel-${escapeHtml(project.id)}"
            data-toggle-project="${escapeHtml(project.id)}"
          >
            <div class="acc-left">
              <span class="acc-index">0${idx + 1}</span>
              <span class="acc-title">${escapeHtml(project.title)}</span>
              <span class="acc-sub">${escapeHtml(project.category)}</span>
            </div>
            <div class="acc-right">
              <span class="result-pill">${escapeHtml(project.resultBadge)}</span>
              <span class="acc-plus" aria-hidden="true">+</span>
            </div>
          </button>

          <div id="proj-panel-${escapeHtml(project.id)}" class="accordion-panel" ${expanded ? "" : "inert"}>
            <div class="accordion-panel-inner">
              <div class="project-expand-grid">
                <div style="display: grid; gap: 0.7rem;">
                  <p class="acc-desc">${escapeHtml(project.summary)}</p>
                  <p class="acc-flow">${escapeHtml(project.architecture)}</p>
                  <ul class="tag-list" role="list">
                    ${project.badges.map((b) => `<li class="tag-chip">${escapeHtml(b)}</li>`).join("")}
                  </ul>
                </div>

                <div style="display: grid; gap: 0.85rem;">
                  <ul class="acc-outcomes" role="list">
                    ${project.highlights.map((h) => `<li><span>${escapeHtml(h)}</span></li>`).join("")}
                  </ul>
                  <div class="acc-actions">
                    <button type="button" class="card-action-link" data-open-project="${escapeHtml(project.id)}">Full Case Study →</button>
                    <a href="${escapeHtml(project.github)}" target="_blank" rel="noreferrer" class="card-action-link">GitHub ↗</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function syncAccordionDOM(containerSelector, itemAttr, activeId) {
  const items = document.querySelectorAll(`${containerSelector} [${itemAttr}]`);
  items.forEach((item) => {
    const id = item.getAttribute(itemAttr);
    const isExpanded = id === activeId;
    item.setAttribute("data-expanded", String(isExpanded));
    const trigger = item.querySelector(".accordion-trigger");
    const panel = item.querySelector(".accordion-panel");
    if (trigger) trigger.setAttribute("aria-expanded", String(isExpanded));
    if (panel) panel.inert = !isExpanded;
  });
}

function openProjectModal(projectId) {
  const project = portfolioData.projects.find((item) => item.id === projectId);
  const modal = document.getElementById("detail-modal");
  const eyebrow = document.getElementById("modal-eyebrow");
  const title = document.getElementById("modal-title");
  const body = document.getElementById("modal-body");
  if (!project || !modal || !eyebrow || !title || !body) return;

  eyebrow.textContent = `${project.category} • ${project.resultBadge}`;
  title.textContent = project.title;

  body.innerHTML = `
    <p>${escapeHtml(project.summary)}</p>

    <div>
      <h2 class="modal-section-label">System Flow</h2>
      <p class="acc-flow">${escapeHtml(project.architecture)}</p>
    </div>

    <div>
      <h2 class="modal-section-label">Verified Outcomes</h2>
      <ul class="acc-outcomes" role="list">
        ${project.highlights.map((item) => `<li><span>${escapeHtml(item)}</span></li>`).join("")}
      </ul>
    </div>

    <div>
      <h2 class="modal-section-label">Stack</h2>
      <ul class="tag-list" role="list">
        ${project.badges.map((badge) => `<li class="tag-chip">${escapeHtml(badge)}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-footer">
      <a href="${escapeHtml(project.github)}" target="_blank" rel="noreferrer" class="btn btn-primary">GitHub Profile ↗</a>
      <button type="button" class="btn btn-ghost" data-close-modal>Close</button>
    </div>
  `;

  modal.showModal();
}

// Render Compact Skill Pills
function renderSkills() {
  const container = document.getElementById("skills-display-grid");
  if (!container) return;

  const list =
    state.skillCategory === "all"
      ? portfolioData.skills
      : portfolioData.skills.filter((s) => s.domain === state.skillCategory);

  container.innerHTML = list
    .map(
      (skill) => `
      <article class="skill-pill-card interactive-card">
        <div class="skill-pill-top">
          <span class="skill-name">${escapeHtml(skill.name)}</span>
          <span class="skill-level">${escapeHtml(skill.level)}</span>
        </div>
        <p class="skill-desc">${escapeHtml(skill.desc)}</p>
      </article>
    `
    )
    .join("");
}

// Render Compact Horizontal Credential Shelf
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
                : `<span class="cert-meta-row">${escapeHtml(cert.credentialId.split("•")[0].trim())}</span>`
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

// Command Palette (⌘K / Ctrl+K)
function initCommandPalette() {
  const cmdModal = document.getElementById("cmd-modal");
  const openBtn = document.getElementById("cmd-open-btn");
  const searchInput = document.getElementById("cmd-search-input");
  const resultsEl = document.getElementById("cmd-results");
  if (!cmdModal || !openBtn || !searchInput || !resultsEl) return;

  const commands = [
    { label: "Profile & Track Record", type: "Section", run: () => document.getElementById("about")?.scrollIntoView() },
    { label: "Selected Work (3 Projects)", type: "Section", run: () => document.getElementById("projects")?.scrollIntoView() },
    { label: "Technical Stack", type: "Section", run: () => document.getElementById("skills")?.scrollIntoView() },
    { label: "Verified Certifications (13)", type: "Section", run: () => document.getElementById("certificates")?.scrollIntoView() },
    { label: "Contact Sameul", type: "Section", run: () => document.getElementById("contact")?.scrollIntoView() },
    { label: "Toggle Dark / Light Theme", type: "Action", run: () => document.getElementById("theme-toggle")?.click() },
    { label: "Copy Email (sameulhasanbd@gmail.com)", type: "Action", run: () => document.getElementById("copy-email-btn")?.click() },
    ...portfolioData.projects.map((p) => ({
      label: `${p.title} — ${p.resultBadge}`,
      type: "Project",
      run: () => openProjectModal(p.id)
    })),
    ...portfolioData.certificates.map((c) => ({
      label: `${c.title} (${c.issuer})`,
      type: "Credential",
      run: () => openCertificateModal(c.id)
    }))
  ];

  function renderCommands(query = "") {
    const q = query.trim().toLowerCase();
    const filtered = q ? commands.filter((c) => c.label.toLowerCase().includes(q) || c.type.toLowerCase().includes(q)) : commands;

    resultsEl.innerHTML = filtered.length
      ? filtered
          .map(
            (cmd, idx) => `
          <button type="button" class="cmd-item" data-cmd-idx="${commands.indexOf(cmd)}" role="listitem">
            <span>${escapeHtml(cmd.label)}</span>
            <span class="cmd-item-type">${escapeHtml(cmd.type)}</span>
          </button>
        `
          )
          .join("")
      : `<p class="acc-desc" style="padding: 0.75rem;">No matching sections, projects, or credentials.</p>`;
  }

  function openPalette() {
    searchInput.value = "";
    renderCommands("");
    cmdModal.showModal();
    searchInput.focus();
  }

  openBtn.addEventListener("click", openPalette);

  window.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (cmdModal.open) closeTopLayer(cmdModal);
      else openPalette();
    }
  });

  searchInput.addEventListener("input", () => renderCommands(searchInput.value));

  resultsEl.addEventListener("click", async (event) => {
    const btn = event.target.closest("[data-cmd-idx]");
    if (!btn) return;
    const cmd = commands[Number(btn.dataset.cmdIdx)];
    await closeTopLayer(cmdModal);
    cmd?.run();
  });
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
  const shelf = document.getElementById("certificates-grid");
  const prevBtn = document.getElementById("cert-prev-btn");
  const nextBtn = document.getElementById("cert-next-btn");
  const expandToggle = document.getElementById("cert-layout-toggle");

  bindFilterGroup("project-filters", (category) => {
    state.projectCategory = category || "All";
    renderProjects();
  });

  bindFilterGroup("skill-filters", (category) => {
    state.skillCategory = category || "ai";
    renderSkills();
  });

  bindFilterGroup("certificate-filters", (category) => {
    state.certCategory = category || "All";
    renderCertificates();
    if (shelf) shelf.scrollLeft = 0;
  });

  prevBtn?.addEventListener("click", () => {
    shelf?.scrollBy({ left: -320, behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
  });

  nextBtn?.addEventListener("click", () => {
    shelf?.scrollBy({ left: 320, behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
  });

  expandToggle?.addEventListener("click", () => {
    state.certGridExpanded = !state.certGridExpanded;
    shelf?.classList.toggle("is-grid-expanded", state.certGridExpanded);
    expandToggle.setAttribute("aria-expanded", String(state.certGridExpanded));
    expandToggle.textContent = state.certGridExpanded ? "Collapse Shelf" : "Expand All";
  });

  document.addEventListener("click", (event) => {
    const expBtn = event.target.closest("[data-toggle-exp]");
    if (expBtn) {
      const id = expBtn.dataset.toggleExp;
      state.expandedExpId = state.expandedExpId === id ? null : id;
      syncAccordionDOM("#experience-accordion", "data-exp-item", state.expandedExpId);
      return;
    }

    const projToggle = event.target.closest("[data-toggle-project]");
    if (projToggle) {
      const id = projToggle.dataset.toggleProject;
      state.expandedProjectId = state.expandedProjectId === id ? null : id;
      syncAccordionDOM("#projects-accordion", "data-project-item", state.expandedProjectId);
      return;
    }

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
  initAutoHideHeaderFallback();
  initTypewriter();
  initScrollspy();
  initScrollReveal();
  initNavigationDrawer();
  initModalControllers();
  initCardSpatialHover();
  renderExperience();
  renderProjects();
  renderSkills();
  renderCertificates();
  initCommandPalette();
  initInteractions();
  initUtilities();
});
