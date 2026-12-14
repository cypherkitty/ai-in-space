<script lang="ts">
  import type { Stage } from '../plan';
  import Icon from '../../Icon.svelte';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let testing=false;
</script>

<div class="work tv square" class:alt={p.alt}>
  <header><strong>AI<span>TV</span></strong><b class="micro">● {ru?'В эфире':'On air'}</b>{@render c.tools()}</header>
  <div class="broadcast" class:testing>
    {@render c.image()}
    <div class="bars">
      {#each ['#dfdfd4','#e2c658','#76cddd','#7fc78a','#b685bb','#d96451','#49569d'] as color}<i style:background={color}></i>{/each}
    </div>
    <button class="action" onclick={()=>testing=!testing} aria-pressed={testing}>{testing?(ru?'Вернуть сигнал':'Resume feed'):(ru?'Тест сигнала':'Test pattern')} <Icon name="scan" size={17}/></button>
    <div class="banner"><span class="micro">{d.kicker}</span>{@render c.heading()}</div>
  </div>
  <div class="ticker">
    <b>CH {p.seed%89+10}</b><p>{d.summary}</p>{@render c.link()}
  </div>
</div>

<style>
  .tv {--pad:2.7vw;--size:min(7vw,10svh);--weight:830;--track:-.06em;--mark:var(--ink)}
  header,.ticker {display:flex;align-items:center;gap:2vw;padding-block:2.3svh}
  strong {font:950 italic clamp(28px,3.4vw,64px)/1 var(--display);letter-spacing:-.08em}
  strong span {background:#bd3025;color:white;padding:0 9px;margin-left:4px}
  header b {margin-right:auto;color:#b23125}
  .broadcast {position:relative;flex:1;overflow:hidden;display:flex;align-items:end;padding:3vw;min-height:48svh}
  .broadcast :global(img),.bars {position:absolute;inset:0;z-index:-1}
  .bars {display:flex;right:92%;transition:right .48s cubic-bezier(.2,.9,.28,1)}
  .bars i {flex:1}
  .testing .bars {right:0}
  .broadcast .action {position:absolute;top:2vw;right:2vw}
  .banner {width:65%}
  .banner>span {padding:10px 16px;background:#b72c21;color:white;display:inline-block}
  .banner :global(h1){background:var(--ink);color:var(--paper);padding-block:16px;box-shadow:0 0 0 12px var(--ink);margin:12px}
  .ticker b {background:var(--ink);color:var(--paper);padding:18px;font:24px var(--mono);white-space:nowrap}
  .ticker p {max-width:none;flex:1}
  .ticker :global(.primary){white-space:nowrap}
  .alt .banner {margin-left:auto}
  .alt .bars {right:0;bottom:89%}
  .alt .testing .bars {bottom:0}
  .alt :global(h1){text-transform:uppercase}
  @media(max-width:850px),(max-aspect-ratio:1/1){.ticker {flex-wrap:wrap;justify-content:space-between}.ticker p {flex-basis:100%;order:-1;margin-bottom:10px}.ticker b{padding:9px;font-size:16px}.banner {width:96%}.tv {--size:11vw}.broadcast .action {top:16px;right:16px}header b {font-size:9px}}
</style>
