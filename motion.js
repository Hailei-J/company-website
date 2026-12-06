/* Local motion only. No analytics, no third-party scripts. */
(function () {
  var header = document.querySelector(".site-header");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (header) {
    var last = window.scrollY;
    var ticking = false;

    function updateHeader() {
      var y = window.scrollY;
      var delta = y - last;
      var focused = header.contains(document.activeElement);

      if (focused || y < 72) {
        header.classList.remove("is-hidden");
      } else if (delta > 6) {
        header.classList.add("is-hidden");
      } else if (delta < -6) {
        header.classList.remove("is-hidden");
      }

      last = y;
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateHeader);
        }
      },
      { passive: true }
    );

    header.addEventListener("focusin", function () {
      header.classList.remove("is-hidden");
    });
  }

  if (reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return;
  }

  document.querySelectorAll(".btn").forEach(function (btn) {
    btn.addEventListener("mousemove", function (event) {
      var rect = btn.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      btn.style.transform = "translate3d(" + x * 8 + "px," + y * 6 + "px,0)";
    });

    btn.addEventListener("mouseleave", function () {
      btn.style.transform = "";
    });
  });
})();
