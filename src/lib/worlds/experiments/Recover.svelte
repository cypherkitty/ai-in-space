<script lang="ts">
  export let ru:boolean, topic:string, seed:number;
  const saved = 2 + seed%4;
  let selected = 0;
  $: archive = topic==='archive';
  $: solution = archive ? saved : saved + 1;
  $: solved = selected===solution;
</script>

<div class="log">
  <b>● {archive?'pipeline.log':'recovery.log'}</b>
  <p>{archive?'build #0'+saved+' → dataset.raw':'camera.last_frame = 0'+saved}</p>
  <p>{archive?'current_build = #08':'system.restart()'}</p>
</div>
<h2>{archive?(ru?'Какую сборку запустить, чтобы повторить анализ?':'Which build repeats the original run?'):(ru?'Камера снова в сети. Какой кадр снять дальше?':'Camera back online. Which frame comes next?')}</h2>
<div class="strip">
  {#each Array(8) as _,i}
    <button aria-pressed={selected===i+1} onclick={()=>selected=i+1} class:solved={solved && selected===i+1}>
      <svg viewBox="0 0 100 86" aria-hidden="true">
        <rect width="100" height="86" fill="#283346"/>
        <circle cx={105-i*14} cy={18+Math.cos(i*.55)*12} r="12" fill="#fff1c2"/>
        <circle cx={40-i*6} cy="221" r="188" fill="#8caeb8"/>
        <circle cx={66-i*9} cy="229" r="190" fill="#527e94"/>
        <path d="M0 80Q45 39 110 80V90H0Z" fill="#edb287"/>
      </svg>
      {archive?'#':''}0{i+1}
    </button>
  {/each}
</div>
<p class="result" role="status">
  {#if !selected}
    {ru?'Выберите номер по журналу выше.':'Use the log above to pick a number.'}
  {:else if solved}
    ✓ {archive?(ru?'Версия совпала. Повторный анализ запущен.':'Build matched. Replaying the original run.'):(ru?'Очередь восстановлена без пропусков и дублей.':'Queue resumed without a gap or duplicate.')}
  {:else if archive}
    {ru?'У этого снимка другая версия обработки.':'That build differs from the one logged for this image.'}
  {:else}
    {selected<solution?(ru?'Этот кадр уже снят.':'Already captured. That would duplicate a frame.'):(ru?'Пропущен кадр. Попробуйте раньше.':'That skips a frame. Try earlier.')}
  {/if}
</p>
<style>
  .log,.result {font:500 clamp(14px,1.4cqw,22px)/1.6 var(--mono);overflow-wrap:anywhere}
  .log {padding-left:18px;border-left:3px solid}
  .log b {display:block;margin-bottom:8px}
  h2 {font:700 clamp(24px,3.6cqw,72px)/1.12 var(--display);letter-spacing:-.045em;margin:3cqw 0}
  .strip {display:grid;grid-template-columns:repeat(8,1fr);gap:5px}
  button {flex-direction:column;min-width:0;background:var(--rule);padding:5px 5px 10px;font:500 clamp(14px,1.5cqw,25px) var(--mono)}
  button[aria-pressed=true] {background:#a83226;color:white}
  button.solved {background:#216245}
  svg {width:100%}
  .result {margin-top:24px;min-height:3.2em}
  @container(max-width:570px){.strip{grid-template-columns:repeat(4,1fr)}h2{margin:22px 0}}
</style>
