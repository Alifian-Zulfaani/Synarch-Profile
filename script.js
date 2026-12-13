document.addEventListener("DOMContentLoaded", function () {
  // 1. Lightweight Collapse & Accordion handler (replaces 78KB bootstrap.bundle.min.js)
  var toggles = document.querySelectorAll('[data-bs-toggle="collapse"]');
  toggles.forEach(function (toggle) {
    toggle.addEventListener("click", function () {
      var targetSel = toggle.getAttribute("data-bs-target");
      if (!targetSel) return;
      var target = document.querySelector(targetSel);
      if (!target) return;

      var isExpanded = target.classList.contains("show");
      var parentSel = target.getAttribute("data-bs-parent");

      if (parentSel && !isExpanded) {
        var parentEl = document.querySelector(parentSel);
        if (parentEl) {
          parentEl.querySelectorAll(".collapse.show").forEach(function (openPanel) {
            if (openPanel !== target) {
              openPanel.classList.remove("show");
              var otherBtn = parentEl.querySelector('[data-bs-target="#' + openPanel.id + '"]');
              if (otherBtn) {
                otherBtn.classList.add("collapsed");
                otherBtn.setAttribute("aria-expanded", "false");
              }
            }
          });
        }
      }

      if (isExpanded) {
        target.classList.remove("show");
        toggle.classList.add("collapsed");
        toggle.setAttribute("aria-expanded", "false");
      } else {
        target.classList.add("show");
        toggle.classList.remove("collapsed");
        toggle.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 2. Product portfolio filter (products.html)
  var filterButtons = document.querySelectorAll(".portfolio-filters button[data-filter]");
  var productItems = document.querySelectorAll(".portfolio-card-col[data-category]");

  if (filterButtons.length && productItems.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        productItems.forEach(function (item) {
          var category = item.getAttribute("data-category");
          if (filter === "all" || category === filter) {
            item.classList.remove("d-none");
          } else {
            item.classList.add("d-none");
          }
        });
      });
    });
  }

  // 3. Lightweight IntersectionObserver scroll reveal (replaces AOS CDN)
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal-ready");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }
});
