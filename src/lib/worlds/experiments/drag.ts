// Work in viewBox coordinates, including SVG letterboxing and scaled parents.
// Each drawing also has a labeled range input for keyboard control.
export function drag(node: SVGSVGElement, change: (x:number, y:number) => void) {
  function move(e:PointerEvent) {
    if (!node.hasPointerCapture(e.pointerId)) return;
    const matrix = node.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    change(p.x,p.y);
  }
  function start(e:PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return;
    node.setPointerCapture(e.pointerId);
    move(e);
  }
  node.addEventListener('pointerdown', start);
  node.addEventListener('pointermove', move);
  return {destroy() {
    node.removeEventListener('pointerdown', start);
    node.removeEventListener('pointermove', move);
  }};
}
