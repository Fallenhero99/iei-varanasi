/* =====================================================================
   IEI Varanasi Local Centre — Shared JavaScript (vanilla)
   Handles: mobile nav, dropdown accordions, hero slider,
            gallery lightbox, contact form UX, footer year.
   Every feature guards for the presence of its elements, so this one
   file can be safely included on every page.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------------
     1. MOBILE NAVIGATION (hamburger + backdrop)
     --------------------------------------------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".nav-menu");
  var backdrop = document.querySelector(".nav-backdrop");

  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("is-open");
    if (toggle) toggle.classList.remove("is-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    if (backdrop) backdrop.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (backdrop) backdrop.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
  }
  if (backdrop) backdrop.addEventListener("click", closeMenu);

  // Close menu on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------------------------------------------------------------
     2. DROPDOWN AS ACCORDION ON MOBILE
     On desktop the dropdown is hover-based (CSS). On mobile
     (<768px) tapping the parent toggles the sub-menu.
     --------------------------------------------------------------- */
  var dropParents = document.querySelectorAll(".nav-menu > li.has-drop > a");
  dropParents.forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (window.innerWidth <= 767) {
        e.preventDefault();
        var li = link.parentElement;
        li.classList.toggle("is-expanded");
      }
    });
  });

  // Reset accordion state when resizing up to desktop
  window.addEventListener("resize", function () {
    if (window.innerWidth > 767) {
      closeMenu();
      document.querySelectorAll(".nav-menu > li.is-expanded")
        .forEach(function (li) { li.classList.remove("is-expanded"); });
    }
  });

  /* ---------------------------------------------------------------
     3. HERO SLIDER (home page only)
     --------------------------------------------------------------- */
  var slider = document.querySelector("[data-slider]");
  if (slider) {
    var slides = Array.prototype.slice.call(slider.querySelectorAll(".hero__slide"));
    var dotsWrap = slider.querySelector(".hero__dots");
    var current = 0;
    var timer = null;
    var INTERVAL = 5500;

    // build dots
    slides.forEach(function (_, i) {
      var b = document.createElement("button");
      b.className = "hero__dot" + (i === 0 ? " is-active" : "");
      b.setAttribute("aria-label", "Go to slide " + (i + 1));
      b.addEventListener("click", function () { goTo(i); resetTimer(); });
      dotsWrap.appendChild(b);
    });
    var dots = Array.prototype.slice.call(dotsWrap.children);

    function goTo(n) {
      slides[current].classList.remove("is-active");
      dots[current].classList.remove("is-active");
      current = (n + slides.length) % slides.length;
      slides[current].classList.add("is-active");
      dots[current].classList.add("is-active");
    }
    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function startTimer() { timer = setInterval(next, INTERVAL); }
    function resetTimer() { clearInterval(timer); startTimer(); }

    var nextBtn = slider.querySelector(".hero__btn--next");
    var prevBtn = slider.querySelector(".hero__btn--prev");
    if (nextBtn) nextBtn.addEventListener("click", function () { next(); resetTimer(); });
    if (prevBtn) prevBtn.addEventListener("click", function () { prev(); resetTimer(); });

    // pause on hover
    slider.addEventListener("mouseenter", function () { clearInterval(timer); });
    slider.addEventListener("mouseleave", startTimer);

    startTimer();
  }

  /* ---------------------------------------------------------------
     4. GALLERY LIGHTBOX
     --------------------------------------------------------------- */
  var galleryFigs = document.querySelectorAll("[data-gallery] figure");
  if (galleryFigs.length) {
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML =
      '<button class="lightbox__close" aria-label="Close">&times;</button>' +
      '<button class="lightbox__nav lightbox__nav--prev" aria-label="Previous">&#10094;</button>' +
      '<img alt="Gallery image">' +
      '<button class="lightbox__nav lightbox__nav--next" aria-label="Next">&#10095;</button>';
    document.body.appendChild(lb);

    var lbImg = lb.querySelector("img");
    var items = Array.prototype.slice.call(galleryFigs);
    var idx = 0;

    function showLb(i) {
      idx = (i + items.length) % items.length;
      var img = items[idx].querySelector("img");
      lbImg.src = img.getAttribute("src");
      lbImg.alt = img.getAttribute("alt") || "Gallery image";
      lb.classList.add("is-open");
    }
    items.forEach(function (fig, i) {
      fig.addEventListener("click", function () { showLb(i); });
    });
    lb.querySelector(".lightbox__close").addEventListener("click", function () { lb.classList.remove("is-open"); });
    lb.querySelector(".lightbox__nav--next").addEventListener("click", function () { showLb(idx + 1); });
    lb.querySelector(".lightbox__nav--prev").addEventListener("click", function () { showLb(idx - 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.classList.remove("is-open"); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") lb.classList.remove("is-open");
      if (e.key === "ArrowRight") showLb(idx + 1);
      if (e.key === "ArrowLeft") showLb(idx - 1);
    });
  }

  /* ---------------------------------------------------------------
     5. CONTACT FORM — friendly UX
     NOTE: real submission goes to Formspree once the endpoint key
     is added to the form's `action` attribute in contact.html.
     This just prevents an ugly redirect and shows a status message
     when the key hasn't been filled in yet.
     --------------------------------------------------------------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      var action = form.getAttribute("action") || "";
      // If the Formspree key placeholder is still present, block send.
      if (action.indexOf("your-form-id") !== -1 || action.trim() === "") {
        e.preventDefault();
        if (status) {
          status.textContent =
            "⚠ Demo mode: add your Formspree endpoint to the form's action attribute to enable sending.";
          status.style.color = "#7a5c00";
        }
        return;
      }
      // Otherwise let Formspree AJAX handle it for a no-reload experience.
      e.preventDefault();
      var data = new FormData(form);
      if (status) { status.textContent = "Sending…"; status.style.color = ""; }
      fetch(action, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) {
          if (r.ok) {
            form.reset();
            if (status) { status.textContent = "✔ Thank you! Your message has been sent."; status.style.color = "#1b7d3f"; }
          } else {
            if (status) { status.textContent = "✖ Sorry, something went wrong. Please try again."; status.style.color = "#b3261e"; }
          }
        })
        .catch(function () {
          if (status) { status.textContent = "✖ Network error. Please try again later."; status.style.color = "#b3261e"; }
        });
    });
  }

  /* ---------------------------------------------------------------
     6. FOOTER — current year
     --------------------------------------------------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
