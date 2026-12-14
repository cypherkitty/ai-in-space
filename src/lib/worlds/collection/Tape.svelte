<script lang="ts">
  import type { Stage } from '../plan';
  import Icon from '../../Icon.svelte';
  import { skip, track } from '../../radio';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
</script>

<div class="work mixtape square" class:alt={p.alt}>
  {@render c.mast('◍',ru?'Стерео':'Stereo')}
  <div class="halves">
    {@render c.lead()}
    <div class="deck-tape">
      <button class="tape" class:playing={c.playing} aria-pressed={c.playing} onclick={c.sound} aria-label={ru?'Воспроизведение':'Play cassette'}>
        <span class="label">
          <b>A</b><em>{$track.title}</em>
          <span class="wheels"><i></i><span></span><i></i></span>
          <small>AI IN SPACE &nbsp; ● &nbsp; {$track.bpm} BPM</small>
        </span>
        <span class="holes">● &nbsp; ○ &nbsp; ○ &nbsp; ●</span>
      </button>
      <div class="keys">
        <button onclick={()=>skip(-1)} aria-label={ru?'Назад':'Previous'}><Icon name="skip" rotate={180}/></button>
        <button onclick={c.sound}>{c.playing?'Ⅱ':'▶'} &nbsp; {c.playing?(ru?'Пауза':'Pause'):(ru?'Слушать':'Play')}</button>
        <button onclick={()=>skip(1)} aria-label={ru?'Дальше':'Next'}><Icon name="skip"/></button>
      </div>
    </div>
  </div>
</div>

<style>
  .mixtape {--face:var(--tall);--weight:850;--size:min(11vw,18svh);--track:-.03em;--leading:.91}
  .mixtape :global(h1) {text-transform:uppercase}
  .tape {container-type:inline-size;width:100%;aspect-ratio:1.58;display:block;position:relative;rotate:6deg;background:repeating-linear-gradient(#312f2e 0 2px,#252423 2px 4px);box-shadow:0 6px 0 #151312,0 18px 25px #26170942,inset 0 0 0 4px #403e3d;border-radius:4%;color:#232222}
  .tape:hover {opacity:1}
  .alt .tape {rotate:-7deg}
  .label {position:absolute;inset:8% 6% 23%;border-radius:4%;background:linear-gradient(#f0ebd9 0 29%,var(--spot) 29% 43%,#e8a43e 43% 58%,#e87739 58% 73%,#f0ebd9 73%);overflow:hidden}
  .label b {position:absolute;left:3%;top:4%;font:bold 6cqw var(--mono)}
  .label small {font:2.6cqw var(--mono)}
  .label em {font:720 7.2cqw/1.65 var(--hand);display:block}
  .wheels {margin:1% auto;width:72%;display:flex;align-items:center;justify-content:space-between;border-radius:100px;background:#201d1b;padding:2%}
  .wheels span {width:45%;height:8cqw;background:linear-gradient(90deg,#564132 16%,#bdb8ae 17% 73%,#564132 74%);border-radius:1cqw}
  .wheels i {width:13cqw;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#2b2623 0 32%,transparent 34% 52%,#eee6d5 53%),repeating-conic-gradient(#eee6d5 0 18deg,transparent 18deg 60deg);animation:rotate 3s linear infinite paused}
  .playing i {animation-play-state:running}
  @keyframes rotate {to{transform:rotate(360deg)}}
  .holes {position:absolute;bottom:0;left:20%;width:60%;background:#383534;font:7cqw var(--mono);color:#101010;clip-path:polygon(8% 0,92% 0,100% 100%,0 100%)}
  .keys {display:flex;justify-content:center;gap:2px;margin-top:12%;font:15px var(--mono)}
  .keys button {border:1px solid;box-shadow:0 3px var(--ink);padding:12px 22px}
  @media(max-width:850px),(max-aspect-ratio:1/1){.deck-tape {width:min(78vw,42svh)}.keys button {padding:10px 15px}}
</style>
