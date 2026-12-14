<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let opening=57;
</script>

<div class="work drawing square" class:alt={p.alt}>
  {@render c.mast('⊞',ru?'Сборочный чертёж':'Assembly drawing')}
  <div class="halves">
    {@render c.lead()}
    <div class="drawing-area">
      <svg viewBox="-280 -232 560 464" stroke="currentColor" fill="var(--paper)" stroke-linejoin="round" stroke-width="1.5" aria-hidden="true">
        <g stroke-dasharray="4 5" opacity=".68"><path d="M-280 130L280-150M-120 -90L164 100M0 -222V220"/><ellipse rx="248" ry="105" fill="none"/></g>
        <g transform="matrix(.92 -.44 .68 .65 0 0)">
          {#each [-1,1] as sign}
            <g transform={'scale('+sign+' 1) translate('+(opening*.7)+' 0)'}>
              <rect x="48" y="-4" width="40" height="8"/>
              {#each Array(3) as _,i}<rect x={88+i*38} y="-58" width="35" height="116"/>
                {#each Array(8) as _,j}<path d={'M'+(89+i*38)+' '+(j*13-45)+'h33'} stroke-width=".7"/>{/each}
              {/each}
            </g>
          {/each}
        </g>
        {#each [0,1,2,3] as i}
          <g transform={'translate(0 '+(64-i*(19+opening*.46))+')'}>
            <path d="M-72 -32v17L-15 22 72-19V-36Z"/>
            <path d="M-72 -32L16 -74 72 -36 -15 5Z"/>
            <path d="M-15 5V22"/>
            {#each Array(5) as _,j}<path d={'M'+(-62+j*5)+' '+(-22+j*3.3)+'v7'} stroke="var(--spot)" stroke-width="3"/>{/each}
          </g>
        {/each}
        <path d="M86 32h26l45 42h80M-42-130h-70l-36-34h-87" fill="none"/>
        <g font-family="monospace" font-size="13" stroke="none" fill="var(--spot)"><text x="165" y="66">SYS / 02</text><text x="-231" y="-172">BUS / 01</text></g>
      </svg>
      <label class="micro">{ru?'Разборка':'Explode'}<input type="range" min="0" max="100" bind:value={opening}/>{opening}%</label>
    </div>
  </div>
  <div class="rail micro"><span>FIG. 0{p.seed%9+1} &nbsp; // &nbsp; {ru?'Спутник':'Satellite'}</span><button onclick={c.lab}>{ru?'Телеметрия':'Telemetry'} ↗</button></div>
</div>

<style>
  .drawing {background:linear-gradient(#fff1 1px,transparent 1px),linear-gradient(90deg,#fff1 1px,transparent 1px);background-size:27px 27px;--face:var(--display);--weight:550;--tool-font:14px var(--mono)}
  .drawing :global(.mast),.rail {border-block:1px solid #fff8}
  .drawing-area {text-align:center;min-width:0}
  svg {max-height:61svh;width:100%}
  label {display:flex;justify-content:center;align-items:center;gap:16px}
  .alt {--face:var(--tall);--weight:740;--size:12vw;--track:-.025em}
  @media(max-width:850px),(max-aspect-ratio:1/1){svg {max-height:31svh}.drawing .halves {padding-block:1.5svh}.drawing :global(.lead p){font-size:16px}}
</style>
