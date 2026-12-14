<script lang="ts">
  export let ru:boolean, topic:string, seed:number;
  const offset = (seed%2?1:-1)*(8+seed%27);
  let shift=0;
  $: clock=topic==='gravity';
  function trace(n:number) {
    return Array.from({length:801},(_,i)=>{
      const t=i-400;
      const signal = Math.sin(t*.26)*Math.exp(-((t/58)**2))*86+Math.cos(t*.113)*23*Math.exp(-(((t+131)/105)**2)) + Math.sin(t*.49+n)*3;
      return (i?'L':'M')+i+' '+(110+signal).toFixed(2);
    }).join('');
  }
  const a=trace(0), b=trace(2);
  $: delta = offset + shift;
</script>

<section>
  <div>
    <h2>{clock?(ru?'Сверьте часы':'Sync the clocks'):(ru?'Сведите сигналы':'Lock the signal')}</h2>
    <output>{delta===0?'✓ ':''}{delta>0?'+':''}{delta} {ru?'мкс':'μs'}</output>
  </div>
  <svg viewBox="0 0 800 220" fill="none" stroke="currentColor" aria-hidden="true">
    {#each Array(41) as _,i}<path d={'M'+i*20+' 0V220'} opacity={i%5?.13:.42}/>{/each}
    {#each Array(11) as _,i}<path d={'M0 '+(10+i*20)+'H800'} opacity={i===5?.65:.14}/>{/each}
    <path d={a} stroke-width="2"/>
    <path d={b} transform={'translate('+delta*3+' 0)'} stroke={delta?'#fdac54':'#b1fc92'} stroke-width="2"/>
    <path d="M390 0h20l-10 12Z" fill="currentColor"/>
  </svg>
  <label><span>{clock?(ru?'Поправка':'Clock offset'):(ru?'Задержка':'Delay')} &nbsp; {shift} {ru?'мкс':'μs'}</span>
    <input type="range" min="-40" max="40" bind:value={shift}/>
  </label>
</section>
<p role="status">{delta===0?(ru?'Совпадение. Оба пика теперь в одной точке.':'Locked. Both peaks now land on the same sample.'):
  clock?(ru?'Один импульс, две отметки времени. Настройте поправку до совпадения.':'One pulse, two timestamps. Adjust the second clock until the pulses coincide.'):
  (ru?'Две антенны записали один всплеск. Сдвиньте янтарную запись до совпадения пиков.':'Two dishes recorded the same burst. Slide the amber recording until the peaks overlap.')}</p>

<style>
  section {background:#174649;color:#ecffe9;padding:4cqw;border-radius:10px}
  div,label {display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
  h2 {font:480 clamp(25px,3.5cqw,60px)/1.2 var(--mono);letter-spacing:-.055em}
  output {color:#fdac54;font:500 clamp(24px,4cqw,80px) var(--mono)}
  label {font:clamp(13px,1.42cqw,24px) var(--mono)}
  svg {width:100%;margin:3cqw auto;display:block}
  input {accent-color:#fdac54;min-width:120px;flex:1;cursor:ew-resize;height:42px}
  p {font:500 clamp(17px,1.6cqw,30px)/1.35 var(--sans);margin-top:20px;min-height:2.7em}
  @container(max-width:500px){input{flex-basis:100%} svg {margin:32px auto} label{gap:4px}}
</style>
