(function () {
  'use strict';

  var root = document.documentElement;
  var darkMedia = window.matchMedia('(prefers-color-scheme: dark)');
  var observer = null;
  var scheduled = false;

  function hasDarkReader() {
    return !!(
      document.querySelector('style.darkreader') ||
      document.querySelector('style[class*="darkreader"]') ||
      document.querySelector('[data-darkreader-mode]') ||
      document.querySelector('[data-darkreader-scheme]') ||
      root.classList.contains('darkreader')
    );
  }

  function shouldEnable() {
    return darkMedia.matches || hasDarkReader();
  }

  function update() {
    scheduled = false;
    root.classList.toggle('acwing-dark-fix-enabled', shouldEnable());
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(update);
  }

  update();

  if (typeof darkMedia.addEventListener === 'function') {
    darkMedia.addEventListener('change', update);
  }
  else if (typeof darkMedia.addListener === 'function') {
    darkMedia.addListener(update);
  }

  observer = new MutationObserver(scheduleUpdate);
  observer.observe(root, {
    attributes: true,
    childList: true,
    subtree: true,
    attributeFilter: ['class', 'data-darkreader-mode', 'data-darkreader-scheme']
  });
})();
