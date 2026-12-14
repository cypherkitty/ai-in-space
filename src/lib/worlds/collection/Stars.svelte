<script lang="ts">
  import type { Stage } from '../plan';
  import { hash } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let star=0;
</script>

<div class="work chart serif" class:alt={p.alt}>
  {@render c.mast('✧',ru?'Звёздная карта':'Star chart')}
  <div class="sky">
    <svg viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true" fill="currentColor">
      {#each Array(186) as _,i}
        {@const v=hash(p.seed,i)}
        <circle cx={v%1000} cy={Math.floor(v/1000)%500} r={v%3*.5+.6} opacity=".52"/>
      {/each}
      <path d={p.alt?'M0 130L160 110L410 56L610 110L840 50L1000 10M0 450L160 370L480 460L740 370L945 420L1000 400':'M0 470L100 340L160 110L410 56L610 110L840 50L910 250L740 370L480 460L160 370L100 340'} fill="none" stroke="currentColor" opacity=".62"/>
    </svg>
    {#each [[16,22],[84,10],[74,74]] as pt,i}
      <button style:left={pt[0]+'%'} style:top={pt[1]+'%'} aria-label={s.principles[i].title} aria-pressed={star===i} onclick={()=>star=i}>✦<small>0{i+1}</small></button>
    {/each}
    <div class="center">{@render c.heading()}</div>
  </div>
  <div class="rail"><button class="action" onclick={()=>star=(star+1)%3}>0{star+1} · {s.principles[star].title} →</button><p aria-live="polite">{s.principles[star].description}</p>{@render c.link()}</div>
</div>

<style>
  .chart {--size:min(8vw,13svh)}
  .sky {position:relative;min-height:56svh;flex:1;display:grid;grid-template-columns:minmax(0,1fr);place-items:center}
  svg {position:absolute;width:100%;height:100%}
  .sky button {position:absolute;translate:-50% -50%;border-radius:50%;border:1px solid;width:54px;aspect-ratio:1;background:var(--paper);font-size:29px;z-index:1}
  .sky button[aria-pressed=true]{background:var(--spot);color:white;box-shadow:0 0 0 8px var(--paper),0 0 0 9px var(--spot)}
  small {position:absolute;left:130%;color:var(--ink);font:12px var(--mono)}
  .center {text-align:center;width:67%;position:relative;text-shadow:0 0 9px var(--paper),0 0 20px var(--paper)}
  .alt .center {--face:var(--display);--weight:730}
  .rail {border-top:1px solid}
  .rail :global(.primary) {white-space:nowrap}
  @media(max-width:850px),(max-aspect-ratio:1/1){.sky button {width:40px;font-size:21px}.center {width:95%}.rail p {width:100%;max-width:none;order:-1}.rail .action {padding:11px 14px}}
</style>
