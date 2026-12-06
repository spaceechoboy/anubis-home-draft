// The renderer supplies already-clamped viewport coordinates in route order.
function createRouteMotion(viewport, onRunning) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let finish = null;
  function cancel() {
    cancelAnimationFrame(frame);
    finish = null;
    onRunning(false);
  }
  function move(points, arrived) {
    cancel();
    const last = points.at(-1);
    if (!last) return;
    const land = () => {
      cancel();
      viewport.scrollTo(last.x, last.y);
      arrived();
    };
    const lengths = [0];
    for (let i = 1; i < points.length; i++) {
      lengths.push(lengths[i - 1] + Math.hypot(points[i].x - points[i-1].x, points[i].y - points[i-1].y));
    }
    const distance = lengths.at(-1);
    if (preference.matches || distance < 2) return land();
    finish = land;
    onRunning(true);
    viewport.scrollTo(points[0].x, points[0].y);
    const started = performance.now();
    const duration = Math.min(2350, 540 + 0.67 * distance);
    function step(now) {
      const t = Math.min(1, (now - started) / duration);
      if (t === 1) return land();
      const travelled = distance * t * t * (3 - 2 * t);
      let i = 1;
      while (i < points.length - 1 && lengths[i] <= travelled) i++;
      const fraction = (travelled - lengths[i-1]) / (lengths[i] - lengths[i-1] || 1);
      viewport.scrollTo(points[i-1].x + fraction * (points[i].x - points[i-1].x),
                        points[i-1].y + fraction * (points[i].y - points[i-1].y));
      frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  }
  for (const event of ['wheel','pointerdown','keydown']) viewport.addEventListener(event, cancel, {passive:true});
  preference.addEventListener('change', () => { if (preference.matches) finish?.(); });
  return {move, cancel, skip: () => finish?.()};
}
