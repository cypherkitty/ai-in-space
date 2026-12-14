<script lang="ts">
  import { onMount } from 'svelte';
  import Icon from '../Icon.svelte';
  import { playhead, skip, track } from '../radio';
  import type { Stage } from './plan';
  export let c: Stage;
  $: ({plan:p,d,ru}=c);
  let canvas: HTMLCanvasElement, x=.5, y=.5;
  let spectrum: Uint8Array | undefined;
  let request: AbortController | undefined;
  async function load(file:string) {
    request?.abort();
    request=new AbortController();
    spectrum=undefined;
    try {
      const data = await fetch(new URL(`../tracks/${file}.bin`, import.meta.url), {signal:request.signal});
      if(data.ok) spectrum=new Uint8Array(await data.arrayBuffer());
    } catch { /* Keep drawing the procedural landscape offline. */ }
  }
  $: if(c.playing && !matchMedia('(prefers-reduced-motion: reduce)').matches) load($track.file);

  function aim(event:PointerEvent) {
    const r=(event.currentTarget as HTMLElement).getBoundingClientRect();
    x=(event.clientX-r.left)/r.width;
    y=(event.clientY-r.top)/r.height;
  }
  onMount(()=>{
    const ctx=canvas.getContext('2d');
    if (!ctx) return;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0, active=false, last=0, px=.5, py=.5, bass=0, high=0;
    const start=p.variant%531;
    function draw(now:number) {
      if(!ctx)return;
      const w=canvas.width,h=canvas.height;
      if(!w||!h)return;
      const t=reduce.matches?0:now*.00041;
      const sample=2*Math.floor(playhead()*30);
      bass+=((c.playing?(spectrum?.[sample]??0)/255:0)-bass)*.39;
      high+=((c.playing?(spectrum?.[sample+1]??0)/255:0)-high)*.42;
      px+=(x-px)*.08;
      py+=(y-py)*.08;
      const intensity=1+(py-.5)*.28+bass*.24;
      ctx.clearRect(0,0,w,h);
      const bands=58;
      ctx.lineWidth=Math.max(1,h/495);
      for(let i=0;i<=bands;i++){
        const depth=i/bands;
        const u=depth*depth;
        const base=h*(.29+u*.68);
        const f=depth*4.6-t;
        ctx.beginPath();
        ctx.moveTo(-2,h+1);
        for(let j=0;j<=220;j++){
          const v=j/220, a=v*7+(px-.5)*.9;
          const m=Math.sin(a*1.5+f+start)+.55*Math.sin(a*2.4-f*1.3+t*.4)+.24*Math.cos(6*a+f+start);
          const ridge=Math.exp(-Math.pow((v-px)*7,2))*(.045+high*.04);
          const yy=base+h*(m*.098*intensity-ridge)*(.94-u*.74);
          ctx.lineTo(v*w,yy);
        }
        ctx.lineTo(w+2,h+1);
        ctx.fillStyle=p.spot;
        ctx.fill();
        ctx.globalAlpha=.9-u*.86;
        ctx.strokeStyle=p.bg;
        ctx.stroke();
        ctx.globalAlpha=1;
      }
    }
    function animate(now:number) {
      if(now-last>=30) {draw(now);last=now}
      if(active&&!reduce.matches) frame=requestAnimationFrame(animate);
    }
    function restart(){
      cancelAnimationFrame(frame);
      if(active) {draw(performance.now());if(!reduce.matches)frame=requestAnimationFrame(animate)}
    }
    const resize=new ResizeObserver(()=>{
      const scale=Math.min(1.7,devicePixelRatio,2200/canvas.clientWidth);
      canvas.width=Math.round(canvas.clientWidth*scale);
      canvas.height=Math.round(canvas.clientHeight*scale);
      restart();
    });
    const visible=new IntersectionObserver(([item])=>{active=!!item?.isIntersecting;restart()});
    visible.observe(canvas);
    resize.observe(canvas);
    reduce.addEventListener('change',restart);
    return ()=>{cancelAnimationFrame(frame);request?.abort();resize.disconnect();visible.disconnect();reduce.removeEventListener('change',restart)};
  });
</script>
<div class="synth" class:alt={p.alt} onpointermove={aim} role="presentation">
  <header>
    <strong>
      <svg width="44" viewBox="0 0 48 44" aria-hidden="true">
        {#each Array(8) as _,i}<rect x={i*6} y={20-Math.sin(i*.45)*16} width="4" height={5+Math.sin(i*.45)*32} rx="2" fill="currentColor"/>{/each}
      </svg>
      AI in Space
    </strong>
    <span>{ru?'Орбитальное радио':'Orbital radio'} &nbsp; ✴ &nbsp; {p.code}</span>
    {@render c.tools()}
  </header>
  <div class="headline">
    <div class="label">{d.kicker}</div>
    {@render c.heading()}
  </div>
  <div class="horizon">
    <div class="sun"></div>
    <canvas bind:this={canvas} aria-hidden="true"></canvas>
  </div>
  <footer>
    <div class="listen">
      <button class="spin" onclick={c.sound} aria-pressed={c.playing} aria-label={c.playing?(ru?'Пауза':'Pause'):(ru?'Слушать':'Play')}>
        <svg width="25" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={c.playing?'M2 1h4v14H2zm8 0h4v14h-4z':'M2 0l13 8L2 16Z'}/></svg>
      </button>
      <div><span>{$track.genre} / {$track.bpm} BPM</span><b>{$track.title}</b></div>
      <button class="skip" aria-label={ru?'Следующий трек':'Next track'} onclick={()=>skip(1)}><Icon name="skip" size={22}/></button>
    </div>
    <p>{d.summary}</p>
    <button class="story" onclick={c.read}>{c.action} <Icon name="arrow" rotate={90}/></button>
  </footer>
</div>
<style>
  .synth {position:relative;isolation:isolate;min-height:100svh;overflow:hidden;display:grid;grid-template: auto 1fr auto /minmax(0,1fr);padding:0 var(--pad);--face:var(--display);--size:min(10.2vw,14svh);--weight:770;--track:-.085em;--leading:.88;--tool-radius:6px;background:linear-gradient(var(--paper),#f4ebd7 40%,#ecb482 72%)}
  header,footer,strong,.listen {display:flex;align-items:center;justify-content:space-between}
  header {padding-block:3svh}
  strong {font:840 clamp(23px,2.3vw,55px)/1 var(--display);gap:12px;letter-spacing:-.078em}
  span,.label {font:var(--mini) var(--mono);letter-spacing:.1em;text-transform:uppercase}
  .headline {text-align:center;margin:4svh auto 25svh;width:85%;text-wrap:balance}
  .headline :global(h1 span){margin:auto}
  .label {margin-bottom:2.8svh}
  .alt {--face:var(--book);--weight:520;--leading:.98;--track:-.065em;--size:min(10vw,13svh)}
  .alt .headline :global(h1 span+span){font-style:italic}
  .horizon {position:absolute;z-index:-1;inset:auto 0 0;height:49svh}
  .sun {position:absolute;top:0;left:50%;translate:-50%;width:min(27vw,36svh);aspect-ratio:1;border-radius:50%;background:linear-gradient(#ed5926,#ffac43 68%);mask-image:repeating-linear-gradient(0deg,#000 0 6%,transparent 6% 7%)}
  .alt .sun {left:73%;background:linear-gradient(#e98561,#fbcb78)}
  canvas {position:absolute;width:100%;height:100%;inset:0}
  footer {align-self:end;gap:4vw;color:white;position:relative;padding-block:3.5svh;isolation:isolate}
  footer:before {content:'';position:absolute;inset:-9vh -6vw 0;z-index:-1;background:linear-gradient(transparent,var(--spot) 43%,var(--spot))}
  p {font-size:clamp(16px,1.25vw,28px);max-width:46ch;line-height:1.45}
  .listen {gap:17px;flex-shrink:0}
  .spin,.skip {width:clamp(56px,4.8vw,98px);aspect-ratio:1;border-radius:50%;color:var(--spot);background:var(--paper)}
  .skip {color:white;background:none;width:40px}
  .story {border:1px solid #fffc;border-radius:50px;padding:16px 22px;white-space:nowrap}
  b {font:690 clamp(22px,1.9vw,42px)/1.3 var(--display);letter-spacing:-.055em;display:block}
  @media(max-width:850px),(max-aspect-ratio:1/1){
    .synth {--size:13vw;--leading:.97}
    .headline {margin:6svh 0 25svh;width:100%}
    .horizon {height:53svh}
    .sun {width:min(52vw,30svh)}
    header span {display:none}
    strong {font-size:clamp(19px,5vw,29px);gap:6px}
    strong svg {width:7vw}
    footer {flex-wrap:wrap;gap:16px;padding:20px 0}
    .listen {gap:9px;flex:1;justify-content:start}
    .listen span {font-size:9px;letter-spacing:0}
    .spin {width:45px}
    .skip {width:30px}
    b {font-size:17px}
    .story {font-size:14px;padding:10px 14px}
    p {order:-1;width:100%;max-width:none}
  }
  @media(max-width:440px){
    .story {border:0;padding:6px 0;font-size:13px;gap:3px}
    footer {gap:14px 4px}
  }
  @media(max-width:370px){.skip {display:none}}
</style>
