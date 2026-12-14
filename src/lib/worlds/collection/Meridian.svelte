<script lang="ts">
  import type { Stage } from '../plan';
  import { onMount } from 'svelte';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let date=new Date(), selected=1;
  onMount(()=>{const t=setInterval(()=>date=new Date(),1000);return ()=>clearInterval(t)});
  $: zones=[{name:ru?'Гонолулу':'Honolulu',offset:-10},{name:'UTC',offset:0},{name:ru?'Дубай':'Dubai',offset:4},{name:ru?'Токио':'Tokyo',offset:9},{name:ru?'Сингапур':'Singapore',offset:8}];
  $: hr=(date.getUTCHours()+zones[selected].offset+24)%24;
</script>

<div class="work meridian" class:alt={p.alt}>
  {@render c.mast('◑',ru?'Мировое время':'World clock')}
  <div class="time">
    <div class="globe">{@render c.image()}<i style:rotate={hr*15+'deg'}></i></div>
    <time>{String(hr).padStart(2,'0')}<b>:</b>{String(date.getUTCMinutes()).padStart(2,'0')}</time>
  </div>
  <div class="zones">
    {#each zones as zone,i}<button onclick={()=>selected=i} aria-pressed={selected===i}>{zone.name}</button>{/each}
  </div>
  <footer>{@render c.heading()}<div><p>{d.summary}</p>{@render c.link()}</div></footer>
</div>

<style>
  .meridian {--size:7vw;--weight:600}
  .time {flex:1;position:relative;display:grid;place-items:center;isolation:isolate;background:var(--paper);padding:5svh 0}
  time {font:680 min(26vw,33svh)/1 var(--display);letter-spacing:-.095em;font-variant-numeric:tabular-nums;color:white;mix-blend-mode:difference;margin-left:-.08em}
  .globe {position:absolute;width:min(44svh,38vw);aspect-ratio:1;border-radius:50%;overflow:hidden;z-index:-1}
  .globe i {position:absolute;inset:0;background:linear-gradient(90deg,#080912c4,transparent 62%);border-radius:100%;transition:rotate .5s}
  b {font-weight:400;animation:tick 2s steps(2) infinite}
  @keyframes tick {50%{opacity:.52}}
  .zones,footer {display:flex;align-items:center;justify-content:space-between;gap:1vw;padding-block:3svh}
  .zones {border-block:1px solid}
  .zones button {padding:10px 18px;font:clamp(13px,1.1vw,22px) var(--mono);border-radius:88px}
  .zones [aria-pressed=true] {background:var(--ink);color:var(--paper)}
  footer {display:grid;grid-template-columns:54% 40%;padding-bottom:5svh}
  footer p {margin-bottom:10px}
  .alt .zones {order:-1}
  .alt :global(.mast){order:-2}
  .alt time {font-family:var(--serif);font-weight:470}
  @media(max-width:850px),(max-aspect-ratio:1/1){.globe {width:min(52vw,25svh)}.zones {flex-wrap:wrap;justify-content:center;padding:12px 0}.zones button {padding:9px}footer {display:block}footer p {margin-top:16px}}
</style>
