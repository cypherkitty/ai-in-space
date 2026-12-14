<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let wind=74;
</script>

<div class="work pennant poster" class:alt={p.alt}>
  {@render c.mast('⚑',ru?'Ветровой тоннель':'Wind tunnel')}
  <div class="banner">
    <div class="cloth" style:--wind={wind} style:--speed={(5-wind*.039)+'s'}>
      {#each Array(56) as _,i}
        <div style:--i={i} style:--amp={i/56}>{@render c.image()}</div>
      {/each}
    </div>
    <div class="label">{@render c.heading()}</div>
  </div>
  <div class="rail">
    <label class="micro">{ru?'Ветер':'Wind'} / {wind}<input type="range" min="0" max="100" bind:value={wind}/></label>
    <p>{d.summary}</p>{@render c.link()}
  </div>
</div>

<style>
  .pennant {background:linear-gradient(#fff6,transparent);--size:min(13vw,20svh)}
  .banner {position:relative;flex:1;min-height:55svh;display:flex;align-items:end}
  .cloth {position:absolute;width:70%;height:77%;top:6%;right:0;display:flex;filter:drop-shadow(0 20px 20px #0002)}
  .cloth:before {content:'';position:absolute;left:-5px;top:-3%;height:124%;width:5px;background:var(--ink)}
  .cloth div {position:relative;flex:1;clip-path:inset(0 -1px);animation:flap var(--speed) linear infinite;animation-delay:calc(var(--i) * var(--speed) / -48)}
  .cloth div:after {content:'';position:absolute;inset:0 -1px;background:repeating-linear-gradient(90deg,#0001 0 1px,transparent 1px 3px)}
  .cloth div :global(img){position:absolute;inset:0;width:5600%;left:calc(-100% * var(--i))}
  @keyframes flap {0%,100%{translate:0 calc(var(--wind) * var(--amp) * -.12%);filter:brightness(1.12)}50%{translate:0 calc(var(--wind) * var(--amp) * .12%);filter:brightness(.77)}}
  .label {z-index:1;width:66%;padding:3svh 0}
  .label :global(h1 span) {background:var(--paper);padding:.05em .05em .02em}
  .alt .cloth {left:0}
  .alt .label {margin-left:auto}
  .alt .label :global(h1 span) {margin-left:auto;background:var(--ink);color:var(--paper)}
  label {display:grid;gap:12px}
  .rail :global(.primary){white-space:nowrap}
  @media(max-width:850px),(max-aspect-ratio:1/1){.banner {min-height:51svh}.cloth {width:96%;height:64%}.label {width:100%}.rail p {order:-1;width:100%;max-width:none}}
</style>
