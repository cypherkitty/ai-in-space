<script lang="ts">
  import Icon from '../Icon.svelte';
  import type {Stage} from './plan';
  export let c:Stage;
  $: ({plan:p,d,ru}=c);
  let phase=42;
  $: n=72+p.variant%42;
  $: petals=3+(p.variant>>5 & 7);
</script>
<div class="paper" class:alt={p.alt}>
  <header><strong>AI in Space<span>®</span></strong><b>{ru?'Лаборатория форм':'Form studies'} / {p.code}</b>{@render c.tools()}</header>
  <div class="exhibit">
    <div class="credit">{d.kicker}<i></i>{String(petals).padStart(2,'0')} × {n}</div>
    <div class="plot">
      <svg viewBox="-315 -315 630 630" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
        {#each Array(n) as _,i}
          {@const a=i*Math.PI*2/n}
          {@const t=Math.sin(a*petals+phase*.049)}
          <ellipse cx={125+phase*.33} cy={t*22} rx={119+t*23} ry={29+phase+38*Math.cos(a*petals)} transform={'rotate('+i*360/n+') rotate('+(t*phase*.8)+' 144 0)'}/>
        {/each}
      </svg>
      <label>{ru?'Фаза':'Phase'}<input type="range" min="14" max="88" bind:value={phase}/><output>{phase}°</output></label>
    </div>
    <div class="title">{@render c.heading()}</div>
    <div class="text"><p>{d.summary}</p><button onclick={c.read}>{c.action} <Icon name="arrow" rotate={45} size={25}/></button></div>
  </div>
</div>
<style>
  .paper {background:var(--paper);padding:0 var(--pad);min-height:100svh;display:grid;grid-template-rows:auto 1fr;grid-template-columns:minmax(0,1fr);overflow:hidden;--face:var(--book);--weight:520;--leading:1.02;--size:min(10.5vw,17svh)}
  header {display:flex;align-items:center;gap:4vw;padding:3.3svh 0}
  strong {font:550 clamp(24px,2.8vw,62px)/1 var(--book);letter-spacing:-.075em}
  strong span {font:400 .47em var(--sans);vertical-align:top;margin-left:6px}
  b,.credit,label {font:var(--mini) var(--mono);letter-spacing:.1em;text-transform:uppercase}
  b {margin-right:auto}
  .exhibit {position:relative;display:grid;grid-template-areas:'tag tag' 'title text';grid-template-columns:60% 29%;justify-content:space-between;grid-template-rows:1fr auto;padding:2svh 0 6svh}
  .credit {grid-area:tag;display:flex;align-items:center;gap:16px;align-self:start}
  .credit i {width:52px;border-top:1px solid}
  .plot {position:absolute;inset:0 0 0 0;display:grid;place-items:start center}
  svg {width:min(74vw,75svh);overflow:visible;margin-top:-3svh;animation:rotate-plot 96s linear infinite}
  @keyframes rotate-plot {to{rotate:360deg}}
  label {position:absolute;right:0;display:flex;gap:14px;align-items:center;z-index:1}
  input {width:10vw;accent-color:var(--spot);cursor:ew-resize}
  output {width:3em}
  .title {grid-area:title;align-self:end;position:relative;text-shadow:0 0 12px var(--paper),0 0 23px var(--paper),0 0 45px var(--paper)}
  .title :global(h1 span+span){font-style:italic}
  .text {grid-area:text;position:relative;align-self:end}
  p {font-size:var(--body);line-height:1.55;max-width:39ch}
  button {margin-top:30px;padding-bottom:6px;border-bottom:1px solid;gap:30px;font-weight:600}
  .alt .plot {justify-items:end;align-items:center}
  .alt .exhibit {grid-template-areas:'tag .' 'title .' 'text .';grid-template-columns:49% 49%;grid-template-rows:1fr auto 1fr;--face:var(--serif);--weight:480}
  .alt .credit {align-self:end;margin-bottom:32px}
  .alt .text {align-self:start;margin-top:32px}
  .alt label {bottom:6svh}
  .alt svg {width:min(44vw,66svh)}
  @media(max-width:800px),(max-aspect-ratio:1/1){
    header {justify-content:space-between}
    b {display:none}
    .exhibit,.alt .exhibit {display:flex;flex-direction:column;justify-content:center;padding:16px 0 42px;gap:24px;--size:13.7vw}
    .paper .exhibit .plot {position:relative;place-items:center;order:-1}
    .paper .exhibit svg {margin:0;width:min(81vw,36svh)}
    .paper .exhibit label {position:static;margin-top:16px}
    input {width:34vw}
    .paper .exhibit .credit {align-self:start;margin:0}
    .paper .exhibit .title,.paper .exhibit .text {margin:0;width:100%}
    button {margin-top:18px}
  }
</style>
