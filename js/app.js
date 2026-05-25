/**
 * AURUM — Premium Business Website Template
 * Config-driven initialization, animations, and interactions
 */

(function () {
  "use strict";

  const config = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : null;
  const images = typeof IMAGES !== "undefined" ? IMAGES : null;
  if (!config) {
    console.warn("AURUM: config.js not loaded. Using static fallbacks.");
    return;
  }
  if (!images) {
    console.warn("AURUM: IMAGES not defined in config.js.");
  }

  const isGalleryPage = document.body.classList.contains("page-gallery");
  const pageKey = isGalleryPage ? "gallery" : "home";
  const MOBILE_BREAKPOINT = 768;

  function imgUrl(key, index) {
    if (!images) return "";
    const val = images[key];
    if (Array.isArray(val)) return val[index] ?? "";
    return val ?? "";
  }

  /* ─── Utilities ─────────────────────────────────────────────────── */
  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, key) => acc?.[key], obj);
  }

  function setText(selector, value) {
    if (value == null) return;
    document.querySelectorAll(`[data-config="${selector}"]`).forEach((el) => {
      el.textContent = value;
    });
  }

  function setHref(selector, href) {
    document.querySelectorAll(`[data-config-href="${selector}"]`).forEach((el) => {
      el.href = href;
    });
  }

  /* ─── Apply Theme & Fonts ───────────────────────────────────────── */
  function applyTheme() {
    const root = document.documentElement;
    const { colors, fonts } = config;

    Object.entries(colors).forEach(([key, value]) => {
      const cssKey = key.replace(/([A-Z])/g, "-$1").toLowerCase();
      root.style.setProperty(`--${cssKey}`, value);
    });

    const fontUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fonts.display)}:ital,wght@0,400;0,500;0,600;1,400;1,500&family=${encodeURIComponent(fonts.heading)}:wght@400;500;600;700&family=${encodeURIComponent(fonts.body)}:wght@300;400;500;600&display=swap`;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = fontUrl;
    document.head.appendChild(link);

    root.style.setProperty("--font-display", `"${fonts.display}", Georgia, serif`);
    root.style.setProperty("--font-heading", `"${fonts.heading}", system-ui, sans-serif`);
    root.style.setProperty("--font-body", `"${fonts.body}", system-ui, sans-serif`);
  }

  /* ─── SEO & Meta ────────────────────────────────────────────────── */
  function applySEO() {
    const seo = config.seo[pageKey];
    if (!seo) return;

    document.title = seo.title;
    setMeta("description", seo.description);
    setMeta("og:title", seo.title, "property");
    setMeta("og:description", seo.description, "property");
    const ogImage = images?.ogCover ?? "";
    setMeta("og:image", ogImage, "property");
    setMeta("og:url", seo.url, "property");
    setMeta("twitter:title", seo.title);
    setMeta("twitter:description", seo.description);
    setMeta("twitter:image", ogImage);
  }

  function setMeta(name, content, attr = "name") {
    let el = document.querySelector(`meta[${attr}="${name}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, name);
      document.head.appendChild(el);
    }
    el.content = content;
  }

  /* ─── Static Config Text ──────────────────────────────────────────── */
  function applyStaticConfig() {
    document.querySelectorAll("[data-config]").forEach((el) => {
      const path = el.getAttribute("data-config");
      const value = getNestedValue(config, path);
      if (value != null && typeof value !== "object") {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-placeholder]").forEach((el) => {
      const path = el.getAttribute("data-placeholder");
      const value = getNestedValue(config, path);
      if (value) el.placeholder = value;
    });

    /* Hero CTAs */
    const heroPrimary = document.querySelector('.hero__actions .btn--primary');
    const heroSecondary = document.querySelector('.hero__actions .btn--ghost');
    if (heroPrimary) heroPrimary.href = config.hero.primaryCta.href;
    if (heroSecondary) heroSecondary.href = config.hero.secondaryCta.href;

    const headerCta = document.querySelector(".header__cta");
    if (headerCta) {
      headerCta.href = isGalleryPage ? `index.html${config.nav.cta.href}` : config.nav.cta.href;
    }

    const aboutCta = document.querySelector(".about .btn--outline");
    if (aboutCta) aboutCta.href = config.about.cta.href;

    const galleryCta = document.querySelector(".gallery-preview__cta .btn");
    if (galleryCta) galleryCta.href = config.galleryPreview.cta.href;

    const ctaPrimary = document.querySelectorAll(".cta-banner__actions .btn--primary, .cta-banner .btn--primary");
    ctaPrimary.forEach((btn) => {
      btn.href = isGalleryPage ? `index.html${config.ctaBanner.primaryCta.href}` : config.ctaBanner.primaryCta.href;
    });

    const ctaSecondary = document.querySelector(".cta-banner__actions .btn--ghost");
    if (ctaSecondary) ctaSecondary.href = config.ctaBanner.secondaryCta.href;
  }

  /* ─── Navigation ────────────────────────────────────────────────── */
  function buildNav() {
    const renderLinks = (container, isMobile) => {
      if (!container) return;
      container.innerHTML = config.nav.links
        .map((link) => {
          const href = link.href.startsWith("#") && isGalleryPage ? `index.html${link.href}` : link.href;
          return `<li><a href="${href}">${link.label}</a></li>`;
        })
        .join("");
    };

    renderLinks(document.querySelector("[data-nav-links]"), false);
    renderLinks(document.querySelector("[data-nav-links-mobile]"), true);
  }

  /* ─── Hero Background (responsive desktop / mobile URLs) ─────────── */
  function getHeroImageUrl() {
    if (!images) return "";
    const isMobile = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`).matches;
    return isMobile ? images.heroMobile : images.heroDesktop;
  }

  function setHeroBackground() {
    const bg = document.querySelector("[data-hero-bg]");
    const url = getHeroImageUrl();
    if (bg && url) {
      bg.style.backgroundImage = `url('${url.replace(/'/g, "%27")}')`;
    }
  }

  function initResponsiveHero() {
    setHeroBackground();
    const mq = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => setHeroBackground();
    if (mq.addEventListener) {
      mq.addEventListener("change", onChange);
    } else {
      mq.addListener(onChange);
    }
  }

  /* ─── About ─────────────────────────────────────────────────────── */
  function buildAbout() {
    const img = document.querySelector("[data-about-image]");
    if (img) {
      img.src = imgUrl("aboutImage");
      img.alt = config.about.imageAlt;
    }

    const featuresEl = document.querySelector("[data-about-features]");
    if (featuresEl) {
      featuresEl.innerHTML = config.about.features
        .map(
          (f) => `
        <li class="about__feature reveal">
          <h4>${f.title}</h4>
          <p>${f.text}</p>
        </li>`
        )
        .join("");
    }
  }

  /* ─── Services ──────────────────────────────────────────────────── */
  function buildServices() {
    const grid = document.querySelector("[data-services-grid]");
    if (!grid) return;

    grid.innerHTML = config.services.items
      .map(
        (item, i) => `
      <article class="service-card reveal reveal-delay-${(i % 4) + 1}">
        <div class="service-card__image">
          <img src="${imgUrl("serviceImages", i)}" alt="${item.title}" loading="lazy">
        </div>
        <div class="service-card__body">
          <span class="service-card__number">${item.number}</span>
          <h3 class="service-card__title">${item.title}</h3>
          <p class="service-card__desc">${item.description}</p>
        </div>
      </article>`
      )
      .join("");
  }

  /* ─── Stats ─────────────────────────────────────────────────────── */
  function buildStats() {
    const grid = document.querySelector("[data-stats-grid]");
    if (!grid) return;

    grid.innerHTML = config.stats.items
      .map(
        (item, i) => `
      <div class="stat-item reveal reveal-delay-${(i % 4) + 1}">
        <div class="stat-item__value" data-count="${item.value}" data-suffix="${item.suffix}">0${item.suffix}</div>
        <div class="stat-item__label">${item.label}</div>
      </div>`
      )
      .join("");
  }

  /* ─── Gallery Preview ───────────────────────────────────────────── */
  function buildGalleryPreview() {
    const grid = document.querySelector("[data-gallery-preview]");
    if (!grid) return;

    const count = config.galleryPreview.previewCount ?? 3;
    const alts = config.galleryPreview.altTexts ?? [];

    grid.innerHTML = Array.from({ length: count }, (_, i) => {
      const src = imgUrl("galleryImages", i);
      const alt = alts[i] ?? `Gallery image ${i + 1}`;
      return `
      <a href="gallery.html" class="gallery-preview__item reveal reveal-delay-${(i % 3) + 1}">
        <img src="${src}" alt="${alt}" loading="lazy">
      </a>`;
    }).join("");
  }

  /* ─── Gallery Page ──────────────────────────────────────────────── */
  function buildGalleryPage() {
    const backBtn = document.querySelector("[data-gallery-back]");
    if (backBtn) {
      backBtn.href = config.gallery.backHome.href;
      backBtn.querySelector("span").textContent = config.gallery.backHome.label;
    }

    const grid = document.querySelector("[data-gallery-full]");
    if (!grid) return;

    grid.innerHTML = config.gallery.items
      .map(
        (item, i) => `
      <figure class="gallery-page__item reveal reveal-delay-${(i % 3) + 1}">
        <img src="${imgUrl("galleryImages", i)}" alt="${item.alt}" loading="lazy">
        <figcaption class="gallery-page__caption">${item.caption || ""}</figcaption>
      </figure>`
      )
      .join("");
  }

  /* ─── Testimonials ──────────────────────────────────────────────── */
  function buildTestimonials() {
    const slider = document.querySelector("[data-testimonials]");
    const dotsContainer = document.querySelector("[data-testimonials-dots]");
    if (!slider) return;

    const items = config.testimonials.items;

    slider.innerHTML = items
      .map(
        (t, i) => {
          const avatar = imgUrl("testimonialAvatars", i);
          const avatarHtml = avatar
            ? `<img class="testimonial-card__avatar" src="${avatar}" alt="" width="56" height="56" loading="lazy">`
            : "";
          return `
      <blockquote class="testimonial-card${i === 0 ? " is-active" : ""}" data-index="${i}">
        <p class="testimonial-card__quote">${t.quote}</p>
        <footer class="testimonial-card__footer">
          ${avatarHtml}
          <div class="testimonial-card__meta">
            <cite class="testimonial-card__name">${t.name}</cite>
            <p class="testimonial-card__role">${t.role}, ${t.company}</p>
          </div>
        </footer>
      </blockquote>`;
        }
      )
      .join("");

    if (dotsContainer && items.length > 1) {
      dotsContainer.innerHTML = items
        .map((_, i) => `<button class="testimonials__dot${i === 0 ? " is-active" : ""}" data-dot="${i}" aria-label="Testimonial ${i + 1}"></button>`)
        .join("");

      initTestimonialSlider();
    }
  }

  function initTestimonialSlider() {
    const cards = document.querySelectorAll(".testimonial-card");
    const dots = document.querySelectorAll(".testimonials__dot");
    let current = 0;
    let interval;

    function goTo(index) {
      cards[current]?.classList.remove("is-active");
      dots[current]?.classList.remove("is-active");
      current = index;
      cards[current]?.classList.add("is-active");
      dots[current]?.classList.add("is-active");
    }

    function next() {
      goTo((current + 1) % cards.length);
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goTo(parseInt(dot.dataset.dot, 10));
        resetInterval();
      });
    });

    function resetInterval() {
      clearInterval(interval);
      interval = setInterval(next, 6000);
    }

    if (cards.length > 1) resetInterval();
  }

  /* ─── Pricing ───────────────────────────────────────────────────── */
  function buildPricing() {
    const grid = document.querySelector("[data-pricing-grid]");
    if (!grid) return;

    grid.innerHTML = config.pricing.plans
      .map((plan, i) => {
        const featured = plan.featured ? " pricing-card--featured" : "";
        const features = plan.features.map((f) => `<li>${f}</li>`).join("");
        return `
      <article class="pricing-card reveal reveal-delay-${(i % 3) + 1}${featured}">
        <h3 class="pricing-card__name">${plan.name}</h3>
        <div class="pricing-card__price">${plan.price}</div>
        <p class="pricing-card__period">${plan.period}</p>
        <p class="pricing-card__desc">${plan.description}</p>
        <ul class="pricing-card__features">${features}</ul>
        <a href="${isGalleryPage && plan.cta.href.startsWith("#") ? `index.html${plan.cta.href}` : plan.cta.href}" class="btn ${plan.featured ? "btn--primary" : "btn--outline"} btn--full">${plan.cta.label}</a>
      </article>`;
      })
      .join("");
  }

  /* ─── FAQ ───────────────────────────────────────────────────────── */
  function buildFAQ() {
    const list = document.querySelector("[data-faq-list]");
    if (!list) return;

    list.innerHTML = config.faq.items
      .map(
        (item, i) => `
      <div class="faq__item reveal" role="listitem">
        <button class="faq__question" aria-expanded="false" aria-controls="faq-answer-${i}" id="faq-question-${i}">
          <span>${item.question}</span>
          <span class="faq__icon" aria-hidden="true"></span>
        </button>
        <div class="faq__answer" id="faq-answer-${i}" role="region" aria-labelledby="faq-question-${i}">
          <div class="faq__answer-inner">${item.answer}</div>
        </div>
      </div>`
      )
      .join("");

    initFAQ();
  }

  function initFAQ() {
    document.querySelectorAll(".faq__question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq__item");
        const answer = item.querySelector(".faq__answer");
        const isOpen = item.classList.contains("is-open");

        document.querySelectorAll(".faq__item.is-open").forEach((openItem) => {
          if (openItem !== item) {
            openItem.classList.remove("is-open");
            openItem.querySelector(".faq__question").setAttribute("aria-expanded", "false");
            openItem.querySelector(".faq__answer").style.maxHeight = null;
          }
        });

        if (isOpen) {
          item.classList.remove("is-open");
          btn.setAttribute("aria-expanded", "false");
          answer.style.maxHeight = null;
        } else {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          answer.style.maxHeight = answer.scrollHeight + "px";
        }
      });
    });
  }

  /* ─── Contact ───────────────────────────────────────────────────── */
  function buildContact() {
    const emailEl = document.querySelector("[data-contact-email]");
    const phoneEl = document.querySelector("[data-contact-phone]");
    const addressEl = document.querySelector("[data-contact-address]");

    if (emailEl) {
      emailEl.textContent = config.contact.email;
      emailEl.href = `mailto:${config.contact.email}`;
    }
    if (phoneEl) {
      phoneEl.textContent = config.contact.phone;
      phoneEl.href = `tel:${config.contact.phone.replace(/\s/g, "")}`;
    }
    if (addressEl) addressEl.textContent = config.contact.address;

    const social = document.querySelector("[data-social-links]");
    if (social) {
      social.innerHTML = config.social
        .map((s) => `<a href="${s.href}" target="_blank" rel="noopener noreferrer">${s.label}</a>`)
        .join("");
    }
  }

  /* ─── Footer ────────────────────────────────────────────────────── */
  function buildFooter() {
    const container = document.querySelector("[data-footer-columns]");
    if (!container) return;

    container.innerHTML = config.footer.columns
      .map(
        (col) => `
      <div class="footer__col">
        <h4 class="footer__col-title">${col.title}</h4>
        ${col.links
          .map((link) => {
            const href = link.href.startsWith("#") ? (isGalleryPage ? `index.html${link.href}` : link.href) : link.href;
            return `<a href="${href}">${link.label}</a>`;
          })
          .join("")}
      </div>`
      )
      .join("");
  }

  /* ─── Header Scroll & Mobile Nav ────────────────────────────────── */
  function initHeader() {
    const header = document.getElementById("header");
    const toggle = document.getElementById("navToggle");
    const mobileNav = document.getElementById("mobileNav");

    function onScroll() {
      header.classList.toggle("header--scrolled", window.scrollY > 40);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toggle && mobileNav) {
      toggle.addEventListener("click", () => {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", !isOpen);
        mobileNav.classList.toggle("is-open", !isOpen);
        mobileNav.setAttribute("aria-hidden", isOpen);
        document.body.style.overflow = isOpen ? "" : "hidden";
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          toggle.setAttribute("aria-expanded", "false");
          mobileNav.classList.remove("is-open");
          mobileNav.setAttribute("aria-hidden", "true");
          document.body.style.overflow = "";
        });
      });
    }
  }

  /* ─── Scroll Reveal ─────────────────────────────────────────────── */
  function initReveal() {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  /* ─── Hero Parallax ───────────────────────────────────────────────── */
  function initHeroParallax() {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const bgImage = hero.querySelector(".hero__bg-image");
    const parallaxLayer = hero.querySelector(".hero__parallax-layer");
    const titleLines = hero.querySelectorAll(".hero__title-line");

    let ticking = false;

    function update() {
      const scrollY = window.scrollY;
      const heroHeight = hero.offsetHeight;
      const progress = Math.min(scrollY / heroHeight, 1);

      if (bgImage) {
        const scale = 1.1 + progress * 0.15;
        const translateY = progress * 80;
        bgImage.style.transform = `scale(${scale}) translateY(${translateY}px)`;
      }

      if (parallaxLayer) {
        parallaxLayer.style.transform = `translate(${progress * -30}px, ${progress * 40}px)`;
      }

      titleLines.forEach((line, i) => {
        const offset = progress * (30 + i * 15);
        line.style.transform = `translateY(${offset}px)`;
        line.style.opacity = 1 - progress * 0.6;
      });

      const content = hero.querySelector(".hero__content");
      if (content) {
        content.style.opacity = 1 - progress * 0.5;
        content.style.transform = `translateY(${progress * 40}px)`;
      }

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );

    update();
  }

  /* ─── Stats Counter ─────────────────────────────────────────────── */
  function initStatsCounter() {
    const statValues = document.querySelectorAll("[data-count]");
    if (!statValues.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const suffix = el.dataset.suffix || "";
          const duration = 2000;
          const start = performance.now();

          function animate(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * eased);
            el.textContent = current + suffix;
            if (progress < 1) requestAnimationFrame(animate);
          }

          requestAnimationFrame(animate);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    statValues.forEach((el) => observer.observe(el));
  }

  /* ─── Contact Form ──────────────────────────────────────────────── */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    const success = document.getElementById("formSuccess");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      form.reset();
      if (success) {
        success.hidden = false;
        setTimeout(() => {
          success.hidden = true;
        }, 5000);
      }
    });
  }

  /* ─── Hero Text Reveal on Load ──────────────────────────────────── */
  function initHeroReveal() {
    const heroReveals = document.querySelectorAll(".hero .reveal");
    heroReveals.forEach((el, i) => {
      setTimeout(() => el.classList.add("is-visible"), 200 + i * 120);
    });
  }

  /* ─── Init ──────────────────────────────────────────────────────── */
  function init() {
    applyTheme();
    applySEO();
    applyStaticConfig();
    buildNav();
    initResponsiveHero();
    buildAbout();
    buildServices();
    buildStats();
    buildGalleryPreview();
    buildGalleryPage();
    buildTestimonials();
    buildPricing();
    buildFAQ();
    buildContact();
    buildFooter();
    initHeader();
    initHeroParallax();
    initHeroReveal();
    initReveal();
    initStatsCounter();
    initContactForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
