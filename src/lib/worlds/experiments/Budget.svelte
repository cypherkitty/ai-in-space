<script lang="ts">
  export let ru:boolean, topic:string, seed:number;
  const costs = [2,3,4,5,7];
  const capacity = 10 + seed%5;
  let active=[true,false,true,false,false];
  $: unit = topic==='life'?(ru?'мин':'min'):topic==='hardware'?(ru?'Вт·ч':'Wh'):(ru?'МБ':'MB');
  $: names = topic==='life'
    ? (ru?['Фон','Видимый свет','ИК-спектр','Облака','Повтор']:['Sky background','Visible light','Infrared','Cloud cover','Repeat exposure'])
    : topic==='hardware'
    ? (ru?['Память','Камера','Передатчик','Процессор','Нагреватель']:['Storage','Camera','Radio','Processor','Heater'])
    : (ru?['Журнал','Миниатюры','Спектр','Панорама','Видео']:['Logs','Thumbnails','Spectrum','Panorama','Video']);
  $: used=costs.reduce((sum,c,i)=>sum+(active[i]?c:0),0);
</script>

<div class="budget">
  <div>
    <h2>{topic==='life'?(ru?'Время телескопа':'Telescope time'):topic==='hardware'?(ru?'Запас энергии':'Battery budget'):(ru?'Окно связи':'Downlink window')}</h2>
    <output>{used}<i> / {capacity} {unit}</i></output>
    <div class="meter" aria-hidden="true">
      {#each Array(Math.max(used,capacity)) as _,i}<b class:full={i<used} class:over={i>=capacity}></b>{/each}
    </div>
    <p role="status">{used===capacity?(ru?'Идеально. Ресурс использован целиком.':'Perfect fit. Every unit accounted for.'):
      used>capacity?(ru?'Перегрузка. Отключите одну из задач.':'Over budget. Switch off a task.'):
      (ru?'Включайте задачи, пока шкала не заполнится точно до лимита.':'Switch tasks on and off to use the entire allocation without going over.')}</p>
  </div>
  <div>
    {#each names as name,i}
      <button onclick={()=>active[i]=!active[i]} aria-pressed={active[i]}><span>{name}</span> <small>{costs[i]} {unit}</small><i></i></button>
    {/each}
  </div>
</div>
<style>
  .budget {display:grid;grid-template-columns:48% 44%;gap:8%;align-items:center}
  h2 {font:620 clamp(18px,1.8cqw,33px) var(--sans)}
  output {font:760 clamp(72px,11cqw,190px)/1.2 var(--display);letter-spacing:-.075em}
  output i {font:500 .35em var(--mono);letter-spacing:-.05em}
  .meter {display:flex;gap:5px;height:clamp(48px,7cqw,130px)}
  b {background:var(--rule);flex:1;transform:skewX(-8deg)}
  .full {background:var(--ink)}
  .over {background:#ec6138}
  p {font-size:clamp(16px,1.6cqw,28px);margin:24px 0 0;min-height:4.2em}
  button {display:flex;width:100%;padding:clamp(16px,2cqw,36px) 0;border-top:1px solid var(--rule);font-size:clamp(16px,2cqw,38px);letter-spacing:-.026em}
  small {margin-left:auto;font:clamp(12px,1.3cqw,24px) var(--mono)}
  button i {width:2.4em;border-radius:20em;border:1px solid;padding:3px}
  button i:before {display:block;content:'';width:1em;aspect-ratio:1;border-radius:50%;background:currentColor;transition:transform .25s}
  button[aria-pressed=true] i {background:var(--ink)}
  button[aria-pressed=true] i:before {background:var(--paper);transform:translateX(calc(1.4em - 8px))}
  @container(max-width:680px){.budget{grid-template-columns:100%;gap:10px}p{min-height:3em}button{padding:12px 0}}
</style>
