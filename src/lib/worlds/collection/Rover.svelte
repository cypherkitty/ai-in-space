<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let level=0;
</script>

<div class="work game" class:alt={p.alt}>
  {@render c.mast('✜',ru?'Луноход':'Moon buggy')}
  <div class="center">{@render c.heading()}<p>{d.summary}</p></div>
  <div class="track">
    <i style:left={p.alt?'20%':'80%'}></i>
    <svg viewBox="0 0 320 90" preserveAspectRatio="none" aria-hidden="true" shape-rendering="crispEdges">
      {#each Array(2) as _,l}
        <g fill="currentColor" opacity={.18+l*.13}>{#each Array(80) as _,j}
          {@const h=Math.floor(Math.sin(j*.18+p.variant+l)*11+Math.cos(j*.46+l)*7+34-l*10)}
          <rect x={4*j} y={82-h} width="4" height={h}/>
        {/each}</g>
      {/each}
      <path d="M0 81H320V84H0Z" fill="currentColor"/>
      {#each [84,158,232] as x,i}{#if level<=i}<path transform={'translate('+x+' 66)'} d="M0-7h2v5h4v3H2v5H0V1h-5v-3h5Z" fill="currentColor"/>{/if}{/each}
      <g style:translate={(20+level*74)+'px 0'} fill="currentColor">
        <path d="M0 68h26v8H0zM5 62h12v6H5zM3 56h2v12H3zM2 54h4v4H2z"/>
        {#each [4,13,22] as x}<circle cx={x} cy="77" r="4"/><circle cx={x} cy="77" r="1.7" fill="var(--paper)"/>{/each}
        <path d="M7 63h8v4H7z" fill="#eca566"/>
      </g>
    </svg>
  </div>
  <footer>
    <button class="drive" onclick={()=>level=(level+1)%4}>{level===3?'↺':(ru?'Вперёд':'Drive →')}</button>
    <span class="micro">0{level} / 03</span><p aria-live="polite">{level?s.principles[level-1].description:d.kicker}</p>
    {@render c.link()}
  </footer>
</div>

<style>
  .game {--face:'Jersey 10',var(--tall);--weight:400;--track:-.017em;--leading:.79;--size:min(12vw,16svh);--tool-radius:0px;--tool-border:2px solid}
  .center {text-align:center;padding:4svh 0 0}
  .center p {margin:3svh auto auto}
  i {position:absolute;bottom:9svh;aspect-ratio:1;width:min(18vw,17svh);border-radius:50%;background:#eca566;z-index:-1;translate:-50% 0}
  .track {position:relative;flex:1;display:flex;align-items:end;margin-inline:calc(-1 * var(--pad))}
  svg {width:100%;height:31svh}
  g {transition:translate .72s steps(22)}
  footer {display:flex;align-items:center;gap:2vw;padding:2svh 0 4svh}
  .drive {background:var(--spot);color:var(--paper);box-shadow:4px 5px var(--ink);padding:8px 24px;font:32px var(--face)}
  footer p {margin-right:auto}
  footer :global(.primary) {white-space:nowrap}
  .alt .center {text-align:left;display:grid;grid-template-columns:65% 30%;gap:5%;align-items:center}
  .alt .center :global(h1 span) {margin:0}
  @media(max-width:850px),(max-aspect-ratio:1/1){.game {--size:18vw}.alt .center {display:block}footer {flex-wrap:wrap;gap:14px}.drive {font-size:23px;padding:6px 12px}footer p {order:-1;width:100%}footer :global(.primary){margin-left:auto;gap:6px}svg {height:23svh}}
</style>
