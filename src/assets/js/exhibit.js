(function () {
  /* The front page exhibit: filters, Exhibit/Index layout, the arrows.
     Without JavaScript every photo simply shows in the strip. */
  var root = document.querySelector("[data-exhibit]");
  if (!root) return;

  var slice = Array.prototype.slice;
  var strip = root.querySelector("[data-strip]");
  var count = root.querySelector("[data-count]");
  var items = slice.call(root.querySelectorAll("[data-cat]"));
  var frames = slice.call(root.querySelectorAll(".frame"));
  var filterButtons = slice.call(root.querySelectorAll("[data-filter]"));
  var viewButtons = slice.call(root.querySelectorAll("[data-view]"));
  var panels = slice.call(root.querySelectorAll("[data-panel]"));
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");

  slice.call(root.querySelectorAll("[data-js]")).forEach(function (el) {
    el.hidden = false;
  });

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function visibleFrames() {
    return frames.filter(function (f) {
      return !f.hidden;
    });
  }

  function updateCount() {
    if (count) count.textContent = pad(visibleFrames().length) + " / " + pad(frames.length);
  }

  // Hidden photos leave the lightbox too, so its arrows only walk
  // through what's on screen.
  function syncLightbox() {
    items.forEach(function (item) {
      var link = item.querySelector("a");
      if (!link) return;
      if (item.hidden) {
        if (link.hasAttribute("data-fslightbox")) {
          link.setAttribute("data-fslightbox-off", link.getAttribute("data-fslightbox"));
          link.removeAttribute("data-fslightbox");
        }
      } else if (link.hasAttribute("data-fslightbox-off")) {
        link.setAttribute("data-fslightbox", link.getAttribute("data-fslightbox-off"));
        link.removeAttribute("data-fslightbox-off");
      }
    });
    if (typeof window.refreshFsLightbox === "function") window.refreshFsLightbox();
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var key = button.getAttribute("data-filter");
      filterButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === button ? "true" : "false");
      });
      items.forEach(function (item) {
        item.hidden = key !== "all" && item.getAttribute("data-cat") !== key;
      });
      updateCount();
      syncLightbox();
      if (strip) strip.scrollLeft = 0;
    });
  });

  viewButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var view = button.getAttribute("data-view");
      viewButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === button ? "true" : "false");
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-panel") !== view;
      });
    });
  });

  // The arrows move one photo at a time, centring it.
  slice.call(root.querySelectorAll("[data-step]")).forEach(function (button) {
    button.addEventListener("click", function () {
      var list = visibleFrames();
      if (!strip || !list.length) return;
      var middle = strip.getBoundingClientRect().left + strip.clientWidth / 2;
      var current = 0;
      var best = Infinity;
      list.forEach(function (f, i) {
        var r = f.getBoundingClientRect();
        var d = Math.abs(r.left + r.width / 2 - middle);
        if (d < best) {
          best = d;
          current = i;
        }
      });
      var next = list[Math.max(0, Math.min(list.length - 1, current + +button.getAttribute("data-step")))];
      next.scrollIntoView({
        behavior: still.matches ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
    });
  });

  updateCount();
})();
