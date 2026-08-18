/* ============================================================
   Gallery Block Marquee — JS  |  Squarespace 7.1
   ============================================================
   Wrap in <script>...</script> and paste into:
   Settings → Advanced → Code Injection → Footer
   ============================================================ */

(function () {
  function initMarquee() {
    /* Squarespace Gallery Block (Simple Grid) renders a <ul class="gallery-grid">
       inside .sqs-block-gallery. Target that list. */
    var track = document.querySelector('.sqs-block-gallery .gallery-grid');
    if (!track) return;

    /* Already initialized */
    if (track.classList.contains('gallery-marquee-track')) return;

    /* Add the CSS animation class */
    track.classList.add('gallery-marquee-track');

    /* Clone every item and append — this doubles the track so the loop
       wraps at -50% back to the exact same visual start point. */
    Array.from(track.children).forEach(function (item) {
      var clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true'); /* hide from screen readers */
      track.appendChild(clone);
    });
  }

  /* Run after Squarespace has rendered the gallery.
     Y7.1 loads lazily so we wait for DOMContentLoaded + a short delay. */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(initMarquee, 300);
    });
  } else {
    setTimeout(initMarquee, 300);
  }
})();
