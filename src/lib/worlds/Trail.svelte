<script lang="ts">
  import Icon from '../Icon.svelte';
  import type { Stage } from './plan';
  export let c:Stage;
  $: ({plan:p,d,ru}=c);
  let stop = -1;
  $: if (d.messageId) stop = -1;
  const points = [[8,71],[52,47],[90,18]];
  $: mirror = p.x<45 || (p.x<55 && p.alt);
</script>
<div class="trail" class:traverse={p.alt} class:mirror class:open={stop>=0}>
  <div class="land">{@render c.image()}</div>
  <header>
    <div class="word"><svg viewBox="0 0 48 40" width="44" aria-hidden="true"><path d="M1 36L21 3l8 13 4-6 15 26H1ZM12 29l9-14 3 5-6 9Zm14 0 7-10 6 10Z" fill="currentColor" fill-rule="evenodd"/></svg> AI in Space</div>
    {@render c.tools()}
  </header>
  <div class="hike">
    <div class="intro">
      {#if stop<0}
        <div class="topic">{d.kicker}</div>
        {@render c.heading()}
        <p>{d.summary}</p>
        <button class="start" onclick={()=>stop=0}>{ru?'Начать маршрут':'Start expedition'}<Icon name="arrow"/></button>
      {:else}
        {#key stop}
          <div class="waypoint" aria-live="polite">
            <div class="topic">{ru?'Точка':'Waypoint'} 0{stop+1} &nbsp; / &nbsp; 03</div>
            <h2>{c.story.principles[stop]?.title}</h2>
            <p>{c.story.principles[stop]?.description}</p>
            <button class="start" onclick={()=> stop===2 ? c.read():stop++}>{stop===2?c.action:(ru?'Дальше':'Next stop')}<Icon name="arrow"/></button>
            <button class="back" onclick={()=>stop=-1}>{ru?'К началу':'Overview'}</button>
          </div>
        {/key}
      {/if}
    </div>
    <div class="route">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-12 110 Q-12 84 8 71 C37 53 42 86 52 47 S75 49 90 18 Q95 10 112 5" fill="none" stroke="white" stroke-dasharray="5 6" vector-effect="non-scaling-stroke" stroke-width="1.6"/>
      </svg>
      {#each points as point,i}
        <button style:left={point[0]+'%'} style:top={point[1]+'%'} class:active={stop===i} aria-pressed={stop===i} onclick={()=>stop=i}><b>0{i+1}</b><span>{c.story.principles[i].title}</span></button>
      {/each}
    </div>
  </div>
  <footer>
    <svg viewBox="-26 -26 52 52" width="52" aria-hidden="true"><circle r="24" stroke="#fffa" fill="none"/><circle r="21" fill="none" stroke="white" stroke-dasharray="1 4" stroke-width="3"/><path d="M-10 12L10 -12L2 2Z" fill="var(--spot)"/><path d="M10 -12L-10 12L-3 -2Z" fill="white"/></svg>
    <span>{c.caption}</span><i></i><button onclick={c.read}>{c.action} <Icon name="arrow" rotate={90} size={17}/></button>
  </footer>
</div>
<style>
  .trail {min-height:100svh;display:grid;grid-template-rows:auto 1fr auto;grid-template-columns:minmax(0,1fr);position:relative;isolation:isolate;overflow:hidden;padding:0 5vw;--size:min(9vw,16svh);--face:var(--sans);--weight:570;--leading:.98;--tool-bg:#1112;--tool-border:1px solid #fffa}
  .land,.land::after {position:absolute;inset:0;z-index:-1}
  .land::after {content:'';z-index:0;background:linear-gradient(#0b172994,transparent 24%,transparent 63%,#030c17b8),linear-gradient(90deg,#0c161ecf,transparent 87%)}
  .mirror .land::after {scale:-1 1}
  .land :global(img) {transition:scale 1.4s ease;transform-origin:var(--pos)}
  .open .land :global(img) {scale:1.13}
  header,footer,.word,.topic {display:flex;align-items:center;gap:16px}
  header {justify-content:space-between;padding:4.6svh 0}
  .word {font:720 clamp(20px,1.85vw,36px) var(--sans);letter-spacing:-.055em;gap:10px}
  .hike {display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);align-items:center;gap:3vw;padding:5svh 0}
  .intro {text-shadow:0 2px 26px #07131780}
  .mirror .hike {grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)}
  .mirror .intro {grid-area:1/2}
  .topic {font:var(--mini) var(--mono);letter-spacing:.14em;text-transform:uppercase;margin-bottom:30px}
  .topic:before {content:'';height:10px;width:10px;background:var(--spot);rotate:45deg}
  p {max-width:38ch;margin:4svh 0;font-size:var(--body);line-height:1.55;text-shadow:0 1px 6px #07131b}
  .start {padding:0 1.7em;min-height:58px;gap:1.5em;font-weight:650;background:var(--spot);color:var(--onspot);border-radius:40px}
  .back {margin-left:16px;min-height:48px}
  h2 {font-size:clamp(44px,6vw,120px);font-weight:540;line-height:.98;letter-spacing:-.058em;overflow-wrap:anywhere}
  .waypoint {animation:materialize .5s}
  .route {position:relative;align-self:stretch;min-height:44svh;filter:drop-shadow(0 2px 3px #0005)}
  .route svg {width:100%;height:100%;position:absolute}
  .route button {position:absolute;width:46px;height:46px;border-radius:50%;border:1px solid white;translate:-50% -50%;background:#2223;backdrop-filter:blur(7px);font:13px var(--mono);box-shadow:0 0 0 7px #fff2}
  .route button:hover,.route .active {opacity:1;background:var(--spot);color:var(--onspot)}
  .route span {position:absolute;bottom:calc(100% + 15px);font:620 14px var(--sans);text-align:center;color:white;width:150px;text-shadow:0 1px 4px #111}
  footer {font:var(--mini) var(--mono);letter-spacing:.08em;text-transform:uppercase;padding:3.8svh 0}
  footer i {height:1px;background:#fff6;flex:1}
  footer button {font:550 15px var(--sans)}
  @media(min-width:901px) and (min-aspect-ratio:1/1){
    .traverse .hike {grid-template-areas:'path' 'brief';grid-template-rows:minmax(28svh,1fr) auto;grid-template-columns:minmax(0,1fr);gap:16px;padding-block:1svh 4svh}
    .traverse .route {grid-area:path;min-height:0;margin-inline:4vw}
    .traverse .route svg {transform:scaleY(.85)}
    .traverse .intro {grid-area:brief;display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);column-gap:8vw;align-items:end;--size:min(9vw,12svh)}
    .traverse .intro .topic {grid-column:1/-1;margin-bottom:20px}
    .traverse .intro :global(h1) {grid-area:2/1/4/2}
    .traverse .intro>p {margin:0 0 22px;grid-column:2}
    .traverse .intro>.start {grid-column:2;justify-self:start}
    .traverse .land::after {background:linear-gradient(#0b172981,transparent 22%,#030a1438 40%,#070e18e8 95%)}
    .traverse .waypoint {grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1fr) auto auto;column-gap:24px;align-items:center}
    .traverse .waypoint p {grid-row:3;grid-column:1;margin:20px 0 0;max-width:65ch}
    .traverse .waypoint button {grid-row:2/4}
    .traverse .waypoint h2 {font-size:clamp(42px,5vw,90px)}
  }
  @media(max-width:800px),(max-aspect-ratio:4/5){
    .trail {--size:min(14vw,90px)}
    header {padding:20px 0}
    header {gap:4px}
    .word {font-size:clamp(15px,4.6vw,18px);gap:6px}
    .word svg {width:29px}
    .hike,.mirror .hike {grid-template-columns:100%;grid-template-rows:1fr auto;padding:2svh 0 3svh;gap:4svh}
    .intro,.mirror .intro {grid-area:2/1}
    .land::after {background:linear-gradient(#07111a94,transparent 20%,#09111b5c 36%,#07111bdd 77%)}
    .route {min-height:27svh;width:90%;margin:auto}
    .route span {max-width:80px;font-size:12px}
    .route button {width:38px;height:38px}
    p,.topic {margin-block:18px}
    .start {min-height:48px;font-size:14px;padding-inline:16px;gap:8px}
    .back {font-size:13px}
    footer {gap:10px;padding:16px 0;font-size:10px}
    footer svg {width:36px}
    footer button {font-size:13px}
  }
</style>
