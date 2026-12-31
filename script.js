// Pause the sky's animation while it is off screen, to save battery.
(function () {
  var sky = document.querySelector('.sky');
  if (!sky || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (entries) {
    sky.classList.toggle('paused', !entries[0].isIntersecting);
  }).observe(sky);
})();
