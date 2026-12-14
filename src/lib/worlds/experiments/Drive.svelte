<script lang="ts">
  import { drag } from './drag';
  import { hash } from '../plan';
  export let ru:boolean, seed:number;
  const slip = 15+5*(seed%6);
  let wheels = 10;
  $: actual = wheels * (1-slip/100);
  $: parked = Math.abs(actual-20)<=.5;
  function ridge(row:number) {
    return Array.from({length:181},(_,i)=>{
      const y=180+row*38+Math.cos(i/12+row*3)*38+Math.sin(i/3+row)*10+hash(seed+row,i)%11;
      return (i?'L':'M') + (i*6-40)+' '+y;
    }).join(' ')+'V360H-40Z';
  }
  function drive(x:number) {
    const steps = Math.round((x-70)/(14*(1-slip/100)));
    wheels = Math.min(36,Math.max(0,steps/2));
  }
</script>

<div class="trip">
  <h2>{ru?'Остановитесь у флага':'Stop at the flag'}</h2>
  <output>{actual.toFixed(1)} / 20 {ru?'м':'m'}</output>
</div>
<svg use:drag={drive} viewBox="0 0 1000 360" aria-hidden="true">
  <defs>
    <linearGradient id="dawn" x2="0" y2="1">
      <stop stop-color="#82afbd"/><stop offset=".64" stop-color="#fbe0b9"/>
    </linearGradient>
    <linearGradient id="dust" x2="0" y2="1">
      <stop stop-color="#d88355"/><stop offset="1" stop-color="#eeb57b"/>
    </linearGradient>
  </defs>
  <rect width="1000" height="360" fill="url(#dawn)"/>
  <circle cx="670" cy="145" r="106" fill="#fff4ca"/>
  {#each ['#e3a479','#c67151','#954437'] as color,i}
    <path d={ridge(i)} fill={color}/>
  {/each}
  <path d="M0 301Q510 230 1000 287V360H0Z" fill="url(#dust)"/>
  {#each Array(145) as _,i}
    <ellipse cx={hash(seed,i)%1000} cy={290+hash(seed,i+90)%70} rx={hash(seed,i)%5+1} ry="1.3" fill="#762b22" opacity=".38"/>
  {/each}
  <path d="M630 300V130" stroke="#33242a" stroke-width="4"/>
  <path d="M632 130h81l-20 21 20 21h-81Z" fill={parked?'#216c4e':'#fff5db'}/>
  <path d={'M70 301H'+(70+actual*28)} stroke="#692c28" stroke-dasharray="4 5" stroke-width="5"/>
  <g transform={'translate('+(70+actual*28)+' 276)'}>
    <ellipse cy="25" rx="67" ry="4" fill="#843413"/>
    <path d="M-57 -34H53L40 -9H-42ZM-9 -37V-50H32V-37" fill="#f6e8d0" stroke="#422e2e" stroke-width="3"/>
    <path d="M-40 4L-19 -19H23L40 4M0 4V-17M18 -48V-82" stroke="#342d34" stroke-width="6" fill="none"/>
    <rect x="2" y="-93" width="40" height="20" rx="5" fill="#ede4cc" stroke="#342d34" stroke-width="3"/>
    <circle cx="31" cy="-83" r="8" fill="#21212a"/>
    <path d="M-25 -36V-70H-49Q-48 -49 -25 -49" stroke="#342d34" stroke-width="3" fill="#f8b34a"/>
    {#each [-41,0,41] as x}
      <circle cx={x} cy="7" r="17" fill="#30242b"/>
      <circle cx={x} cy="7" r="11" fill="#dec3a5" stroke="#503e39" stroke-width="4" stroke-dasharray="4 3" transform={'rotate('+(wheels*90)+' '+x+' 7)'}/>
    {/each}
  </g>
</svg>
<label>
  <span>{ru?'Колёса':'Wheel travel'} <b>{wheels} {ru?'м':'m'}</b></span>
  <input type="range" min="0" max="36" step=".5" bind:value={wheels}/>
  <span>{ru?'Пробуксовка':'Slip'} <b>{slip}%</b></span>
</label>
<p role="status">{parked?(ru?'На месте. Камера подтвердила позицию.':'Parked. The camera confirms your position.'):
  actual>20?(ru?'Перелёт. Сдайте назад.':'Overshot. Back up a little.'):
  (ru?'Песок уходит из-под колёс. Ведите ровер и сравните показания колёс с расстоянием по камере.':'The sand gives way under the wheels. Drag to drive and compare the wheel reading with the camera distance.')}</p>

<style>
  .trip,label {display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
  h2 {font:800 clamp(32px,5cqw,92px)/1 var(--display);letter-spacing:-.065em}
  output {font:500 clamp(18px,3cqw,59px) var(--mono)}
  svg {cursor:ew-resize;touch-action:pan-y;width:100%;display:block;margin:24px auto}
  label {font:clamp(14px,1.4cqw,24px) var(--mono)}
  input {flex:1;min-width:0;accent-color:var(--ink);cursor:ew-resize;height:38px}
  p {margin-top:12px;min-height:3em;font-size:clamp(16px,1.4cqw,22px)}
  @container(max-width:560px){ input {order:1;flex-basis:100%} svg {margin:28px auto} }
</style>
