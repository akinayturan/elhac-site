/* ============ El HAC – vanilla JS ============ */
(function () {
  "use strict";

  /* ---------- Header on scroll ---------- */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 30);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Hero background slider ---------- */
  var heroSlides = [
    "assets/img/art-beeskull-1.jpg",
    "assets/img/art-vodkaskull-1.jpg",
    "assets/img/art-beeskull-2.jpg",
    "assets/img/art-beeskull-3.jpg",
    "assets/img/art-vodkaskull-2.jpg"
  ];
  var heroBg = document.getElementById("heroSlider");
  var heroIndex = 0;
  function showHero(i) {
    heroBg.style.backgroundImage = "url('" + heroSlides[i] + "')";
    heroBg.classList.remove("visible");
    // force reflow so the fade re-triggers
    void heroBg.offsetWidth;
    heroBg.classList.add("visible");
  }
  showHero(0);
  setInterval(function () {
    heroIndex = (heroIndex + 1) % heroSlides.length;
    showHero(heroIndex);
  }, 6000);

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var groups = [];
  document.querySelectorAll("[data-lightbox]").forEach(function (grid) {
    var items = Array.prototype.map.call(grid.querySelectorAll("img"), function (img) {
      return img.src;
    });
    groups.push(items);
    grid.querySelectorAll(".gallery-item").forEach(function (item, idx) {
      item.addEventListener("click", function () {
        openLightbox(items, idx);
      });
    });
  });

  var currentGroup = [];
  var currentIndex = 0;
  function openLightbox(group, index) {
    currentGroup = group;
    currentIndex = index;
    lightboxImg.src = group[index];
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function step(delta) {
    currentIndex = (currentIndex + delta + currentGroup.length) % currentGroup.length;
    lightboxImg.src = currentGroup[currentIndex];
  }
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", function () { step(-1); });
  document.getElementById("lightboxNext").addEventListener("click", function () { step(1); });
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* ---------- Contact form (mailto) ---------- */
  var form = document.getElementById("contactForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var data = new FormData(form);
    var body =
      "Name: " + data.get("name") +
      "\nEmail: " + data.get("email") +
      "\nTelefon: " + (data.get("tel") || "-") +
      "\nThema: " + data.get("topic") +
      "\n\nNachricht:\n" + data.get("message");
    var subject = encodeURIComponent("[elhac.com] " + data.get("topic"));
    window.location.href =
      "mailto:office@elhac.com?subject=" + subject + "&body=" + encodeURIComponent(body);
  });
})();
