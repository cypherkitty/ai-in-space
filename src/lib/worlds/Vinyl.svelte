<script lang="ts">
  import type { Stage } from './plan';
  import { position, track, skip } from '../radio';
  import Icon from '../Icon.svelte';
  export let c:Stage;
  $: ({plan:p,d,ru,playing}=c);
</script>
<div class="radio" class:alt={p.alt}>
  <header>
    <strong><svg viewBox="0 0 58 36" width="56" aria-hidden="true">{#each [7,13,17,14,8,12,16,10,6] as r,i}<ellipse cx={4+i*6} cy="18" rx="3" ry={r} fill="currentColor"/>{/each}</svg>AI in Space<sup>FM</sup></strong>
    <span>◉ &nbsp; {ru?'ОРБИТАЛЬНОЕ РАДИО':'ORBITAL RADIO'} &nbsp; / &nbsp; {(88+p.variant%199/10).toFixed(1)} MHz</span>
    {@render c.tools()}
  </header>
  <div class="album">
    <button class="record" onclick={c.sound} aria-pressed={playing} aria-label={ru?'Воспроизведение':'Play record'}>
      <div class="disc" class:playing>
        <div class="label">{@render c.image()}</div>
        <svg viewBox="0 0 500 500" aria-hidden="true">
          <defs><path id="edge" d="M 250 250 m -149 0 a149 149 0 1 1 298 0a149 149 0 1 1 -298 0"/></defs>
          <text><textPath href="#edge" textLength="932">AI IN SPACE FM ✳ {c.caption.toUpperCase()} ✳ SIDE A ✳ AI IN SPACE FM ✳ {c.caption.toUpperCase()} ✳ SIDE A ✳ </textPath></text>
        </svg>
      </div>
      <i></i>
    </button>
    <div class="info">
      <div class="meta"><b>{ru?'ЭФИР':'ON AIR'}</b> {d.kicker}</div>
      {@render c.heading()}
      <p>{d.summary}</p>
      <div class="player">
        <button onclick={c.sound} aria-label={playing?(ru?'Пауза':'Pause'):(ru?'Слушать':'Play')} aria-pressed={playing}>
          <svg width="24" height="25" viewBox="0 0 24 25" aria-hidden="true"><path fill="currentColor" d={playing?'M3 2h7v21H3ZM14 2h7v21h-7Z':'M4 1L23 12.5L4 24Z'}/></svg>
        </button>
        <div class="track">
          <span>{$track.title} · {$track.bpm} BPM</span>
          <div class="levels" aria-hidden="true">
            {#each $track.peaks as peak,i}<i class:past={i/$track.peaks.length < $position/$track.seconds} style:height={Math.max(7,peak)+'%'}></i>{/each}
          </div>
        </div>
        <button class="next" onclick={()=>skip(1)} aria-label={ru?'Следующий трек':'Next track'}><Icon name="skip" size={22}/></button>
      </div>
    </div>
  </div>
  <footer><div>A / {p.code} &nbsp; • &nbsp; {d.name}</div><button onclick={c.read}>{c.action} <Icon name="arrow" rotate={90}/></button></footer>
</div>
<style>
  .radio {min-height:100svh;display:grid;grid-template-rows:auto 1fr auto;grid-template-columns:minmax(0,1fr);padding:0 var(--pad);overflow:clip;--tool-radius:4px;--face:var(--display);--weight:830;--leading:.95;--track:-.07em}
  header,footer,.player,.meta,strong {display:flex;align-items:center}
  header,footer {justify-content:space-between;gap:14px;padding-block:23px;font:var(--mini) var(--mono);text-transform:uppercase}
  header {border-bottom:3px solid}
  strong {font:850 clamp(24px,2.2vw,46px)/1 var(--display);letter-spacing:-.067em;text-transform:none;gap:10px}
  strong svg,sup {color:var(--spot)}
  sup {align-self:start;font:bold .48em var(--display);letter-spacing:-.03em;margin-left:-6px}
  .album {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.16fr);align-items:center;gap:5vw;padding:4svh 0}
  .info {grid-area:1/1}
  .meta {gap:14px;font:var(--mini) var(--mono);text-transform:uppercase;letter-spacing:.06em;margin-bottom:4svh}
  .meta b {background:var(--spot);color:white;padding:6px 10px;border-radius:3px;letter-spacing:.04em}
  .record {position:relative;display:block;aspect-ratio:1;width:min(100%,73svh);justify-self:center;border-radius:50%;box-shadow:1px 5px 4px #05050342,1vw 2vw 3vw -1vw #33180d6b}
  .record:hover {opacity:1}
  .disc {width:100%;height:100%;border-radius:50%;position:relative;overflow:hidden;box-shadow:inset 0 0 0 3px #161616,inset 0 0 0 5px #333;
    background:repeating-radial-gradient(#0009 0 1px,transparent 1px 2.2px),conic-gradient(from 44deg,#0b0a0a,#333 44deg,#858587 56deg,#1a1a1b 75deg,#131313 180deg,#444448 225deg,#97979c 236deg,#111 262deg,#111);
    animation:spin 21s linear infinite paused}
  .playing {animation-play-state:running!important}
  .label {position:absolute;inset:18%;border-radius:100%;overflow:hidden;border:2.2vw solid var(--spot);box-shadow:0 0 0 .8vw #101010,0 0 0 .9vw #fff3}
  .label :global(img) {scale:1.03}
  .record svg {position:absolute;inset:0;width:100%;font:12px var(--mono);letter-spacing:1px;fill:white}
  .record>i {position:absolute;inset:48%;background:var(--paper);border-radius:50%;box-shadow:0 0 0 .6vw #fff9,inset 1px 2px 3px #0009}
  .alt .record {grid-area:1/1}
  .alt .album {grid-template-columns:minmax(0,1.16fr) minmax(0,1fr)}
  .alt .info {grid-area:1/2;--face:var(--serif);--weight:680;--track:-.055em;--leading:1.05}
  .alt .disc {background-color:var(--spot);background-blend-mode:screen,multiply}
  .alt .label {inset:24%;border-color:var(--paper)}
  .alt .record svg {scale:.81;fill:var(--ink)}
  p {font-size:var(--body);line-height:1.5;margin:3.7svh 0 5svh;max-width:41ch}
  .player {gap:22px;font:bold 13px var(--mono);text-transform:uppercase}
  .player button {border-radius:50%;background:var(--spot);color:white;width:clamp(58px,5.4vw,96px);aspect-ratio:1}
  .player .next {width:40px;color:inherit;border:1px solid currentColor;background:none}
  .track {flex:1;min-width:0;font-size:clamp(10px,1vw,15px)}
  .levels {display:flex;height:35px;gap:2px;align-items:center;margin-top:5px}
  .levels i {flex:1;background:currentColor}
  .levels .past {color:var(--spot)}
  footer {border-top:1px solid}
  footer button {font:650 17px var(--sans)}
  @keyframes spin {to{rotate:360deg}}
  @media(max-width:850px),(max-aspect-ratio:1/1){
    header span,strong svg,footer div {display:none}
    header,footer {padding-block:16px}
    strong {font-size:clamp(17px,5vw,30px)}
    .album,.alt .album {display:flex;flex-direction:column;justify-content:center;padding:24px 0;gap:28px}
    .record {width:min(74vw,39svh)}
    .info {width:100%;--size:13.5vw}
    .meta {margin-bottom:16px;font-size:10px}
    .label {border-width:min(3.4vw,1.8svh)}
    .alt .label {border-width:min(2.8vw,1.5svh)}
    p {margin:18px 0}
    .player {gap:12px} .info {min-width:0}
    .levels {min-width:0;overflow:hidden;gap:1.4px;height:34px}
    footer {justify-content:center}
  }
</style>
