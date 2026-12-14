<script lang="ts">
  import type {Stage} from './plan';
  import Icon from '../Icon.svelte';
  export let c:Stage;
  $: ({d,plan:p,ru}=c);
  let hour=c.plan.alt?17.5:7.25;
  $: sun=Math.sin(Math.PI*(hour-6)/12);
  $: label=String(Math.floor(hour)).padStart(2,'0')+':'+String(Math.round((hour%1)*60)).padStart(2,'0');
  $: gradient=hour<12?'#ffc17e':'#ff9483';
</script>
<div class="day" class:evening={p.alt} style:--sun={sun} style:--tint={gradient} style:--a={hour*100/24+'%'}>
  <div class="scene">{@render c.image()}<i></i></div>
  <header>
    <button class="audio" aria-pressed={c.playing} onclick={c.sound}>
      <svg viewBox="0 0 36 32" width="33" stroke="currentColor" stroke-width="2" aria-hidden="true">{#each [3,7,12,6,9,4] as h,i}<path d={'M'+(4+5*i)+' '+(16-h)+'v'+h*2}/>{/each}</svg>
      {ru?'Звук':'Sound'} {c.playing?'●':'○'}
    </button>
    <strong>AI <em>in</em> Space</strong>
    {@render c.tools()}
  </header>
  <div class="title">
    <small>{d.kicker}</small>
    {@render c.heading()}
    <button class="explore" onclick={c.read}>{c.action}<Icon name="arrow" rotate={90} size={17}/></button>
  </div>
  <section>
    <div><span>{c.caption}</span><output>{label}</output></div>
    <label><span>{ru?'Свет':'Light cycle'}</span>
      <span class="scale">
        {#each Array(73) as _,i}<b class:tall={i%6===0}></b>{/each}
        <i class:moon={sun<0}></i>
        <input type="range" min="0" max="24" step=".25" aria-label={ru?'Час':'Hour'} bind:value={hour}/>
      </span>
      <span class="ticks"><b>00</b><b>06</b><b>12</b><b>18</b><b>24</b></span>
    </label>
    <p>{d.summary}</p>
  </section>
</div>
<style>
  .day {position:relative;isolation:isolate;overflow:hidden;display:grid;grid-template-rows:auto 1fr auto;grid-template-columns:minmax(0,1fr);min-height:100svh;padding:0 var(--pad);--face:var(--book);--size:min(10.2vw,15.6svh);--leading:1;--weight:490;--track:-.055em;--tool-bg:#29232240;--tool-border:1px solid #fffb}
  .scene,.scene:after,.scene i {position:absolute;inset:0}
  .scene {z-index:-1;overflow:hidden}
  .scene :global(img) {filter:brightness(calc(.86 + var(--sun)*.3)) saturate(calc(.85 + var(--sun)*.25));scale:1.02}
  .scene i {background:radial-gradient(ellipse at var(--a) calc(80% - var(--sun)*64%),#ffe0aacc,transparent 36%),var(--tint);opacity:calc(.65 - var(--sun)*.54);mix-blend-mode:soft-light}
  .scene:after {content:'';background:linear-gradient(#1118244d,#1916144d 36%,#20191725 57%,#0a121680);mix-blend-mode:multiply}
  .day:before {position:absolute;content:'';inset:0;z-index:0;pointer-events:none;background:linear-gradient(#18182742,transparent 71%,#100e18bd),linear-gradient(0deg,rgba(12,25,58,calc(-.52*var(--sun))),transparent)}
  header,section,.title {position:relative}
  header {display:grid;align-items:center;grid-template-columns:1fr auto 1fr;padding:4svh 0}
  header :global(.switches){justify-self:end}
  .audio {justify-self:start;font:var(--mini) var(--mono);text-transform:uppercase}
  strong {letter-spacing:-.055em;font:600 clamp(26px,2.2vw,52px)/1 var(--book)}
  .title {text-align:center;margin:auto;max-width:85vw;width:100%;text-shadow:0 3px 24px #0d0d155e;padding:4svh 0 7svh}
  small,section span,.ticks {font:var(--mini) var(--mono);text-transform:uppercase;letter-spacing:.16em}
  small {display:block;margin-bottom:3.5svh}
  .title :global(h1 span) {margin:auto}
  .title :global(h1 span+span){font-style:italic}
  .evening {--face:var(--display);--weight:470;--track:-.065em}
  .evening .title :global(h1 span+span){font-family:var(--book);letter-spacing:-.04em}
  .explore {margin-top:5svh;padding:0 1.6em;min-height:52px;border-radius:50px;font-weight:560;backdrop-filter:blur(12px);background:#fff2;border:1px solid #fff9}
  section {display:grid;grid-template-columns:1fr 1.7fr 1.15fr;align-items:center;gap:5vw;border-top:1px solid #fff7;padding:4svh 0}
  output {display:block;font:400 clamp(56px,6vw,128px)/1.08 var(--display);letter-spacing:-.065em;font-variant-numeric:tabular-nums}
  p {font-size:clamp(15px,1.15vw,23px);line-height:1.5}
  label {text-align:center}
  .scale,.ticks {display:flex;align-items:center;justify-content:space-between;position:relative}
  .ticks b {font-weight:400}
  .scale {height:50px;margin-block:4px}
  .scale b {height:10px;width:1px;background:#fffc}
  .scale .tall {height:23px}
  input {position:absolute;inset:0;opacity:0;cursor:ew-resize;width:100%;height:100%;margin:0}
  .scale i {position:absolute;left:var(--a);translate:-50% 0;width:24px;height:24px;background:#fff8d6;border-radius:50%;box-shadow:0 0 20px 7px #ffcca794}
  .scale:focus-within i {outline:2px solid white;outline-offset:4px}
  i.moon {box-shadow:inset -8px -2px #fff,0 0 16px #fff4;background:#19213b}
  @media(max-width:800px),(max-aspect-ratio:1/1){
    header {grid-template-columns:1fr auto;padding-block:24px}
    .audio {display:none}
    strong {font-size:clamp(21px,5.6vw,42px)}
    .title {max-width:90vw;--size:15.6vw;padding:6svh 0}
    section {grid-template-columns:1fr 1.8fr;gap:22px}
    p {grid-column:1/-1;grid-row:1;text-align:center;font-size:16px}
    section span,.ticks {font-size:9px}
    .scale {height:30px}
    section output {font-size:11vw}
  }
</style>
