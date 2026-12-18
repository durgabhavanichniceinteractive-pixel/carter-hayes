(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const toggle = document.querySelector(".mobile-menu-toggle");
  const drawer = document.querySelector(".mobile-drawer");
  const closeButton = document.querySelector(".mobile-drawer__close");
  if (toggle && drawer && closeButton) {
    let returnFocus = null;
    const closeMenu = () => {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
      if (returnFocus) returnFocus.focus();
    };
    toggle.addEventListener("click", () => {
      returnFocus = toggle;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
      closeButton.focus();
    });
    closeButton.addEventListener("click", closeMenu);
    drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    drawer.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
      if (event.key === "Tab") {
        const focusable = [...drawer.querySelectorAll("a, button")];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    const initialPanel = document.getElementById(trigger.getAttribute("aria-controls"));
    initialPanel.hidden = trigger.getAttribute("aria-expanded") !== "true";
    trigger.addEventListener("click", () => {
      const panel = document.getElementById(trigger.getAttribute("aria-controls"));
      const item = trigger.closest(".faq-item");
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!isOpen));
      item.dataset.open = String(!isOpen);
      panel.hidden = isOpen;
    });
  });

  const carousel = document.querySelector(".carousel-stage");
  if (carousel) {
    const cards = [...carousel.querySelectorAll(".testimonial-card")];
    const progress = document.querySelector(".carousel-progress");
    const progressBar = document.querySelector(".carousel-progress__bar");
    const pauseButton = document.querySelector("[data-carousel-pause]");
    const duration = 6500;
    let active = 0;
    let startedAt = Date.now();
    let paused = reducedMotion;
    let timer = null;
    let touchStartX = null;

    const render = () => {
      cards.forEach((card, index) => {
        const previous = (active - 1 + cards.length) % cards.length;
        const next = (active + 1) % cards.length;
        card.classList.toggle("is-active", index === active);
        card.classList.toggle("is-prev", index === previous);
        card.classList.toggle("is-next", index === next);
        card.setAttribute("aria-hidden", String(index !== active));
      });
      startedAt = Date.now();
      if (progressBar) progressBar.style.width = "0%";
      if (progress) progress.setAttribute("aria-valuenow", "0");
    };
    const move = (offset) => {
      active = (active + offset + cards.length) % cards.length;
      render();
    };
    const setPaused = (shouldPause) => {
      paused = shouldPause;
      pauseButton?.setAttribute("aria-pressed", String(paused));
      pauseButton?.setAttribute("aria-label", paused ? "Resume autoplay" : "Pause autoplay");
      if (paused) {
        if (timer) window.clearInterval(timer);
        timer = null;
      } else if (!timer) {
        startedAt = Date.now();
        timer = window.setInterval(tick, 100);
      }
    };
    const tick = () => {
      if (document.hidden) return;
      const percent = Math.min(100, ((Date.now() - startedAt) / duration) * 100);
      if (progressBar) progressBar.style.width = `${percent}%`;
      if (progress) progress.setAttribute("aria-valuenow", String(Math.round(percent)));
      if (percent >= 100) move(1);
    };

    document.querySelector("[data-carousel-prev]")?.addEventListener("click", () => move(-1));
    document.querySelector("[data-carousel-next]")?.addEventListener("click", () => move(1));
    pauseButton?.addEventListener("click", () => setPaused(!paused));
    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        move(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        move(1);
      }
    });
    carousel.addEventListener("touchstart", (event) => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    carousel.addEventListener("touchend", (event) => {
      if (touchStartX === null) return;
      const delta = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
      touchStartX = null;
    }, { passive: true });
    carousel.addEventListener("focusin", () => setPaused(true));
    carousel.addEventListener("focusout", (event) => {
      if (!carousel.contains(event.relatedTarget) && !reducedMotion) setPaused(false);
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !paused) startedAt = Date.now();
    });
    render();
    setPaused(reducedMotion);
  }

  document.querySelectorAll("[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector(".form-status");
      if (status) status.textContent = "This is a fictional demonstration. Your message has not been sent.";
      form.reset();
    });
  });

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const initResultsDeck = () => {
    const section = document.querySelector(".results-section");
    const pinTarget = section?.querySelector(".results-pin");
    const deck = section?.querySelector(".results-deck");
    if (!section || !pinTarget || !deck) return;

    const cards = [...deck.querySelectorAll("[data-deck-card]")];
    const counter = section.querySelector("[data-results-counter]");
    const prevBtn = section.querySelector("[data-results-prev]");
    const nextBtn = section.querySelector("[data-results-next]");
    if (!cards.length) return;

    const total = cards.length;
    const isDesktop = () => window.matchMedia("(min-width: 901px)").matches;
    let active = 0;
    let pinTrigger = null;
    const formatNum = (n) => String(n + 1).padStart(2, "0");

    const setControls = () => {
      if (counter) counter.textContent = `${formatNum(active)} / ${String(total).padStart(2, "0")}`;
      if (prevBtn) prevBtn.disabled = active === 0;
      if (nextBtn) nextBtn.disabled = active === total - 1;
    };

    const applyDeckState = (index, animate = true) => {
      active = Math.max(0, Math.min(total - 1, index));
      setControls();

      if (reducedMotion || !isDesktop()) {
        cards.forEach((card) => {
          card.classList.toggle("is-active", Number(card.dataset.deckCard) === active);
          card.setAttribute("aria-hidden", "false");
          card.style.removeProperty("opacity");
          card.style.removeProperty("transform");
          card.style.removeProperty("--deck-dim");
        });
        return;
      }

      const useGsap = Boolean(window.gsap);
      cards.forEach((card, i) => {
        const isCurrent = i === active;
        const depth = i - active;
        const img = card.querySelector(".deck-card__media img");
        const lines = [...card.querySelectorAll("[data-deck-line]")];

        card.classList.toggle("is-active", isCurrent);
        card.setAttribute("aria-hidden", String(!isCurrent));
        card.style.zIndex = String(depth < 0 ? total + 1 : total - depth);
        card.style.pointerEvents = isCurrent ? "auto" : "none";

        let targetY = 0;
        let targetScale = 1;
        let targetOpacity = 1;
        let targetDim = 0;

        if (depth < 0) {
          targetY = -92;
          targetScale = 0.96;
          targetOpacity = 0;
          targetDim = 0;
        } else if (depth > 0) {
          targetY = -22 * depth;
          targetScale = Math.max(0.8, 1 - 0.05 * depth);
          targetOpacity = 1;
          targetDim = Math.min(0.28, depth * 0.08);
        }

        if (useGsap) {
          const duration = animate ? 0.7 : 0;
          window.gsap.to(card, {
            y: targetY,
            scale: targetScale,
            opacity: targetOpacity,
            "--deck-dim": targetDim,
            duration,
            ease: "power3.out",
            overwrite: "auto"
          });
          if (img) {
            window.gsap.to(img, {
              scale: depth === 0 ? 1 : 1.08,
              y: depth === 0 ? 0 : 12,
              duration,
              ease: "power3.out",
              overwrite: "auto"
            });
          }
          if (lines.length) {
            if (isCurrent && animate) {
              window.gsap.fromTo(
                lines,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.06, overwrite: "auto" }
              );
            } else {
              window.gsap.set(lines, { opacity: 1, y: 0 });
            }
          }
        } else {
          card.style.transition = animate ? "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1)" : "none";
          card.style.transform = `translateY(${targetY}px) scale(${targetScale})`;
          card.style.opacity = String(targetOpacity);
          card.style.setProperty("--deck-dim", String(targetDim));
          if (img) {
            img.style.transform = depth === 0 ? "scale(1) translateY(0)" : "scale(1.08) translateY(12px)";
          }
        }
      });
    };

    const goToCard = (index) => {
      const target = Math.max(0, Math.min(total - 1, index));
      if (pinTrigger && isDesktop() && !reducedMotion) {
        const span = pinTrigger.end - pinTrigger.start;
        const progress = total > 1 ? target / (total - 1) : 0;
        const y = pinTrigger.start + span * progress + 1;
        window.scrollTo({ top: y, behavior: "smooth" });
      } else {
        applyDeckState(target, true);
      }
    };

    const setupPin = () => {
      if (pinTrigger) {
        pinTrigger.kill();
        pinTrigger = null;
      }
      if (reducedMotion || !isDesktop() || !window.gsap || !window.ScrollTrigger) {
        applyDeckState(active, false);
        return;
      }
      window.gsap.registerPlugin(window.ScrollTrigger);
      applyDeckState(active, false);

      pinTrigger = window.ScrollTrigger.create({
        trigger: section,
        start: "top top+=78",
        end: () => `+=${Math.max(960, (total - 1) * 480)}`,
        pin: pinTarget,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const nextIndex = Math.min(total - 1, Math.round(self.progress * (total - 1)));
          if (nextIndex !== active) applyDeckState(nextIndex, true);
        }
      });
      window.ScrollTrigger.refresh();
    };

    prevBtn?.addEventListener("click", () => goToCard(active - 1));
    nextBtn?.addEventListener("click", () => goToCard(active + 1));
    deck.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToCard(active - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goToCard(active + 1);
      }
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setupPin();
      }, 180);
    });

    applyDeckState(0, false);
    if (window.gsap && window.ScrollTrigger) setupPin();
    section._initResultsDeckPin = setupPin;
  };

  initResultsDeck();

  const initGlassTestimonials = () => {
    const section = document.querySelector(".testimonials-section");
    const stage = section?.querySelector(".glass-pills-stage");
    if (!section || !stage) return;

    const headingPill = section.querySelector(".glass-heading-pill");
    const cards = [...stage.querySelectorAll("[data-glass-card]")];
    const icons = [...section.querySelectorAll("[data-glass-float]")];
    const prevBtn = section.querySelector("[data-glass-prev]");
    const nextBtn = section.querySelector("[data-glass-next]");
    const pauseBtn = section.querySelector("[data-glass-pause]");
    if (!cards.length) return;

    let order = cards.map((_, i) => i); // order[slot] = cardIndex
    let paused = reducedMotion;
    let timer = null;
    let entranceDone = false;

    const isPhone = () => window.matchMedia("(max-width: 640px)").matches;
    const isMobile = () => window.matchMedia("(max-width: 991px)").matches;
    const slotTransform = (slot) => {
      if (isPhone()) {
        return { x: 0, rotation: 0 };
      }
      if (isMobile()) {
        return slot === 0
          ? { x: 0, rotation: -1.2 }
          : slot === 1
            ? { x: 0, rotation: 1.2 }
            : { x: 0, rotation: -1 };
      }
      return slot === 0
        ? { x: -14, rotation: -2 }
        : slot === 1
          ? { x: 14, rotation: 1.5 }
          : { x: -10, rotation: -1.5 };
    };

    const syncSlots = (animate = false) => {
      order.forEach((cardIndex, slot) => {
        const card = cards[cardIndex];
        card.dataset.slot = String(slot);
        card.style.zIndex = String(cards.length - slot);
        if (animate) stage.appendChild(card);
        if (window.gsap && animate && !reducedMotion) {
          const target = slotTransform(slot);
          window.gsap.fromTo(
            card,
            { y: slot === order.length - 1 ? -18 : 16, opacity: 0.78 },
            {
              x: target.x,
              y: 0,
              rotation: target.rotation,
              opacity: 1,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "transform,opacity"
            }
          );
        }
      });
    };

    const rotateDeck = (dir = 1) => {
      if (dir > 0) {
        order.push(order.shift());
      } else {
        order.unshift(order.pop());
      }
      syncSlots(true);
    };

    const stopTimer = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const startTimer = () => {
      stopTimer();
      if (paused || reducedMotion) return;
      timer = window.setInterval(() => {
        if (!document.hidden) rotateDeck(1);
      }, 5000);
    };

    const setPaused = (nextPaused) => {
      paused = nextPaused;
      if (pauseBtn) {
        pauseBtn.setAttribute("aria-pressed", String(paused));
        pauseBtn.setAttribute("aria-label", paused ? "Resume auto-rotation" : "Pause auto-rotation");
        pauseBtn.textContent = paused ? "▶" : "Ⅱ";
      }
      if (paused) stopTimer();
      else startTimer();
    };

    prevBtn?.addEventListener("click", () => { rotateDeck(-1); if (!paused) startTimer(); });
    nextBtn?.addEventListener("click", () => { rotateDeck(1); if (!paused) startTimer(); });
    pauseBtn?.addEventListener("click", () => setPaused(!paused));

    stage.addEventListener("mouseenter", stopTimer);
    stage.addEventListener("mouseleave", () => { if (!paused) startTimer(); });
    stage.addEventListener("focusin", stopTimer);
    stage.addEventListener("focusout", (e) => {
      if (!stage.contains(e.relatedTarget) && !paused) startTimer();
    });
    stage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        rotateDeck(-1);
        if (!paused) startTimer();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        rotateDeck(1);
        if (!paused) startTimer();
      }
    });

    const initMotion = () => {
      if (reducedMotion || !window.gsap || !window.ScrollTrigger || entranceDone) return;
      entranceDone = true;
      window.gsap.registerPlugin(window.ScrollTrigger);

      if (headingPill) {
        window.gsap.fromTo(
          headingPill,
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: section, start: "top 82%", once: true }
          }
        );
      }

      const startTilts = [-9, 8, -7];
      window.gsap.fromTo(
        cards,
        {
          y: 60,
          opacity: 0,
          rotation: (i) => isMobile() ? startTilts[i] * 0.45 : startTilts[i],
          x: (i) => slotTransform(i).x
        },
        {
          y: 0,
          opacity: 1,
          rotation: (i) => slotTransform(i).rotation,
          x: (i) => slotTransform(i).x,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.15,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: stage, start: "top 86%", once: true }
        }
      );

      icons.forEach((icon) => {
        const isLeft = icon.dataset.glassFloat === "left";
        const svg = icon.querySelector("svg");
        if (svg) {
          window.gsap.to(svg, {
            y: isLeft ? -12 : 12,
            rotation: isLeft ? 5 : -5,
            duration: 6,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true
          });
        }
        window.gsap.fromTo(
          icon,
          { y: isLeft ? -18 : 20 },
          {
            y: isLeft ? 22 : -24,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1
            }
          }
        );
      });
    };

    syncSlots(false);
    setPaused(reducedMotion);
    if (window.gsap && window.ScrollTrigger) initMotion();
    section._initGlassTestimonialsMotion = initMotion;
  };

  initGlassTestimonials();

  const initContactSplit = () => {
    const section = document.querySelector("#contact.contact-split");
    if (!section) return;

    const rows = [...section.querySelectorAll("[data-contact-row]")];
    const card = section.querySelector("[data-contact-card]");
    const sweep = section.querySelector(".contact-split__sweep");
    const formWrap = section.querySelector("[data-contact-form-wrap]");
    const form = section.querySelector("[data-contact-form]");
    const submitBtn = section.querySelector("[data-contact-submit]");
    const submitLabel = submitBtn?.querySelector(".cs-submit__label");
    const successBox = section.querySelector("[data-contact-success]");
    const resetBtn = section.querySelector("[data-contact-reset]");
    let motionDone = false;

    const setFieldError = (fieldEl, errorEl, message) => {
      if (!fieldEl || !errorEl) return;
      fieldEl.classList.toggle("has-error", Boolean(message));
      errorEl.textContent = message;
      const control = fieldEl.querySelector("input, select, textarea");
      if (control) control.setAttribute("aria-invalid", message ? "true" : "false");
    };

    const validateField = (control) => {
      const fieldEl = control.closest("[data-cs-field]");
      const errorEl = fieldEl?.querySelector(".cs-error");
      const val = control.value.trim();

      if (control.name === "name") {
        if (!val) return setFieldError(fieldEl, errorEl, "Please enter your name."), false;
      } else if (control.name === "email") {
        if (!val) return setFieldError(fieldEl, errorEl, "Please enter your email address."), false;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          return setFieldError(fieldEl, errorEl, "Please enter a valid email address."), false;
        }
      } else if (control.name === "phone" && val) {
        if (val.replace(/\D/g, "").length < 7) {
          return setFieldError(fieldEl, errorEl, "Please enter a valid phone number or leave blank."), false;
        }
      } else if (control.name === "matter") {
        if (!val) return setFieldError(fieldEl, errorEl, "Please choose a matter type."), false;
      } else if (control.name === "message") {
        if (val.length < 10) {
          return setFieldError(fieldEl, errorEl, "Please share at least 10 characters about how we can help."), false;
        }
      }

      setFieldError(fieldEl, errorEl, "");
      return true;
    };

    if (form) {
      const controls = [...form.querySelectorAll("input, select, textarea")];
      controls.forEach((control) => {
        control.addEventListener("blur", () => {
          if (control.value.trim() || control.required) validateField(control);
        });
        control.addEventListener("input", () => {
          const fieldEl = control.closest("[data-cs-field]");
          if (fieldEl?.classList.contains("has-error")) validateField(control);
        });
        control.addEventListener("change", () => {
          const fieldEl = control.closest("[data-cs-field]");
          if (fieldEl && control.tagName === "SELECT") {
            fieldEl.classList.add("is-filled");
          }
          if (fieldEl?.classList.contains("has-error")) validateField(control);
        });
      });

      form.addEventListener("submit", (event) => {
        event.preventDefault();
        let firstInvalid = null;
        let valid = true;
        controls.forEach((control) => {
          const ok = validateField(control);
          if (!ok) {
            valid = false;
            if (!firstInvalid) firstInvalid = control;
          }
        });
        if (!valid) {
          firstInvalid?.focus();
          return;
        }

        if (submitBtn) submitBtn.disabled = true;
        if (submitLabel) submitLabel.textContent = "Sending…";

        window.setTimeout(() => {
          if (formWrap && successBox) {
            if (window.gsap && !reducedMotion) {
              window.gsap.to(formWrap, {
                opacity: 0,
                y: -14,
                duration: 0.35,
                ease: "power3.out",
                onComplete: () => {
                  formWrap.hidden = true;
                  successBox.hidden = false;
                  window.gsap.fromTo(
                    successBox,
                    { opacity: 0, y: 18 },
                    { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", clearProps: "transform,opacity" }
                  );
                }
              });
            } else {
              formWrap.hidden = true;
              successBox.hidden = false;
            }
          }
          form.reset();
          if (submitBtn) submitBtn.disabled = false;
          if (submitLabel) submitLabel.textContent = "Send message";
        }, reducedMotion ? 100 : 750);
      });
    }

    resetBtn?.addEventListener("click", () => {
      if (!formWrap || !successBox) return;
      successBox.hidden = true;
      formWrap.hidden = false;
      if (window.gsap && !reducedMotion) {
        window.gsap.fromTo(
          formWrap,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", clearProps: "transform,opacity" }
        );
      }
      form?.querySelector("input")?.focus();
    });

    const initMotion = () => {
      if (reducedMotion || !window.gsap || !window.ScrollTrigger || motionDone) return;
      motionDone = true;
      window.gsap.registerPlugin(window.ScrollTrigger);

      if (rows.length) {
        window.gsap.fromTo(
          rows,
          { x: -36, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.15,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: section, start: "top 78%", once: true }
          }
        );
      }

      if (card) {
        window.gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: section, start: "top 78%", once: true }
          }
        );
      }

      if (sweep) {
        window.gsap.fromTo(
          sweep,
          { xPercent: 0, opacity: 0 },
          {
            xPercent: 420,
            opacity: 0.9,
            duration: 1.35,
            ease: "power3.out",
            delay: 0.25,
            onComplete: () => window.gsap.set(sweep, { opacity: 0 }),
            scrollTrigger: { trigger: section, start: "top 78%", once: true }
          }
        );
      }
    };

    if (window.gsap && window.ScrollTrigger) initMotion();
    section._initContactSplitMotion = initMotion;
  };

  initContactSplit();

  const initPrinciplesAccordion = () => {
    const strip = document.querySelector(".principles-strip");
    const root = strip?.querySelector("[data-principles]");
    if (!strip || !root) return;

    const panels = [...root.querySelectorAll("[data-principle-panel]")];
    const buttons = [...root.querySelectorAll("[data-principle-btn]")];
    if (!panels.length) return;

    let active = 0;
    let userInteracted = false;
    let hoverPaused = false;
    let timer = null;
    let motionDone = false;

    const isDesktop = () => window.matchMedia("(min-width: 901px)").matches;

    const activate = (index, fromUser = false) => {
      active = (index + panels.length) % panels.length;
      if (fromUser) {
        userInteracted = true;
        stopTimer();
      }
      panels.forEach((panel, i) => {
        const isCurrent = i === active;
        panel.classList.toggle("is-active", isCurrent);
        const btn = panel.querySelector("[data-principle-btn]");
        if (btn) btn.setAttribute("aria-expanded", String(isCurrent));
      });
    };

    const stopTimer = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const startTimer = () => {
      stopTimer();
      if (reducedMotion || userInteracted || hoverPaused) return;
      timer = window.setInterval(() => {
        if (!document.hidden && !userInteracted && !hoverPaused) {
          activate(active + 1, false);
        }
      }, 5000);
    };

    let hoverIntent = null;
    panels.forEach((panel, i) => {
      panel.addEventListener("mouseenter", () => {
        if (!isDesktop() || i === active) return;
        window.clearTimeout(hoverIntent);
        hoverIntent = window.setTimeout(() => activate(i, true), 90);
      });
      panel.addEventListener("mouseleave", () => {
        window.clearTimeout(hoverIntent);
      });
    });

    buttons.forEach((btn, i) => {
      btn.addEventListener("click", () => activate(i, true));
      btn.addEventListener("focus", () => activate(i, true));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const next = (i + 1) % buttons.length;
          buttons[next].focus();
          activate(next, true);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = (i - 1 + buttons.length) % buttons.length;
          buttons[prev].focus();
          activate(prev, true);
        }
      });
    });

    root.addEventListener("mouseenter", () => { hoverPaused = true; stopTimer(); });
    root.addEventListener("mouseleave", () => { hoverPaused = false; if (!userInteracted) startTimer(); });
    root.addEventListener("focusin", () => { hoverPaused = true; stopTimer(); });
    root.addEventListener("focusout", (e) => {
      if (!root.contains(e.relatedTarget)) {
        hoverPaused = false;
        if (!userInteracted) startTimer();
      }
    });

    const initMotion = () => {
      if (reducedMotion || !window.gsap || !window.ScrollTrigger || motionDone) return;
      motionDone = true;
      window.gsap.registerPlugin(window.ScrollTrigger);

      const shapes = [...strip.querySelectorAll(".principle-panel__icon svg path, .principle-panel__icon svg circle, .principle-panel__icon svg rect")];
      shapes.forEach((shape) => {
        if (typeof shape.getTotalLength === "function") {
          const len = shape.getTotalLength();
          window.gsap.set(shape, { strokeDasharray: len, strokeDashoffset: len });
        }
      });

      const tl = window.gsap.timeline({
        scrollTrigger: { trigger: strip, start: "top 88%", once: true }
      });

      tl.fromTo(
        panels,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.12, clearProps: "transform,opacity" }
      );

      if (shapes.length) {
        tl.to(shapes, { strokeDashoffset: 0, duration: 0.85, ease: "power3.out", stagger: 0.06 }, "-=0.45");
      }

      const nums = [...strip.querySelectorAll("[data-principle-num]")];
      nums.forEach((numEl, idx) => {
        const target = Number(numEl.dataset.principleNum) || idx + 1;
        const counter = { val: 0 };
        numEl.textContent = "00";
        tl.to(counter, {
          val: target,
          duration: 0.75,
          ease: "power3.out",
          snap: { val: 1 },
          onUpdate: () => {
            numEl.textContent = String(Math.round(counter.val)).padStart(2, "0");
          }
        }, idx === 0 ? "-=0.7" : "<0.1");
      });

      const activeSweep = panels[active]?.querySelector(".principle-panel__sweep");
      if (activeSweep) {
        tl.fromTo(
          activeSweep,
          { xPercent: 0, opacity: 0 },
          {
            xPercent: 430,
            opacity: 0.85,
            duration: 1.15,
            ease: "power3.out",
            onComplete: () => window.gsap.set(activeSweep, { opacity: 0 })
          },
          "-=0.35"
        );
      }
    };

    activate(0, false);
    startTimer();
    if (window.gsap && window.ScrollTrigger) initMotion();
    strip._initPrinciplesMotion = initMotion;
  };

  initPrinciplesAccordion();

  const initOfficeCard = () => {
    const card = document.querySelector("[data-office-card]");
    if (!card) return;
    const rows = [...card.querySelectorAll("[data-office-row]")];
    const icons = [...card.querySelectorAll(".office-row__icon")];
    const sweep = card.querySelector(".office-card__sweep");
    let motionDone = false;

    const initMotion = () => {
      if (reducedMotion || !window.gsap || !window.ScrollTrigger || motionDone) return;
      motionDone = true;
      window.gsap.registerPlugin(window.ScrollTrigger);

      const tl = window.gsap.timeline({
        scrollTrigger: { trigger: card, start: "top 85%", once: true }
      });

      tl.fromTo(
        card,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", clearProps: "transform,opacity" }
      );

      if (rows.length) {
        tl.fromTo(
          rows,
          { x: -24, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.12, clearProps: "transform,opacity" },
          "-=0.45"
        );
      }

      if (icons.length) {
        tl.fromTo(
          icons,
          { scale: 0.8 },
          { scale: 1, duration: 0.5, ease: "power3.out", stagger: 0.12, clearProps: "transform" },
          "<"
        );
      }

      if (sweep) {
        tl.fromTo(
          sweep,
          { xPercent: 0, opacity: 0 },
          {
            xPercent: 440,
            opacity: 0.9,
            duration: 1.25,
            ease: "power3.out",
            onComplete: () => window.gsap.set(sweep, { opacity: 0 })
          },
          "-=0.55"
        );
      }
    };

    if (window.gsap && window.ScrollTrigger) initMotion();
    card._initOfficeCardMotion = initMotion;
  };

  initOfficeCard();

  const animatePage = () => {
    if (reducedMotion || !window.gsap || !window.ScrollTrigger) return;
    window.gsap.registerPlugin(window.ScrollTrigger);
    document.querySelectorAll("main > section:not(.hero):not(.results-section):not(.testimonials-section):not(.contact-split)").forEach((section) => {
      window.gsap.fromTo(section, { y: 24, opacity: 0.72 }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: section, start: "top 88%", once: true }
      });
    });
    const officeCard = document.querySelector("[data-office-card]");
    if (typeof officeCard?._initOfficeCardMotion === "function") {
      officeCard._initOfficeCardMotion();
    }
    const principlesStrip = document.querySelector(".principles-strip");
    if (typeof principlesStrip?._initPrinciplesMotion === "function") {
      principlesStrip._initPrinciplesMotion();
    }
    const resultsSection = document.querySelector(".results-section");
    if (typeof resultsSection?._initResultsDeckPin === "function") {
      resultsSection._initResultsDeckPin();
    }
    const testimonialsSection = document.querySelector(".testimonials-section");
    if (typeof testimonialsSection?._initGlassTestimonialsMotion === "function") {
      testimonialsSection._initGlassTestimonialsMotion();
    }
    const contactSection = document.querySelector("#contact.contact-split");
    if (typeof contactSection?._initContactSplitMotion === "function") {
      contactSection._initContactSplitMotion();
    }
  };
  if (window.gsap && window.ScrollTrigger) {
    animatePage();
  } else if (!reducedMotion) {
    const loadScript = (src) => new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Unable to load motion library: ${src}`));
      document.head.append(script);
    });
    loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js")
      .then(() => loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"))
      .then(animatePage)
      .catch((error) => console.error(error));
  }

  document.documentElement.classList.add("js");
})();
