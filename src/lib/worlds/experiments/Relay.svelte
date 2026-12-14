<script lang="ts">
  export let ru:boolean, seed:number;
  const initial = ['A','B','C','D'].map((_,i)=>'ABCD'[(seed+i)%4]);
  let nodes = initial.slice();
  const points = [[15,50],[50,19],[50,81],[85,50]];
  const links = [[0,1],[0,2],[1,2],[1,3],[2,3]];
  let moves = 0;
  function sync(a:number,b:number) {
    const combined = [...new Set(nodes[a]+nodes[b])].sort().join('');
    nodes[a]=nodes[b]=combined;
    moves++;
  }
  $: complete = nodes.every(n=>n.length===4);
</script>
<div class="relay">
  <div>
    <h2>{ru?'Четыре копии неба':'Four copies of the sky'}</h2>
    <p role="status">{complete?(ru?'У каждого узла теперь есть все четыре записи.':'Every station now holds the complete catalog.'):
      (ru?'У каждой станции одна запись. Нажимайте на связи, чтобы обменяться данными. Соберите ABCD на всех станциях.':'Each station has one record. Tap the links to exchange data. Get ABCD to all four stations.')}</p>
    <button class="reset" onclick={()=>{nodes=initial.slice();moves=0}}>{ru?'Сначала':'Reset'} ↺</button>
    <span>{ru?'Обмены':'Transfers'} / {moves}</span>
  </div>
  <div class="map">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {#each links as [a,b]}
        <line x1={points[a][0]} x2={points[b][0]} y1={points[a][1]} y2={points[b][1]} stroke="currentColor" stroke-width=".4" stroke-dasharray={nodes[a]===nodes[b]?'0':'1 1'}/>
      {/each}
    </svg>
    {#each points as [x,y],i}
      <div class="station" class:done={nodes[i].length===4} style:left={x+'%'} style:top={y+'%'}><small>0{i+1}</small>{nodes[i]}</div>
    {/each}
    {#each links as [a,b]}
      <button style:left={(points[a][0]+points[b][0])/2+'%'} style:top={(points[a][1]+points[b][1])/2+'%'}
        aria-label={(ru?'Обмен':'Sync')+' 0'+(a+1)+' ↔ 0'+(b+1)} disabled={nodes[a]===nodes[b]} onclick={()=>sync(a,b)}>{nodes[a]===nodes[b]?'✓':'⇄'}</button>
    {/each}
  </div>
</div>
<style>
  .relay {display:grid;grid-template-columns:34% 62%;align-items:center;gap:4%}
  h2 {font:670 clamp(30px,4.7cqw,96px)/.99 var(--display);letter-spacing:-.06em}
  p {font-size:clamp(16px,1.6cqw,30px);margin:26px 0}
  span {font:14px var(--mono)}
  .reset {margin-right:20px;padding:10px 16px;border:1px solid;border-radius:24px}
  .map {position:relative;aspect-ratio:1.6}
  svg {width:100%;height:100%;position:absolute}
  .station,.map button {position:absolute;translate:-50% -50%;border-radius:50%;aspect-ratio:1}
  .station {width:21%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--ink);color:var(--paper);font:550 clamp(14px,1.8cqw,36px) var(--mono)}
  small {opacity:.75;font-size:.68em}
  .done {background:#1d634e;color:white}
  .map button {width:clamp(38px,4.4cqw,88px);background:var(--spot);color:var(--onspot);font-size:clamp(20px,2.2cqw,38px)}
  .map button:disabled {background:var(--paper);color:var(--ink);cursor:default}
  @container(max-width:720px){.relay{grid-template-columns:100%;gap:18px}.map{aspect-ratio:1.25;max-height:43svh}.station{width:min(22%,14svh)}p{margin:12px 0}}
</style>
