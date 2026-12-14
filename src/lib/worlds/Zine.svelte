<script lang="ts">
  import type {Stage} from './plan';
  import Icon from '../Icon.svelte';
  export let c:Stage;
  $: ({d,plan:p,ru}=c);
</script>
<div class="zine" class:alt={p.alt}>
  <header><b>ai in space<span>✷</span></b>{@render c.tools()}</header>
  <section>
    <div class="headline">
      <small>{d.kicker}</small>
      {@render c.heading()}
    </div>
    <figure>
      {@render c.image()}
      <i></i>
      <button class="sticker" onclick={c.lab} title={ru?'Телеметрия':'Telemetry'}>
        <svg viewBox="-60 -60 120 120" aria-hidden="true"><circle r="49" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <path d="M-25 0h50M0-25v50M-18-18l36 36M-18 18l36-36" stroke="currentColor" stroke-width="7"/>
          <defs><path id="loop" d="M-33 0a33 33 0 1 1 66 0a33 33 0 1 1 -66 0"/></defs>
          <text fill="currentColor" font-size="11" font-weight="800"><textPath href="#loop" textLength="205">OPEN LAB • OPEN LAB • OPEN LAB • </textPath></text>
        </svg>
      </button>
      <figcaption>{c.caption}</figcaption>
    </figure>
    <div class="notes"><p>{d.summary}</p><button onclick={c.read}>{c.action} <Icon name="arrow" rotate={45} size={26}/></button></div>
    <div class="num">№{1+p.variant%99}</div>
  </section>
</div>
<style>
  .zine {position:relative;isolation:isolate;overflow:hidden;min-height:100svh;display:grid;grid-template-rows:auto 1fr;grid-template-columns:100%;padding:0 var(--pad);--face:var(--tall);--size:min(13vw,24svh);--weight:890;--leading:1.04;--track:-.035em;--tool-radius:0px;--tool-bg:var(--ink);--tool-color:var(--paper);--tool-border:none}
  .zine:before {content:'';position:absolute;z-index:4;inset:0;pointer-events:none;background:url("data:image/svg+xml,%3Csvg viewBox='0 0 170 170' width='170' height='170' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath filter='url(%23g)' opacity='.37' d='M0 0h170v170H0z'/%3E%3C/svg%3E");mix-blend-mode:multiply}
  header {display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid;padding:2svh 0}
  b {font:900 clamp(26px,3.8vw,70px)/1 var(--display);letter-spacing:-.08em}
  b span {font-weight:400;margin-left:.15em}
  section {position:relative;isolation:isolate;display:grid;align-content:center;padding:6svh 0 7svh;gap:5svh;grid-template-columns:61%}
  .headline {rotate:-4deg;margin:0 0 2svh 1vw;text-transform:uppercase}
  .headline :global(h1 span) {background:var(--ink);color:var(--paper);padding:.03em .1em .02em;width:fit-content}
  .headline :global(h1 span+span) {background:var(--spot);color:var(--ink);transform:rotate(3deg) translateX(.12em);transform-origin:left}
  small {display:block;width:fit-content;max-width:95%;font:bold clamp(14px,1.2vw,24px) var(--mono);padding:4px 12px;background:#fffffa;rotate:2deg}
  figure {position:absolute;z-index:-1;right:-3vw;top:9%;height:78%;width:58%;rotate:6deg;background:var(--spot);box-shadow:12px 12px var(--ink)}
  figure :global(img) {clip-path:polygon(2% 0,100% 0,100% 100%,0 100%,1% 93%,0 82%,3% 74%,0 71%,1% 60%,0 48%,2% 45%,1% 39%,3% 30%,0 26%);filter:contrast(1.16) saturate(.7)}
  figure:after {content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(#14141a66 22%,transparent 25%) center /4px 4px;mix-blend-mode:multiply}
  figure i {position:absolute;top:-3%;left:28%;width:28%;height:8%;background:#c8b994d6;rotate:-14deg}
  figcaption {position:absolute;bottom:-5%;right:15%;padding:0 18px;background:#fffff5;rotate:-10deg;font:650 2.7vw var(--hand)}
  .sticker {position:absolute;width:12vw;right:4vw;top:-8%;rotate:24deg;border-radius:50%;background:var(--spot);border:4px solid #fff;box-shadow:0 3px 3px #0003;z-index:1}
  .sticker svg {width:100%;transition:rotate .55s}
  .sticker:hover svg {rotate:80deg}
  .notes {width:68%;max-width:44ch}
  p {font:570 var(--body)/1.4 var(--sans);background:var(--paper)}
  .notes button {margin-top:22px;font-weight:720;border-bottom:3px solid;font-size:clamp(18px,1.5vw,29px)}
  .num {position:absolute;bottom:5%;left:43%;font:700 4.5vw var(--hand);background:var(--spot);padding:0 .2em;rotate:-15deg}
  .alt figure {rotate:-4deg;right:0}
  .alt figure :global(img) {filter:grayscale(1) contrast(1.3);mix-blend-mode:multiply}
  .alt .headline {rotate:2deg}
  .alt .headline :global(h1 span+span){rotate:-6deg}
  @media(max-width:800px),(max-aspect-ratio:1/1){
    section {display:flex;flex-direction:column;padding:5svh 0;gap:3svh;--size:20vw}
    .zine section figure {position:relative;width:91%;height:37svh;align-self:center}
    .headline {margin-bottom:-10svh;z-index:1;pointer-events:none}
    .num {display:none}
    .notes {width:100%;margin-top:2svh}
    .sticker {width:23vw;top:auto;bottom:4%;right:2vw}
    figcaption {font-size:5.5vw;right:auto;left:2vw;bottom:2%;max-width:64%}
    small {font-size:11px}
  }
</style>
