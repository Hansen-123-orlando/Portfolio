let instance = null;

export function setLenis(lenis) {
  instance = lenis;
}

export function setScrollLocked(locked) {
  if (!instance) return;
  if (locked) instance.stop();
  else instance.start();
}

export function scrollToTarget(target) {
  if (instance) {
    instance.scrollTo(target, { duration: 1.4 });
  } else {
    const el = typeof target === 'string' ? document.querySelector(target) : null;
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
