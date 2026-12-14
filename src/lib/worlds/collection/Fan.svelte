<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let spread=c.plan.alt?162:121;
</script>

<div class="work fan serif" class:alt={p.alt}>
  {@render c.mast('✳',ru?'Складки':'Paper studies')}
  <div class="center">{@render c.heading()}</div>
  <div class="paperfold" style:--spread={spread+'deg'}>
    {#each Array(21) as _,i}
      <div class="leaf" style:--i={i-10} style:--pos={(i*5)+'% 50%'}>{@render c.image()}</div>
    {/each}
    <i></i>
  </div>
  <div class="rail">
    <label class="micro">{ru?'Разворот':'Spread'}<input type="range" min="20" max="172" bind:value={spread}/>{spread}°</label>
    <p>{d.summary}</p>{@render c.link()}
  </div>
</div>

<style>
  .fan {--size:min(8vw,12svh)}
  .center {margin:2svh auto 4svh;width:91%;text-align:center;z-index:1}
  .paperfold {position:relative;flex:none;height:42svh;min-height:39svh;display:flex;justify-content:center;align-items:end;overflow:hidden}
  .leaf {position:absolute;bottom:4%;height:min(93%,42vw);aspect-ratio:.195;transform-origin:50% 100%;rotate:calc(var(--i) * var(--spread) / 20);clip-path:polygon(0 0,100% 0,52% 100%,48% 100%);background:var(--spot)}
  .leaf :global(img) {mix-blend-mode:luminosity;opacity:.85}
  .leaf:nth-child(even){filter:brightness(.62)}
  .alt .leaf :global(img){mix-blend-mode:normal}
  .alt .center {order:1;margin:2svh auto}
  .alt .rail {order:2}
  i {width:34px;aspect-ratio:1;border-radius:50%;background:var(--ink);z-index:1;border:8px double var(--paper)}
  label {display:grid;grid-template-columns:auto auto;align-items:center;gap:6px}
  label input {grid-area:2/1/3/3}
  .rail :global(button){white-space:nowrap}
  @media(max-width:850px),(max-aspect-ratio:1/1){.paperfold {min-height:0;height:48vw;margin-block:auto}.fan .center {margin-top:auto}.leaf {height:44vw}.rail p {order:-1;width:100%;max-width:none}}
</style>
