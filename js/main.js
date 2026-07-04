/* Nimbus — interactions */
(function () {
  "use strict";

  /* ---- Mobile menu ---- */
  var menuToggle = document.getElementById("menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");

  menuToggle.addEventListener("click", function () {
    var isOpen = mobileMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  mobileMenu.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      mobileMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---- Billing toggle (monthly / yearly) ---- */
  var billingSwitch = document.getElementById("billing-switch");
  var prices = document.querySelectorAll(".plan-price");

  function renderPrices(yearly) {
    prices.forEach(function (price) {
      var value = yearly ? price.dataset.yearly : price.dataset.monthly;
      var suffix = price.querySelector("span");
      price.textContent = value;
      if (suffix) {
        price.appendChild(suffix);
      }
    });
  }

  billingSwitch.addEventListener("click", function () {
    var yearly = billingSwitch.getAttribute("aria-checked") !== "true";
    billingSwitch.setAttribute("aria-checked", String(yearly));
    renderPrices(yearly);
  });

  /* ---- Scroll reveal (respects reduced motion) ---- */
  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  var revealElements = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(function (el) {
      el.classList.add("in-view");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }
})();
