<script lang="ts">
  import type { Stage } from '../plan';
  import Icon from '../../Icon.svelte';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let joined=false;
</script>

<div class="work mosaic square" class:alt={p.alt}>
  <header><strong>AI / S</strong><div class="micro">AI IN SPACE &nbsp; + &nbsp; {p.code}</div>{@render c.tools()}</header>
  <div class="tiles" style:--join={joined?0:1}>
    {#each Array(16) as _,i}
      <div class="piece" class:solid={i%5===0} style:--x={i%4} style:--y={Math.floor(i/4)} style:--turn={((p.variant>>i)%4)*90+'deg'}>
        {@render c.image()}
      </div>
    {/each}
    <button class="action" aria-pressed={joined} onclick={()=>joined=!joined}><Icon name="grid" size={17}/>{joined?(ru?'Разбить':'Scatter'):(ru?'Собрать':'Assemble')}</button>
  </div>
  <div class="caption">{@render c.heading()}<div><p>{d.summary}</p>{@render c.link()}</div></div>
</div>

<style>
  .mosaic {display:grid;grid-template-columns:minmax(0,1.24fr) minmax(0,1fr);gap:0 5vw;padding-block:4svh;--size:8vw;--mark:var(--ink)}
  header {display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid;padding-bottom:2svh;align-self:start;grid-column:1/-1}
  strong {font:930 3vw var(--display);letter-spacing:-.08em}
  .tiles {width:min(100%,74svh);aspect-ratio:1;align-self:center;display:grid;grid-template-columns:repeat(4,1fr);position:relative;margin:3svh auto}
  .piece {position:relative;overflow:hidden;rotate:calc(var(--turn)*var(--join));transition:rotate .7s,border-radius .6s,scale .6s;scale:calc(1 - .07 * var(--join))}
  .solid {border-radius:calc(50% * var(--join));background:var(--spot)}
  .piece :global(img){position:absolute;width:400%;height:400%;left:calc(-100% * var(--x));top:calc(-100% * var(--y));transition:opacity .5s}
  .solid :global(img){opacity:calc(1 - var(--join))}
  .tiles button {position:absolute;bottom:5%;right:5%;background:var(--ink);color:var(--paper)}
  .caption {display:flex;flex-direction:column;justify-content:space-between;padding:6svh 0}
  .caption p {margin:28px 0 18px}
  .alt .caption {grid-area:2/1}
  .alt .tiles {grid-area:2/2}
  @media(max-width:850px),(max-aspect-ratio:1/1){.mosaic {display:flex;padding-block:16px;justify-content:space-between}.tiles {width:min(85vw,40svh)}header div.micro {display:none}strong {font-size:28px}.caption {padding:0 0 18px}.caption p {margin:18px 0}}
</style>
