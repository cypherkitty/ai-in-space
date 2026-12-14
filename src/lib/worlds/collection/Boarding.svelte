<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let punched=false;
</script>

<div class="work gate square" class:alt={p.alt}>
  {@render c.mast('◢',ru?'Терминал':'Terminal')}
  <div class="pass" class:punched>
    <div class="top">AI / SPACE <span>{ru?'Посадочный талон':'Boarding pass'}</span> <span>✈</span></div>
    <div class="flight"><div class="route">EAR <i></i> ✈ <i></i> LEO</div>
      {@render c.heading()}<p>{d.summary}</p>{@render c.link()}
    </div>
    <button class="stub" onclick={()=>punched=!punched} aria-pressed={punched}>
      <span class="micro">{ru?'Выход':'Gate'} {p.variant%77+1} &nbsp; / &nbsp; {ru?'Место':'Seat'} {p.seed%31+1}A</span>
      {@render c.image()}<i></i>
      <b>{punched?(ru?'На борту':'On board ✓'):(ru?'Пробить билет':'Punch ticket')} ↗</b>
    </button>
  </div>
</div>

<style>
  .gate {--size:9vw;--logo:var(--tall);background:radial-gradient(#0002 1px,transparent 1px) 0 0 / 12px 12px}
  .pass {margin:6svh auto auto;width:94%;background:#fffcf4;display:grid;grid-template-columns:minmax(0,1fr) 29%;border-radius:24px;overflow:hidden;box-shadow:0 24px 50px -16px #321e1540}
  .top,.route {display:flex;align-items:center;justify-content:space-between;gap:18px}
  .top {grid-column:1/-1;background:var(--spot);color:var(--onspot);padding:18px 4vw;font:850 clamp(22px,2.8vw,54px)/1 var(--display);letter-spacing:-.04em}
  .top span:first-child {font:var(--mini) var(--mono);letter-spacing:.15em;text-transform:uppercase;margin-right:auto}
  .flight,.stub {padding:4vw}
  .route {font:16px var(--mono);margin-bottom:4svh}
  .route i {flex:1;border-top:1px dashed}
  .flight p {margin:20px 0}
  .stub {position:relative;flex-direction:column;border-left:2px dashed #21212155;gap:24px;padding-inline:2.5vw}
  .stub :global(img) {aspect-ratio:1.4;height:auto}
  .stub i {width:100%;height:64px;background:repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 3px,currentColor 3px 6px,transparent 6px 7px,currentColor 7px 9px,transparent 9px 13px)}
  .stub b {font-size:clamp(16px,1.5vw,32px);color:var(--spot)}
  .punched .stub:after {content:'✓';position:absolute;color:#fff;font-size:52px;line-height:94px;width:94px;background:#26714a;border:6px double;border-radius:50%;rotate:-15deg;animation:materialize .3s}
  .alt .pass {rotate:3deg}.alt .route {font-size:24px}
  @media(max-width:850px),(max-aspect-ratio:1/1){.pass {grid-template-columns:100%;margin:5svh auto}.flight,.stub {padding:24px}.stub {border:0;border-top:2px dashed #0004;gap:14px}.stub i {height:40px}.stub :global(img){display:none}.top span:first-child {font-size:9px}.top {gap:6px}.route {margin-bottom:22px}.alt .pass {rotate:1deg}}
</style>
