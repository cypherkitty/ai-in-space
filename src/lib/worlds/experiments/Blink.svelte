<script lang="ts">
  import { hash } from '../plan';
  export let ru:boolean, seed:number, topic:string;
  let round=0, after=true, guess=-1;
  $: target=hash(seed,round+13)%15;
  $: won=guess===target;
  $: sky=topic==='cosmos';
  $: hint=topic==='learning';
  function again() {
    const last=target;
    do { round++; } while(hash(seed,round+13)%15===last);
    guess=-1;
    after=true;
  }
</script>
<div class="compare">
  <div class="sky" class:won>
    {#each Array(15) as _,i}
      {@const difference=i===target && after}
      {@const bright=(difference && !sky) || (i!==target && hash(seed+round,i+37)%4===0)}
      {@const empty=(difference && sky) || (i!==target && hash(seed+round,i+41)%6===0)}
      <button aria-label={(ru?'Сектор ':'Sector ')+(i+1)} onclick={()=>guess=i} disabled={won} class:mark={guess===i}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {#each Array(30) as _,j}
            {@const v=hash(seed+round*33+i,j)}
            <circle cx={v%100} cy={Math.floor(v/100)%100} r={.3+(v%11)*.1} opacity={.4+j/54}/>
          {/each}
          {#if !empty}
            <g transform={'translate('+(27+hash(seed,i)%46)+' '+(27+hash(seed+1,i)%46)+')'}>
              <circle r={bright?9:3.5} fill="#ffce7d"/>
              <path d={bright?'M0-21V21M-21 0H21':'M0-9V9M-9 0H9'} stroke="#ffce7d" stroke-width="1.5"/>
            </g>
          {/if}
        </svg>
      </button>
    {/each}
  </div>
  <div class="selector">
    <span>{ru?'Экспозиция':'Exposure'} / 0{after?2:1}</span>
    <h2>{sky?(ru?'Чего не хватает?':'What vanished?'):hint?(ru?'Пропущенный сигнал':'One missed signal'):(ru?'Поймайте вспышку':'Catch the flash')}</h2>
    <p role="status">{won?(ru?'Есть совпадение. Изменение только в этом секторе.':'Confirmed. Only that sector changed.'):
      guess>=0?(ru?'В этом секторе без изменений. Сравните ещё раз.':'That sector stayed constant. Compare again.'):
      sky?(ru?'Сравните два снимка и выберите сектор, где исчезла звезда.':'Switch exposures and tap the sector missing a star.'):
      (ru?'Сравните два снимка. Найдите звезду, которая стала ярче.':'Switch exposures. Tap the star that got brighter.')}</p>
    <button onclick={()=>won?again():after=!after}>{won?(ru?'Ещё раз':'Another sky'):after?(ru?'Показать первый':'Show before'):(ru?'Показать второй':'Show after')} ↔</button>
  </div>
</div>

<style>
  .compare {display:grid;grid-template-columns:60% 35%;gap:5%;align-items:center}
  .sky {background:#263963;color:#fffcde;display:grid;grid-template-columns:repeat(5,1fr);padding:1.6%;border-radius:8px}
  .sky button {border:1px solid #fff2}
  svg {width:100%;fill:currentColor;display:block}
  .sky button:hover {background:#ffffff1c;opacity:1}
  .sky .mark {background:#923f41}
  .won .mark {background:#247056}
  .selector button {background:var(--ink);color:var(--paper);font-weight:590;padding:14px 22px;border-radius:6px}
  span {font:clamp(12px,1.1cqw,22px) var(--mono);text-transform:uppercase;letter-spacing:.1em}
  h2 {font:790 clamp(32px,4.4cqw,84px)/.97 var(--display);letter-spacing:-.055em;margin:16px 0}
  p {font-size:clamp(16px,1.6cqw,28px);min-height:4.2em;margin:18px 0}
  @container(max-width:680px){.compare {grid-template-columns:100%;gap:24px} p{min-height:2.8em}}
</style>
