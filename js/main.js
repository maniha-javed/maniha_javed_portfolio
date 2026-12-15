/**
 * ==========================================================================
 * Main Portfolio Logic — Maniha Javed
 * Handles navigation, scroll reveal, skill rendering & filtering,
 * project rendering, placeholder link handling, and contact form validation.
 * ==========================================================================
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA || {
    profile: {},
    skillCategories: [],
    projects: []
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function isPlaceholder(value) {
    if (!value || typeof value !== "string") return true;
    const trimmed = value.trim();
    return (
      trimmed === "" ||
      trimmed.startsWith("[ADD ") ||
      trimmed === "#"
    );
  }

  function createEl(tag, className, textContent) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (textContent !== undefined) el.textContent = textContent;
    return el;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.hidden = false;

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 4200);
  }

  function createSvgIcon(type) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const paths = {
      code: [
        "m16 18 6-6-6-6",
        "m8 6-6 6 6 6"
      ],
      chart: [
        "M3 3v18h18",
        "m19 9-5 5-4-4-3 3"
      ],
      wrench: [
        "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"
      ],
      external: [
        "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
        "M15 3h6v6",
        "M10 14 21 3"
      ]
    };

    if (type === "github") {
      svg.setAttribute("fill", "currentColor");
      svg.removeAttribute("stroke");
      const p = document.createElementNS(ns, "path");
      p.setAttribute(
        "d",
        "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      );
      svg.appendChild(p);
      return svg;
    }

    (paths[type] || paths.code).forEach((d) => {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });
    return svg;
  }

  /* ------------------------------------------------------------------------
     Sticky Header, Mobile Drawer & Active Navigation
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const hamburger = document.getElementById("hamburger-btn");
    const drawer = document.getElementById("mobile-drawer");
    const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
    const sections = document.querySelectorAll("main section[id]");

    function setDrawerState(open) {
      if (!hamburger || !drawer) return;
      hamburger.setAttribute("aria-expanded", String(open));
      drawer.hidden = !open;
    }

    if (hamburger && drawer) {
      hamburger.addEventListener("click", () => {
        const isOpen = hamburger.getAttribute("aria-expanded") === "true";
        setDrawerState(!isOpen);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          setDrawerState(false);
        }
      });

      document.addEventListener("click", (event) => {
        if (
          !drawer.hidden &&
          !drawer.contains(event.target) &&
          !hamburger.contains(event.target)
        ) {
          setDrawerState(false);
        }
      });
    }

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setDrawerState(false);
      });
    });

    function onScrollHeader() {
      if (!header) return;
      header.classList.toggle("scrolled", window.scrollY > 18);
    }

    window.addEventListener("scroll", onScrollHeader, { passive: true });
    onScrollHeader();

    if ("IntersectionObserver" in window && sections.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.dataset.section === id);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
      );

      sections.forEach((section) => sectionObserver.observe(section));
    }
  }

  /* ------------------------------------------------------------------------
     Skills Rendering & Category Filtering
     ------------------------------------------------------------------------ */
  function renderSkills(filterCategory) {
    const container = document.getElementById("skills-container");
    if (!container) return;

    container.innerHTML = "";
    const categories =
      filterCategory === "all"
        ? data.skillCategories
        : data.skillCategories.filter((cat) => cat.category === filterCategory);

    categories.forEach((group) => {
      const block = createEl("section", "skill-category-block glass-card reveal is-visible");
      block.setAttribute("aria-label", group.category);

      const header = createEl("div", "skill-category-header");
      const titleWrap = createEl("h3", "skill-category-title");
      const iconBox = createEl("span", "category-icon");
      iconBox.appendChild(createSvgIcon(group.icon));

      titleWrap.appendChild(iconBox);
      titleWrap.appendChild(document.createTextNode(group.category));

      const count = createEl(
        "span",
        "category-count",
        `${group.items.length} ${group.items.length === 1 ? "skill" : "skills"}`
      );

      header.appendChild(titleWrap);
      header.appendChild(count);
      block.appendChild(header);

      const grid = createEl("div", "skills-grid");
      group.items.forEach((skill) => {
        const card = createEl("article", "skill-card");

        const top = createEl("div", "skill-card-top");
        const nameWrap = createEl("div", "skill-name-wrap");
        const badge = createEl("span", "skill-badge-icon", skill.badge);
        const name = createEl("span", "skill-name", skill.name);
        nameWrap.appendChild(badge);
        nameWrap.appendChild(name);

        const level = createEl("span", "skill-level-label", skill.levelLabel);
        top.appendChild(nameWrap);
        top.appendChild(level);

        const track = createEl("div", "progress-track");
        track.setAttribute("role", "progressbar");
        track.setAttribute("aria-label", `${skill.name} proficiency`);
        track.setAttribute("aria-valuemin", "0");
        track.setAttribute("aria-valuemax", "100");
        track.setAttribute("aria-valuenow", String(skill.progress));

        const fill = createEl("div", "progress-fill");
        fill.dataset.progress = String(skill.progress);

        track.appendChild(fill);
        card.appendChild(top);
        card.appendChild(track);
        grid.appendChild(card);
      });

      block.appendChild(grid);
      container.appendChild(block);
    });

    animateProgressBars();
  }

  function animateProgressBars() {
    const fills = document.querySelectorAll(".progress-fill");
    requestAnimationFrame(() => {
      fills.forEach((fill) => {
        fill.style.width = `${fill.dataset.progress || 0}%`;
      });
    });
  }

  function initSkillsSection() {
    renderSkills("all");

    const filterBtns = document.querySelectorAll("[data-skill-filter]");
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.dataset.skillFilter;
        filterBtns.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });
        renderSkills(selected);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Projects Rendering
     ------------------------------------------------------------------------ */
  function initProjectsSection() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    grid.innerHTML = "";

    data.projects.forEach((project) => {
      const card = createEl("article", "project-card glass-card reveal");

      // Media wrapper
      const media = createEl("div", "project-media");
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = project.imageAlt || project.title;
      img.loading = "lazy";
      img.width = 640;
      img.height = 360;

      const chip = createEl("span", "project-category-chip", project.category);
      media.appendChild(img);

      // Body
      const body = createEl("div", "project-body");
      const title = createEl("h3", "project-title", project.title);
      const desc = createEl("p", "project-description", project.description);

      const techList = createEl("ul", "project-tech-list");
      techList.setAttribute("aria-label", `${project.title} technologies`);
      project.technologies.forEach((tech) => {
        techList.appendChild(createEl("li", "tech-pill", tech));
      });

      const actions = createEl("div", "project-actions");

      // GitHub button (handles placeholder cleanly so there is no broken 404 link)
      const ghBtn = createEl("a", "btn btn-secondary btn-sm");
      ghBtn.appendChild(createSvgIcon("github"));
      const ghHasPlaceholder = isPlaceholder(project.githubUrl);

      if (ghHasPlaceholder) {
        ghBtn.href = "#projects";
        ghBtn.appendChild(createEl("span", "", "GitHub Repo"));
        ghBtn.title = "[ADD GITHUB REPOSITORY LINK] in js/data.js";
        ghBtn.addEventListener("click", (event) => {
          event.preventDefault();
          showToast(
            `Placeholder: update githubUrl for "${project.title}" in js/data.js ([ADD GITHUB REPOSITORY LINK]).`
          );
        });
      } else {
        ghBtn.href = project.githubUrl;
        ghBtn.target = "_blank";
        ghBtn.rel = "noopener noreferrer";
        ghBtn.appendChild(createEl("span", "", "GitHub"));
      }
      actions.appendChild(ghBtn);

      // Optional View Project button when live demo URL is provided
      if (!isPlaceholder(project.demoUrl)) {
        const demoBtn = createEl("a", "btn btn-primary btn-sm");
        demoBtn.href = project.demoUrl;
        demoBtn.target = "_blank";
        demoBtn.rel = "noopener noreferrer";
        demoBtn.appendChild(createEl("span", "", "View Project"));
        demoBtn.appendChild(createSvgIcon("external"));
        actions.appendChild(demoBtn);
      }

      body.appendChild(chip);
      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(techList);
      body.appendChild(actions);

      card.appendChild(media);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     Profile / Social Links & Contact Form
     ------------------------------------------------------------------------ */
  function initProfileLinks() {
    const profile = data.profile || {};

    const emailLink = document.getElementById("contact-email-link");
    const githubLink = document.getElementById("contact-github-link");
    const linkedinLink = document.getElementById("contact-linkedin-link");

    function wireContactLink(el, value, label, isEmail) {
      if (!el) return;
      if (isPlaceholder(value)) {
        el.textContent = value || `[ADD YOUR ${label.toUpperCase()}]`;
        el.href = "#contact";
        el.addEventListener("click", (event) => {
          event.preventDefault();
          showToast(`Placeholder: add your ${label} in js/data.js (${el.textContent}).`);
        });
      } else {
        el.textContent = value;
        el.href = isEmail ? `mailto:${value}` : value;
        if (!isEmail) {
          el.target = "_blank";
          el.rel = "noopener noreferrer";
        }
      }
    }

    wireContactLink(emailLink, profile.email, "Email", true);
    wireContactLink(githubLink, profile.githubUrl, "GitHub URL", false);
    wireContactLink(linkedinLink, profile.linkedinUrl, "LinkedIn URL", false);

    // Hero and Footer social icon links
    document.querySelectorAll("[data-social]").forEach((anchor) => {
      const type = anchor.dataset.social;
      const url = type === "github" ? profile.githubUrl : profile.linkedinUrl;
      const label = type === "github" ? "GitHub profile link" : "LinkedIn profile link";

      if (isPlaceholder(url)) {
        anchor.href = "#contact";
        anchor.addEventListener("click", (event) => {
          event.preventDefault();
          showToast(`Placeholder: add your ${label} in js/data.js.`);
        });
      } else {
        anchor.href = url;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }
    });
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const messageInput = document.getElementById("contact-message");
    const errorName = document.getElementById("error-name");
    const errorEmail = document.getElementById("error-email");
    const errorMessage = document.getElementById("error-message");
    const feedback = document.getElementById("form-feedback");

    function setFieldError(input, errorEl, msg) {
      if (!input || !errorEl) return;
      input.classList.toggle("input-invalid", Boolean(msg));
      errorEl.textContent = msg;
    }

    function validate() {
      let valid = true;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = messageInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (nameVal.length < 2) {
        setFieldError(nameInput, errorName, "Please enter your name (at least 2 characters).");
        valid = false;
      } else {
        setFieldError(nameInput, errorName, "");
      }

      if (!emailRegex.test(emailVal)) {
        setFieldError(emailInput, errorEmail, "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError(emailInput, errorEmail, "");
      }

      if (msgVal.length < 10) {
        setFieldError(messageInput, errorMessage, "Please write a message of at least 10 characters.");
        valid = false;
      } else {
        setFieldError(messageInput, errorMessage, "");
      }

      return valid;
    }

    [nameInput, emailInput, messageInput].forEach((input) => {
      if (!input) return;
      input.addEventListener("input", () => {
        if (input.classList.contains("input-invalid")) {
          validate();
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validate()) return;

      const senderName = nameInput.value.trim();
      const configuredEmail = (data.profile && data.profile.email) || "";

      if (!isPlaceholder(configuredEmail)) {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
        const body = encodeURIComponent(
          `Name: ${senderName}\nEmail: ${emailInput.value.trim()}\n\n${messageInput.value.trim()}`
        );
        window.location.href = `mailto:${configuredEmail}?subject=${subject}&body=${body}`;
      }

      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = isPlaceholder(configuredEmail)
          ? `Thank you, ${senderName}! Your message has been validated. Add your email address in js/data.js to enable direct mailto delivery.`
          : `Thank you, ${senderName}! Your email client has been opened to send your message to Maniha Javed.`;
      }

      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const revealItems = document.querySelectorAll(".reveal");
    if (!revealItems.length) return;

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));
  }

  /* ------------------------------------------------------------------------
     Initialize Application
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initSkillsSection();
    initProjectsSection();
    initProfileLinks();
    initContactForm();
    initScrollReveal();
  });
})();
