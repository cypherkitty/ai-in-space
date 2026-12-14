// Project a short star tunnel toward the viewer when switching transmissions.
export function starflight(canvas: HTMLCanvasElement, scene: string) {
  const ctx = canvas.getContext('2d');
  if (!ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const stars = Array.from({length: 650}, () => {
    const angle = Math.random()*Math.PI*2;
    const radius = Math.random()*.7+.015;
    return {
      x: Math.cos(angle)*radius, y: Math.sin(angle)*radius,
      z: Math.random(), warm: Math.random()<.15
    };
  });
  let frame = 0;
  return {
    update(next: string) {
      if (scene === next) return;
      scene = next;
      cancelAnimationFrame(frame);
      const width = canvas.width = canvas.clientWidth;
      const height = canvas.height = canvas.clientHeight;
      const start = performance.now();
      const draw = (now: number) => {
        const t = Math.max(0,(now-start)/760);
        ctx.clearRect(0,0,width,height);
        if (t>=1) return;
        const fade = Math.sin(t*Math.PI);
        for (const star of stars) {
          const depth = star.z + .7 - t*1.18;
          if (depth<.05) continue;
          const length = width/(depth+.18*fade);
          ctx.strokeStyle = star.warm ? '#ff8a4b' : '#d8eaff';
          ctx.globalAlpha = Math.min(.9, fade*.42/depth);
          ctx.beginPath();
          ctx.moveTo(width*.54+star.x*length, height*.46+star.y*length);
          ctx.lineTo(width*.54+star.x*width/depth, height*.46+star.y*width/depth);
          ctx.stroke();
        }
        frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    },
    destroy() { cancelAnimationFrame(frame); }
  };
}
