/* Thermofis – kleine Ergänzungen zum Seitenskript (Menü, Slider-Pfeile). Kein Tracking, keine Drittanbieter. */
(function () {
  "use strict";

  // Mobiles Menü: Body-Scroll sperren, aria-expanded pflegen, bei Link-Klick / Escape schließen
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("navToggle");
  if (nav && toggle) {
    var sync = function () {
      var open = nav.classList.contains("open");
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    };
    new MutationObserver(sync).observe(nav, { attributes: true, attributeFilter: ["class"] });
    var close = function () {
      nav.classList.remove("open");
      toggle.classList.remove("open");
    };
    nav.querySelectorAll(".nav__menu a, .nav__cta a").forEach(function (a) {
      a.addEventListener("click", close);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { close(); toggle.focus(); }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1100 && nav.classList.contains("open")) close();
    });
    sync();
  }

  // Horizontale Leisten: Pfeile am Anfang/Ende ausblenden
  function edgeState(wrapper, track) {
    if (!wrapper || !track) return;
    var update = function () {
      var max = track.scrollWidth - track.clientWidth - 2;
      wrapper.classList.toggle("is-start", track.scrollLeft <= 2);
      wrapper.classList.toggle("is-end", track.scrollLeft >= max);
    };
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("load", update);
    update();
  }
  var reviews = document.getElementById("reviewsTrack");
  if (reviews) edgeState(reviews.closest(".reviews-cards"), reviews);
  var gallery = document.getElementById("galleryTrack");
  if (gallery) edgeState(gallery.closest(".gallery"), gallery);

  // Scroll-Schritt an Kartenbreite anpassen
  function step(track) {
    var card = track && track.firstElementChild;
    return card ? card.getBoundingClientRect().width + 16 : 340;
  }
  document.querySelectorAll("[data-scroll]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var track = document.getElementById(btn.getAttribute("data-scroll"));
      if (!track) return;
      var dir = btn.getAttribute("data-dir") === "prev" ? -1 : 1;
      track.scrollBy({ left: dir * step(track), behavior: "smooth" });
    });
  });
})();

/* ---------- Galerie: Vollbild-Ansicht ---------- */
(function () {
  "use strict";
  // Galerie: Vollbild-Ansicht mit Pfeilen, Tastatur und Wischen
  var gitems = Array.prototype.slice.call(document.querySelectorAll(".gallery__item"));
  if (gitems.length) {
    var lb = document.createElement("div");
    lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Projektfoto");
    var chev = function (d) { return '<svg fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><polyline points="' + d + '"></polyline></svg>'; };
    lb.innerHTML = '<figure class="lightbox__fig"><img class="lightbox__img" alt=""/><figcaption class="lightbox__cap"></figcaption><span class="lightbox__count"></span></figure>' +
      '<button type="button" class="lightbox__btn lightbox__close" aria-label="Schließen"><svg fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>' +
      '<button type="button" class="lightbox__btn lightbox__prev" aria-label="Vorheriges Foto">' + chev("15 18 9 12 15 6") + '</button>' +
      '<button type="button" class="lightbox__btn lightbox__next" aria-label="Nächstes Foto">' + chev("9 18 15 12 9 6") + '</button>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector(".lightbox__img"), lbCap = lb.querySelector(".lightbox__cap"), lbCount = lb.querySelector(".lightbox__count");
    var idx = 0, lastFocus = null;
    var render = function () {
      var im = gitems[idx].querySelector("img");
      lbImg.src = im.currentSrc || im.src; lbImg.alt = im.alt; lbCap.textContent = im.alt;
      lbCount.textContent = (idx + 1) + " / " + gitems.length;
    };
    var open = function (i) { idx = i; render(); lastFocus = document.activeElement; lb.classList.add("is-open"); document.body.style.overflow = "hidden"; lb.querySelector(".lightbox__close").focus(); };
    var close = function () { lb.classList.remove("is-open"); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); };
    var move = function (d) { idx = (idx + d + gitems.length) % gitems.length; render(); };
    gitems.forEach(function (it, i) {
      it.setAttribute("tabindex", "0"); it.setAttribute("role", "button");
      it.setAttribute("aria-label", "Foto vergrößern: " + (it.querySelector("img") || {}).alt);
      it.addEventListener("click", function () { open(i); });
      it.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); } });
    });
    lb.querySelector(".lightbox__close").addEventListener("click", close);
    lb.querySelector(".lightbox__prev").addEventListener("click", function () { move(-1); });
    lb.querySelector(".lightbox__next").addEventListener("click", function () { move(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") move(-1); else if (e.key === "ArrowRight") move(1);
    });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1); sx = null; });
  }
})();
