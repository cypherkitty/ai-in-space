<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let tab=0;
</script>

<div class="work file square" class:alt={p.alt}>
  {@render c.mast('▰',ru?'Архив':'Records office')}
  <div class="folder">
    <div class="tabs">
      {#each [ru?'Обзор':'Overview',...s.principles.map(v=>v.title)] as t,i}
        <button aria-label={t} onclick={()=>tab=i} aria-pressed={tab===i}><b>0{i+1}</b><span>{t}</span></button>
      {/each}
    </div>
    <div class="insert">
      <section><div class="micro">REF. {p.code} / {d.kicker}</div>
        {@render c.heading()}
        {#key tab}<p>{tab?s.principles[tab-1].description:d.summary}</p>{/key}
        {@render c.link()}
      </section>
      <figure>{@render c.image()}<figcaption>{c.caption} / {String(tab+1).padStart(2,'0')}</figcaption></figure>
    </div>
  </div>
</div>

<style>
  .file {--face:var(--mono);--weight:500;--size:7vw;--leading:1.05}
  .folder {margin:auto 0 7svh;flex:1;display:flex;flex-direction:column;padding-top:4svh;filter:drop-shadow(2px 10px 12px #2318052e)}
  .tabs {display:flex}
  .tabs button {background:#c6ac7f;border-radius:13px 18px 0 0;flex:1;padding:1em 1.7em;font:clamp(13px,1.1vw,22px) var(--mono);justify-content:start;overflow-wrap:anywhere;box-shadow:inset 0 -4px 6px #0001}
  .tabs button:nth-child(even){background:#cab68c}
  .tabs button[aria-pressed=true] {background:#e4cea1;box-shadow:none}
  .insert {display:grid;align-items:center;gap:6%;grid-template-columns:55% 39%;background:#f9f7eb;flex:1;border:1.4vw solid #e4cea1;padding:4vw}
  .insert .micro {margin-bottom:4svh}
  .insert p {margin:4svh 0;animation:materialize .26s}
  figure {padding:16px;background:white;box-shadow:1px 4px 13px #0003;rotate:4deg;position:relative}
  figure:after {content:'';width:17px;height:68px;position:absolute;left:13%;top:-16px;border:3px solid #797976;border-radius:32px;box-shadow:1px 2px 3px #0004}
  figure :global(img){height:34svh}
  figcaption {padding-top:12px;font:13px var(--mono)}
  .alt figure {order:-1;rotate:-3deg}
  .alt .insert {grid-template-columns:39% 55%}
  @media(max-width:850px),(max-aspect-ratio:1/1){.tabs button {justify-content:center}.tabs span {display:none}.file .insert {display:flex;flex-direction:column-reverse;justify-content:center;gap:30px;padding:6vw}.insert figure {width:86%;order:0}.insert figure :global(img){height:18svh}.insert section {width:100%}.insert p {margin:18px 0}.folder {margin-bottom:22px}}
</style>
