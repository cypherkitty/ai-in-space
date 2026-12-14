<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let focus=1, selected=0;
  const samples=[[52,47,41],[22,19,18],[82,19,15],[29,79,21],[82,74,25],[10,56,9]];
</script>

<div class="work labview serif" class:alt={p.alt}>
  {@render c.mast('❉',ru?'Микроскоп':'Microscopy')}
  <div class="culture" style:--focus={focus}>
    {#each samples as a,i}
      <button class="cell" style:left={a[0]+'%'} style:top={a[1]+'%'} style:width={a[2]+'%'} style:--i={i}
        style:--pos={(20+i*12)+'% '+(35+i*7)+'%'} aria-label={(ru?'Образец ':'Sample ')+(i+1)} aria-pressed={selected===i} onclick={()=>selected=i}>
        {@render c.image()}
      </button>
    {/each}
  </div>
  <div class="title">{@render c.heading()}</div>
  <div class="rail">
    <label class="micro">№ 0{selected+1} · {ru?'Фокус':'Focus'}<input type="range" min="0" max="9" step=".25" bind:value={focus}/></label>
    <p>{d.summary}</p>{@render c.link()}
  </div>
</div>

<style>
  .labview {--size:min(8vw,15svh)}
  .culture {width:60%;margin-left:auto;position:relative;min-height:65svh;flex:1}
  .cell {position:absolute;aspect-ratio:1;translate:-50% -50%;border-radius:60% 46% 52% 45%;overflow:hidden;box-shadow:0 0 0 1px var(--ink),0 0 0 7px var(--paper),0 0 0 8px var(--line);transition:scale .45s;animation:float 8s infinite alternate;animation-delay:calc(-1s * var(--i))}
  .cell :global(img){position:absolute;inset:0;scale:2.6;transform-origin:var(--pos);filter:blur(calc(var(--focus) * 1px)) grayscale(.75)}
  .cell[aria-pressed=true] {z-index:1;scale:1.17}
  .cell[aria-pressed=true] :global(img){filter:blur(calc(var(--focus) * .4px));scale:1.2}
  @keyframes float {from{rotate:-5deg}to{rotate:9deg}}
  .title {position:absolute;left:var(--pad);top:40%;width:40%;z-index:2;text-shadow:0 0 18px var(--paper);pointer-events:none}
  .rail {border-top:1px solid}
  label {display:grid;gap:12px}
  .rail :global(.primary){white-space:nowrap}
  .alt .culture {transform:scaleX(-1);margin-left:0}
  .alt .title {left:auto;right:var(--pad)}
  @media(max-width:850px),(max-aspect-ratio:1/1){.labview .title {position:static;width:100%;padding-block:24px}.culture {width:100%;min-height:44svh}.labview .rail {flex-wrap:wrap;gap:16px}.rail p {max-width:none;width:100%;order:-1}}
</style>
