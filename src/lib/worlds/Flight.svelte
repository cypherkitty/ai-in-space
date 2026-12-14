<script lang="ts">
  import Icon from '../Icon.svelte';
  import type { Stage } from './plan';
  import explorer from '../assets/flight/explorer.webp';
  import sky from '../assets/flight/sky.webp';
  export let c: Stage;
  $: ({plan:p, d, ru}=c);
  let dx=0, dy=0, drag: {id:number,x:number,y:number} | undefined;
  let drifting = true;
  let pulled=false;
  function grab(e: PointerEvent) {
    if (!e.isPrimary || e.button!==0) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    pulled=false;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY};
  }
  function move(e: PointerEvent) {
    if (drag?.id!==e.pointerId) return;
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5) pulled=true;
    dx=Math.tanh((e.clientX-drag.x)/220)*165;
    dy=Math.tanh((e.clientY-drag.y)/180)*125;
  }
  function release() {
    drag=undefined;
    dx=dy=0;
  }
</script>

<div class="flight" class:reverse={p.alt} class:dragging={drag} class:still={!drifting}
  style:--dx={dx+'px'} style:--dy={dy+'px'} style:--roll={dx*.13+'deg'}>
  <img class="sky" src={sky} alt="" fetchpriority="high"/>
  <header>
    <strong>
      <svg width="43" viewBox="0 0 50 40" aria-hidden="true" fill="currentColor">
        <path d="M0 36 21 4h7L8 36zm12 0L32 4l3 8-15 24zm12 0 12-19 12 19H37l-2-6-3.5 6Z"/>
      </svg>
      AI IN SPACE
    </strong>
    <button class="comms" onclick={c.lab}><Icon name="scan" size={16}/>{ru?'Телеметрия':'Telemetry'}</button>
    {@render c.tools()}
  </header>
  <div class="stage">
    <div class="copy">
      <div class="kicker"><i></i>{d.kicker}</div>
      {@render c.heading()}
      <p>{d.summary}</p>
      <button class="log" onclick={c.read}>{c.action} <Icon name="arrow" rotate={45} size={21}/></button>
    </div>
    <div class="space">
      <svg class="scale" viewBox="0 0 600 600" aria-hidden="true" fill="none" stroke="currentColor">
        <circle cx="300" cy="300" r="277" stroke-width=".6" opacity=".52" stroke-dasharray="2 5"/>
        <circle cx="300" cy="300" r="264" stroke-width=".65" opacity=".32"/>
        {#each Array(60) as _,i}
          <path d={i%5?'M300 25v5':'M300 24v13'} transform={'rotate('+i*6+' 300 300)'} opacity=".65"/>
        {/each}
        <circle cx="300" cy="36" r="5" fill="var(--spot)" stroke="none" transform={'rotate('+(p.variant%60+13)+' 300 300)'}/>
        <path d="M28 300h-21m10-10v20M570 300h21m-10-10v20"/>
      </svg>
      <div class="rig">
        <svg class="tether" viewBox="0 0 500 625" fill="none" aria-hidden="true">
          <path id="cable" d="M232 88C248 41 341 16 403 101S542 206 569 143C605 61 481 53 503 126 S650 277 825 200" />
          <use href="#cable" stroke="#534e45" stroke-width="7"/>
          <use href="#cable" stroke="#bdb7ae" stroke-width="6" transform="translate(0,-1)"/>
          <use href="#cable" stroke="#fff8e4" stroke-width="3" transform="translate(0,-2)"/>
          <use href="#cable" stroke="#4a392955" stroke-width="6" stroke-dasharray=".6 2"/>
        </svg>
        <button class="pilot" onpointerdown={grab} onpointermove={move} onlostpointercapture={release}
          onclick={e=>{if (!pulled || !e.detail) drifting=!drifting}} aria-label={ru?'Космонавт. Перетащите или нажмите пробел, чтобы остановить движение':'Astronaut. Drag or press Space to toggle drift'}>
          <img class="shot" src={explorer} alt="" fetchpriority="high" draggable="false"/>
        </button>
      </div>
    </div>
  </div>
  <footer>
    <span><b>✳</b> EVA &nbsp; / &nbsp; {p.code}</span>
    <button onclick={()=>drifting=!drifting} aria-pressed={drifting}>
      <svg viewBox="0 0 22 22" width="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="10"/><path d={drifting?'M9 7v8m4-8v8':'M9 7l6 4-6 4Z'}/></svg>
      {drifting?(ru?'Остановить':'Pause drift'):(ru?'Продолжить':'Resume drift')}
    </button>
    <i></i>
    <span>{ru?'Потяните за скафандр':'Drag the astronaut'} &nbsp; ✥</span>
  </footer>
</div>

<style>
  .flight {min-height:100svh;position:relative;isolation:isolate;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;padding:0 var(--pad);--tool-border:1px solid #17252b80;--face:var(--display);--weight:810;--track:-.078em;--leading:.91;--size:min(10.2vw,17svh)}
  .sky {position:absolute;z-index:-2;inset:-2%;width:104%;height:104%;object-fit:cover;object-position:60% 50%;translate:calc(var(--dx)*-.09) calc(var(--dy)*-.09);transition:translate 1.1s}
  .flight::before {content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,#f2eee49c,transparent 20%),linear-gradient(100deg,#f7f5ed68,transparent 63%)}
  header,footer,.kicker,strong,footer span {display:flex;align-items:center}
  header {gap:3vw;padding-block:3.6svh;position:relative;z-index:3}
  strong {gap:11px;letter-spacing:-.055em;font:910 clamp(21px,1.8vw,40px)/1 var(--display);margin-right:auto;white-space:nowrap}
  strong svg,.kicker i {color:var(--spot)}
  .flight header :global(.switches .shuffle),.log {background:var(--ink);color:#fff;border-color:transparent}
  .comms {font-size:14px;font-weight:620}
  .stage {display:grid;grid-template-columns:49% 51%;align-items:center;padding:4svh 0 9svh}
  .copy {min-width:0;position:relative;z-index:1;pointer-events:none}
  .copy>* {pointer-events:auto}
  footer,.kicker {font:var(--mini) var(--mono);text-transform:uppercase;letter-spacing:.09em}
  .kicker {gap:14px;margin-bottom:4svh;font-weight:600}
  .kicker i {width:38px;height:13px;transform:skew(-25deg);background:repeating-linear-gradient(90deg,currentColor 0 5px,transparent 5px 8px)}
  p {font-size:clamp(17px,1.46vw,28px);line-height:1.43;max-width:min(37ch,92%);margin:3.8svh 0 4.5svh;letter-spacing:-.02em}
  .log {font-size:clamp(16px,1.15vw,22px);border-radius:50px;padding:1em 1.48em;gap:26px;font-weight:600;pointer-events:auto}
  .space {position:relative;height:100%;display:grid;place-items:center}
  .rig,.scale {position:absolute;width:min(49vw,78svh);overflow:visible}
  .scale {animation:orbit 120s linear infinite;opacity:.77}
  .rig {width:min(43vw,62svh);aspect-ratio:1122/1402;translate:var(--dx) var(--dy);rotate:var(--roll);transition:rotate 1.5s cubic-bezier(.18,1.7,.4,.94),translate 1.35s cubic-bezier(.18,1.6,.4,.95);animation:drift 9s ease-in-out infinite alternate}
  .dragging .rig {transition:none;z-index:2}
  .tether {position:absolute;width:100%;inset:0;overflow:visible;pointer-events:none}
  .pilot {position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;user-select:none}
  .pilot:hover {opacity:1}
  .pilot:active {cursor:grabbing;transform:none}
  .pilot img {pointer-events:none}
  footer {gap:28px;padding-block:3.3svh;font-weight:600}
  footer i {flex:1;height:8px;background:repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 7px);opacity:.58}
  footer b {font-size:24px;margin-right:12px}
  footer button {padding-block:8px;text-transform:uppercase;letter-spacing:inherit}
  .still :is(.rig,.scale) {animation-play-state:paused}
  .reverse {--face:var(--tall);--weight:850;--track:-.035em;--leading:.9;--size:min(13vw,20svh)}
  .reverse .copy {grid-area:1/2;margin-left:3vw}
  .reverse .space {grid-area:1/1;transform:scaleX(-1)}
  .reverse .sky {scale:-1 1}
  .reverse .rig {translate:calc(-1 * var(--dx)) var(--dy)}
  .reverse :global(h1) {text-transform:uppercase}
  @media(prefers-reduced-motion:reduce){
    footer button {display:none}
  }
  @keyframes orbit {to{transform:rotate(360deg)}}
  @keyframes drift {from{transform:translateY(-1.8%) rotate(-5deg)}to{transform:translateY(2.8%) rotate(5deg)}}
  @media(max-width:820px),(max-aspect-ratio:1/1){
    .flight {--size:14vw}
    .reverse {--size:17vw}
    header {padding:20px 0;gap:4px}
    strong {font-size:clamp(15px,4vw,29px);gap:6px}
    strong svg {width:8vw}
    .comms {display:none}
    .stage {display:flex;flex-direction:column-reverse;align-items:stretch;justify-content:center;gap:1.6svh;padding:1svh 0 3svh}
    .reverse .copy {margin:0}
    .space {height:min(80vw,39svh)}
    .rig {width:min(61vw,30svh)}
    .scale {width:min(78vw,40svh)}
    .kicker {font-size:10px;margin-bottom:15px}
    .log {font-size:15px;padding:.88em 1.4em}
    p {margin:2svh 0;max-width:40ch;font-size:clamp(16px,3vw,22px)}
    footer {padding-block:12px;gap:10px;font-size:10px;letter-spacing:0}
    footer span:first-child {display:none}
    .flight::before {background:linear-gradient(0deg,#f8f4e9cc,transparent 60%)}
  }
</style>
