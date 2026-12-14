<script lang="ts">
  import type { Stage } from '../plan';
  import Icon from '../../Icon.svelte';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let page=0;
</script>

<div class="work press serif square" class:alt={p.alt}>
  <header><span class="micro">{ru?'Спецвыпуск':'Special edition'} &nbsp; Nº {p.code}</span>{@render c.tools()}</header>
  <strong>AI in Space</strong>
  <div class="band micro">✦ <span>{d.kicker}</span> <span>{ru?'Наука и технологии':'Science & Technology'}</span> ✦</div>
  <div class="issue">
    <div class="column">{@render c.heading()}<p>{d.summary}</p>{@render c.link()}</div>
    <figure>{@render c.image()}<figcaption>{c.caption} — Fig. 01</figcaption></figure>
    <aside><span class="micro">{ru?'В номере':'Inside'} — 0{page+1}</span>
      {#key page}<h2>{s.principles[page].title}</h2><p>{s.principles[page].description}</p>{/key}
      <button class="action" onclick={()=>page=(page+1)%3}>{ru?'Дальше':'Next brief'} <Icon name="arrow"/></button>
    </aside>
  </div>
</div>

<style>
  .press {--face:var(--book);--weight:650}
  header,.band {display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid}
  strong {text-align:center;font:880 min(13vw,19svh)/1.16 var(--serif);letter-spacing:-.09em}
  .band {border-top:4px double;padding-block:10px}
  .issue {display:grid;grid-template-columns:36fr 40fr 22fr;gap:2.6vw;align-items:center;flex:1;margin:4svh 0}
  .column,figure,aside {min-width:0}
  .alt figure {order:-1}
  figure {align-self:stretch;display:grid;grid-template-rows:1fr auto;gap:8px;font:italic 16px var(--book)}
  figure :global(img) {height:0;min-height:100%;filter:grayscale(1) sepia(.24);transition:filter .6s}
  figure:hover :global(img),.alt figure :global(img){filter:none}
  aside {border-left:1px solid;padding:4svh 0 4svh 2vw}
  h2 {font:600 clamp(28px,3vw,62px)/1 var(--book);letter-spacing:-.05em;margin-top:20px;overflow-wrap:anywhere}
  .issue p {font:480 clamp(18px,1.4vw,32px)/1.42 var(--book);margin:2vw 0}
  .column p::first-letter {font-size:3em;float:left;line-height:.94;margin-right:5px}
  @media(max-width:850px),(max-aspect-ratio:1/1){strong {font-size:17vw}.issue {display:flex;flex-direction:column;gap:24px}.column {width:100%}figure {height:30svh;order:-1}aside {border:0;border-top:1px solid;width:100%;padding:20px 0}.band,.press header span {font-size:10px}.band span+span {display:none}}
</style>
