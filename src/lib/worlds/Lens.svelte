<script lang="ts">
  import { onMount } from 'svelte';
  import type { Stage } from './plan';
  import Icon from '../Icon.svelte';
  export let c:Stage;
  $: ({plan:p,d,ru}=c);
  let photo:HTMLButtonElement, zoom=1.6, x=c.plan.alt ? .29 : .71, y=.47;
  let width=0, height=0, compact=false;
  onMount(()=>{
    const size=new ResizeObserver(()=>{
      const mobile = window.matchMedia('(max-width:840px),(max-aspect-ratio:1/1)').matches;
      if(mobile!==compact){
        compact=mobile;
        x=mobile ? .5 : p.alt ? .29 : .71;
        y=mobile ? .51 : .47;
      }
      width=photo.clientWidth;
      height=photo.clientHeight;
    });
    size.observe(photo);
    return ()=>size.disconnect();
  });
  function focus(e:PointerEvent) {
    if(e.pointerType==='touch'&&!e.buttons)return;
    const rect=photo.getBoundingClientRect();
    x=Math.min(.96,Math.max(.04,(e.clientX-rect.left)/rect.width));
    y=Math.min(.94,Math.max(.06,(e.clientY-rect.top)/rect.height));
  }
  function key(e:KeyboardEvent) {
    const dir = ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].indexOf(e.key);
    if(dir===-1)return;
    e.preventDefault();
    x=Math.min(.96,Math.max(.04,x+[0,0,-.04,.04][dir]));
    y=Math.min(.94,Math.max(.06,y+[-.04,.04,0,0][dir]));
  }
</script>

<div class="optics" class:alt={p.alt}>
  <header>
    <strong><i></i> AI IN SPACE</strong>
    <span>{ru?'Оптическая система':'Optical system'} &nbsp; / &nbsp; {p.code}</span>
    {@render c.tools()}
  </header>
  <div class="plate" style:--x={x*100+'%'} style:--y={y*100+'%'} style:--zoom={zoom}>
    <div class="mono">{@render c.image()}</div>
    <button class="loupe" bind:this={photo} onpointermove={focus} onpointerdown={focus} onkeydown={key}
      onclick={()=>zoom=zoom>=3?1:Math.min(3,zoom+.5)}
      aria-label={ru?'Перемещайте линзу стрелками. Нажмите для увеличения.':'Move lens with arrow keys. Click to magnify.'}>
      <span class="glass" style:--w={width+'px'} style:--h={height+'px'}>
        <span class="capture" style:left={'calc(50% - '+width*x+'px)'} style:top={'calc(50% - '+height*y+'px)'}>
          <img src={d.scene} alt="" draggable="false"/>
        </span>
      </span>
      <svg class="focus" viewBox="-205 -205 410 410" fill="none" stroke="currentColor" aria-hidden="true">
        <circle r="190" stroke-width=".8" opacity=".75"/>
        <circle r="198" stroke-width="4" stroke-dasharray=".7 5.52"/>
        {#each Array(12) as _,i}<path d="M0 -203v13" transform={'rotate('+i*30+')'}/>{/each}
        <path d="M-15 0h10m10 0h10M0-15v10m0 10v10" stroke-width="1.6"/>
        <path d="M-27-193A195 195 0 0 1 27-193" stroke="var(--spot)" stroke-width="7" transform={'rotate('+((zoom-1)*120)+')'}/>
      </svg>
    </button>
    <div class="intro">
      <div class="kicker">{d.kicker}</div>
      {@render c.heading()}
      <p>{d.summary}</p>
      <button class="open-story" onclick={c.read}>{c.action} <Icon name="arrow" rotate={45}/></button>
    </div>
  </div>
  <footer>
    <div class="caption"><span>◉ &nbsp; {c.caption}</span></div>
    <label>{ru?'Зум':'Zoom'}<input type="range" min="1" max="3" step=".1" bind:value={zoom}/><output>{zoom.toFixed(1)}×</output></label>
    <button onclick={c.lab}><Icon name="scan" size={16}/>{ru?'Сканировать':'Scan image'}</button>
  </footer>
</div>

<style>
  .optics {min-height:100svh;display:grid;grid-template:auto 1fr auto / minmax(0,1fr);padding:0 2.4vw;--face:var(--tall);--leading:.91;--weight:830;--track:-.033em;--size:min(12vw,17svh);--tool-radius:0px}
  header,footer,strong,label {display:flex;align-items:center;justify-content:space-between}
  header,footer {padding-block:2.2svh;gap:16px}
  header span,footer,.kicker {font:var(--mini) var(--mono);text-transform:uppercase;letter-spacing:.08em}
  strong {font:880 clamp(23px,2.35vw,50px)/1 var(--display);letter-spacing:-.065em;gap:10px}
  i {width:1.26em;aspect-ratio:1;background:repeating-conic-gradient(currentColor 0 20deg,transparent 20deg 26deg);border-radius:50%;mask:radial-gradient(transparent 0 28%,black 29%)}
  .plate {position:relative;isolation:isolate;display:grid;align-items:center;overflow:hidden;color:white;--diam:min(48vw,69svh)}
  .mono,.loupe,.plate:after {position:absolute;inset:0}
  .mono {filter:grayscale(1) blur(3px) brightness(.88);scale:1.02}
  .mono :global(img) {position:absolute;inset:0}
  .optics .loupe {display:block;width:100%;height:100%;padding:0;touch-action:none;cursor:crosshair;color:white;overflow:hidden}
  .optics .loupe:focus-visible {outline:3px solid var(--spot);outline-offset:-5px}
  .optics .loupe:hover,.optics .loupe:active {opacity:1;transform:none}
  .glass,.focus {width:var(--diam);aspect-ratio:1;position:absolute;left:var(--x);top:var(--y);translate:-50% -50%;pointer-events:none}
  .glass {width:calc(var(--diam)*.9268);border-radius:100%;overflow:hidden;box-shadow:0 0 72px #0004}
  .focus {filter:drop-shadow(0 0 1px #0009)}
  .capture {position:absolute;width:var(--w);height:var(--h);transform-origin:var(--x) var(--y);scale:var(--zoom)}
  .capture img {width:100%;height:100%;object-fit:cover;object-position:var(--pos)}
  .plate:after {content:'';pointer-events:none;background:linear-gradient(90deg,#0d1315db,transparent 63%)}
  .intro {pointer-events:none;position:relative;z-index:1;width:41%;padding:6svh 0;margin-left:4vw}
  .alt .intro {justify-self:end;margin:0 4vw 0 0;--face:var(--display);--track:-.065em;--size:min(8vw,14svh)}
  .alt .plate:after {scale:-1 1}
  .kicker {display:inline-block;color:#171913;background:var(--spot);padding:7px 10px;margin-bottom:3.8svh;letter-spacing:.04em}
  .intro :global(h1) {text-transform:uppercase;text-shadow:0 2px 14px #0004}
  p {font-size:var(--body);line-height:1.45;max-width:36ch;margin:3svh 0 4svh;text-shadow:0 1px 5px #111}
  .open-story {font-weight:630;font-size:17px;border-bottom:1px solid;padding-bottom:8px;gap:28px;pointer-events:auto}
  label {gap:12px}
  input {accent-color:var(--ink);width:16vw;cursor:ew-resize}
  footer button {text-transform:inherit}
  @media(max-width:840px),(max-aspect-ratio:1/1){
    .optics {padding:0 var(--pad)}
    header {gap:4px}
    header span,.caption {display:none}
    strong {font-size:clamp(16px,4.7vw,32px);gap:6px}
    .plate {display:flex;flex-direction:column;justify-content:end;--diam:min(78vw,36svh)}
    .mono,.optics .loupe {height:40svh;overflow:hidden}
    .mono {scale:1}
    .plate:after {display:none}
    .plate .intro,.alt .intro {width:100%;padding:0;margin:36svh 0 12px;--size:16vw;color:var(--ink);pointer-events:auto}
    .alt .intro {--size:12vw}
    .intro :global(h1),p {text-shadow:none}
    .kicker {margin:1.6svh 0 2.4svh}
    p {font-size:16px;margin:16px 0}
    footer {border-top:1px solid var(--ink);font-size:11px;gap:8px}
    input {width:24vw}
  }
</style>
