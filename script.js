if (typeof AOS !== "undefined") {
  AOS.init({
    once: true,
    duration: 700,
  });
}

// Product portfolio filter (products.html)
document.addEventListener("DOMContentLoaded", function () {
  var filterButtons = document.querySelectorAll(".portfolio-filters button[data-filter]");
  var productItems = document.querySelectorAll(".portfolio-card-col[data-category]");

  if (!filterButtons.length || !productItems.length) return;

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
});
