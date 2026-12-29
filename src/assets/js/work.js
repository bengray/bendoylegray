/* Work with me. The page still works without this file. */

(function () {
  /* A "Book..." button picks its own line in the form */
  var about = document.getElementById("f-about");
  if (!about) return;

  document.querySelectorAll("[data-pick]").forEach(function (link) {
    link.addEventListener("click", function () {
      about.value = link.getAttribute("data-pick");
    });
  });
})();

(function () {
  /* Once the walk-up date has passed (Chicago time), say there isn't one */
  var set = document.querySelector("[data-walkup]");
  var none = document.querySelector("[data-walkup-none]");
  if (!set || !none) return;

  var today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  if (set.getAttribute("data-walkup") < today) {
    set.hidden = true;
    none.hidden = false;
    var link = document.querySelector("[data-walkup-link]");
    if (link) link.remove();
  }
})();
