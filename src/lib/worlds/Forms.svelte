<script lang="ts">
  import Icon from '../Icon.svelte';
  import {hash,type Stage} from './plan';
  export let c:Stage;
  $: ({d,plan:p,ru}=c);
  let step=0;
  $: pattern=hash(p.seed,step+32);
  $: second=['#973e26','#443884','#006854','#154abb'][pattern%4];
</script>
<div class="forms" class:alt={p.alt} style:--second={second}>
  <header><strong><i></i>AI in Space</strong>{@render c.tools()}</header>
  <div class="collage">
    <div class="photo">{@render c.image()}</div>
    {#each ['a','b','c','d'] as key,i}
      {@const code=hash(pattern,i)}
      <div class={'tile '+key}>
        {#key step}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" style:transform={'rotate('+code%4*90+'deg)'} fill="currentColor">
            {#if code%5===0}
              {#each Array(8) as _,j}<circle cx="0" cy="0" r={7+j*13} stroke="currentColor" fill="none" stroke-width="6.5"/>{/each}
            {:else if code%5===1}
              {#each Array(3) as _,j}<path transform={'translate(0 '+33.33*j+')'} d="M0 34Q50 -34 100 34Z"/>{/each}
            {:else if code%5===2}
              <path d="M0 0H100A100 100 0 0 1 0 100ZM100 100H50L100 50Z"/>
            {:else if code%5===3}
              {#each Array(12) as _,j}<ellipse cx="50" cy="50" rx="10" ry="50" transform={'rotate('+j*15+' 50 50)'}/>{/each}
            {:else}
              <path d="M0 0h50v50H0Zm50 50h50v50H50Z"/><circle cx="75" cy="25" r="25"/><circle cx="25" cy="75" r="25"/>
            {/if}
          </svg>
        {/key}
      </div>
    {/each}
    <button class="rotate" onclick={()=>step++} title={ru?'Новая композиция':'Recompose'} aria-label={ru?'Новая композиция':'Recompose'}><Icon name="refresh" size={28}/></button>
  </div>
  <section>
    <div class="identifier"><b>{d.kicker}</b><span>№ {p.variant%900+100}</span></div>
    {@render c.heading()}
    <p>{d.summary}</p>
    <button class="read" onclick={c.read}>{c.action}<Icon name="arrow" rotate={45} size={28}/></button>
  </section>
</div>
<style>
  .forms {min-height:100svh;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);grid-template-areas:'head head' 'text art';grid-template-rows:auto 1fr;padding:0 3vw 4vw;gap:4svh 5vw;--size:min(10vw,17svh);--weight:730;--track:-.07em;--tool-bg:var(--ink);--tool-color:var(--paper);--tool-border:none}
  header,strong,.identifier {display:flex;align-items:center;justify-content:space-between}
  header {grid-area:head;padding-top:3.7svh}
  strong {gap:.5em;font:740 clamp(22px,2.2vw,40px) var(--display);letter-spacing:-.07em}
  strong i {width:1em;height:1em;background:var(--spot);border-radius:50% 50% 0 50%;box-shadow:.3em 0 var(--second);margin-right:.3em}
  section {grid-area:text;align-self:center;padding:4svh 0}
  .identifier {font:var(--mini) var(--mono);text-transform:uppercase;padding-block:12px;border-top:2px solid;margin-bottom:4svh}
  p {margin:4svh 0 6svh;font-size:var(--body);line-height:1.45;max-width:38ch}
  .read {gap:25px;font-weight:670;font-size:clamp(17px,1.45vw,25px);padding-bottom:10px;border-bottom:3px solid}
  .collage {grid-area:art;position:relative;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);grid-template-areas:'photo photo a' 'photo photo b' 'c d d';min-height:min(47vw,70svh)}
  .photo {grid-area:photo;position:relative}
  .photo :global(img){position:absolute}
  .tile {overflow:hidden;position:relative}
  .tile svg {width:100%;height:100%;position:absolute;animation:cover .48s cubic-bezier(.18,.81,.21,1)}
  .tile.d svg {transform:none!important}
  @keyframes cover {from{scale:1.22;opacity:.36}}
  .a {grid-area:a;color:var(--paper);background:var(--second)}
  .b {grid-area:b;background:var(--spot);color:var(--ink)}
  .c {grid-area:c;color:var(--second);background:var(--spot)}
  .d {grid-area:d;background:var(--ink);color:var(--paper)}
  .rotate {position:absolute;left:66.66%;top:66.66%;translate:-50% -50%;background:var(--paper);border-radius:50%;width:clamp(64px,6.6vw,116px);aspect-ratio:1;box-shadow:0 4px 16px #0002}
  .rotate:hover {transform:rotate(90deg);opacity:1}
  .alt {grid-template-areas:'head head' 'art text';grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);--face:'Unbounded Variable';--weight:610;--leading:1.02}
  .alt .collage {grid-template-areas:'d d a' 'c photo photo' 'b photo photo';gap:6px}
  .alt .rotate {left:33.33%;top:33.33%}
  @media(min-width:901px) and (min-aspect-ratio:1/1){
    .forms.alt {grid-template-columns:100%;grid-template-areas:'head' 'copy' 'art';grid-template-rows:auto auto 1fr;gap:4svh;--size:min(7.6vw,12svh);--track:-.055em;--weight:600}
    .alt section {grid-area:copy;display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);column-gap:5vw;padding:0;align-items:center}
    .alt .identifier {margin:0;padding:12px 0;grid-column:2}
    .alt section :global(h1) {grid-area:1/1/4/2}
    .alt p {margin:1svh 0 2svh}
    .alt .read {justify-self:start}
    .alt .collage {min-height:33svh;grid-template-columns:repeat(7,1fr);grid-template-rows:1fr 1fr;grid-template-areas:'a b photo photo photo photo photo' 'c d photo photo photo photo photo';gap:0}
    .alt .rotate {left:14.28%;top:50%}
  }
  @media(max-width:800px),(max-aspect-ratio:1/1){
    .forms {padding:0 5vw 6vw;grid-template-areas:'head' 'art' 'text';grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:24px;--size:15vw}
    .collage {min-height:35svh}
    .rotate {width:54px}
    .identifier {margin-bottom:16px}
    section {padding:0}
    p {margin:20px 0}
  }
</style>
