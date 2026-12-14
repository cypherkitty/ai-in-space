<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let angle=c.plan.variant%100;
  function project(t:number,a:number,k:number) {
    const r=103+44*Math.cos(k*t), x=r*Math.cos(2*t), y=r*Math.sin(2*t), z=55*Math.sin(k*t);
    return {x,y:y*Math.cos(a)-z*Math.sin(a),z:y*Math.sin(a)+z*Math.cos(a)};
  }
  function tube(deg:number,k:number) {
    const a=deg*Math.PI/180;
    return Array.from({length:240},(_,i)=>{
      const t=i*Math.PI/120, pt=project(t,a,k), end=project(t+.001,a,k);
      const x=end.x-pt.x,y=end.y-pt.y,z=end.z-pt.z;
      return {...pt,r:26+pt.z*.05,slope:Math.abs(z)/Math.hypot(x,y,z),rot:Math.atan2(y,x)*180/Math.PI+90};
    }).sort((a,b)=>a.z-b.z);
  }
  $: loops=tube(angle,p.alt?5:3);
</script>

<div class="work torus square" class:alt={p.alt}>
  {@render c.mast('∞',ru?'Топология':'Topology')}
  <div class="halves">
    {@render c.lead()}
    <div class="model">
      <svg viewBox="-205 -205 410 410" stroke-width="1.2" aria-hidden="true">
        {#each loops as loop}
          <ellipse cx={loop.x} cy={loop.y} rx={loop.r} ry={loop.r*loop.slope}
            transform={'rotate('+loop.rot+' '+loop.x+' '+loop.y+')'} stroke={loop.z>0?'var(--spot)':'var(--ink)'} fill="var(--paper)"/>
        {/each}
      </svg>
      <label class="micro">{ru?'Ось':'Axis'}<input type="range" min="0" max="360" bind:value={angle}/>{angle}°</label>
    </div>
  </div>
</div>

<style>
  .torus {--weight:520;--face:var(--display)}
  .model {display:grid;justify-items:center}
  svg {width:min(44vw,68svh)}
  label {display:flex;gap:16px;align-items:center}
  .alt {--face:var(--serif);--leading:1.03}
  @media(max-width:850px),(max-aspect-ratio:1/1){svg {width:min(78vw,36svh)}}
</style>
