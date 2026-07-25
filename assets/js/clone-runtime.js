(() => {
  const ready = (callback) => document.readyState === "loading"
    ? document.addEventListener("DOMContentLoaded", callback, { once: true })
    : callback();

  ready(() => {
    const promotionInterval = 30 * 60 * 1000;
    const promotionLastShownKey = "kstarNailsPromotionLastShown";
    let shouldShowPromotion = true;
    try {
      const lastShown = Number(window.localStorage.getItem(promotionLastShownKey));
      shouldShowPromotion = !Number.isFinite(lastShown) || Date.now() - lastShown >= promotionInterval;
    } catch {
      // Show the promotion when storage is unavailable (for example in a restricted browser mode).
    }

    if (shouldShowPromotion && !document.querySelector(".clone-promotion-modal")) {
      const promotionModal = document.createElement("div");
      promotionModal.className = "clone-promotion-modal";
      promotionModal.setAttribute("role", "dialog");
      promotionModal.setAttribute("aria-modal", "true");
      promotionModal.setAttribute("aria-label", "KSTAR NAILS promotion");
      promotionModal.innerHTML =
        '<img src="assets/images/kstar-nails-pop-up.jpg" alt="KSTAR NAILS special promotion">';
      document.body.append(promotionModal);
      try {
        window.localStorage.setItem(promotionLastShownKey, String(Date.now()));
      } catch {
        // The popup remains usable even when the browser blocks local storage.
      }

      const closePromotion = () => promotionModal.remove();
      promotionModal.addEventListener("click", (event) => {
        if (event.target === promotionModal) closePromotion();
      });
      promotionModal.querySelector("img").addEventListener("error", closePromotion);
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && promotionModal.isConnected) closePromotion();
      });
    }

    document.querySelectorAll(".clone-recovered-slider").forEach((slider) => {
      const slides = Array.from(slider.querySelectorAll(".et_pb_slide"));
      if (!slides.length) return;
      let controllers = slider.querySelector(".et-pb-controllers");
      if (!controllers && slides.length > 1) {
        controllers = document.createElement("div");
        controllers.className = "et-pb-controllers";
        slides.forEach((_, index) => {
          const control = document.createElement("a");
          control.href = "#";
          control.textContent = String(index + 1);
          control.setAttribute("aria-label", "Show slide " + (index + 1));
          controllers.append(control);
        });
        slider.append(controllers);
      }

      let arrows = slider.querySelector(".et-pb-slider-arrows");
      if (!arrows && slides.length > 1) {
        arrows = document.createElement("div");
        arrows.className = "et-pb-slider-arrows";
        arrows.innerHTML =
          '<a class="et-pb-arrow-prev" href="#" aria-label="Previous slide"><span>Previous</span></a>' +
          '<a class="et-pb-arrow-next" href="#" aria-label="Next slide"><span>Next</span></a>';
        slider.append(arrows);
      }

      const controls = controllers ? Array.from(controllers.querySelectorAll("a")) : [];
      let activeIndex = Math.max(0, slides.findIndex((slide) => slide.classList.contains("clone-active-slide")));
      const show = (index) => {
        activeIndex = (index + slides.length) % slides.length;
        slides.forEach((slide, slideIndex) => {
          const active = slideIndex === activeIndex;
          slide.classList.toggle("clone-active-slide", active);
          slide.classList.toggle("et-pb-active-slide", active);
          slide.setAttribute("aria-hidden", active ? "false" : "true");
        });
        controls.forEach((control, controlIndex) => {
          const active = controlIndex === activeIndex;
          control.classList.toggle("et-pb-active-control", active);
          if (active) control.setAttribute("aria-current", "true");
          else control.removeAttribute("aria-current");
        });
      };
      controls.forEach((control, index) => {
        control.addEventListener("click", (event) => {
          event.preventDefault();
          show(index);
        });
      });
      arrows?.querySelector(".et-pb-arrow-prev")?.addEventListener("click", (event) => {
        event.preventDefault();
        show(activeIndex - 1);
      });
      arrows?.querySelector(".et-pb-arrow-next")?.addEventListener("click", (event) => {
        event.preventDefault();
        show(activeIndex + 1);
      });
      show(activeIndex);
      slider.addEventListener("clone:next", () => show(activeIndex + 1));
      if (slides.length > 1 && slider.classList.contains("et_slider_auto") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const speedClass = Array.from(slider.classList).find((name) => name.startsWith("et_slider_speed_"));
        const speed = Math.max(2500, Number(speedClass?.replace("et_slider_speed_", "")) || 8000);
        setInterval(() => show(activeIndex + 1), speed);
      }
    });

    document.querySelectorAll(".clone-recovered-mobile-menu").forEach((menu) => {
      const toggle = menu.querySelector(".mobile_menu_bar");
      if (!toggle) return;
      let panel = menu.querySelector(".et_mobile_menu");
      if (!panel) {
        const desktopMenu = menu.querySelector(".et_pb_menu__menu ul");
        const mobileNav = menu.querySelector(".et_mobile_nav_menu .mobile_nav");
        if (desktopMenu && mobileNav) {
          panel = desktopMenu.cloneNode(true);
          panel.removeAttribute("id");
          panel.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));
          panel.classList.remove("et-menu", "nav");
          panel.classList.add("et_mobile_menu");
          mobileNav.append(panel);
        }
      }
      if (!panel) return;
      const panelId = panel.id || "clone-mobile-menu-" + Math.random().toString(36).slice(2, 9);
      panel.id = panelId;
      toggle.setAttribute("role", toggle.getAttribute("role") || "button");
      toggle.setAttribute("tabindex", toggle.getAttribute("tabindex") || "0");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", panelId);
      panel.setAttribute("aria-hidden", "true");
      const activate = () => {
        const open = menu.classList.toggle("clone-menu-open");
        toggle.setAttribute("aria-expanded", String(open));
        panel.setAttribute("aria-hidden", String(!open));
      };
      toggle.addEventListener("click", activate);
      toggle.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate();
        }
      });
      panel.addEventListener("click", (event) => {
        if (event.target.closest("a") && menu.classList.contains("clone-menu-open")) activate();
      });
    });

    document.querySelectorAll(".clone-recovered-sticky").forEach((sticky) => {
      const placeholder = document.createElement("div");
      placeholder.className = "clone-sticky-placeholder";
      placeholder.hidden = true;
      sticky.before(placeholder);
      const initialRect = sticky.getBoundingClientRect();
      const threshold = Math.max(0, initialRect.top + window.scrollY);
      const sync = () => {
        const active = window.scrollY > threshold;
        if (active) {
          const rect = placeholder.hidden
            ? sticky.getBoundingClientRect()
            : placeholder.getBoundingClientRect();
          sticky.style.setProperty("--clone-sticky-left", rect.left + "px");
          sticky.style.setProperty("--clone-sticky-width", rect.width + "px");
          placeholder.style.height = sticky.offsetHeight + "px";
        }
        placeholder.hidden = !active;
        sticky.classList.toggle("clone-sticky-active", active);
        sticky.dataset.cloneStickyActive = String(active);
      };
      window.addEventListener("scroll", sync, { passive: true });
      window.addEventListener("resize", sync);
      sync();
    });

    document.querySelectorAll(".clone-recovered-read-more").forEach((wrapper, index) => {
      if (wrapper.querySelector(".pa-text-expand-button")) return;
      const content = wrapper.querySelector(".et_pb_text_inner");
      if (!content) return;
      const expandLabel = wrapper.dataset.cloneExpandLabel || "Read More";
      const collapseLabel = wrapper.dataset.cloneCollapseLabel || "Close";
      const contentId = content.id || "clone-read-more-" + index;
      content.id = contentId;
      const controls = document.createElement("div");
      controls.className = "pa-text-expand-button";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "pa-text-collapse-button";
      button.textContent = expandLabel;
      button.setAttribute("aria-controls", contentId);
      button.setAttribute("aria-expanded", "false");
      button.addEventListener("click", () => {
        const expanded = content.classList.toggle("pa-text-toggle-expanded");
        button.textContent = expanded ? collapseLabel : expandLabel;
        button.setAttribute("aria-expanded", String(expanded));
      });
      controls.append(button);
      wrapper.append(controls);
    });

    document.querySelectorAll(".clone-recovered-clickable[data-clone-href]").forEach((element) => {
      element.dataset.cloneClickBound = "true";
      if (!element.hasAttribute("tabindex")) element.tabIndex = 0;
      if (!element.hasAttribute("role")) element.setAttribute("role", "link");
      const activate = () => {
        const href = element.dataset.cloneHref;
        const target = element.dataset.cloneTarget || "_self";
        if (!href) return;
        if (target === "_blank") window.open(href, "_blank", "noopener");
        else window.location.assign(href);
      };
      element.addEventListener("click", (event) => {
        if (event.target.closest("a, button, input, select, textarea, summary")) return;
        activate();
      });
      element.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        activate();
      });
    });

    document.querySelectorAll(".clone-recovered-gallery a[href], a.et_pb_lightbox_image[href]").forEach((link) => {
      if (link.dataset.cloneLightboxBound === "true") return;
      link.dataset.cloneLightboxBound = "true";
      link.addEventListener("click", (event) => {
        const image = link.querySelector("img");
        const href = link.href;
        if (!image || !href) return;
        event.preventDefault();
        let lightbox = document.querySelector(".clone-lightbox");
        if (!lightbox) {
          lightbox = document.createElement("div");
          lightbox.className = "clone-lightbox";
          lightbox.hidden = true;
          lightbox.innerHTML = '<button type="button" aria-label="Close">&times;</button><img alt="">';
          document.body.append(lightbox);
          const close = () => {
            lightbox.hidden = true;
            lightbox.classList.remove("clone-lightbox-open");
          };
          lightbox.addEventListener("click", (closeEvent) => {
            if (closeEvent.target === lightbox || closeEvent.target.tagName === "BUTTON") close();
          });
          document.addEventListener("keydown", (keyEvent) => {
            if (keyEvent.key === "Escape" && !lightbox.hidden) close();
          });
        }
        lightbox.querySelector("img").src = href;
        lightbox.querySelector("img").alt = image.alt || "Gallery image";
        lightbox.classList.remove("clone-lightbox-open");
        lightbox.hidden = false;
        void lightbox.offsetWidth;
        lightbox.classList.add("clone-lightbox-open");
      });
    });
  });
})();
