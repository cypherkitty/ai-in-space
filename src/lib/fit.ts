// Measure each line in its own typeface, including the italic or condensed
// second line. Preserve the editorial break without clipping translations.
export function fit(node: HTMLElement, key: string) {
  let live = true;
  function measure() {
    if (!live || !node.clientWidth) return;
    node.classList.remove('multiline');
    node.style.removeProperty('--fitted');
    const font = parseFloat(getComputedStyle(node).fontSize);
    const width = Math.max(...Array.from(node.children, e => (e as HTMLElement).offsetWidth));
    const fitted = font * Math.min(1, (node.clientWidth - 1) / width);
    const single = node.childElementCount === 1;
    const minimum = Math.min(font, Math.max(single ? 42 : 28, node.clientWidth * (single ? .046 : .085)));
    // Let long phrases occupy more lines instead of shrinking to body type.
    if (fitted < minimum) {
      node.classList.add('multiline');
      node.style.setProperty('--fitted', minimum + 'px');
    } else if (fitted < font) node.style.setProperty('--fitted', fitted + 'px');
  }
  function update(_key: string) {
    queueMicrotask(measure);
    document.fonts.ready.then(measure);
  }
  const observer = new ResizeObserver(measure);
  observer.observe(node.parentElement!);
  document.fonts.addEventListener('loadingdone', measure);
  update(key);
  return {
    update,
    destroy() {
      live = false;
      observer.disconnect();
      document.fonts.removeEventListener('loadingdone', measure);
    }
  };
}
