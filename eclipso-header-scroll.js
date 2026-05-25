/* ============================================================
   Eclipso Header Scroll Behavior  |  Squarespace 7.1
   ============================================================
   HOW TO USE:
   Wrap this in <script>...</script> tags and paste into:
   Settings → Advanced → Code Injection → Footer
   ============================================================ */

(function () {
  var header = document.getElementById('header');
  if (!header) return;

  var SCROLL_THRESHOLD = 60;
  var scrolled = false;

  function onScroll() {
    var pastThreshold = window.scrollY > SCROLL_THRESHOLD;
    if (pastThreshold !== scrolled) {
      scrolled = pastThreshold;
      header.classList.toggle('header--scrolled', scrolled);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
