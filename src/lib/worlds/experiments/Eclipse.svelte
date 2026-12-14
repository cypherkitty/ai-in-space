<script lang="ts">
  import { drag } from './drag';
  export let ru:boolean, topic:string, seed:number;
  $: solar = topic==='solar';
  $: orbit = topic==='orbit';
  $: radius = solar ? 103 : 18 + seed%34;
  let position = -71;
  $: x = position*2;
  $: distance = Math.abs(x);
  // Overlap of two disks in projection, assuming uniform surface brightness.
  function overlap(d:number, r:number) {
    if (d>=100+r) return 0;
    if (d<=Math.abs(100-r)) return Math.min(1,(r/100)**2);
    const a = (d*d+10000-r*r)/(2*d);
    return (10000*Math.acos(a/100)+r*r*Math.acos((d-a)/r)-d*Math.sqrt(10000-a*a))/(Math.PI*10000);
  }
  $: fraction = overlap(distance,radius);
  function align(x:number) {
    position = Math.min(100,Math.max(-100,Math.round(x/2)));
  }
</script>

<div class="scope">
  <svg use:drag={align} viewBox="-300 -172 600 344" aria-hidden="true">
    <defs>
      <radialGradient id="sun-disc" cx=".3" cy=".25" r=".85">
        <stop stop-color="#fff1aa"/><stop offset=".68" stop-color="#f9a150"/><stop offset="1" stop-color="#d3492d"/>
      </radialGradient>
      <linearGradient id="eclipser" x2=".8" y2=".5">
        <stop stop-color="#577788"/><stop offset="1" stop-color="#14253c"/>
      </linearGradient>
    </defs>
    <g fill="none" stroke="currentColor">
      <circle r="163" stroke-dasharray=".6 4" opacity=".55"/>
      <path d="M-290 0H290M0 -170V170" stroke-dasharray="3 4" opacity=".5"/>
      {#each [-250,250] as x}
        <path d={'M'+x+' -6v12'}/>
      {/each}
    </g>
    <g class="rays" stroke="#e86d31">
      {#each Array(160) as _,i}
        <path d={'M0 94v'+(13+12*Math.cos(i/2)**2+18*Math.sin(i/6+seed)**6)} transform={'rotate('+i*2.25+')'} stroke-width={i%3===0?1.5:.65}/>
      {/each}
    </g>
    <circle r="100" fill="url(#sun-disc)"/>
    <circle cx={x} r={radius} fill="url(#eclipser)" stroke="#fef4da" stroke-width=".9"/>
  </svg>
  <div>
    <small>{solar?(ru?'Диск закрыт':'Disk masked'):orbit?(ru?'Смещение':'Offset'):(ru?'Свет звезды':'Starlight')}</small>
    <output>{orbit?distance+' px':((solar?fraction:1-fraction)*100).toFixed(1)+'%'}</output>
    <p>{solar?(ru?'Закройте солнечный диск, чтобы увидеть корону.':'Cover the disk to isolate the corona.'):
      orbit?(ru?'Совместите центры планеты и звезды.':'Slide the planet into a central transit.'):
      (ru?'Проведите планету по диску звезды. Сколько света она заслоняет?':'Move the planet across the star. How much light goes missing?')}</p>
    <input aria-label={ru?'Положение':'Position'} type="range" min="-100" max="100" bind:value={position}/>
  </div>
</div>

<style>
  .scope {display:grid;grid-template-columns:62% 34%;align-items:center;gap:4%}
  svg {width:100%}
  small {font:clamp(12px,1.25cqw,22px) var(--mono);text-transform:uppercase;letter-spacing:.12em}
  output {display:block;font:500 7.5cqw/1.25 var(--serif);letter-spacing:-.07em;white-space:nowrap}
  p {font-size:clamp(17px,1.7cqw,32px);line-height:1.35;max-width:28ch;margin:16px 0}
  input {width:95%;accent-color:var(--ink);cursor:ew-resize;height:42px}
  .rays {animation:turn 90s infinite linear}
  @keyframes turn {to{rotate:1turn}}
  @container(max-width:650px){.scope{grid-template-columns:100%;gap:24px}output{font-size:14cqw}p{max-width:none}}
</style>
