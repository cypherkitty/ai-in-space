<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let pos=18;
</script>

<div class="work cinema square" class:alt={p.alt} class:serif={p.alt}>
  {@render c.mast('◐',ru?'Кинозал':'Screening room')}
  <div class="projector">
    <i></i>
    <div class="screen" style:--zoom={1+pos*.009} style:--pan={(pos-50)*.18+'%'}>
      {@render c.image()}
      <div class="center">{@render c.heading()}</div>
      <span class="micro">00:00:{String(Math.floor(pos/4)).padStart(2,'0')}:{String(pos%4*6).padStart(2,'0')}</span>
    </div>
    <i></i>
  </div>
  <footer>
    <label class="micro">35 MM &nbsp; / &nbsp; {ru?'Кадр':'Frame'} {pos}<input type="range" min="0" max="99" bind:value={pos}/></label>
    <p>{d.summary}</p>{@render c.link()}
  </footer>
</div>

<style>
  .cinema {--mark:var(--ink);--size:min(10vw,15svh)}
  .projector {margin-inline:calc(-1 * var(--pad));background:#181816;padding-block:10px;display:flex;flex-direction:column;flex:1}
  i {height:1.25vw;background:repeating-linear-gradient(90deg,transparent 0 1.6vw,var(--paper) 1.6vw 2.4vw)}
  .screen {position:relative;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;color:white;padding:8svh 0;margin:12px 0;flex:1;min-height:38svh}
  .screen :global(img) {position:absolute;inset:0;scale:var(--zoom);translate:var(--pan);filter:brightness(.6) saturate(.7)}
  .alt .screen :global(img){filter:grayscale(1) brightness(.65)}
  .center {text-align:center;position:relative;width:82%}
  .screen span {position:absolute;bottom:16px;right:var(--pad)}
  footer {padding:4svh 0;display:flex;align-items:center;justify-content:space-between;gap:22px}
  label {display:grid;gap:10px}
  footer :global(.primary){white-space:nowrap}
  @media(max-width:850px),(max-aspect-ratio:1/1){footer {flex-wrap:wrap}footer p {order:-1;width:100%;max-width:none}.center {width:94%}.screen {min-height:32svh}.cinema {--size:12vw}}
</style>
