<script lang="ts">
  import {onMount} from 'svelte';
  import Icon from '../Icon.svelte';
  import {type Stage} from './plan';
  export let c:Stage;
  $: ({plan:p,d,ru}=c);
  let gain=52, live=true, canvas:HTMLCanvasElement, img:HTMLImageElement;
  const ranks=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  function render(level:number){
    if (!img?.naturalWidth || !canvas?.clientWidth) return;
    const w=canvas.width=Math.floor(canvas.clientWidth/2),h=canvas.height=Math.floor(canvas.clientHeight/2);
    if(!w||!h)return;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    if(!ctx)return;
    const ratio=Math.max(w/img.naturalWidth,h/img.naturalHeight);
    const sw=img.naturalWidth*ratio, sh=img.naturalHeight*ratio;
    ctx.drawImage(img,(w-sw)*p.x/100,(h-sh)*p.y/100,sw,sh);
    const frame=ctx.getImageData(0,0,w,h);
    const rgb=(value:string)=>[1,3,5].map(i=>parseInt(value.slice(i,i+2),16));
    const light=rgb(p.bg),dark=rgb(p.ink);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=(x+y*w)*4;
      const luma=(frame.data[i]*.25+frame.data[i+1]*.6+frame.data[i+2]*.15)/255;
      const color = luma*1.14 + (level-50)/95 > ranks[(y%4)*4+x%4]/16 ? light:dark;
      frame.data[i]=color[0];frame.data[i+1]=color[1];frame.data[i+2]=color[2];
    }
    ctx.putImageData(frame,0,0);
  }
  $: render(gain);
  onMount(()=>{
    const observer=new ResizeObserver(()=>render(gain));observer.observe(canvas);return ()=>observer.disconnect();
  });
</script>
<div class="bits" class:alt={p.alt}>
  <header><div class="mark"><svg viewBox="0 0 17 11" width="46" fill="currentColor" aria-hidden="true"><path d="M4 0h9v1H4ZM2 2h13v1H2ZM1 4h15v2H1ZM0 7h17v2H0Zm3 3h2v1H3Zm5 0h1v1H8Zm4 0h2v1h-2Z"/></svg>AI IN SPACE</div>
    <span>{p.code}.RAW</span>{@render c.tools()}
  </header>
  <div class="raster">
    <div class="cap">▣ &nbsp; {c.caption} &nbsp; / &nbsp; {live?'1 BIT':'RGB'}</div>
    <div class="viewport">
      <img class="shot" src={d.scene} bind:this={img} alt={c.caption} onload={()=>render(gain)}/>
      <canvas class:visible={live} bind:this={canvas} aria-hidden="true"></canvas>
    </div>
    <div class="switch">
      <button onclick={()=>live=!live} aria-pressed={live}>{live?'[■]':'[ ]'} {ru?'Растр':'Dither'}</button>
      <label>{ru?'Свет':'Gain'}<input bind:value={gain} oninput={()=>live=true} type="range" min="15" max="88"/>{gain}</label>
    </div>
  </div>
  <div class="source">
    <div class="prompt">&gt; {d.kicker}<i></i></div>
    {@render c.heading()}
    <p>{d.summary}</p>
    <button class="launch" onclick={c.read}>{c.action} <Icon name="arrow"/></button>
  </div>
  <footer><span>AI/S &nbsp; v.0{p.variant%7+1}</span><i></i><button onclick={c.lab}>{ru?'Телеметрия':'Telemetry'} ↗</button></footer>
</div>
<style>
  .bits {font:15px var(--mono);display:grid;min-height:100svh;grid-template-areas:'head head' 'img text' 'foot foot';grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);grid-template-rows:auto 1fr auto;gap:4svh 5vw;padding:0 3.4vw;--face:'Jersey 10',var(--tall);--track:-.02em;--weight:400;--leading:.78;--size:min(12vw,18svh);--tool-radius:0px;--tool-border:2px solid currentColor;--tool-font:14px var(--mono)}
  header,.mark,footer,.switch,label,.prompt {display:flex;align-items:center;gap:18px;text-transform:uppercase}
  header {grid-area:head;justify-content:space-between;padding:3.4svh 0 2svh;border-bottom:3px solid}
  .mark {font:400 clamp(32px,3.7vw,65px)/1 var(--face)}
  footer {grid-area:foot;padding:2svh 0 3svh}
  footer i {flex:1;height:16px;background:repeating-linear-gradient(110deg,currentColor 0 4px,transparent 4px 8px)}
  .raster {grid-area:img;position:relative;display:grid;grid-template-rows:auto 1fr auto;border:3px solid;box-shadow:7px 7px var(--ink)}
  .cap {font-size:var(--mini);text-transform:uppercase;padding:9px 14px;color:var(--paper);background:var(--ink)}
  .viewport {min-height:365px;position:relative}
  img,canvas {position:absolute;inset:0;width:100%;height:100%}
  canvas {image-rendering:pixelated;opacity:0}
  .visible {opacity:1}
  .switch {padding:14px 18px;justify-content:space-between;border-top:2px solid;font-size:14px}
  input {width:11vw;accent-color:var(--ink)}
  .source {align-self:center;grid-area:text}
  .prompt {gap:10px;margin-bottom:4svh;font-size:clamp(12px,1vw,19px)}
  .prompt i {width:9px;height:1em;background:currentColor;animation:blink 1s steps(2) infinite}
  @keyframes blink {50%{opacity:0}}
  p {margin:4svh 0 5svh;font-size:clamp(16px,1.24vw,23px);line-height:1.55}
  .launch {gap:40px;background:var(--ink);color:var(--paper);padding:16px 28px;font-size:17px;text-transform:uppercase}
  .alt {grid-template-areas:'head head' 'text img' 'foot foot';grid-template-columns:minmax(0,1fr) minmax(0,1.3fr)}
  .alt .viewport {margin:12px}
  :global(.ru) .bits {--face:'Oswald Variable';--leading:1.1}
  @media(min-width:900px) and (min-aspect-ratio:1/1){
    .alt {grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;grid-template-areas:'head' 'img' 'foot';position:relative;gap:2.4svh;--size:min(14vw,20svh)}
    .alt .source {position:relative;z-index:1;grid-area:img;width:65%;margin:6svh auto 11svh;text-align:center;pointer-events:none}
    .alt .source :global(h1 span) {margin:auto;background:var(--paper);padding:.04em .13em .09em}
    .alt .source .prompt {margin:0 auto;background:var(--ink);color:var(--paper);padding:10px 18px;width:fit-content}
    .alt .source p {padding:12px 16px;margin:12px auto 18px;max-width:46ch;background:var(--paper)}
    .alt .source .launch {pointer-events:auto;box-shadow:0 0 0 3px var(--paper)}
    .alt .switch {padding:12px 22px}
    .alt .viewport {margin:0}
  }
  @media(max-width:820px),(max-aspect-ratio:1/1){
    .bits {grid-template-areas:'head' 'img' 'text' 'foot';grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto auto;gap:26px;padding-inline:5vw;--size:20vw;--tool-font:11px var(--mono)}
    .mark {font-size:24px;gap:6px}
    .mark svg {width:26px}
    header span {display:none}
    .viewport {min-height:25svh}
    .switch,label {font-size:12px;gap:10px}
    .switch {padding:10px}
    .prompt {margin-bottom:14px}
    p {margin:20px 0}
    footer {font-size:12px;padding-top:0}
  }
</style>
