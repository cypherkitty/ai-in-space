<script lang="ts">
  import type { Stage } from '../plan';
  import { hash } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let offset=0;
  const landscape=Array.from({length:5},(_,i)=>{
    let path='M-420 430';
    for(let j=-105;j<=405;j++){
      const t=j*.053+c.plan.variant%81+i*4;
      const y=154+51*i+(63-i*9)*Math.sin(t)+21*Math.cos(t*3.1)+9*Math.sin(t*7.7)+hash(c.plan.seed,j+i*511)%10;
      path+='L'+j*4+' '+Math.round(y);
    }
    return path+'L1620 430Z';
  });
</script>

<div class="work ridge" class:alt={p.alt}>
  {@render c.mast('▲',ru?'Экспедиция':'Expedition')}
  <div class="type">{@render c.heading()}<div><p>{d.summary}</p>{@render c.link()}</div></div>
  <div class="panorama">
    <i class="planet" style:left={55+offset*.28+'%'}></i><i class="moon" style:left={33-offset*.1+'%'}></i>
    <svg viewBox="0 0 1200 410" preserveAspectRatio="none" aria-hidden="true">
      {#each landscape as outline,i}
        <path d={outline} fill="var(--ink)" opacity={.24+i*.19} transform={'translate('+(-offset*(i+1)*.75)+' 0)'}/>
      {/each}
    </svg>
    <div class="rail micro"><span>▲ &nbsp; {c.caption}</span>
      <label>{ru?'Панорама':'Pan'}<input type="range" min="-100" max="100" bind:value={offset}/></label>
    </div>
  </div>
</div>

<style>
  .ridge {--size:min(10vw,15svh);background:linear-gradient(#fff4,transparent 70%)}
  .type {display:grid;grid-template-columns:60% 32%;align-items:end;justify-content:space-between;padding:4svh 0;gap:3vw}
  .type p {margin-bottom:18px}
  .panorama {position:relative;flex:1;min-height:40svh;margin-inline:calc(-1 * var(--pad));display:grid;align-items:end}
  i {position:absolute;aspect-ratio:1;translate:-50% -50%;border-radius:50%}
  .planet {width:min(24vw,32svh);background:var(--spot);top:43%}
  .moon {width:min(5vw,5svh);background:var(--ink);top:21%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  .rail {position:relative;padding-inline:var(--pad);color:var(--paper);background:var(--ink)}
  label {display:flex;align-items:center;gap:16px}
  .panorama label input {accent-color:var(--paper)}
  .alt .type {text-align:center;display:block;--face:var(--serif);--weight:510;--leading:1}
  .alt .type :global(h1 span),.alt p {margin-inline:auto}
  .alt p {margin:18px auto 8px}
  @media(max-width:850px),(max-aspect-ratio:1/1){.type {display:block}.type p {margin:22px 0}.panorama {min-height:37svh}svg {width:170%;left:-40%}.planet {width:41vw}.rail {font-size:10px}.rail span {max-width:40%}}
</style>
