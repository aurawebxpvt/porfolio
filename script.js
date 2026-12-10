document.addEventListener("DOMContentLoaded", () => {
  // Replace with your real 12-digit studio WhatsApp number (91 + 10 digits)
  const STUDIO_WHATSAPP = "919150828403";

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 1. Mobile Navigation Toggle
  const burgerBtn = document.getElementById("burgerBtn");
  const mainNav = document.getElementById("mainNav");
  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      burgerBtn.setAttribute("aria-expanded", String(isOpen));
    });
    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        burgerBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Hero Live Studio Pulse Switcher
  const craftModes = {
    web: {
      metricLabel: "TARGET LOAD SPEED",
      metricVal: "< 1.5s ON 4G",
      title: "Fast, mobile-first websites built to convert.",
      desc: "We craft responsive business websites and landing pages engineered to load quickly on 4G and turn visitors into direct WhatsApp inquiries.",
      tags: ["1–7 Pages", "WhatsApp Integration", "Domain & SSL Setup", "Mobile-First"]
    },
    saas: {
      metricLabel: "MVP LAUNCH WINDOW",
      metricVal: "7–14 DAYS",
      title: "Lean SaaS MVPs & custom web applications.",
      desc: "From booking engines and client portals to early-stage startup dashboards—we engineer functional web apps ready for real customers and demos.",
      tags: ["Startup MVPs", "User Dashboards", "UPI / Razorpay", "Clean Architecture"]
    },
    design: {
      metricLabel: "BRAND DELIVERABLES",
      metricVal: "VECTOR + KIT",
      title: "Visual identities that look established on day one.",
      desc: "Custom vector logos, brand color systems, social media kits, and packaging designs crafted so your business stands out cleanly.",
      tags: ["Vector Logos", "Brand Identity", "Social Media Kits", "UI/UX Systems"]
    },
    marketing: {
      metricLabel: "GROWTH FOCUS",
      metricVal: "MAPS + LEADS",
      title: "Local visibility & campaigns that bring real leads.",
      desc: "Google Business Profile optimization, local search setup, and conversion-focused promotional creatives designed to drive steady calls and orders.",
      tags: ["Google Maps SEO", "Launch Creatives", "Lead Funnels", "Local Reach"]
    }
  };

  const craftDisplay = document.getElementById("craftDisplay");
  const modeToggle = document.getElementById("modeToggle");

  function renderCraft(key) {
    const item = craftModes[key];
    if (!item || !craftDisplay) return;
    craftDisplay.innerHTML = `
      <div class="pulse-metric-bar">
        <span class="mono muted-light">${item.metricLabel}</span>
        <span class="pulse-metric-val">${item.metricVal}</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <div class="craft-tags">
        ${item.tags.map(t => `<span class="craft-tag">${t}</span>`).join("")}
      </div>
    `;
  }
  renderCraft("web");

  if (modeToggle) {
    modeToggle.addEventListener("click", (e) => {
      const btn = e.target.closest(".mode-btn");
      if (!btn) return;
      modeToggle.querySelectorAll(".mode-btn").forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderCraft(btn.dataset.mode);
    });
  }

  // 3. Expanding Horizontal 4-Services Accordion
  const accPanels = document.querySelectorAll("#servicesAccordion .acc-panel");
  function activatePanel(panel) {
    accPanels.forEach(p => p.classList.remove("active"));
    panel.classList.add("active");
  }
  accPanels.forEach(panel => {
    panel.addEventListener("mouseenter", () => activatePanel(panel));
    panel.addEventListener("click", () => activatePanel(panel));
    panel.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activatePanel(panel);
      }
    });
  });

  // 4. Founding Showcase Slot Pre-fill
  const briefIdeaInput = document.getElementById("briefIdea");
  document.querySelectorAll(".claim-slot").forEach(row => {
    row.addEventListener("click", () => {
      if (briefIdeaInput) {
        briefIdeaInput.value = row.dataset.slot;
      }
    });
  });

  // 5. Same-Content Before / After Redesign Slider
  const compareRange = document.getElementById("compareRange");
  const beforeLayer = document.getElementById("beforeLayer");
  const compareDivider = document.getElementById("compareDivider");

  if (compareRange && beforeLayer && compareDivider) {
    compareRange.addEventListener("input", (e) => {
      const val = e.target.value;
      beforeLayer.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
      compareDivider.style.left = `${val}%`;
    });
  }

  // 6. Live INR Pricing & Scope Estimator (₹5,000 Base)
  const baseCards = document.querySelectorAll("#baseTypeGroup .choice-card");
  const addonBoxes = document.querySelectorAll("#addonGroup input[type='checkbox']");
  const estTotal = document.getElementById("estTotal");
  const estDays = document.getElementById("estDays");
  const estList = document.getElementById("estList");
  const waToneToggle = document.getElementById("waToneToggle");

  let selectedBase = { price: 5000, days: 3, name: "Starter Launchpad (1–3 Pages)" };
  let briefTone = "en";

  function updateEstimate() {
    let total = selectedBase.price;
    let days = selectedBase.days;
    const items = [selectedBase.name];

    addonBoxes.forEach(box => {
      if (box.checked) {
        total += Number(box.value);
        days += Number(box.dataset.days);
        items.push(box.dataset.name);
      }
    });

    const upper = total + Math.round(total * 0.25);
    estTotal.textContent = `₹${total.toLocaleString("en-IN")} – ₹${upper.toLocaleString("en-IN")}`;
    estDays.textContent = `${days}–${days + 2} Days`;
    estList.innerHTML = items.map(i => `<li>${i}</li>`).join("");
  }

  baseCards.forEach(card => {
    card.addEventListener("click", () => {
      baseCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      selectedBase = {
        price: Number(card.dataset.price),
        days: Number(card.dataset.days),
        name: card.dataset.name
      };
      updateEstimate();
    });
  });

  addonBoxes.forEach(box => box.addEventListener("change", updateEstimate));
  updateEstimate();

  if (waToneToggle) {
    waToneToggle.addEventListener("click", (e) => {
      const btn = e.target.closest(".tone-btn");
      if (!btn) return;
      waToneToggle.querySelectorAll(".tone-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      briefTone = btn.dataset.tone;
    });
  }

  function buildBriefMessage() {
    const name = (document.getElementById("briefName")?.value || "").trim() || "Client";
    const idea = (briefIdeaInput?.value || "").trim() || "New Project";
    const chosenItems = Array.from(estList.querySelectorAll("li"))
      .map(li => `• ${li.textContent}`)
      .join("\n");

    return briefTone === "tanglish"
      ? `Vanakkam Aura WebX! 👋\n\n*Name:* ${name}\n*Brand/Business:* ${idea}\n*Estimated Budget:* ${estTotal.textContent}\n\n*Enaku venum:*\n${chosenItems}\n\nOru chinna free preview idea anupunga, discuss pannalam!`
      : `Hi Aura WebX! 👋\n\n*Name:* ${name}\n*Brand/Business:* ${idea}\n*Estimated Range:* ${estTotal.textContent}\n\n*Selected Scope:*\n${chosenItems}\n\nPlease share a quick free concept preview so we can get started!`;
  }

  function showToast(text) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.getElementById("sendBriefBtn")?.addEventListener("click", () => {
    const msg = buildBriefMessage();
    window.open(`https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  document.getElementById("copyBriefBtn")?.addEventListener("click", async () => {
    const msg = buildBriefMessage();
    try {
      await navigator.clipboard.writeText(msg);
      showToast("Brief copied to clipboard!");
    } catch {
      showToast("Copy unavailable—use the WhatsApp button instead.");
    }
  });

  // 7. Cursor-Tracking 4-Step Process Timeline (Pointer-Only, No Scroll Tracking)
  const stepsGrid = document.getElementById("stepsGrid");
  const stepCards = document.querySelectorAll("#stepsGrid .step-card");
  const timelineProgress = document.getElementById("timelineProgress");
  let activeStepNum = 1;

  function highlightStep(stepNum) {
    activeStepNum = stepNum;
    stepCards.forEach(c => {
      const num = Number(c.dataset.step);
      c.classList.toggle("active", num === stepNum);
      c.classList.toggle("completed", num < stepNum);
    });
  }

  function snapBarToStep(stepNum) {
    if (!stepsGrid || !timelineProgress) return;
    const activeCard = stepsGrid.querySelector(`.step-card[data-step="${stepNum}"]`);
    if (!activeCard) return;

    highlightStep(stepNum);
    timelineProgress.classList.add("is-snapping");

    const isMobile = window.innerWidth <= 720;
    const gridRect = stepsGrid.getBoundingClientRect();
    const cardRect = activeCard.getBoundingClientRect();

    if (isMobile) {
      const filledHeight = Math.min(gridRect.height, cardRect.bottom - gridRect.top);
      timelineProgress.style.height = `${Math.max(10, (filledHeight / gridRect.height) * 100)}%`;
    } else {
      const filledWidth = Math.min(gridRect.width, cardRect.right - gridRect.left);
      timelineProgress.style.width = `${Math.max(10, (filledWidth / gridRect.width) * 100)}%`;
    }
  }

  if (stepsGrid && timelineProgress) {
    stepsGrid.addEventListener("pointermove", (e) => {
      timelineProgress.classList.remove("is-snapping");
      const isMobile = window.innerWidth <= 720;
      const gridRect = stepsGrid.getBoundingClientRect();

      if (isMobile) {
        const pct = Math.min(100, Math.max(0, ((e.clientY - gridRect.top) / gridRect.height) * 100));
        timelineProgress.style.height = `${pct}%`;
        highlightStep(Math.min(4, Math.max(1, Math.ceil(pct / 25))));
      } else {
        const pct = Math.min(100, Math.max(0, ((e.clientX - gridRect.left) / gridRect.width) * 100));
        timelineProgress.style.width = `${pct}%`;
        highlightStep(Math.min(4, Math.max(1, Math.ceil(pct / 25))));
      }
    });

    stepsGrid.addEventListener("pointerleave", () => snapBarToStep(activeStepNum));
    stepCards.forEach(card => card.addEventListener("click", () => snapBarToStep(Number(card.dataset.step))));
    window.addEventListener("resize", () => snapBarToStep(activeStepNum));
    snapBarToStep(1);
  }

  // 8. Active Navbar Highlight on Scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".main-nav a");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 160) current = sec.getAttribute("id");
    });
    navLinks.forEach(link => link.classList.toggle("active-link", link.dataset.nav === current));
  }, { passive: true });
});