(function () {
  "use strict";

  var doc = document;
  var header = doc.getElementById("site-header");
  var toggle = doc.querySelector(".nav-toggle");
  var nav = doc.getElementById("site-nav");

  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (toggle && nav) {
    var closeNav = function () {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-active");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Otvori navigaciju");
    };

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-active", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Zatvori navigaciju" : "Otvori navigaciju");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
  }

  var revealItems = doc.querySelectorAll("[data-reveal]");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    revealItems.forEach(function (item) { observer.observe(item); });
  }

  var form = doc.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = form.getAttribute("data-email") || "davor@pagenorma.eu";
      var name = form.elements.name.value.trim();
      var sender = form.elements.email.value.trim();
      var topic = form.elements.topic.value;
      var message = form.elements.message.value.trim();
      var subject = topic + " — " + name;
      var body = "Ime / izdavač: " + name + "\n" +
        "E-mail: " + sender + "\n" +
        "Vrsta upita: " + topic + "\n\n" +
        message;
      var note = doc.getElementById("form-note");

      window.location.href = "mailto:" + email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (note) {
        note.textContent = "Otvaramo vašu e-mail aplikaciju… Ako se ne otvori, pišite nam na " + email + ".";
        note.classList.add("is-active");
      }
    });
  }
})();
