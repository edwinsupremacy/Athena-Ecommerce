export function smoothScrollTo(element, offset = 72, duration = 900) {
  if (!element) return;
  const start = window.scrollY;                                            // current spot
  const end = start + element.getBoundingClientRect().top - offset;        // target, below the menu
  const t0 = performance.now();
  const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);  // slow, fast, slow
  const step = (now) => {
    const t = Math.min((now - t0) / duration, 1);
    window.scrollTo({ top: start + (end - start) * ease(t), behavior: "instant" });
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}