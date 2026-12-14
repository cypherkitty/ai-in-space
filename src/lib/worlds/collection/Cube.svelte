<script lang="ts">
  import type { Stage } from '../plan';
  import Icon from '../../Icon.svelte';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let turn=0;
</script>

<div class="work block square" class:alt={p.alt}>
  {@render c.mast('◩',ru?'Модуль':'Module')}
  <div class="halves">
    {@render c.lead()}
    <div class="rig">
      <button class="box" onclick={()=>turn++} aria-label={ru?'Повернуть куб':'Turn cube'} style:--angle={-28-90*turn+'deg'}>
        {#each [0,1,2,3] as i}
          <span class="face" style:--turn={i*90+'deg'}>
            {@render c.image()}
            {#if i}<b>{s.principles[i-1].title}</b>{/if}
          </span>
        {/each}
        <span class="top">AI/S ✳</span>
      </button>
    </div>
  </div>
  <div class="rail"><button class="action" onclick={()=>turn++}><Icon name="refresh" size={16}/>{ru?'Повернуть':'Rotate'} &nbsp; 0{turn%4+1}</button>
    <p aria-live="polite">{turn%4?s.principles[turn%4-1].description:c.caption}</p></div>
</div>

<style>
  .block {--side:min(28vw,41svh);background:linear-gradient(155deg,var(--paper) 58%,#fff7)}
  .rig {perspective:1300px;display:grid;place-items:center;min-height:calc(var(--side)*1.52)}
  .box {width:var(--side);height:var(--side);transform:rotateX(-19deg) rotateY(var(--angle));transform-style:preserve-3d;transition:transform .8s cubic-bezier(.2,.7,.2,1)}
  .block .box:hover {opacity:1}
  .box span {position:absolute;inset:0;transform:rotateY(var(--turn)) translateZ(calc(var(--side)/2));backface-visibility:hidden;background:var(--spot);color:white;overflow:hidden}
  .face:nth-child(2) :global(img) {filter:grayscale(1) brightness(.6)}
  .face:nth-child(3) :global(img) {opacity:.44;scale:2}
  .face:nth-child(4) :global(img) {filter:hue-rotate(90deg) brightness(.6);scale:1.6}
  .box .top {transform:rotateX(90deg) translateZ(calc(var(--side)/2));display:grid;place-items:center;font:800 calc(var(--side)*.24) var(--display);letter-spacing:-.06em}
  b {position:absolute;left:6%;bottom:6%;font:740 calc(var(--side)*.11)/1 var(--display);text-align:left;letter-spacing:-.04em;width:90%;overflow-wrap:anywhere}
  .rail {border-top:1px solid}
  .alt {--face:var(--mono);--weight:500}
  @media(max-width:850px),(max-aspect-ratio:1/1){.block {--side:min(41vw,20svh)}.block .halves {padding:2svh 0}.block .rail p {font-size:14px}}
</style>
