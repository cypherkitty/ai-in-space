<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let open=false;
</script>

<div class="work mail serif" class:alt={p.alt}>
  {@render c.mast('✈',ru?'Авиапочта':'Air mail')}
  <div class="letter" class:open>
    <div class="address">
      <div class="micro">{d.kicker} / № {p.code}</div>
      {@render c.heading()}
      <p>{open?s.intro:d.summary}</p>
      {@render c.link()}
    </div>
    <button class="stamp" onclick={()=>open=!open} aria-pressed={open}>
      {@render c.image()}
      <b>✦ {c.caption} · 50</b>
      <svg viewBox="0 0 160 104" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="52" cy="52" r="46"/><circle cx="52" cy="52" r="39"/>
        <text x="52" y="49" stroke="none" fill="currentColor" text-anchor="middle">ORBITAL</text>
        <text x="52" y="67" stroke="none" fill="currentColor" text-anchor="middle">POST</text>
        {#each [32,44,56,68] as h}<path d={'M96 '+h+'q15 -9 30 0t31 0'}/>{/each}
      </svg>
      <span>{open?(ru?'Закрыть':'Fold back'):(ru?'Открыть письмо':'Open letter')} ↗</span>
    </button>
  </div>
</div>

<style>
  .mail {background:repeating-linear-gradient(45deg,#00000006 0 1px,transparent 1px 4px),var(--paper);--logo:var(--hand)}
  .letter {width:94%;margin:auto;display:grid;grid-template-columns:58% 37%;justify-content:space-between;align-items:center;rotate:-2deg;background:linear-gradient(#fff9e9,#f9f1dc) padding-box,repeating-linear-gradient(130deg,#ad4635 0 2.2vw,#fff9e9 2.2vw 4vw,#264d79 4vw 6.2vw,#fff9e9 6.2vw 8vw) border-box;border:1vw solid transparent;box-shadow:2px 2vw 4vw #19121130;padding:4.8vw;transition:rotate .4s}
  .alt .letter {rotate:2deg;--face:var(--book)}
  .mail .letter.open {rotate:0deg}
  .address {border-right:1px solid #2224;padding-right:4vw}
  .address .micro {margin-bottom:3vw}
  .letter p {font:620 clamp(22px,2vw,41px)/1.38 var(--hand);background:repeating-linear-gradient(transparent 0 calc(1.38em - 1px),#29241a40 calc(1.38em - 1px) 1.38em);margin:2vw 0}
  .stamp {display:grid;position:relative;justify-items:center;gap:12px;font:14px var(--mono);rotate:5deg}
  .stamp :global(img) {aspect-ratio:1.25;outline:5px dotted #fff;outline-offset:-1px;border:9px solid #fff;box-shadow:0 0 1px}
  .stamp svg {position:absolute;top:-6%;right:-14%;width:63%;rotate:14deg;color:#7f2b1a;background:#fbf6e093;border-radius:50%;transition:rotate .5s}
  .open svg {rotate:-18deg}
  .stamp span {color:var(--spot);padding-top:10px}
  @media(max-width:850px),(max-aspect-ratio:1/1){.letter {grid-template-columns:100%;padding:7vw;gap:30px;border-width:7px;margin:6svh auto}.address {border:0;padding:0}.stamp {grid-row:1;width:min(70%,30svh);justify-self:center;font-size:11px}.stamp b {display:none}.stamp span {padding:0}}
</style>
