<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let stop=0;
</script>

<div class="work subway" class:alt={p.alt}>
  {@render c.mast('Ⓜ',ru?'Схема маршрутов':'Transit map')}
  <div class="upper">{@render c.heading()}<p>{d.summary}</p></div>
  <div class="map">
    <svg viewBox="0 0 1200 290" preserveAspectRatio="none" fill="none" stroke-width="18" aria-hidden="true">
      <path stroke="#2866a2" d="M-20 230H165Q180 230 190 220L350 60Q360 50 380 50H670Q690 50 700 60L842 202Q858 218 880 218H1250"/>
      <path stroke="#e59b2e" d="M-40 90H160Q180 90 190 100L330 240Q340 250 360 250H550Q570 250 580 240L780 40Q790 30 810 30H1240"/>
      <path stroke="#c74232" d="M-10 160H470Q480 160 490 150L585 55Q600 40 615 55L745 185Q755 195 770 195H1220"/>
      <path stroke="#117254" d="M150 -20L410 240Q420 250 435 250H720Q730 250 740 240L935 45Q950 30 970 30H1170"/>
    </svg>
    {#each s.principles as step,i}
      <button style:left={[20,50,80][i]+'%'} style:top={[55,16,67][i]+'%'} aria-pressed={i===stop} onclick={()=>stop=i}>0{i+1}<span>{step.title}</span></button>
    {/each}
  </div>
  <div class="rail"><b>0{stop+1}</b><p aria-live="polite">{s.principles[stop].description}</p>{@render c.link()}</div>
</div>

<style>
  .subway {--mark:#c74232;--size:min(9vw,14svh)}
  .upper {display:grid;grid-template-columns:60% 34%;align-items:end;justify-content:space-between;padding:3svh 0}
  .map {position:relative;margin:6svh calc(-1 * var(--pad));flex:1;min-height:26svh}
  .map svg {position:absolute;inset:0;width:100%;height:100%}
  .map button {position:absolute;translate:-50% -50%;width:48px;height:48px;border-radius:100%;border:5px solid;background:var(--paper);font-weight:800}
  .map button[aria-pressed=true] {background:var(--ink);color:var(--paper);box-shadow:0 0 0 3px var(--ink)}
  .map span {position:absolute;top:calc(100% + 10px);padding:4px 8px;background:var(--paper);color:var(--ink);font-size:clamp(14px,1.5vw,28px);max-width:25vw;width:max-content;overflow-wrap:anywhere}
  .rail {border-top:2px solid}
  .rail p {margin-right:auto}
  .rail b {font:860 42px var(--display)}
  .alt .upper {order:2}
  .alt .rail {order:3}
  .alt .map {margin-top:4svh}
  @media(max-width:850px),(max-aspect-ratio:1/1){.upper {display:block}.upper p {margin-top:16px}.map {margin-block:2svh 6svh}.rail b {display:none}.map button {width:39px;height:39px;border-width:3px}.rail p {width:100%;max-width:none}}
</style>
