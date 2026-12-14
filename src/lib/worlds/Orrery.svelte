<script lang="ts">
  import Icon from '../Icon.svelte';
  import type {Stage} from './plan';
  import {hash} from './plan';
  export let c:Stage;
  $: ({d,plan:p,ru}=c);
  let day=0;
  let selected=0;
  $: planets = c.story.principles.map((step,i)=>({
    ...step,angle:(hash(p.seed,17+i)%64 + 55+i*134+day*[1.95,.7,.33][i])%360,
    r:[132,193,251][i]
  }));
</script>
<div class="atlas" class:alt={p.alt}>
  <div class="box">
    <header>
      <b>AI <em>in</em> Space</b>
      <span>{ru?'Небесный атлас':'Celestial atlas'} &nbsp; ✦ &nbsp; {p.code}</span>
      {@render c.tools()}
    </header>
    <div class="diagram">
      <div class="system">
        <div class="planet">{@render c.image()}</div>
        <svg viewBox="0 0 570 570" fill="none" stroke="currentColor" aria-hidden="true">
          <circle cx="285" cy="285" r="275" stroke-width=".8"/>
          <circle cx="285" cy="285" r="268" stroke-width="8" stroke-dasharray="1 3.68"/>
          {#each Array(12) as _,i}
            <path d="M285 10v20" transform={'rotate('+i*30+' 285 285)'}/>
          {/each}
          <path d="M0 285h570M285 0v570" stroke-dasharray="2 4" stroke-width=".6"/>
          {#each planets as planet,i}
            <circle cx="285" cy="285" r={planet.r} stroke-width=".7" opacity=".8"/>
            <path d={'M285 285h'+planet.r} transform={'rotate('+planet.angle+' 285 285)'} stroke-width="1" stroke="var(--spot)" stroke-dasharray={selected===i?'0':'3 4'}/>
          {/each}
          {#each Array(175) as _,i}
            {@const a=hash(p.seed,i)}
            <circle transform={'rotate('+a%360+' 285 285)'} cx={285+154+a%14} cy="285" r={.5+a%3*.36} stroke="none" fill="currentColor"/>
          {/each}
        </svg>
        {#each planets as planet,i}
          {@const radians=planet.angle*Math.PI/180}
          <button class="orb" class:active={i===selected} style:left={50+Math.cos(radians)*planet.r/5.7+'%'} style:top={50+Math.sin(radians)*planet.r/5.7+'%'} aria-label={planet.title} aria-pressed={i===selected} onclick={()=>selected=i}>0{i+1}</button>
        {/each}
      </div>
    </div>
    <div class="title"><small>{d.kicker}</small>{@render c.heading()}<p>{d.summary}</p>
      <button class="read" onclick={c.read}>{c.action} <Icon name="arrow" size={23}/></button>
    </div>
    <div class="cycle">
      <label><span>{ru?'День':'Day'} {String(day).padStart(3,'0')}</span><input type="range" min="0" max="365" bind:value={day}/></label>
      <button aria-label={ru?'Следующая глава':'Next chapter'} onclick={()=>selected=(selected+1)%3}>0{selected+1} &nbsp; {planets[selected].title}<Icon name="arrow" size={17}/></button>
    </div>
    <div class="excerpt">{#key selected}<p aria-live="polite">{planets[selected].description}</p>{/key}</div>
  </div>
</div>
<style>
  .atlas {display:grid;min-height:100svh;padding:1.7vw;--face:var(--book);--weight:540;--leading:1.06;--size:min(8vw,13svh);--tool-radius:2px}
  .box {border:1px solid;display:grid;grid-template-columns:minmax(0,1.22fr) minmax(0,1fr);grid-template-areas:'head head' 'art text' 'cycle excerpt';grid-template-rows:auto 1fr auto}
  header {display:flex;justify-content:space-between;gap:2vw;align-items:center;grid-area:head;padding:1.4vw 2vw;border-bottom:1px solid}
  b {font:560 clamp(26px,2.4vw,56px)/1 var(--book);letter-spacing:-.055em}
  em {color:var(--spot)}
  header span,small,label {font:var(--mini) var(--mono);letter-spacing:.1em;text-transform:uppercase}
  .diagram {grid-area:art;display:grid;place-items:center;background:radial-gradient(#191a1929 1px,transparent 1px) 0 0 /19px 19px;padding:20px;min-height:0}
  .system {position:relative;width:min(100%,62svh);aspect-ratio:1}
  .system svg {position:absolute;inset:0;width:100%;height:100%}
  .planet {position:absolute;inset:32%;border-radius:50%;overflow:hidden;z-index:1;box-shadow:3px 4px 8px #0002}
  .planet::after {content:'';position:absolute;inset:0;box-shadow:inset -2vw -1vw 3vw #0b142781;border-radius:100%}
  .orb {position:absolute;translate:-50% -50%;border:1px solid;background:var(--paper);font:600 14px var(--mono);width:clamp(36px,3.5vw,76px);aspect-ratio:1;border-radius:50%;z-index:2}
  .active,.orb:hover {opacity:1;background:var(--spot);color:white;border-color:var(--spot);box-shadow:0 0 0 5px var(--paper),0 0 0 6px var(--spot)}
  .title {grid-area:text;padding:4vw;display:flex;flex-direction:column;justify-content:center;min-width:0;border-left:1px solid}
  small {margin-bottom:4svh;color:var(--spot)}
  p {font-size:var(--body);line-height:1.52;margin:3svh 0 5svh}
  .read {border-bottom:1px solid;padding:10px 0;font-size:19px;justify-content:space-between}
  .cycle,.excerpt {padding:2vw;border-top:1px solid;display:flex;align-items:center;gap:24px}
  .cycle {grid-area:cycle;justify-content:space-between}
  label {display:flex;gap:12px;align-items:center}
  input {accent-color:var(--spot);width:11vw}
  .excerpt {grid-area:excerpt;border-left:1px solid}
  .excerpt p {font:italic 500 clamp(17px,1.28vw,28px)/1.38 var(--book);margin:0;animation:materialize .32s}
  .alt .box {grid-template-columns:minmax(0,1fr) minmax(0,1.22fr);grid-template-areas:'head head' 'text art' 'excerpt cycle'}
  .alt .title,.alt .excerpt {border-left:none;border-right:1px solid}
  .alt {--face:var(--display);--weight:570;--leading:.96}
  @media(max-width:820px),(max-aspect-ratio:1/1) {
    .atlas {padding:12px;--size:13vw}
    .atlas .box {grid-template-columns:minmax(0,1fr);grid-template-areas:'head' 'art' 'cycle' 'excerpt' 'text';grid-template-rows:auto 1fr auto auto auto}
    header {padding:14px}
    b {font-size:clamp(20px,5.4vw,40px)}
    header span {display:none}
    .system {width:min(77vw,35svh)}
    .orb {width:32px;font-size:11px}
    .cycle,.excerpt {padding:14px;gap:14px;font-size:13px}
    .cycle button {gap:4px}
    .excerpt p {font-size:16px}
    label {flex-direction:column;gap:4px}
    input {width:23vw}
    .atlas .title,.atlas .excerpt {border-inline:0}
    .title {padding:24px 16px;border-top:1px solid}
    small,p {margin-bottom:18px}
    p {margin-top:18px}
    .read {font-size:16px}
  }
</style>
