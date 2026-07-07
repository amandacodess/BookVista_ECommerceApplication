/* ============================================================
   carousel.js — hover-to-play video testimonials.
   Progressive enhancement: does nothing if no videos present.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;

  BV.carousel = {
    init() {
      document.querySelectorAll('.testimonial-strip video').forEach((video) => {
        video.addEventListener('mouseenter', () => {
          const p = video.play();
          if (p && p.catch) p.catch(() => {});
        });
        video.addEventListener('mouseleave', () => {
          video.pause();
          video.currentTime = 0;
        });
      });
    },
  };
})();
