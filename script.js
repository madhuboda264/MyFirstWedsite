(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-links a");
  const tabPills = document.querySelectorAll(".tab-pill");
  const skillTiles = document.querySelectorAll(".skill-tile");
  const copyButtons = document.querySelectorAll("[data-copy]");
  const toastEl = document.getElementById("toast");
  const yearEl = document.getElementById("year");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const typedRoleEl = document.getElementById("typed-role");
  const scrollProgressEl = document.getElementById("scroll-progress");
  const floatingTopBtn = document.getElementById("floating-top");
  const cursorGlow = document.getElementById("cursor-glow");
  const timelineEl = document.getElementById("scroll-timeline");
  const timelineFillEl = document.getElementById("timeline-fill");

  const modal = document.getElementById("project-modal");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme toggle
  const savedTheme = localStorage.getItem("madhu-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("madhu-portfolio-theme", next);
    });
  }

  // Mobile menu
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll progress, active nav, floating button & timeline fill
  const sections = document.querySelectorAll("main section[id]");
  const handleScroll = () => {
    const scrollY = window.scrollY;
    const probe = scrollY + 140;
    let activeId = "";

    sections.forEach((sec) => {
      if (probe >= sec.offsetTop) activeId = sec.id;
    });

    navLinks.forEach((link) => {
      const id = link.getAttribute("href")?.slice(1);
      link.classList.toggle("active", id === activeId);
    });

    if (scrollProgressEl) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min((scrollY / max) * 100, 100) : 0;
      scrollProgressEl.style.width = `${pct}%`;
    }

    if (floatingTopBtn) {
      floatingTopBtn.classList.toggle("show", scrollY > 420);
    }

    if (timelineEl && timelineFillEl) {
      const rect = timelineEl.getBoundingClientRect();
      const viewportAnchor = window.innerHeight * 0.72;
      const filled = Math.max(0, Math.min(rect.height, viewportAnchor - rect.top));
      const pct = rect.height > 0 ? (filled / rect.height) * 100 : 0;
      timelineFillEl.style.height = `${pct}%`;
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (floatingTopBtn) {
    floatingTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  // Typewriter role ticker
  const roles = [
    "Java Full Stack Developer",
    "Spring Boot & Spring Security Builder",
    "2026 Computer Science (AI & ML) Graduate",
  ];
  if (typedRoleEl && !prefersReducedMotion) {
    let rIdx = 0;
    let cIdx = roles[0].length;
    let deleting = false;

    const stepType = () => {
      const phrase = roles[rIdx];
      if (deleting) {
        cIdx -= 1;
        typedRoleEl.textContent = phrase.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          rIdx = (rIdx + 1) % roles.length;
          setTimeout(stepType, 320);
          return;
        }
        setTimeout(stepType, 28);
      } else {
        cIdx += 1;
        typedRoleEl.textContent = phrase.slice(0, cIdx);
        if (cIdx === phrase.length) {
          deleting = true;
          setTimeout(stepType, 2100);
          return;
        }
        setTimeout(stepType, 55);
      }
    };

    setTimeout(() => {
      deleting = true;
      stepType();
    }, 1800);
  }

  // Skills filter tabs
  tabPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;
      tabPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      let visibleCount = 0;
      skillTiles.forEach((tile) => {
        const match = filter === "all" || tile.dataset.category === filter;
        tile.classList.toggle("is-hidden", !match);
        tile.classList.remove("is-popping");
        if (match && !prefersReducedMotion) {
          void tile.offsetWidth;
          tile.style.animationDelay = `${visibleCount * 55}ms`;
          tile.classList.add("is-popping");
          visibleCount += 1;
        }
      });
    });
  });

  // Toast & Clipboard
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  };

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        const temp = document.createElement("input");
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
        showToast(`Copied: ${value}`);
      }
    });
  });

  // Project Details Modal
  const projectData = {
    loanwise: {
      eyebrow: "Java • Spring Boot • Spring Security • MySQL",
      title: "LoanWise – Automated End-to-End Loan Management System",
      summary:
        "An end-to-end loan management backend engineered with layered MVC separation, Spring Security RBAC, and Hibernate/JPA persistence.",
      highlights: [
        "MVC Architecture separating Controller, Service, and Repository layers.",
        "Spring Security authentication and role-based authorization (RBAC).",
        "Spring Data JPA & Hibernate ORM with clean relational entity mapping.",
        "Document upload, verification, and management module.",
        "End-to-end loan workflow and real-time application status tracking.",
      ],
      repo: "https://github.com/madhuboda264/Automated_End-to-End-Loan_Management_System",
    },
    interview: {
      eyebrow: "Academic Major Project",
      title: "AI-Based Interview Monitoring System",
      summary:
        "Final-year B.Tech major project delivering a web-based interview monitoring platform with structured backend integration.",
      highlights: [
        "Participated in developing the web-based interview monitoring system for the final-year project.",
        "Assisted with backend integration and data workflow coordination.",
        "Performed application testing and compiled structured project documentation.",
        "Gained hands-on exposure to AI-based interview monitoring workflows.",
      ],
    },
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".project-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = projectData[btn.dataset.project];
      if (!info || !modal || !modalEyebrow || !modalTitle || !modalBody) return;

      modalEyebrow.textContent = info.eyebrow;
      modalTitle.textContent = info.title;
      modalBody.innerHTML = "";

      const summary = document.createElement("p");
      summary.textContent = info.summary;
      modalBody.appendChild(summary);

      const heading = document.createElement("h4");
      heading.textContent = "Architecture & Responsibilities";
      modalBody.appendChild(heading);

      const ul = document.createElement("ul");
      ul.className = "feature-list";
      info.highlights.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        ul.appendChild(li);
      });
      modalBody.appendChild(ul);

      if (info.repo) {
        const link = document.createElement("a");
        link.href = info.repo;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "btn btn-primary btn-sm";
        link.style.marginTop = "1rem";
        link.textContent = "Open GitHub Repository ↗";
        modalBody.appendChild(link);
      }

      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  // Contact Form
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const msg = document.getElementById("sender-message").value.trim();

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hi Boda Madhu,\n\n${msg}\n\nBest regards,\n${name}\n(${email})`
      );
      window.location.href = `mailto:madhuboda264@gmail.com?subject=${subject}&body=${body}`;
      formStatus.textContent = "Launching your email app for madhuboda264@gmail.com...";
      showToast("Email draft opened!");
    });
  }

  // Interactive Pointer Effects (Spotlight, Tilt, Magnetic Buttons, Cursor Halo)
  if (!prefersReducedMotion && !isTouchDevice) {
    if (cursorGlow) {
      window.addEventListener("pointermove", (e) => {
        cursorGlow.style.opacity = "1";
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
      });
      document.addEventListener("mouseleave", () => {
        cursorGlow.style.opacity = "0";
      });
    }

    document.querySelectorAll(".glass-card, .bento-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });

    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-x", `${(-y * 6).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${(x * 6).toFixed(2)}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });

    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  // Staggered Scroll Reveals
  [".skills-bento", ".projects-stack", ".edu-stack"].forEach((selector) => {
    const parent = document.querySelector(selector);
    if (!parent) return;
    parent.querySelectorAll(".reveal").forEach((el, idx) => {
      el.style.setProperty("--reveal-delay", `${Math.min(idx * 85, 340)}ms`);
    });
  });

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Constellation Particle Canvas
  const canvas = document.getElementById("bg-canvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    const pointer = { x: -9999, y: -9999 };

    const initParticles = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(Math.floor((width * height) / 26000), 48);
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        r: Math.random() * 1.8 + 1,
        color: idx % 2 === 0 ? "rgba(16, 185, 129, 0.7)" : "rgba(129, 140, 248, 0.7)",
      }));
    };

    window.addEventListener("resize", initParticles);
    window.addEventListener("pointermove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - dist / 135) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const pointerDist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        if (pointerDist < 150) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - pointerDist / 150) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      requestAnimationFrame(render);
    };

    initParticles();
    render();
  }
})();
