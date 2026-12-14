<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let opened=false;
</script>

<div class="work magazine" class:alt={p.alt} class:opened>
  <div class="jacket">{@render c.image()}</div>
  <div class="top"><span class="micro">VOL. {p.seed%83+1} &nbsp; / &nbsp; {d.kicker}</span>{@render c.tools()}</div>
  <strong>AI IN SPACE</strong>
  <div class="features">
    <div>{@render c.heading()}<p>{opened?s.intro:d.summary}</p>{@render c.link()}</div>
    <button onclick={()=>opened=!opened} aria-pressed={opened}><i></i> {opened?(ru?'Обложка':'Cover'):(ru?'Аннотация':'Abstract')} ↗</button>
  </div>
</div>

<style>
  .magazine {color:#fffdf3;--size:min(9vw,13svh);--face:var(--book);--leading:1;--weight:560;--tool-bg:#16141455}
  .jacket,.jacket:after {position:absolute;inset:0}
  .jacket {z-index:-1;background:#25251e}
  .jacket:after {content:'';background:linear-gradient(#181a204d,transparent 45%,#101012ab),linear-gradient(55deg,#1314149e,transparent 60%)}
  .jacket :global(img) {transition:scale 1s,opacity .55s}
  .opened :global(.jacket img) {scale:1.24;opacity:.43}
  .top,.features {display:flex;align-items:center;justify-content:space-between;gap:12px}
  .top {padding:2svh 0;border-bottom:1px solid}
  strong {font:870 min(16.6vw,27svh)/1 var(--display);white-space:nowrap;letter-spacing:-.085em;text-align:center}
  .features {align-items:end;margin-top:auto;padding:6svh 0}
  .features div {width:61%}
  .features p {margin:3svh 0 2svh}
  .features button {padding:14px;background:var(--paper);color:var(--ink);flex-direction:column;font:13px var(--mono);rotate:4deg}
  i {width:134px;height:52px;background:repeating-linear-gradient(90deg,currentColor 0 2px,transparent 2px 4px,currentColor 4px 5px,transparent 5px 8px)}
  .alt {--face:var(--tall);--weight:820;--leading:.88;--track:-.036em}
  .alt strong {font:italic 510 14vw/1.1 var(--book)}
  .alt .features {flex-direction:row-reverse;text-transform:uppercase}
  .alt p {text-transform:none}
  @media(max-width:850px),(max-aspect-ratio:1/1){.features,.alt .features {flex-direction:column-reverse;align-items:start;gap:28px}.features div {width:100%}.features button {align-self:end;font-size:10px;padding:8px}.features i {width:76px;height:24px}.top span {max-width:37vw;font-size:9px}.magazine {--size:13vw}.alt strong {font-size:14.7vw}}
</style>
