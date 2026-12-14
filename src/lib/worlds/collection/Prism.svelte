<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let rotation=c.plan.variant%180;
  $: count=p.alt?10:16;
  $: angle=2*Math.PI/count;
</script>

<div class="work prism" class:alt={p.alt} class:serif={!p.alt}>
  {@render c.mast('✲',ru?'Призма':'Prism')}
  <div class="field">
    <div class="micro">{d.kicker}</div>
    <div class="gem">
      <svg viewBox="-200 -200 400 400" aria-label={c.caption} role="img">
        <defs>
          <clipPath id="slice"><path d={'M0 0L200 0L'+(200*Math.cos(angle))+' '+(200*Math.sin(angle))+'Z'}/></clipPath>
          <image id="mirror" href={d.scene} x="-160" y="-160" width="400" height="400" preserveAspectRatio="xMidYMid slice" transform={'rotate('+rotation+' 55 40)'}/>
        </defs>
        {#each Array(count) as _,i}
          <g transform={'rotate('+(i+(i%2))*360/count+') scale(1 '+(i%2?-1:1)+')'}><g clip-path="url(#slice)"><use href="#mirror"/></g></g>
        {/each}
      </svg>
      <label class="micro">{ru?'Поворот':'Rotate'} <input type="range" min="0" max="360" bind:value={rotation}/> {rotation}°</label>
    </div>
    <div class="copy">{@render c.heading()}<p>{d.summary}</p>{@render c.link()}</div>
  </div>
</div>

<style>
  .field {flex:1;display:grid;align-items:center;grid-template-columns:5% 54% 41%;padding-bottom:5svh}
  .field>div:first-child {writing-mode:vertical-lr;rotate:180deg}
  .gem {text-align:center}
  svg {width:min(45vw,69svh);display:block;margin:0 auto 3svh;filter:drop-shadow(0 13px 13px #15100d26)}
  .copy {min-width:0}
  .copy p {margin:4svh 0}
  label {display:flex;justify-content:center;gap:14px;align-items:center}
  .alt .field {grid-template-columns:8% 38% 54%}
  .alt .gem {order:2}
  .alt svg {rotate:20deg}
  @media(max-width:850px),(max-aspect-ratio:1/1){.prism .field {display:flex;flex-direction:column;gap:4svh;justify-content:center}.gem {order:-1!important}.field>div:first-child {display:none}svg {width:min(78vw,34svh)}.copy {width:100%}.copy p {margin:2svh 0}}
</style>
