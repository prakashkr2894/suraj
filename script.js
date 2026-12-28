"use strict";

const projects = [
  {
    id: "harbor-living",
    title: "Harbor Living Room",
    category: "Living",
    image: "assets/living-room.jpg",
    alt: "Living room concept combining deep modular seating, pale plaster walls, and built-in wood accents",
    description:
      "An illustrative living room study balancing generous low-profile seating against tall built-in timber cabinetry and soft natural light. Designed around calm circulation and durable woven upholstery.",
    specs: [
      { label: "Room focus", value: "Primary living & gathering" },
      { label: "Material direction", value: "Oiled oak & textured linen blend" },
      { label: "Finish tone", value: "Warm matte natural" },
      { label: "Status", value: "Illustrative concept" },
    ],
  },
  {
    id: "koto-lounge",
    title: "Koto Lounge Study",
    category: "Living",
    image: "assets/lounge.jpg",
    alt: "Minimal lounge arrangement with curved neutral armchair, timber side table, and clean wall paneling",
    description:
      "A quieter sitting corner concept built around curved seating geometry, compact solid-timber occasional tables, and muted wall paneling that lets grain and shadow carry the space.",
    specs: [
      { label: "Room focus", value: "Reading lounge & quiet seating" },
      { label: "Material direction", value: "Light ash & neutral bouclé" },
      { label: "Finish tone", value: "Soft satin oil" },
      { label: "Status", value: "Illustrative concept" },
    ],
  },
  {
    id: "alder-dining",
    title: "Alder Dining Pavilion",
    category: "Dining",
    image: "assets/dining.jpg",
    alt: "Minimal dining space with long dark wooden dining table, sculpted chairs, and linear lighting",
    description:
      "A dining concept anchored by a long solid-wood table with softened underside edges, paired with lightweight sculpted chairs and understated pendant illumination.",
    specs: [
      { label: "Room focus", value: "Dining & shared meals" },
      { label: "Material direction", value: "Smoked hardwood & matte metal" },
      { label: "Finish tone", value: "Deep brushed espresso" },
      { label: "Status", value: "Illustrative concept" },
    ],
  },
  {
    id: "soren-bedroom",
    title: "Soren Quiet Bedroom",
    category: "Bedroom",
    image: "assets/bedroom.jpg",
    alt: "Serene bedroom concept with upholstered low bed, layered linen bedding, and muted warm walls",
    description:
      "A restful bedroom composition pairing a low-height platform bed with layered washed linens, plaster-toned walls, and uncluttered bedside storage.",
    specs: [
      { label: "Room focus", value: "Primary bedroom retreat" },
      { label: "Material direction", value: "Timber frame & washed linen" },
      { label: "Finish tone", value: "Chalk & warm sand" },
      { label: "Status", value: "Illustrative concept" },
    ],
  },
];

// Mobile navigation
const navToggle = document.getElementById("nav-toggle");
const primaryNav = document.getElementById("primary-nav");

function setNavOpen(open) {
  if (!navToggle || !primaryNav) return;
  navToggle.setAttribute("aria-expanded", String(open));
  primaryNav.classList.toggle("is-open", open);
}

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    setNavOpen(!isExpanded);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setNavOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      setNavOpen(false);
      navToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 780) {
      setNavOpen(false);
    }
  });
}

// Project category filters
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const projectCards = Array.from(document.querySelectorAll(".project-card"));
const filterStatus = document.getElementById("filter-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter || "all";
    let visibleCount = 0;

    filterButtons.forEach((btn) => {
      const active = btn === button;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    projectCards.forEach((card) => {
      const matches = selected === "all" || card.dataset.category === selected;
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (filterStatus) {
      const label = selected === "all" ? "all categories" : `${selected} category`;
      filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "concept" : "concepts"} in ${label}.`;
    }
  });
});

// Accessible project detail dialog
const dialog = document.getElementById("project-dialog");
const dialogImage = document.getElementById("dialog-image");
const dialogCategory = document.getElementById("dialog-category");
const dialogTitle = document.getElementById("dialog-title");
const dialogDescription = document.getElementById("dialog-description");
const dialogSpecs = document.getElementById("dialog-specs");
const dialogEnquiryLink = document.getElementById("dialog-enquiry-link");
const dialogClose = document.getElementById("dialog-close");
const dialogDismissBtn = document.getElementById("dialog-dismiss-btn");

let lastFocusedTrigger = null;

function openProjectDialog(projectId, triggerElement) {
  const project = projects.find((item) => item.id === projectId);
  if (!project || !dialog) return;

  lastFocusedTrigger = triggerElement || null;

  if (dialogImage) {
    dialogImage.src = project.image;
    dialogImage.alt = project.alt;
  }
  if (dialogCategory) dialogCategory.textContent = project.category;
  if (dialogTitle) dialogTitle.textContent = project.title;
  if (dialogDescription) dialogDescription.textContent = project.description;

  if (dialogSpecs) {
    dialogSpecs.innerHTML = "";
    project.specs.forEach(({ label, value }) => {
      const wrapper = document.createElement("div");
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = value;
      wrapper.append(dt, dd);
      dialogSpecs.append(wrapper);
    });
  }

  if (dialogEnquiryLink) {
    const subject = encodeURIComponent(`Concept Enquiry — ${project.title}`);
    dialogEnquiryLink.href = `mailto:hello@example.com?subject=${subject}`;
  }

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }

  if (dialogClose) {
    dialogClose.focus();
  }
}

function closeProjectDialog() {
  if (!dialog) return;
  if (typeof dialog.close === "function" && dialog.open) {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }
}

document.querySelectorAll(".project-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    openProjectDialog(trigger.dataset.projectId, trigger);
  });
});

if (dialogClose) dialogClose.addEventListener("click", closeProjectDialog);
if (dialogDismissBtn) dialogDismissBtn.addEventListener("click", closeProjectDialog);

if (dialog) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeProjectDialog();
    }
  });

  dialog.addEventListener("close", () => {
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  });
}

// Service accordions
const accordionTriggers = Array.from(document.querySelectorAll(".accordion-trigger"));

accordionTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const panelId = trigger.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    const isExpanded = trigger.getAttribute("aria-expanded") === "true";

    accordionTriggers.forEach((other) => {
      const otherPanelId = other.getAttribute("aria-controls");
      const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
      const shouldOpen = other === trigger ? !isExpanded : false;
      other.setAttribute("aria-expanded", String(shouldOpen));
      if (otherPanel) {
        otherPanel.hidden = !shouldOpen;
      }
    });

    if (panel && !isExpanded) {
      panel.hidden = false;
    }
  });
});

// Copy email helper
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyStatus = document.getElementById("copy-status");

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email || "hello@example.com";
    try {
      await navigator.clipboard.writeText(email);
      if (copyStatus) copyStatus.textContent = `Copied ${email} to clipboard.`;
    } catch {
      if (copyStatus) copyStatus.textContent = `Copy manually: ${email}`;
    }
  });
}

// Current year in footer
const yearEl = document.getElementById("current-year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
