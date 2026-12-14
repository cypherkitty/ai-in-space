<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let phase=c.plan.alt?195:137;
</script>

<div class="work loom square" class:alt={p.alt}>
  {@render c.mast('≋',ru?'Переплетение':'Weaving')}
  <div class="fabric">
    <svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke-width="4">
      {#each Array(84) as _,i}
        {@const v=i*2.2+48}
        {@const a=phase*Math.sin(i*.041+p.seed%3)}
        <path d={'M-20 '+v+'C220 '+(v-a)+' 240 '+(v+a)+' 474 '+(v-a*.45)+'S800 '+(v+a)+' 1040 '+(v-a)} stroke={['var(--ink)','var(--spot)','#db793a','#f9f6e8'][Math.floor(i/7)%4]} />
      {/each}
    </svg>
  </div>
  <div class="type">{@render c.heading()}<div><label class="micro">{ru?'Натяжение':'Tension'}<input type="range" min="10" max="220" bind:value={phase}/></label><p>{d.summary}</p>{@render c.link()}</div></div>
</div>

<style>
  .loom {--weight:660;--size:min(10vw,14svh);--track:-.074em}
  .fabric {flex:1;position:relative;min-height:36svh;margin-inline:calc(-1 * var(--pad))}
  svg {position:absolute;inset:0;width:100%;height:100%}
  .type {display:grid;grid-template-columns:minmax(0,60%) 32%;justify-content:space-between;align-items:end;padding:4svh 0 6svh}
  .type p {margin:2svh 0}
  label {display:flex;gap:18px;align-items:center}
  .alt .fabric {order:2}
  .alt .type {align-items:start;--face:var(--serif);--weight:450}
  @media(max-width:850px),(max-aspect-ratio:1/1){.type {display:block}.fabric {min-height:28svh}label {margin-top:26px}}
</style>
