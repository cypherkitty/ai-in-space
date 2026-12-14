<script lang="ts">
  import type {Stage} from './plan';
  import Icon from '../Icon.svelte';
  export let c:Stage;
  $: ({d,plan:p,ru}=c);
  let channel=0, level=50;
  $: channels=ru?['Камера','Контраст','Инверсия']:['Camera','Contrast','Negative'];
</script>

<div class="worktop" class:alt={p.alt}>
  <section class="body">
    <aside>
      <div class="logo"><i></i> AI IN SPACE</div>
      <small>RX–{p.variant%900+100}</small>
      <div class="grille"></div>
      {@render c.tools()}
    </aside>
    <div class="frame">
      <div class="monitor" class:contrast={channel===1} class:negative={channel===2} style:--gain={level/50}>
        {@render c.image()}
        <div class="cross"></div>
        <small>CAM / 0{channel+1} &nbsp; · &nbsp; {c.caption}</small>
        <div class="readout">{d.kicker}</div>
      </div>
      <div class="channel">
        {#each channels as name,i}
          <button class="key" aria-pressed={channel===i} onclick={()=>channel=i}><i></i>{name}</button>
        {/each}
        <button class="key volume" aria-pressed={c.playing} onclick={c.sound} aria-label={ru?'Звук':'Audio'}><i></i>♫</button>
      </div>
    </div>
    <div class="panel">
      <div class="type">{@render c.heading()}</div>
      <p>{d.summary}</p>
      <div class="tune">
        <label><span style:rotate={2.6*(level-50)+'deg'}></span>
          <input type="range" min="10" max="90" bind:value={level} aria-label={ru?'Яркость':'Brightness'}/>
          <small>{ru?'Свет':'Brightness'} {level}</small>
        </label>
        <button class="key go" onclick={c.read}>{ru?'Открыть':'Open file'}<Icon name="arrow" rotate={45} size={24}/></button>
      </div>
    </div>
    <i class="screw one"></i><i class="screw two"></i>
  </section>
</div>
<style>
  .worktop {--case:#eceae0;--bevel:inset 1px 2px 2px #fff,0 2px 1px #aaa99f,0 5px 4px #0005,0 0 0 2px #242422;min-height:100svh;display:grid;place-items:center;padding:5svh 5vw;background:radial-gradient(ellipse at 25% 20%,#fff6,transparent 75%),linear-gradient(115deg,#0001,transparent 40%,#0003),var(--paper);--tool-border:none;--tool-radius:5px;--tool-bg:var(--case);--weight:740;--size:min(7vw,11svh);--track:-.065em}
  .body {position:relative;width:min(100%,1650px);min-height:86svh;border-radius:28px;background:linear-gradient(150deg,#ffffff2b,transparent 45%,#0000000e),var(--case);box-shadow:inset 3px 4px 5px #fff,inset -3px -5px 5px #655e512b,0 5px 0 #aaa8a0,0 8px 0 #8c8c80,0 12px 12px #221f1738,0 36px 48px -12px #33281961;display:grid;grid-template-areas:'bar bar' 'img title';grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);grid-template-rows:auto 1fr;gap:4svh 3vw;padding:clamp(28px,3vw,54px)}
  aside,.logo,.channel,.tune {display:flex;align-items:center;gap:1.6vw}
  aside {grid-area:bar}
  aside :global(.switches button){box-shadow:var(--bevel)}
  .logo {font:900 clamp(18px,1.8vw,38px) var(--display);letter-spacing:-.05em;gap:10px}
  .logo i {display:block;width:1.2em;height:1.2em;rotate:-22deg;background:repeating-linear-gradient(0deg,var(--spot) 0 11%,transparent 11% 17%);border-radius:50%}
  small,.monitor {font:var(--mini) var(--mono);text-transform:uppercase;letter-spacing:.08em}
  .grille {margin-inline:2vw;flex:1;height:45px;background:radial-gradient(circle,#262721 1.4px,#ffffff21 2.5px,transparent 3px) 0 0/7px 7px}
  .frame {grid-area:img;min-height:0;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:1fr auto;gap:3.6svh}
  .monitor {min-height:33svh;position:relative;overflow:hidden;background:#192123;isolation:isolate;border:12px solid #282927;border-radius:19px;box-shadow:inset 0 4px 10px #000,0 2px 2px white,0 -2px 2px #0009;color:white}
  .monitor :global(img) {position:absolute;inset:0;filter:brightness(var(--gain));z-index:-1}
  .contrast :global(img) {filter:brightness(var(--gain)) grayscale(1) contrast(1.8)}
  .negative :global(img) {filter:invert(1) brightness(var(--gain))}
  .monitor:before {position:absolute;inset:0;content:'';background:repeating-linear-gradient(transparent 0 3px,#1112 3px 4px),linear-gradient(#0008,transparent 27%,transparent 72%,#0009)}
  .monitor small,.monitor .readout {position:absolute;top:16px;left:16px}
  .monitor .readout {top:auto;bottom:16px}
  .cross {position:absolute;inset:calc(50% - 17px);background:linear-gradient(90deg,transparent 48%,#fff 48% 52%,transparent 52%),linear-gradient(transparent 48%,#fff 48% 52%,transparent 52%)}
  .channel {gap:8px;padding:4px;background:#141412;border-radius:10px;box-shadow:0 -1px 1px #0005,0 2px 1px white}
  .key {font:620 clamp(12px,1.05vw,19px) var(--sans);box-shadow:var(--bevel);background:var(--case);height:clamp(50px,7svh,84px);border-radius:5px;flex:1}
  .key i {width:8px;height:8px;border-radius:50%;background:#3c3d39;box-shadow:inset 0 1px 2px #0008}
  .key[aria-pressed=true] {transform:translateY(2px);background:#d4d1c6;box-shadow:inset 1px 2px 4px #0004}
  .key[aria-pressed=true] i {background:#ff5418;box-shadow:0 0 7px #ff501d}
  .volume {flex:.48;font-size:20px}
  .panel {grid-area:title;display:flex;flex-direction:column;justify-content:center;min-width:0}
  .type {margin-top:auto;padding-top:20px}
  p {font-size:var(--body);margin:3.5svh 0 5svh;line-height:1.45}
  .tune {margin-top:auto;padding:4svh 0 6px;border-top:1px solid #0004;box-shadow:inset 0 1px #fff;gap:3vw}
  label {position:relative;display:grid;place-items:center;gap:12px}
  label span {width:clamp(62px,6.3vw,138px);aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 3px #181a18,inset 0 1px 2px #fff8;filter:drop-shadow(0 6px 5px #191a1655);background:linear-gradient(90deg,transparent 47%,white 47% 53%,transparent 53%) top /100% 27% no-repeat,linear-gradient(135deg,#565953,#161919)}
  label input {position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize}
  label:focus-within {outline:1px solid}
  .go {background:var(--spot);color:white;font-size:clamp(18px,1.6vw,36px);height:clamp(74px,7vw,140px);box-shadow:inset 1px 1px 3px #fff9,0 3px 0 #642d0e80,0 0 0 4px #222,0 5px 6px #0006}
  .screw {position:absolute;top:16px;left:16px;width:12px;height:12px;border-radius:50%;background:linear-gradient(50deg,#aaa99f 42%,#52564c 42% 54%,#b7b6ac 54%);box-shadow:inset 0 1px 2px #16151285,0 1px #fff}
  .two {inset:auto 16px 16px auto}
  .alt .body {grid-template-columns:minmax(0,1fr) minmax(0,1.45fr);grid-template-areas:'bar bar' 'title img'}
  @media(max-width:850px),(max-aspect-ratio:1/1){
    .worktop {padding:3svh 3vw;--size:12.5vw}
    .worktop .body {min-height:92svh;grid-template-columns:minmax(0,1fr);grid-template-areas:'bar' 'img' 'title';grid-template-rows:auto 1fr auto;gap:24px;padding:28px 18px 30px;border-radius:19px}
    aside {justify-content:space-between}
    aside small,.grille,.logo i,.key i {display:none}
    .logo {font-size:clamp(14px,4vw,25px);white-space:nowrap}
    aside :global(.switches) {scale:.89;transform-origin:right}
    .frame {gap:15px}
    .monitor {min-height:26svh;border-width:7px;font-size:9px}
    .monitor small {font-size:10px}
    .channel {gap:5px}
    .key {font-size:clamp(10px,2.7vw,15px);height:40px}
    .type {padding:0}
    p {margin:18px 0;font-size:16px}
    .tune {padding:20px 0 0;gap:24px}
    label span {width:52px}
    label small {font-size:9px}
    .go {height:54px;font-size:16px}
  }
</style>
