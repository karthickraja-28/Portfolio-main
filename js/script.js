/* ==========================================================================
   KARTHICK RAJA M — Radial Glass-Bubble Portfolio Interactions & Content
   ========================================================================== */

const PROFILE_PHOTO_URL = "./assets/image/KARTHICK2.png";

// EmailJS Configuration
const EMAILJS_SERVICE_ID = "service_2oox17k";
const EMAILJS_TEMPLATE_ID = "template_kgpr84b";
const EMAILJS_PUBLIC_KEY = "mDtYzs73A1RZbsiI5";

(() => {
  "use strict";

  const EMAIL_ADDRESS = "karthickrajam05@gmail.com";
  const PHONE_NUMBER = "+91 7010112487";
  const LOCATION = "216, Sathirapatti Road, Aranmanaipudu, Theni, Tamil Nadu";
  const GITHUB_URL = "https://github.com/karthickraja-28";
  const LINKEDIN_URL = "https://linkedin.com";
  const INSTAGRAM_URL = "https://instagram.com";
  const RESUME_PDF_URL = "./assets/image/KARTHICK RAJA M.pdf";
  const THEME_STORAGE_KEY = "portfolio-theme";

  const PROXIMITY_RADIUS = 150;
  const MAX_LEAN_PX = 16;

  if (typeof emailjs !== "undefined") {
    emailjs.init({
      publicKey: EMAILJS_PUBLIC_KEY
    });
  }

  /* ------------------------------------------------------------------------
     Portfolio Content Data
     ------------------------------------------------------------------------ */
  const ABOUT_DATA = {
    introBefore: "Hello! I'm ",
    introName: "KARTHICK RAJA M",
    introAfter:
      ", a student interested in web development and modern technologies. I enjoy learning new programming concepts and building useful websites.",
    paragraphTwo:
      "My goal is to improve my technical skills and create innovative projects that solve real-world problems.",
    details: [
      { label: "Name", value: "KARTHICK RAJA M" },
      { label: "Role", value: "Student / Web Developer" },
      { label: "Interest", value: "Coding & Technology" },
      { label: "Location", value: "Tamil Nadu, India" }
    ]
  };

  const SKILLS = [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 75 },
    { name: "Bootstrap", level: 80 },
    { name: "Python", level: 70 },
    { name: "Java", level: 65 }
  ];

  const PROJECTS = [
    {
      id: "digital-library",
      shortTitle: "Library",
      title: "Digital Library",
      description:
        "A digital library website with login, registration, dashboard and book management.",
      image: "assets/image/book.jpg",
      imageAlt: "Digital Library and Books",
      chips: ["HTML", "CSS", "JavaScript"],
      linkLabel: "",
      linkUrl: "",
      icon: "book"
    },
    {
      id: "moving-ball",
      shortTitle: "Moving Ball",
      title: "Moving Ball",
      description:
        "A simple JavaScript project where a ball moves dynamically across the screen using animation.",
      image: "assets/image/Moving Ball.png",
      imageAlt: "Moving Ball JavaScript Project",
      chips: ["HTML", "CSS", "JavaScript"],
      linkLabel: "Open live demo ↗",
      linkUrl: "https://karthickraja-28.github.io/Stimulation-_of_-Ball_-Movement/",
      icon: "ball"
    },
    {
      id: "random-ball",
      shortTitle: "Random Ball",
      title: "Random Ball Movement",
      description:
        "A JavaScript animation project where a ball moves randomly in different directions on the screen.",
      image: "assets/image/Random Ball Movement.png",
      imageAlt: "Random Ball Movement JavaScript Project",
      chips: ["HTML", "CSS", "JavaScript"],
      linkLabel: "Open live demo ↗",
      linkUrl: "https://karthickraja-28.github.io/Random_Ball_Movement/",
      icon: "target"
    },
    {
      id: "eyes-ball",
      shortTitle: "Eyes Ball",
      title: "Eyes Ball",
      description:
        "A JavaScript animation project where the eyes follow the movement of the mouse pointer on the screen.",
      image: "assets/image/Eyes Ball.png",
      imageAlt: "Eyes Ball JavaScript Project",
      chips: ["HTML", "CSS", "JavaScript"],
      linkLabel: "Open live demo ↗",
      linkUrl: "https://karthickraja-28.github.io/EYES-BALL/",
      icon: "eye"
    },
    {
      id: "pac-man",
      shortTitle: "Pac-Man",
      title: "Pac-Man",
      description:
        "A JavaScript animation project inspired by Pac-Man, where the character moves around the screen.",
      image: "assets/image/PAC_-MAN.png",
      imageAlt: "Pac-Man JavaScript Project",
      chips: ["HTML", "CSS", "JavaScript"],
      linkLabel: "Open live demo ↗",
      linkUrl: "https://karthickraja-28.github.io/PAC_-MAN/",
      icon: "game"
    }
  ];

  const RESUME_SUMMARY =
    "Web development student skilled in HTML, CSS, JavaScript, Bootstrap, Python, and Java — passionate about building creative digital experiences and interactive web projects.";

  const SOCIAL_LINKS = [
    { label: "GitHub", sub: "github.com/karthickraja-28", url: GITHUB_URL, external: true },
    { label: "LinkedIn", sub: "linkedin.com", url: LINKEDIN_URL, external: true },
    { label: "Instagram", sub: "instagram.com", url: INSTAGRAM_URL, external: true },
    { label: "Email", sub: EMAIL_ADDRESS, url: `mailto:${EMAIL_ADDRESS}`, external: false },
    { label: "Phone", sub: PHONE_NUMBER, url: `tel:${PHONE_NUMBER.replace(/\s+/g, "")}`, external: false }
  ];

  const SECTION_TITLES = {
    about: "About Me",
    skills: "My Skills",
    projects: "My Projects",
    resume: "Resume",
    links: "Social Links",
    contact: "Contact Me",
    list: "Portfolio Overview"
  };

  /* ------------------------------------------------------------------------
     State & DOM References
     ------------------------------------------------------------------------ */
  const radialMenu = document.getElementById("radial-menu");
  const centerBadge = document.getElementById("center-badge");
  const centerBadgeContent = document.getElementById("center-badge-content");
  const bubbleSlots = Array.from(document.querySelectorAll(".bubble-slot"));
  const bubbleBtns = Array.from(document.querySelectorAll(".bubble-btn"));
  const particleLayer = document.getElementById("particle-layer");

  const listViewBtn = document.getElementById("list-view-btn");
  const soundToggleBtn = document.getElementById("sound-toggle-btn");
  const soundToggleLabel = document.getElementById("sound-toggle-label");
  const soundIconOff = document.getElementById("sound-icon-off");
  const soundIconOn = document.getElementById("sound-icon-on");
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const themeIconSun = document.getElementById("theme-icon-sun");
  const themeIconMoon = document.getElementById("theme-icon-moon");
  const themeColorMeta = document.getElementById("theme-color-meta");

  const panelOverlay = document.getElementById("panel-overlay");
  const panelCard = document.getElementById("panel-card");
  const panelTitle = document.getElementById("panel-title");
  const panelBody = document.getElementById("panel-body");
  const panelCloseBtn = document.getElementById("panel-close-btn");

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: light)");

  let isMenuOpen = true;
  let soundEnabled = false;
  let audioCtx = null;
  let selectedProjectIndex = 0;
  let lastTriggerEl = null;
  let floatEnableTimer = null;
  let closePanelTimer = null;
  let pointerFramePending = false;
  let latestPointer = { x: 0, y: 0, active: false };

  const leanState = bubbleSlots.map(() => ({ x: 0, y: 0 }));

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function prefersReducedMotion() {
    return reducedMotionQuery.matches;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function createProjectSvg(iconType) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const addPath = (tag, attrs) => {
      const node = document.createElementNS(ns, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      svg.appendChild(node);
    };

    if (iconType === "book") {
      addPath("path", { d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20" });
      addPath("path", { d: "M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" });
    } else if (iconType === "ball") {
      addPath("circle", { cx: "12", cy: "12", r: "9" });
      addPath("path", { d: "M5 12h14" });
      addPath("path", { d: "M12 3a14 14 0 0 1 0 18" });
    } else if (iconType === "target") {
      addPath("circle", { cx: "12", cy: "12", r: "9" });
      addPath("circle", { cx: "12", cy: "12", r: "5" });
      addPath("circle", { cx: "12", cy: "12", r: "1.5" });
    } else if (iconType === "eye") {
      addPath("path", { d: "M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" });
      addPath("circle", { cx: "12", cy: "12", r: "3" });
    } else {
      addPath("path", { d: "M21 12a9 9 0 1 1-4.5-7.8L12 12z" });
      addPath("circle", { cx: "12", cy: "7.5", r: "0.75" });
    }

    return svg;
  }

  /* ------------------------------------------------------------------------
     Center Badge Photo Setup
     ------------------------------------------------------------------------ */
  function initCenterBadgePhoto() {
    const trimmed = typeof PROFILE_PHOTO_URL === "string" ? PROFILE_PHOTO_URL.trim() : "";
    if (!trimmed) return;

    const img = document.createElement("img");
    img.className = "center-badge-photo";
    img.src = trimmed;
    img.alt = "Karthick Raja M";
    img.addEventListener("error", () => {
      centerBadge.replaceChildren(centerBadgeContent);
    });
    centerBadge.replaceChildren(img);
  }

  /* ------------------------------------------------------------------------
     Web Audio API Synthesized "Pop" (OFF by default)
     ------------------------------------------------------------------------ */
  function playPopSound(volume = 0.16) {
    if (!soundEnabled) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.045);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.09);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.1);
    } catch (_err) {
      // Ignore audio errors when browser blocks playback
    }
  }

  function updateSoundToggleUI() {
    soundToggleBtn.setAttribute("aria-pressed", String(soundEnabled));
    soundToggleLabel.textContent = soundEnabled ? "Sound on" : "Sound off";
    soundIconOff.classList.toggle("is-hidden", soundEnabled);
    soundIconOn.classList.toggle("is-hidden", !soundEnabled);
  }

  /* ------------------------------------------------------------------------
     Theme (Dark / Light) Persistence & Toggle
     ------------------------------------------------------------------------ */
  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_err) {
      // Ignore storage errors
    }
    return null;
  }

  function getPreferredTheme() {
    const saved = getSavedTheme();
    if (saved) return saved;
    return colorSchemeQuery.matches ? "light" : "dark";
  }

  function applyTheme(theme, persist = false) {
    const normalized = theme === "light" ? "light" : "dark";
    const isLight = normalized === "light";

    document.documentElement.setAttribute("data-theme", normalized);

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", isLight ? "#F0F9FF" : "#090E1A");
    }

    if (themeIconSun && themeIconMoon && themeToggleBtn) {
      themeIconMoon.classList.toggle("is-hidden", !isLight);
      themeIconSun.classList.toggle("is-hidden", isLight);
      const label = isLight ? "Switch to dark mode" : "Switch to light mode";
      themeToggleBtn.setAttribute("aria-label", label);
      themeToggleBtn.setAttribute("title", label);
    }

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, normalized);
      } catch (_err) {
        // Ignore storage errors
      }
    }
  }

  /* ------------------------------------------------------------------------
     Particle Burst Effect
     ------------------------------------------------------------------------ */
  function spawnBurstParticles(x, y, count = 10, spread = 56) {
    if (prefersReducedMotion()) return;

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const distance = spread * (0.55 + Math.random() * 0.65);
      const size = 5 + Math.random() * 7;
      const duration = 420 + Math.round(Math.random() * 220);

      const dot = document.createElement("span");
      dot.className = "burst-particle";
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.setProperty("--px", `${x}px`);
      dot.style.setProperty("--py", `${y}px`);
      dot.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      dot.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      dot.style.setProperty("--p-dur", `${duration}ms`);

      particleLayer.appendChild(dot);
      window.setTimeout(() => dot.remove(), duration + 40);
    }
  }

  /* ------------------------------------------------------------------------
     Radial Menu Open / Close & Load Fly-out
     ------------------------------------------------------------------------ */
  function setMenuOpen(open) {
    isMenuOpen = open;
    radialMenu.dataset.open = String(open);
    centerBadge.setAttribute("aria-expanded", String(open));

    window.clearTimeout(floatEnableTimer);

    if (open) {
      radialMenu.classList.add("is-open");
      if (!prefersReducedMotion()) {
        floatEnableTimer = window.setTimeout(() => {
          if (isMenuOpen) {
            radialMenu.classList.add("is-floating");
          }
        }, 880);
      }
    } else {
      radialMenu.classList.remove("is-floating", "is-open");
      resetAllLeans();
    }
  }

  /* ------------------------------------------------------------------------
     Pointer Proximity Lean (150px radius, up to 16px)
     ------------------------------------------------------------------------ */
  function applyLean(index, x, y) {
    const prev = leanState[index];
    if (Math.abs(prev.x - x) < 0.05 && Math.abs(prev.y - y) < 0.05) return;

    prev.x = x;
    prev.y = y;
    const leanEl = bubbleSlots[index].querySelector(".bubble-lean");
    if (leanEl) {
      leanEl.style.setProperty("--lx", `${x.toFixed(2)}px`);
      leanEl.style.setProperty("--ly", `${y.toFixed(2)}px`);
    }
  }

  function resetAllLeans() {
    bubbleSlots.forEach((_, idx) => applyLean(idx, 0, 0));
  }

  function updatePointerLeans() {
    pointerFramePending = false;

    if (!latestPointer.active || !isMenuOpen || !panelOverlay.hidden || prefersReducedMotion()) {
      resetAllLeans();
      return;
    }

    const px = latestPointer.x;
    const py = latestPointer.y;

    bubbleSlots.forEach((slot, idx) => {
      const orb = slot.querySelector(".bubble-orb");
      if (!orb) return;

      const rect = orb.getBoundingClientRect();
      const restingCx = rect.left + rect.width / 2 - leanState[idx].x;
      const restingCy = rect.top + rect.height / 2 - leanState[idx].y;

      const dx = px - restingCx;
      const dy = py - restingCy;
      const dist = Math.hypot(dx, dy);

      if (dist < PROXIMITY_RADIUS && dist > 0.5) {
        const factor = (1 - dist / PROXIMITY_RADIUS) * MAX_LEAN_PX;
        applyLean(idx, (dx / dist) * factor, (dy / dist) * factor);
      } else {
        applyLean(idx, 0, 0);
      }
    });
  }

  function schedulePointerLean() {
    if (pointerFramePending) return;
    pointerFramePending = true;
    window.requestAnimationFrame(updatePointerLeans);
  }

  /* ------------------------------------------------------------------------
     Section Content Builders
     ------------------------------------------------------------------------ */
  function buildAboutSection() {
    const frag = document.createDocumentFragment();

    const p1 = el("p", "panel-copy");
    p1.appendChild(document.createTextNode(ABOUT_DATA.introBefore));
    p1.appendChild(el("strong", "about-highlight", ABOUT_DATA.introName));
    p1.appendChild(document.createTextNode(ABOUT_DATA.introAfter));
    frag.appendChild(p1);

    frag.appendChild(el("p", "panel-copy", ABOUT_DATA.paragraphTwo));

    const grid = el("div", "info-grid");
    ABOUT_DATA.details.forEach((item) => {
      const card = el("div", "info-card");
      card.appendChild(el("span", "info-card-label", item.label));
      card.appendChild(el("span", "info-card-value", item.value));
      grid.appendChild(card);
    });
    frag.appendChild(grid);

    return frag;
  }

  function buildSkillsSection() {
    const grid = el("div", "skills-grid");

    SKILLS.forEach((skill) => {
      const item = el("div", "skill-item");
      const head = el("div", "skill-item-head");
      head.appendChild(el("span", "skill-item-name", skill.name));
      head.appendChild(el("span", "skill-item-pct", `${skill.level}%`));

      const track = el("div", "skill-track");
      const fill = el("div", "skill-fill");
      fill.style.width = `${skill.level}%`;
      track.appendChild(fill);

      item.append(head, track);
      grid.appendChild(item);
    });

    return grid;
  }

  function renderProjectDetail(container, project) {
    container.replaceChildren();

    const previewWrap = el("div", "project-preview-wrap");
    const previewImg = document.createElement("img");
    previewImg.className = "project-preview-img";
    previewImg.src = project.image;
    previewImg.alt = project.imageAlt;
    previewWrap.appendChild(previewImg);

    const body = el("div", "project-detail-body");
    body.appendChild(el("h3", "project-detail-title", project.title));
    body.appendChild(el("p", "project-detail-desc", project.description));

    if (project.chips.length > 0) {
      const chips = el("div", "chip-list project-detail-chips");
      project.chips.forEach((tech) => chips.appendChild(el("span", "chip", tech)));
      body.appendChild(chips);
    }

    const actions = el("div", "btn-row");
    if (project.linkUrl) {
      const primary = el("a", "action-btn action-btn--primary", project.linkLabel);
      primary.href = project.linkUrl;
      primary.target = "_blank";
      primary.rel = "noopener noreferrer";
      actions.appendChild(primary);
    }

    const githubBtn = el("a", "action-btn action-btn--ghost", "More on GitHub ↗");
    githubBtn.href = GITHUB_URL;
    githubBtn.target = "_blank";
    githubBtn.rel = "noopener noreferrer";
    actions.appendChild(githubBtn);

    body.appendChild(actions);
    container.append(previewWrap, body);
  }

  function buildProjectsSection() {
    const frag = document.createDocumentFragment();
    const row = el("div", "project-bubbles-row");
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", "Select a project");

    const detailCard = el("div", "project-detail-card");
    const projectButtons = [];

    PROJECTS.forEach((project, idx) => {
      const btn = el("button", "project-bubble-btn");
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(idx === selectedProjectIndex));
      btn.setAttribute("aria-label", `Select ${project.title}`);
      if (idx === selectedProjectIndex) {
        btn.classList.add("is-selected");
      }

      const orb = el("span", "project-bubble-orb");
      orb.setAttribute("aria-hidden", "true");
      orb.appendChild(createProjectSvg(project.icon));

      const name = el("span", "project-bubble-name", project.shortTitle);
      btn.append(orb, name);

      btn.addEventListener("click", () => {
        selectedProjectIndex = idx;
        projectButtons.forEach((item, i) => {
          const active = i === idx;
          item.classList.toggle("is-selected", active);
          item.setAttribute("aria-pressed", String(active));
        });

        const orbRect = orb.getBoundingClientRect();
        spawnBurstParticles(
          orbRect.left + orbRect.width / 2,
          orbRect.top + orbRect.height / 2,
          8,
          38
        );
        playPopSound(0.14);

        btn.classList.remove("is-popping");
        void btn.offsetWidth;
        btn.classList.add("is-popping");

        renderProjectDetail(detailCard, project);
      });

      projectButtons.push(btn);
      row.appendChild(btn);
    });

    renderProjectDetail(detailCard, PROJECTS[selectedProjectIndex]);
    frag.append(row, detailCard);
    return frag;
  }

  function buildResumeSection() {
    const wrap = el("div", "resume-panel");
    wrap.appendChild(el("p", "panel-copy", RESUME_SUMMARY));

    const link = el("a", "action-btn action-btn--primary", "View / download PDF");
    link.href = RESUME_PDF_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    wrap.appendChild(link);
    return wrap;
  }

  function buildLinksSection() {
    const list = el("div", "links-grid");

    SOCIAL_LINKS.forEach((item) => {
      const card = el("a", "link-card");
      card.href = item.url;
      if (item.external) {
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }

      const main = el("div", "link-card-main");
      main.appendChild(el("span", "link-card-title", item.label));
      main.appendChild(el("span", "link-card-sub", item.sub));

      card.append(main, el("span", "link-card-arrow", "↗"));
      list.appendChild(card);
    });

    return list;
  }

  function copyEmailToClipboard(button) {
    const markCopied = () => {
      button.textContent = "Copied!";
      window.clearTimeout(button._copyTimer);
      button._copyTimer = window.setTimeout(() => {
        button.textContent = "Copy email";
      }, 1500);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL_ADDRESS).then(markCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      const temp = document.createElement("textarea");
      temp.value = EMAIL_ADDRESS;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand("copy");
        markCopied();
      } catch (_err) {
        // Clipboard unavailable
      } finally {
        temp.remove();
      }
    }
  }

  function buildContactSection() {
    const wrap = el("div", "contact-panel");

    // Top info & quick actions
    const top = el("div", "contact-top");
    top.appendChild(el("h3", "contact-heading", "Let's connect"));

    const pill = el("div", "status-pill");
    const dot = el("span", "status-dot");
    dot.setAttribute("aria-hidden", "true");
    pill.append(dot, el("span", "", "Open to internships & web projects"));
    top.appendChild(pill);

    const metaList = el("ul", "contact-meta-list");

    const emailItem = el("li");
    emailItem.appendChild(el("strong", "", "Email: "));
    const emailLink = el("a", "contact-email-link", EMAIL_ADDRESS);
    emailLink.href = `mailto:${EMAIL_ADDRESS}`;
    emailItem.appendChild(emailLink);

    const phoneItem = el("li");
    phoneItem.appendChild(el("strong", "", "Phone: "));
    phoneItem.appendChild(document.createTextNode(PHONE_NUMBER));

    const locItem = el("li");
    locItem.appendChild(el("strong", "", "Location: "));
    locItem.appendChild(document.createTextNode(LOCATION));

    metaList.append(emailItem, phoneItem, locItem);
    top.appendChild(metaList);

    const actions = el("div", "btn-row");
    const copyBtn = el("button", "action-btn action-btn--ghost", "Copy email");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", () => copyEmailToClipboard(copyBtn));

    const githubBtn = el("a", "action-btn action-btn--ghost", "GitHub ↗");
    githubBtn.href = GITHUB_URL;
    githubBtn.target = "_blank";
    githubBtn.rel = "noopener noreferrer";

    const linkedinBtn = el("a", "action-btn action-btn--ghost", "LinkedIn ↗");
    linkedinBtn.href = LINKEDIN_URL;
    linkedinBtn.target = "_blank";
    linkedinBtn.rel = "noopener noreferrer";

    actions.append(copyBtn, githubBtn, linkedinBtn);
    top.appendChild(actions);

    // Quick contact form wired to EmailJS
    const form = el("form", "quick-form");
    form.id = "contactForm";

    const formRow = el("div", "form-row");

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.id = "name";
    nameInput.name = "name";
    nameInput.placeholder = "Full Name";
    nameInput.setAttribute("aria-label", "Full Name");
    nameInput.autocomplete = "name";
    nameInput.required = true;

    const emailInput = document.createElement("input");
    emailInput.type = "email";
    emailInput.id = "email";
    emailInput.name = "email";
    emailInput.placeholder = "Email Address";
    emailInput.setAttribute("aria-label", "Email Address");
    emailInput.autocomplete = "email";
    emailInput.required = true;

    formRow.append(nameInput, emailInput);

    const messageInput = document.createElement("textarea");
    messageInput.id = "message";
    messageInput.name = "message";
    messageInput.rows = 3;
    messageInput.placeholder = "Message";
    messageInput.setAttribute("aria-label", "Message");
    messageInput.required = true;

    // Honeypot: bots fill it in, people never see it. Leave it empty.
    const honeypotInput = document.createElement("input");
    honeypotInput.type = "text";
    honeypotInput.name = "_honeypot";
    honeypotInput.tabIndex = -1;
    honeypotInput.autocomplete = "off";
    honeypotInput.hidden = true;

    const footer = el("div", "form-footer");
    const submitBtn = el("button", "btn btn-red", "Send message");
    submitBtn.type = "submit";
    submitBtn.id = "submitBtn";

    const formStatus = el("p", "form-status");
    formStatus.id = "formStatus";
    formStatus.setAttribute("aria-live", "polite");

    footer.append(submitBtn, formStatus);
    form.append(formRow, messageInput, honeypotInput, footer);

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (honeypotInput.value.trim() !== "") {
        return;
      }

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      const setStatus = (text, type = "") => {
        formStatus.textContent = text;
        formStatus.className = type ? `form-status ${type}` : "form-status";
      };

      if (name === "" || email === "" || message === "") {
        setStatus("Please fill in all fields.", "error");
        return;
      }

      if (typeof emailjs === "undefined") {
        setStatus("Email service could not load. Please check your internet connection.", "error");
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      setStatus("Sending message...");

      try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          name,
          email,
          message,
          title: `Portfolio message from ${name}`,
          time: new Date().toLocaleString()
        });
        setStatus(`Thank you, ${name}! Your message has been sent.`, "success");
        playPopSound(0.14);
        form.reset();
      } catch (error) {
        console.error("EmailJS error:", error);
        setStatus("Failed to send message. Please try again later.", "error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send message";
      }
    });

    wrap.append(top, form);
    return wrap;
  }

  function buildListSection() {
    const container = el("div", "list-sections");
    const sections = [
      { key: "about", builder: buildAboutSection },
      { key: "skills", builder: buildSkillsSection },
      { key: "projects", builder: buildProjectsSection },
      { key: "resume", builder: buildResumeSection },
      { key: "links", builder: buildLinksSection },
      { key: "contact", builder: buildContactSection }
    ];

    sections.forEach(({ key, builder }) => {
      const sec = el("section", "list-section");
      sec.appendChild(el("h3", "list-section-title", SECTION_TITLES[key]));
      sec.appendChild(builder());
      container.appendChild(sec);
    });

    return container;
  }

  const SECTION_BUILDERS = {
    about: buildAboutSection,
    skills: buildSkillsSection,
    projects: buildProjectsSection,
    resume: buildResumeSection,
    links: buildLinksSection,
    contact: buildContactSection,
    list: buildListSection
  };

  /* ------------------------------------------------------------------------
     Modal Dialog Open / Close with clip-path Origin & Focus Management
     ------------------------------------------------------------------------ */
  function setClipOrigin(x, y) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const maxRadius = Math.ceil(Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)));

    panelOverlay.style.setProperty("--origin-x", `${Math.round(x)}px`);
    panelOverlay.style.setProperty("--origin-y", `${Math.round(y)}px`);
    panelOverlay.style.setProperty("--origin-r", `${maxRadius}px`);
  }

  function openPanel(sectionKey, originX, originY, triggerEl) {
    const builder = SECTION_BUILDERS[sectionKey];
    if (!builder) return;

    window.clearTimeout(closePanelTimer);
    lastTriggerEl = triggerEl || document.activeElement;

    panelTitle.textContent = SECTION_TITLES[sectionKey] || "";
    panelBody.replaceChildren(builder());
    panelBody.scrollTop = 0;

    setClipOrigin(originX, originY);

    panelOverlay.hidden = false;
    panelOverlay.setAttribute("aria-hidden", "false");
    panelOverlay.classList.remove("is-visible");

    void panelOverlay.offsetWidth;
    panelOverlay.classList.add("is-visible");

    window.requestAnimationFrame(() => {
      panelCloseBtn.focus({ preventScroll: true });
    });
  }

  function closePanel() {
    if (panelOverlay.hidden) return;

    panelOverlay.classList.remove("is-visible");
    bubbleBtns.forEach((btn) => btn.classList.remove("is-popping"));

    const finishClose = () => {
      panelOverlay.hidden = true;
      panelOverlay.setAttribute("aria-hidden", "true");
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus({ preventScroll: true });
      }
      lastTriggerEl = null;
    };

    if (prefersReducedMotion()) {
      finishClose();
      return;
    }

    closePanelTimer = window.setTimeout(finishClose, 380);
  }

  function trapDialogFocus(event) {
    if (event.key !== "Tab" || panelOverlay.hidden) return;

    const focusables = Array.from(
      panelCard.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]):not([hidden]):not([tabindex="-1"]), textarea:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"])'
      )
    );
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Center badge toggles menu open/closed
    centerBadge.addEventListener("click", () => {
      playPopSound(0.12);
      setMenuOpen(!isMenuOpen);
    });

    // Main six glass bubbles
    bubbleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const sectionKey = btn.dataset.section;
        const orb = btn.querySelector(".bubble-orb") || btn;
        const rect = orb.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        playPopSound(0.18);
        spawnBurstParticles(cx, cy, 12, 60);

        btn.classList.remove("is-popping");
        void btn.offsetWidth;
        btn.classList.add("is-popping");

        openPanel(sectionKey, cx, cy, btn);
      });
    });

    // View as list button
    listViewBtn.addEventListener("click", () => {
      const rect = listViewBtn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      playPopSound(0.14);
      openPanel("list", cx, cy, listViewBtn);
    });

    // Sound toggle button
    soundToggleBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      updateSoundToggleUI();
      if (soundEnabled) {
        playPopSound(0.14);
      }
    });

    // Dark / Light theme toggle button
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
        const next = current === "light" ? "dark" : "light";
        playPopSound(0.12);
        applyTheme(next, true);
      });
    }

    // Follow OS theme changes if user hasn't set an explicit preference
    if (typeof colorSchemeQuery.addEventListener === "function") {
      colorSchemeQuery.addEventListener("change", (event) => {
        if (!getSavedTheme()) {
          applyTheme(event.matches ? "light" : "dark", false);
        }
      });
    }

    // Modal close via X button, backdrop click, or Escape
    panelCloseBtn.addEventListener("click", closePanel);

    panelOverlay.addEventListener("click", (event) => {
      if (event.target === panelOverlay) {
        closePanel();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !panelOverlay.hidden) {
        event.preventDefault();
        closePanel();
        return;
      }
      trapDialogFocus(event);
    });

    // Pointer proximity lean
    document.addEventListener("pointermove", (event) => {
      latestPointer = { x: event.clientX, y: event.clientY, active: true };
      schedulePointerLean();
    });

    document.addEventListener("pointerleave", () => {
      latestPointer.active = false;
      schedulePointerLean();
    });

    document.addEventListener("pointercancel", () => {
      latestPointer.active = false;
      schedulePointerLean();
    });

    document.addEventListener("pointerup", (event) => {
      if (event.pointerType === "touch") {
        latestPointer.active = false;
        schedulePointerLean();
      }
    });

    // Tapping empty background spawns small burst bubbles
    document.addEventListener("pointerdown", (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      if (!panelOverlay.hidden) return;
      if (event.target.closest("button, a, .panel-card, .bottom-bar")) return;

      spawnBurstParticles(event.clientX, event.clientY, 7, 42);
      playPopSound(0.08);
    });
  }

  /* ------------------------------------------------------------------------
     Initialization
     ------------------------------------------------------------------------ */
  function init() {
    applyTheme(getPreferredTheme(), false);
    initCenterBadgePhoto();
    updateSoundToggleUI();
    bindEvents();

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setMenuOpen(true);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
