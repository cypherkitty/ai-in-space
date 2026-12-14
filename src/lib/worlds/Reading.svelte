<script lang="ts">
  import type { Stage } from './plan';
  import type { mission } from './experiments/catalog';
  import Drive from './experiments/Drive.svelte';
  import Sync from './experiments/Sync.svelte';
  import Eclipse from './experiments/Eclipse.svelte';
  import Optics from './experiments/Optics.svelte';
  import Blink from './experiments/Blink.svelte';
  import Budget from './experiments/Budget.svelte';
  import Recover from './experiments/Recover.svelte';
  import Relay from './experiments/Relay.svelte';
  import Icon from '../Icon.svelte';

  export let story: Stage['story'], plan: Stage['plan'], ru:boolean, kicker:string;
  export let task:ReturnType<typeof mission>;
  export let share:()=>void, copied:boolean, back:()=>void, next:()=>void;
  const experiments = {drive:Drive,sync:Sync,eclipse:Eclipse,optics:Optics,blink:Blink,budget:Budget,recover:Recover,relay:Relay};
  $: kind = task.kind;
  $: format = plan.reading;
  $: embedded = format==='margin' || format==='strip' || format==='sheet';
</script>

{#snippet notes()}
  <div class="notes">
    <p>{story.intro}</p>
    {#each story.principles as step}
      <p><b>{step.title}</b>{step.description}</p>
    {/each}
  </div>
{/snippet}

<article class={format} data-experiment={kind}>
  <header>
    <button onclick={back}><Icon name="arrow" rotate={180} size={18}/>{ru?'Назад':'Back'}</button>
    <span>02 / 03 &nbsp; · &nbsp; {kicker}</span>
    <button class="share" onclick={share}>{copied?(ru?'Готово':'Copied'):(ru?'Ссылка':'Share')}<Icon name="link" size={17}/></button>
  </header>
  <div class="body">
    <div class="bench">
      <svelte:component this={experiments[kind]} {ru} topic={task.topic} seed={plan.seed}/>
    </div>
    {#if embedded}
      <aside>{@render notes()}</aside>
    {/if}
  </div>
  <footer>
    {#if !embedded}
      <details>
        <summary><Icon name="plus" size={19}/>{ru?'Как это работает':'Field notes'}</summary>
        {@render notes()}
      </details>
    {:else}
      <span>AI IN SPACE &nbsp; / &nbsp; {plan.code}</span>
    {/if}
    <button class="next" onclick={next}>{ru?'Ваше решение':'Make the call'} <Icon name="arrow" rotate={90} size={18}/></button>
  </footer>
</article>

<style>
  article {--rule:color-mix(in srgb,currentColor 26%,transparent);padding:12px min(4vw,80px);display:flex;flex-direction:column;gap:20px}
  article {min-height:100svh}
  .body {width:100%}
  .bench {width:100%;margin:auto}
  article[data-experiment=sync] .bench {max-width:max(720px,128svh)}
  article[data-experiment=optics] .bench,article[data-experiment=relay] .bench {max-width:max(720px,143svh)}
  .takeover {background:var(--spot);color:var(--onspot);--ink:var(--onspot);--paper:var(--spot)}
  .tray,.plate {background-color:color-mix(in srgb,var(--paper) 87%,var(--ink))}
  .plate {background-image:radial-gradient(var(--rule) .7px,transparent .9px);background-size:12px 12px}
  .plate .body,.tray .body {background:var(--paper);padding:clamp(15px,3vw,54px);margin:auto 0;flex:0 1 auto}
  .plate .body {box-shadow:0 14px 50px #18262a24;border-radius:20px}
  .tray .body {border-top:6px solid var(--ink);border-bottom:1px solid var(--rule)}
  .sheet .body {grid-template-columns:minmax(230px,25%) minmax(0,1fr);align-items:center}
  .sheet aside {order:-1;background:var(--ink);color:var(--paper);padding:1vw 2vw}
  .sheet .notes {grid-template-columns:1fr}
  .body {flex:1;display:grid;align-content:center;grid-template-columns:minmax(0,1fr);gap:3vw}
  .bench {container-type:inline-size;min-width:0}
  header,footer {display:flex;align-items:center;gap:20px;justify-content:space-between;flex-wrap:wrap}
  header {border-bottom:1px solid var(--rule);padding-bottom:10px}
  footer {border-top:1px solid var(--rule);padding:14px 0;align-items:flex-start}
  span {font:var(--mini) var(--mono);text-transform:uppercase;letter-spacing:.08em;align-self:center}
  article button,summary {font:600 15px var(--sans);min-height:44px}
  .next {background:var(--ink);color:var(--paper);border-radius:60px;padding:0 18px;margin-left:auto}
  details {flex:1}
  summary {display:flex;align-items:center;gap:.6em;cursor:pointer;width:max-content;list-style:none}
  summary::-webkit-details-marker {display:none}
  details[open] summary :global(svg) {rotate:45deg}
  .notes {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:20px;padding:20px 0;line-height:1.5}
  .notes b {display:block;margin-bottom:.45em}
  .notes p:first-child {font:510 1.22em/1.3 var(--serif);letter-spacing:-.03em}
  .margin .body {grid-template-columns:minmax(0,1fr) minmax(230px,22%);align-items:center}
  .margin .notes {grid-template-columns:1fr;border-left:1px solid var(--rule);padding-left:2.5vw}
  .strip .notes {border-top:1px solid var(--rule)}
  @media(max-width:900px){
    .margin .body,.sheet .body {grid-template-columns:minmax(0,1fr)}
    .sheet aside {order:1;padding:0 20px}
    .margin .notes {border-left:none;padding-left:0;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))}
  }
  @media(max-width:640px){
    article {gap:16px}
    header,footer {gap:8px}
    header span {font-size:0} header span:before {content:"02 / 03";font-size:11px}
    article button,summary {font-size:13px}
    .next {padding:0 12px}
    details[open] {flex-basis:100%}
    .notes {font-size:15px}
  }
</style>
