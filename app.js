(() => {
  const SAMPLES = {
    hi: {
      badge: "HI → EN",
      heard: "Speaking: Hindi (pinned or auto)",
      source: "System Audio · WASAPI",
      preset: "Medium · GPU",
      line1: "We are reviewing the deployment checklist before",
      line2: "pushing the local inference update to production."
    },
    ta: {
      badge: "TA → EN",
      heard: "Speaking: Tamil (pinned)",
      source: "Video Call · Loopback",
      preset: "High · GPU",
      line1: "Make sure the speech model stays cached offline so",
      line2: "the team can run live captions without internet."
    },
    es: {
      badge: "ES → EN",
      heard: "Speaking: Spanish (auto-detected)",
      source: "Browser Tab · WASAPI",
      preset: "Medium · GPU",
      line1: "Everything runs directly on this machine with zero",
      line2: "audio or transcripts leaving your computer."
    },
    en: {
      badge: "EN → EN",
      heard: "Speaking: English (transcribe)",
      source: "Microphone + System",
      preset: "Low · CPU / GPU",
      line1: "Press Control Shift L from any window to toggle",
      line2: "the floating two-line caption bar immediately."
    }
  };

  const line1El = document.getElementById("line-1");
  const line2El = document.getElementById("line-2");
  const badgeEl = document.getElementById("overlay-lang");
  const heardEl = document.getElementById("demo-heard");
  const sourceEl = document.getElementById("demo-source-label");
  const presetEl = document.getElementById("demo-preset");
  const overlayLinesEl = document.getElementById("overlay-lines");
  const eqBarsEl = document.getElementById("eq-bars");
  const caretEl = document.getElementById("stream-caret");

  const toastEl = document.getElementById("toast");
  const toastMsgEl = document.getElementById("toast-message");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsgEl) return;
    toastMsgEl.textContent = message;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3600);
  }

  let activeSample = "hi";
  let streamTimer = null;

  function setStreamingVisual(active) {
    if (eqBarsEl) eqBarsEl.classList.toggle("streaming", active);
    if (caretEl) caretEl.classList.toggle("active", active);
  }

  function playSample(key) {
    activeSample = key;
    const item = SAMPLES[key];
    if (!item || !line1El || !line2El) return;

    if (streamTimer) {
      clearInterval(streamTimer);
      streamTimer = null;
    }

    badgeEl.textContent = item.badge;
    heardEl.textContent = item.heard;
    sourceEl.textContent = item.source;
    presetEl.textContent = item.preset;

    const words1 = item.line1.split(" ");
    const words2 = item.line2.split(" ");
    const all = [
      ...words1.map((w) => ({ line: 1, w })),
      ...words2.map((w) => ({ line: 2, w }))
    ];

    line1El.textContent = "";
    line2El.textContent = "";
    setStreamingVisual(true);

    let idx = 0;
    streamTimer = setInterval(() => {
      if (idx >= all.length) {
        clearInterval(streamTimer);
        streamTimer = null;
        setStreamingVisual(false);
        return;
      }
      const step = all[idx++];
      if (step.line === 1) {
        line1El.textContent = line1El.textContent
          ? `${line1El.textContent} ${step.w}`
          : step.w;
      } else {
        line2El.textContent = line2El.textContent
          ? `${line2El.textContent} ${step.w}`
          : step.w;
      }
    }, 90);
  }

  document.querySelectorAll(".demo-tab[data-sample]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".demo-tab[data-sample]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      playSample(btn.dataset.sample);
    });
  });

  const replayBtn = document.getElementById("replay-demo");
  if (replayBtn) {
    replayBtn.addEventListener("click", () => playSample(activeSample));
  }

  document.querySelectorAll(".swatch[data-color]").forEach((swatch) => {
    swatch.addEventListener("click", () => {
      document.querySelectorAll(".swatch").forEach((s) => s.classList.remove("active"));
      swatch.classList.add("active");
      if (overlayLinesEl) {
        overlayLinesEl.style.color = swatch.dataset.color;
      }
    });
  });

  // Smart Hardware Installer Selector with pulse feedback
  const cardGpu = document.getElementById("card-gpu");
  const cardCpu = document.getElementById("card-cpu");
  document.querySelectorAll(".choice-btn[data-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".choice-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const choice = btn.dataset.choice;
      if (!cardGpu || !cardCpu) return;

      cardGpu.classList.remove("recommended", "dimmed", "pulse-pick");
      cardCpu.classList.remove("recommended", "dimmed", "pulse-pick");
      void cardGpu.offsetWidth; // restart CSS pulse cleanly

      if (choice === "gpu" || choice === "unsure") {
        cardGpu.classList.add("recommended", "pulse-pick");
        cardCpu.classList.add("dimmed");
      } else {
        cardCpu.classList.add("recommended", "pulse-pick");
        cardGpu.classList.add("dimmed");
      }
    });
  });

  // One-click SHA-256 Copy + Toast
  document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        btn.classList.add("copied");
        const orig = btn.textContent;
        btn.textContent = "Copied";
        showToast("SHA-256 checksum copied to clipboard.");
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove("copied");
        }, 1600);
      } catch {
        showToast("Could not copy automatically — select the checksum text directly.");
      }
    });
  });

  // Download CTA feedback toast
  [
    { id: "hero-gpu-btn", name: "LinguaLive-Setup-GPU.exe" },
    { id: "btn-dl-gpu", name: "LinguaLive-Setup-GPU.exe" },
    { id: "btn-dl-cpu", name: "LinguaLive-Setup-CPU.exe" }
  ].forEach(({ id, name }) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", () => {
      showToast(`Starting ${name} download — if Windows SmartScreen appears, choose More info → Run anyway.`);
    });
  });

  // FAQ Accordion: click anywhere inside the FAQ box to open/close smoothly
  document.querySelectorAll(".faq-item").forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    item.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      const selection = window.getSelection();
      if (selection && selection.toString().length > 0) return;

      const nextOpen = !item.classList.contains("is-open");
      item.classList.toggle("is-open", nextOpen);
      if (trigger) trigger.setAttribute("aria-expanded", String(nextOpen));
    });
  });

  // Subtle cursor spotlight on cards (pointer devices only)
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".download-card, .feature-card, .step-card").forEach((card) => {
      card.addEventListener(
        "mousemove",
        (event) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
          card.style.setProperty("--my", `${event.clientY - rect.top}px`);
        },
        { passive: true }
      );
    });
  }

  // Scroll Progress, Sticky Header Elevation & Active Nav Highlight
  const headerEl = document.getElementById("site-header");
  const progressEl = document.getElementById("scroll-progress");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  let scrollTicking = false;
  function updateScrollUI() {
    const y = window.scrollY || window.pageYOffset;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;

    if (headerEl) headerEl.classList.toggle("scrolled", y > 12);
    if (progressEl) progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;

    let currentId = "";
    const offsetY = y + 140;
    for (const sec of trackedSections) {
      if (sec.offsetTop <= offsetY) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });

    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  updateScrollUI();

  // Progressive Staggered Scroll Reveals
  const revealTargets = document.querySelectorAll(
    ".metric-item, .download-card, .feature-card, .spec-panel, .step-card, .faq-item"
  );

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.setProperty("--reveal-delay", `${(i % 4) * 55}ms`);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    revealTargets.forEach((el) => io.observe(el));
  }

  // Non-blocking check for the latest GitHub Release assets
  async function syncLatestRelease() {
    try {
      const res = await fetch("https://api.github.com/repos/ALLIET-Software-Labs/lingualive/releases/latest", {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) return;
      const release = await res.json();
      if (!release || !release.tag_name) return;

      const navVersion = document.getElementById("nav-version");
      const relLabel = document.getElementById("release-version-label");
      if (navVersion) navVersion.textContent = `${release.tag_name} · MIT`;
      if (relLabel) relLabel.textContent = release.tag_name;

      const assets = Array.isArray(release.assets) ? release.assets : [];
      const gpuAsset = assets.find((a) => /GPU\.exe$/i.test(a.name));
      const cpuAsset = assets.find((a) => /CPU\.exe$/i.test(a.name));

      if (gpuAsset?.browser_download_url) {
        const heroGpu = document.getElementById("hero-gpu-btn");
        const cardGpuBtn = document.getElementById("btn-dl-gpu");
        if (heroGpu) heroGpu.href = gpuAsset.browser_download_url;
        if (cardGpuBtn) cardGpuBtn.href = gpuAsset.browser_download_url;
      }
      if (cpuAsset?.browser_download_url) {
        const cardCpuBtn = document.getElementById("btn-dl-cpu");
        if (cardCpuBtn) cardCpuBtn.href = cpuAsset.browser_download_url;
      }
    } catch {
      // Keep default v0.1.0 release asset URLs silently
    }
  }

  playSample("hi");
  syncLatestRelease();
})();
