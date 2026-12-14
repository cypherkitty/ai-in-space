// Constrain the briefing to the wallpaper, leaving the menu and taskbar usable.
export function moveWindow(handle: HTMLElement) {
  const panel = handle.parentElement!;
  const area = panel.parentElement!;
  let x = 0, y = 0, startX = 0, startY = 0;
  function move(dx: number, dy: number) {
    const outer = area.getBoundingClientRect(), inner = panel.getBoundingClientRect();
    x += Math.max(outer.left - inner.left, Math.min(dx, outer.right - inner.right));
    y += Math.max(outer.top - inner.top, Math.min(dy, outer.bottom - inner.bottom));
    panel.style.translate = x + 'px ' + y + 'px';
  }
  handle.onpointerdown = e => {
    if (e.button || !e.isPrimary) return;
    handle.setPointerCapture(e.pointerId);
    startX = e.clientX;
    startY = e.clientY;
  };
  handle.onpointermove = e => {
    if (!handle.hasPointerCapture(e.pointerId)) return;
    move(e.clientX - startX, e.clientY - startY);
    startX = e.clientX;
    startY = e.clientY;
  };
  handle.onkeydown = e => {
    if (!e.key.startsWith('Arrow')) return;
    e.preventDefault();
    move(e.key === 'ArrowLeft' ? -24 : e.key === 'ArrowRight' ? 24 : 0,
         e.key === 'ArrowUp' ? -24 : e.key === 'ArrowDown' ? 24 : 0);
  };
  handle.onclick = e => {
    if (e.detail === 0 || e.detail === 2) move(-x,-y);
  };
  const observer = new ResizeObserver(() => move(0,0));
  observer.observe(area);
  observer.observe(panel);
  return { destroy() { observer.disconnect(); } };
}
