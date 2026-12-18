(function () {
  const cfg = window.MOBILIS_CONFIG || {};

  // ------------------------------------------------------------------------
  // 1. Mobile Nav Toggle
  // ------------------------------------------------------------------------
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ------------------------------------------------------------------------
  // 2. Hydrate Configurable Links & Grant Allocation
  // ------------------------------------------------------------------------
  document.querySelectorAll("[data-config-link]").forEach((el) => {
    const key = el.getAttribute("data-config-link");
    const url = (cfg[key] || "").trim();
    if (url) {
      el.hidden = false;
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      el.removeAttribute("data-pending");
    } else {
      el.hidden = true;
    }
  });

  const mailLink = document.getElementById("contactMailLink");
  if (mailLink && cfg.contactEmail) {
    mailLink.href = `mailto:${cfg.contactEmail}`;
    mailLink.textContent = cfg.contactEmail;
  }

  const grantGrid = document.getElementById("grantGrid");
  if (grantGrid && Array.isArray(cfg.grantPlan)) {
    const usd = new Intl.NumberFormat("en-US", {
      style: "currency", currency: "USD", maximumFractionDigits: 0
    });
    const total = cfg.grantPlan.reduce((sum, item) => sum + item.amount, 0);
    document.querySelectorAll("[data-grant-total]").forEach((el) => {
      el.textContent = usd.format(total);
    });
    grantGrid.innerHTML = cfg.grantPlan
      .map(
        (item) => `
        <article class="grant-card">
          <div class="grant-top">
            <h3>${item.title}</h3>
            <span class="grant-amount">${usd.format(item.amount)} <small>${item.amount * 100 / total}%</small></span>
          </div>
          <p>${item.detail}</p>
        </article>`
      )
      .join("");
  }

  // ------------------------------------------------------------------------
  // 3. Interactive Mobi Wardrobe & Tool-Form Studio (Preloaded + Instant Swap)
  // ------------------------------------------------------------------------
  const coats = cfg.coats || [];
  const forms = cfg.forms || [];
  let activeCoat = 0;
  let activeForm = "Mobi";
  let swapSeq = 0;

  const stage = document.getElementById("wardrobeStage");
  const sprite = document.getElementById("wardrobeSprite");
  const stagePill = document.getElementById("stagePill");
  const coatNameLabel = document.getElementById("coatNameLabel");
  const formRoleDesc = document.getElementById("formRoleDesc");
  const swatchesWrap = document.getElementById("coatSwatches");

  const spriteCache = new Map();
  let spritesPreloaded = false;
  function preloadWardrobeSprites() {
    if (spritesPreloaded) return;
    spritesPreloaded = true;
    // Coat-outer order ensures Coat 0's Mobi, Hammer, and Nail load first
    coats.forEach((coat) => {
      forms.forEach((form) => {
        const url = `assets/forms/${form.id}_Coat${coat.id}.webp`;
        if (spriteCache.has(url)) return;
        const img = new Image();
        img.src = url;
        if (typeof img.decode === "function") {
          img.decode().catch(() => {});
        }
        spriteCache.set(url, img);
      });
    });
  }

  // Defer sprite preloading until studio nears viewport or page finishes initial load
  const studioSection = document.getElementById("studio");
  if (studioSection && "IntersectionObserver" in window) {
    const studioObs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          preloadWardrobeSprites();
          studioObs.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    studioObs.observe(studioSection);
  }
  window.addEventListener("load", () => {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(preloadWardrobeSprites, { timeout: 1200 });
    } else {
      setTimeout(preloadWardrobeSprites, 600);
    }
  }, { once: true });

  function updateWardrobe(animate) {
    const coat = coats[activeCoat] || { id: 0, name: "Lavender", headband: "#9363CD", glow: "rgba(147,99,205,0.38)" };
    const form = forms.find((f) => f.id === activeForm) || { id: "Mobi", label: "Mobi Form", role: "Carrier", desc: "" };
    const nextSrc = `assets/forms/${form.id}_Coat${coat.id}.webp`;
    const seq = ++swapSeq;

    if (stage) {
      stage.style.setProperty("--stage-glow", coat.glow);
    }
    if (stagePill) {
      stagePill.textContent = `${coat.name} · ${form.label}`;
    }
    if (coatNameLabel) {
      coatNameLabel.textContent = coat.name;
    }
    if (formRoleDesc) {
      formRoleDesc.innerHTML = `<strong style="color:var(--cta);">${form.role}</strong> · ${form.desc}`;
    }

    if (sprite) {
      const revealSprite = () => {
        if (seq !== swapSeq) return;
        if (stage) stage.classList.remove("is-loading");
        sprite.src = nextSrc;
        sprite.alt = `${coat.name} ${form.label}`;
        if (animate) {
          sprite.classList.remove("is-popping");
          void sprite.offsetWidth;
          sprite.classList.add("is-popping");
        }
      };

      const cached = spriteCache.get(nextSrc);
      if (cached && cached.complete && cached.naturalWidth > 0) {
        revealSprite();
      } else {
        if (stage) stage.classList.add("is-loading");
        const loader = cached || new Image();
        if (!loader.src) loader.src = nextSrc;
        spriteCache.set(nextSrc, loader);

        const waitDecode = () => {
          if (typeof loader.decode === "function") {
            loader.decode().then(revealSprite, revealSprite);
          } else {
            revealSprite();
          }
        };

        if (loader.complete && loader.naturalWidth > 0) {
          waitDecode();
        } else {
          loader.addEventListener("load", waitDecode, { once: true });
          loader.addEventListener("error", () => {
            if (seq === swapSeq && stage) stage.classList.remove("is-loading");
          }, { once: true });
        }
      }
    }

    document.querySelectorAll(".swatch").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === activeCoat);
      btn.setAttribute("aria-pressed", String(idx === activeCoat));
    });
    document.querySelectorAll(".form-tab").forEach((btn) => {
      const on = btn.dataset.form === activeForm;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", String(on));
    });
  }

  if (swatchesWrap && coats.length) {
    swatchesWrap.innerHTML = "";
    coats.forEach((coat, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch" + (idx === 0 ? " active" : "");
      btn.title = coat.name;
      btn.setAttribute("aria-label", `${coat.name} coat`);
      btn.setAttribute("aria-pressed", String(idx === 0));
      btn.style.background = `linear-gradient(135deg, ${coat.fur} 52%, ${coat.headband} 52%)`;
      btn.addEventListener("click", () => {
        activeCoat = idx;
        updateWardrobe(true);
      });
      swatchesWrap.appendChild(btn);
    });
  }

  document.querySelectorAll(".form-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeForm = btn.dataset.form;
      updateWardrobe(true);
    });
  });

  updateWardrobe(false);

  // ------------------------------------------------------------------------
  // 4. Fellowship Dossier Tabs
  // ------------------------------------------------------------------------
  const dossierTabs = document.querySelectorAll(".dossier-tab");
  const dossierPanels = document.querySelectorAll(".dossier-panel");
  function showDossierPanel(tab) {
    dossierTabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", String(on));
    });
    dossierPanels.forEach((p) => {
      p.classList.toggle("active", p.id === tab.getAttribute("aria-controls"));
    });
  }

  // Keep links to individual sections useful when reviewers share them.
  dossierTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      showDossierPanel(tab);
      history.replaceState(null, "", "#" + tab.id);
    });
  });
  function openLinkedPanel() {
    const tab = Array.from(dossierTabs).find((t) => "#" + t.id === location.hash);
    if (tab) showDossierPanel(tab);
  }
  openLinkedPanel();
  const linkedTab = document.querySelector(".dossier-tab:target");
  if (linkedTab) {
    // Wrapping changes after the display fonts load, especially on phones.
    document.fonts.ready.then(() => {
      if (linkedTab.matches(":target")) linkedTab.scrollIntoView({ behavior: "instant" });
    });
  }
  window.addEventListener("hashchange", openLinkedPanel);

  // ------------------------------------------------------------------------
  // 5. Gallery Filters & Lightbox
  // ------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      galleryItems.forEach((item) => {
        const cats = (item.dataset.category || "").split(/\s+/);
        item.hidden = filter !== "all" && !cats.includes(filter);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbStage = document.getElementById("lightboxStage");
  const lbTitle = document.getElementById("lightboxTitle");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  let lbIndex = 0;

  function visibleItems() {
    return galleryItems.filter((item) => !item.hidden);
  }

  function renderLightbox(idx) {
    const items = visibleItems();
    if (!items.length || !lightbox || !lbStage) return;
    lbIndex = (idx + items.length) % items.length;
    const item = items[lbIndex];
    const type = item.dataset.type;
    const src = item.dataset.src;
    const title = item.dataset.title || "MOBILIS Capture";

    lbTitle.textContent = title;
    lbStage.innerHTML = "";
    if (type === "video") {
      const v = document.createElement("video");
      v.src = src;
      v.controls = true;
      v.autoplay = true;
      v.loop = true;
      v.muted = true;
      v.playsInline = true;
      lbStage.appendChild(v);
    } else {
      const img = document.createElement("img");
      img.src = src;
      img.alt = title;
      lbStage.appendChild(img);
    }
    lightbox.classList.add("open");
  }

  function closeLightbox() {
    if (!lightbox || !lbStage) return;
    lightbox.classList.remove("open");
    lbStage.innerHTML = "";
  }

  galleryItems.forEach((item) => {
    const openThis = () => {
      const items = visibleItems();
      const idx = items.indexOf(item);
      renderLightbox(Math.max(0, idx));
    };
    item.addEventListener("click", openThis);
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openThis();
      }
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => renderLightbox(lbIndex - 1));
  if (lbNext) lbNext.addEventListener("click", () => renderLightbox(lbIndex + 1));
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderLightbox(lbIndex - 1);
    if (e.key === "ArrowRight") renderLightbox(lbIndex + 1);
  });

  // ------------------------------------------------------------------------
  // 6. Lazy-Loaded Section Videos, Poster Fallbacks & Scroll Reveals
  // ------------------------------------------------------------------------
  const lazyVideos = document.querySelectorAll("video.lazy-video[data-src]");
  if (lazyVideos.length && "IntersectionObserver" in window) {
    const videoObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            if (!video.getAttribute("src")) {
              video.src = video.dataset.src;
              video.load();
            }
            video.play().catch(() => {});
          } else if (video.getAttribute("src")) {
            video.pause();
          }
        });
      },
      { rootMargin: "350px 0px" }
    );
    lazyVideos.forEach((v) => videoObs.observe(v));
  } else {
    lazyVideos.forEach((v) => {
      v.src = v.dataset.src;
    });
  }

  document.querySelectorAll("video[data-poster-fallback]").forEach((video) => {
    const swapToPoster = () => {
      const poster = video.getAttribute("data-poster-fallback");
      if (!poster || !video.parentElement) return;
      const img = document.createElement("img");
      img.src = poster;
      img.alt = "MOBILIS Gameplay Loop";
      video.replaceWith(img);
    };
    video.addEventListener("error", swapToPoster);
    const source = video.querySelector("source");
    if (source) source.addEventListener("error", swapToPoster);
  });

  const reveals = document.querySelectorAll(".reveal");
  function revealForHash() {
    if (!window.location.hash) return;
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    const cutoff = target.getBoundingClientRect().top + window.scrollY + target.offsetHeight;
    reveals.forEach((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (top <= cutoff || target.contains(el)) {
        el.classList.add("in-view");
      }
    });
  }
  window.addEventListener("hashchange", revealForHash);
  revealForHash();

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }
})();
