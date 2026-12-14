<script lang="ts">
  import { onMount } from 'svelte';
  import vertex from './field.vert?raw';

  export let image: string;
  export let accent = '#ff642e';
  export let form = 0;
  export let seed = 0;
  export let amount = .7;
  export let speed = 1;
  export let focusX = 0;
  export let focusY = 0;
  export let anchor = [.57, .5];
  let canvas: HTMLCanvasElement;
  let fallback = false;
  const fragment = `#version 300 es
    precision mediump float;
    in vec3 color;
    out vec4 pixel;
    void main(){
      float d = length(gl_PointCoord-.5);
      pixel = vec4(color * (1.-smoothstep(.18,.5,d)),1.);
    }`;

  onMount(() => {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false });
    if (!gl) { fallback = true; return; }
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      fallback = true;
      return;
    }
    gl.useProgram(program);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const cursor = uniform('pointer'), clock = uniform('time'), mode = uniform('form');
    const strength = uniform('amount'), origin = uniform('anchor');
    gl.uniform1f(uniform('seed'), seed % 97);
    const rgb = parseInt(accent.slice(1), 16);
    gl.uniform3f(uniform('accent'), (rgb >> 16)/255, (rgb >> 8 & 255)/255, (rgb & 255)/255);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    const src = new Image();
    let frame = 0, last = 0, time = 0, count = 0, x = 0, y = 0;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true;
    let dirty = true;
    let lastAmount = amount, lastForm = form;
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      dirty = true;
    });
    observer.observe(canvas);
    const resize = new ResizeObserver(() => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      dirty = true;
      const ratio = Math.min(window.devicePixelRatio, 2, Math.sqrt(3600000 / (w*h)));
      canvas.width = w*ratio;
      canvas.height = h*ratio;
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.uniform2f(uniform('resolution'), w,h);
      const step = Math.max(2.7, Math.sqrt(w*h/180000));
      const cols = form ? 480 : Math.floor(w/step);
      const rows = form ? 172 : Math.floor(h/step);
      count = rows*cols;
      gl.uniform2f(uniform('grid'),cols,rows);
      gl.uniform1f(uniform('size'), ratio*(form ? Math.max(1.5, Math.min(w,h)/380) : step*1.15));
    });
    resize.observe(canvas);

    function draw(now: number) {
      if (!gl) return;
      frame = requestAnimationFrame(draw);
      if (!visible || now-last < 1000/50) return;
      if ((reduced.matches || !speed) && !dirty && lastAmount === amount && lastForm === form &&
          Math.abs(focusX-x) + Math.abs(focusY-y) < .001) return;
      dirty = false;
      lastForm = form;
      lastAmount = amount;
      if (!reduced.matches) time += Math.min(50, now-last)*.001*speed;
      last = now;
      x += (focusX-x)*.12;
      y += (focusY-y)*.12;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(cursor,x,y);
      gl.uniform2f(origin,anchor[0]!,anchor[1]!);
      gl.uniform1f(clock,time);
      gl.uniform1f(strength,amount);
      gl.uniform1i(mode,form);
      gl.drawArrays(gl.POINTS,0,count);
    }

    src.onload = () => {
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
      gl.uniform2f(uniform('imageSize'),src.width,src.height);
      frame = requestAnimationFrame(draw);
    };
    src.src = image;
    return () => {
      src.onload = null;
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    };
  });
</script>

<canvas bind:this={canvas} aria-hidden="true" class:fallback style:background-image={fallback ? 'url(' + image + ')' : undefined}></canvas>

<style>
  canvas { width: 100%; height: 100%; position: absolute; inset: 0; pointer-events: none; }
  .fallback { background: center / cover; filter: grayscale(1) contrast(1.7); mask-image: repeating-linear-gradient(transparent, black 1px 3px, transparent 4px); }
</style>
