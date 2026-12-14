<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let offset=42;
</script>

<div class="work blinds poster" class:alt={p.alt}>
  {@render c.mast('◒',ru?'Затвор':'Shutter')}
  <div class="center">{@render c.heading()}</div>
  <div class="window" style:--offset={offset}>
    {#each Array(12) as _,i}
      <div style:--i={i} style:--distance={Math.sin(i*.83+p.variant%8)}>
        {@render c.image()}
      </div>
    {/each}
  </div>
  <div class="rail">
    <label class="micro">{ru?'Совместить':'Align'} <input type="range" min="0" max="100" bind:value={offset}/></label>
    <p>{d.summary}</p>{@render c.link()}
  </div>
</div>

<style>
  .blinds {--size:min(10vw,14svh)}
  .center {margin:1.6svh auto 3.8svh;width:96%}
  .center :global(h1 span+span) {color:var(--spot)}
  .window {display:flex;gap:3px;min-height:30svh;flex:1}
  .window div {flex:1;position:relative;overflow:hidden;translate:0 calc(var(--distance) * var(--offset) * .17%);transition:translate .2s}
  .window div :global(img) {position:absolute;inset:0;width:1200%;left:calc(-100% * var(--i));transform:translateX(calc(var(--distance) * var(--offset) * .07%));transition:transform .18s}
  .rail {margin-top:3svh}
  label {display:grid;gap:10px}
  .rail :global(button){white-space:nowrap}
  .alt .window {order:-1;min-height:33svh;margin-block:3svh;margin-inline:calc(-1 * var(--pad))}
  .alt .center {margin:2svh 0 0}
  .alt :global(.mast){order:-2}
  @media(max-width:850px),(max-aspect-ratio:1/1){.blinds .rail {flex-wrap:wrap;gap:19px}.rail p {width:100%;max-width:none;order:-1}.window {gap:1px;max-height:42svh;margin-block:auto}.alt .window {max-height:36svh;margin-block:auto}.blinds {--size:15vw}}
</style>
