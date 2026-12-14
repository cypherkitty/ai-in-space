<script lang="ts">
  import { drag } from './drag';
  export let ru:boolean, seed:number;
  let angle=30+(seed%7)*5;
  $: intensity = Math.cos(angle*Math.PI/180)**2;
  function rotate(x:number,y:number) {
    if (Math.hypot(x,y)<10) return;
    angle = (Math.round(Math.atan2(x,-y)*180/Math.PI)+180)%180;
  }
</script>

<div class="optics">
  <svg use:drag={rotate} viewBox="-200 -170 400 340" aria-hidden="true" fill="none" stroke="currentColor">
    <defs>
      <clipPath id="disc"><circle r="120"/></clipPath>
    </defs>
    {#each Array(72) as _,i}
      <path d={i%3?'M0-151v7':'M0-154v15'} transform={'rotate('+i*5+')'}/>
    {/each}
    <circle r="126"/>
    <g clip-path="url(#disc)">
      <circle r="120" fill="#202642"/>
      <circle r="120" fill="#ffd98c" opacity={intensity}/>
      {#each [0,angle] as a}
        <g transform={'rotate('+a+')'} stroke="#121d33" stroke-width="2.2">
          {#each Array(25) as _,i}<path d={'M'+(i*10-120)+' -120v240'}/>{/each}
        </g>
      {/each}
    </g>
    <g transform={'rotate('+angle+')'}>
      <circle cy="-131" r="10" fill="#dc562e"/>
      <circle cy="131" r="10" fill="#dc562e"/>
    </g>
  </svg>
  <div>
    <h2>{ru?'Через два поляризатора':'Through two polarizers'}</h2>
    <output>{(intensity*100).toFixed(1)}%</output>
    <p>{ru?'Поверните второй фильтр. Какая доля света после первого пройдёт через оба?':'Rotate the second filter. How much of the light leaving the first one gets through?'}</p>
    <label>θ = {angle}°<input type="range" min="0" max="180" bind:value={angle}/></label>
  </div>
</div>

<style>
  .optics {display:grid;grid-template-columns:52% 43%;align-items:center;gap:5%}
  svg {width:100%}
  h2 {font:500 clamp(22px,2.7cqw,44px) var(--serif);letter-spacing:-.04em}
  output {font:570 clamp(55px,10cqw,198px)/1.2 var(--display);letter-spacing:-.085em}
  p {max-width:33ch;font-size:clamp(16px,1.68cqw,30px)}
  label {display:flex;align-items:center;gap:20px;font:clamp(14px,1.3cqw,24px) var(--mono);margin-top:18px}
  input {flex:1;min-width:0;height:40px;accent-color:var(--ink);cursor:ew-resize}
  @container(max-width:620px){.optics{grid-template-columns:100%;gap:16px}svg{max-height:32svh}}
</style>
