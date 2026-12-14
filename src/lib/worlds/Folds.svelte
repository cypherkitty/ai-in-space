<script lang="ts">
  import type {Stage} from './plan';
  import Icon from '../Icon.svelte';
  export let c:Stage;
  $: ({d,plan:p,ru}=c);
  let page=0;
  $: if (d.messageId) page=0;
  $: chapters=[{title:ru?'Введение':'Prologue',description:d.summary},...c.story.principles];
</script>
<div class="shelf" class:alt={p.alt}>
  <header>
    <div class="press">ai<span>✺</span>space</div>
    <span>AI IN SPACE &nbsp; / &nbsp; {ru?'СОБРАНИЕ СОЧИНЕНИЙ':'COLLECTED WORKS'}</span>
    {@render c.tools()}
  </header>
  <section>
    {#each chapters as chapter,i}
      <div class="fold" class:current={i===page}>
        <button class="spine" aria-expanded={i===page} onclick={()=>page=i}>
          <b>0{i+1}</b><span>{chapter.title}</span><Icon name="plus" size={22}/>
        </button>
        {#if page===i}
          <article>
            <div class="copy">
              <div class="byline">VOL. {1+p.variant%89} &nbsp; / &nbsp; {d.kicker}</div>
              {#if !i}
                {@render c.heading()}
              {:else}
                <h2>{chapter.title}</h2>
              {/if}
              <p>{chapter.description}</p>
              <button class="turn" onclick={()=> i===3?c.read():page++}>
                {i===3?c.action:(ru?'Дальше':'Turn page')} <Icon name="arrow" size={22}/>
              </button>
            </div>
            <div class="plate">{@render c.image()}<small>Fig. 0{i+1} &nbsp; {c.caption}</small></div>
          </article>
        {/if}
      </div>
    {/each}
  </section>
</div>
<style>
  .shelf {display:grid;grid-template-rows:auto 1fr;grid-template-columns:minmax(0,1fr);min-height:100svh;--face:var(--serif);--size:min(8.3vw,15svh);--weight:460;--leading:1.04;--tool-radius:0px}
  header,.press,section,.spine {display:flex;align-items:center}
  header {gap:32px;padding:3.4svh 3vw;border-bottom:1px solid}
  header>span,.byline,small {font:var(--mini) var(--mono);letter-spacing:.05em;text-transform:uppercase}
  header>span {margin-right:auto}
  .press {font:610 clamp(30px,3.4vw,72px)/1 var(--serif);letter-spacing:-.085em;gap:.09em}
  .press span {font:400 .94em/1 var(--sans);color:var(--spot)}
  section {align-items:stretch}
  .fold {display:flex;flex:none;min-width:0;border-left:1px solid;--mix:5%;background:color-mix(in srgb,var(--spot) var(--mix),var(--paper))}
  .fold:nth-child(2){--mix:14%}
  .fold:nth-child(3){--mix:26%}
  .fold:nth-child(4){--mix:40%}
  .fold.current {flex:1 1 0%;background:var(--paper)}
  .spine {flex:none;flex-direction:column;width:5.6vw;padding-block:4svh;font:500 2.55vw/1 var(--book);letter-spacing:-.05em;justify-content:space-between}
  .spine span {writing-mode:vertical-rl;rotate:180deg}
  .spine b {font:450 1.3vw var(--mono)}
  .spine:hover {background:var(--ink);color:var(--paper);opacity:1}
  .current .spine {display:none}
  article {display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);flex:1;gap:4vw;padding:6svh 4vw;min-width:0;animation:materialize .42s}
  .copy {align-self:center}
  .byline {margin-bottom:6svh;color:var(--spot)}
  h2 {font:480 clamp(48px,5.65vw,110px)/1.04 var(--book);letter-spacing:-.06em;overflow-wrap:anywhere}
  p {font:450 clamp(20px,1.7vw,36px)/1.4 var(--book);margin:4svh 0 7svh;letter-spacing:-.018em}
  .turn {display:flex;justify-content:space-between;width:100%;font-weight:600;font-size:18px;border-block:1px solid;padding:16px 0}
  .plate {position:relative;min-height:420px}
  .plate :global(img) {position:absolute;inset:0;height:calc(100% - 36px)}
  small {position:absolute;bottom:0}
  .alt section {flex-direction:row-reverse}
  .alt article {grid-template-columns:minmax(0,1fr) minmax(0,1.2fr)}
  .alt .plate {order:-1}
  .alt .plate :global(img) {border-radius:100vw}
  .alt .current {border:0}
  @media(max-width:800px),(max-aspect-ratio:1/1) {
    header {justify-content:space-between;padding:18px 5vw;gap:6px}
    header>span {display:none}
    .shelf section {flex-direction:column}
    .fold,.alt .fold {border:0;border-bottom:1px solid}
    .shelf .fold article {display:flex;flex-direction:column-reverse;gap:24px;padding:24px 5vw;--size:14vw}
    .alt .plate {order:initial}
    .plate {min-height:24svh;flex:1}
    .plate :global(img) {height:100%}
    .copy {width:100%}
    small {display:none}
    .byline {margin-bottom:18px}
    p {font-size:18px;margin:20px 0}
    .turn {padding:12px 0;font-size:16px}
    .fold.current {flex:1 0 auto}
    .spine {flex-direction:row;width:100%;padding:15px 5vw;font-size:21px}
    .spine span {writing-mode:horizontal-tb;rotate:0deg;margin-right:auto}
    .spine b {font-size:13px}
  }
</style>
