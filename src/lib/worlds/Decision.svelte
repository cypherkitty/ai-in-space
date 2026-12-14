<script lang="ts">
  import Icon from '../Icon.svelte';
  import { pictureTitle } from '../expedition';
  import { decisionFor } from './decisions';
  import type { Chapter } from './chapters';
  import { hash, delivery, type Stage } from './plan';

  export let plan:Stage['plan'], ru:boolean, topic:string, scene:string;
  export let chapter:Chapter, navigate:(page:Chapter)=>void;
  export let shuffle:()=>void, share:()=>void, copied:boolean;

  $: data = decisionFor(topic,plan.seed,scene);
  let branch: "a"|"b"|null;
  $: branch = chapter==='call/a'?'a':chapter==='call/b'?'b':null;
  $: result = branch && data[branch];
  $: lang = ru?1:0;
  $: photo = pictureTitle(data.image,ru?'ru':'en');
  // The sampler already separates adjacent experiment formats.
  $: layout = delivery[plan.reading];
  $: motif = hash(plan.seed,32)%3;
  $: sky = (branch==='a'?['#295a77','#245048','#553965']:['#944331','#383464','#852f50'])[hash(plan.seed,30)%3];
  $: patchCode = plan.code+' / '+(branch==='a'?'A':'B');
  let patch:SVGSVGElement;
  function download() {
    const content = new XMLSerializer().serializeToString(patch);
    const url = URL.createObjectURL(new Blob([content],{type:'image/svg+xml'}));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ai-in-space-'+plan.code+'-'+branch+'.svg';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
</script>

<article class={layout} class:answered={!!result} class:reverse={plan.alt} data-chapter="decision">
  <header>
    <button onclick={()=>navigate('lab')}><Icon name="arrow" rotate={-90} size={18}/>{ru?'Опыт':'Experiment'}</button>
    <span>03 / 03</span>
    <button class="share" onclick={share}>{copied?(ru?'Готово':'Copied'):(ru?'Ссылка':'Share')}<Icon name="link" size={17}/></button>
  </header>
  <div class="story">
    <figure>
      <img loading="lazy" src={data.image} alt={photo}/>
      {#if result}
        <div class="patch">
          <svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="-120 -120 240 240" bind:this={patch} aria-hidden="true">
            <defs><clipPath id="patch-frame"><circle r="84"/></clipPath></defs>
            <circle r="116" fill="#f7f0d9" stroke="#202e40" stroke-width="4"/>
            <circle r="110" fill="none" stroke="#202e40" stroke-width="2" stroke-dasharray="2 3"/>
            <g clip-path="url(#patch-frame)">
              <circle r="84" fill={sky}/>
              {#each Array(28) as _,i}
                <circle cx={hash(plan.seed,i)%162-81} cy={hash(plan.seed,i+74)%100-80} r={i%3===0?1.7:.8} fill="#faf1d2"/>
              {/each}
              <circle cx={branch==='a'?-20:20} cy="-16" r="32" fill={branch==='a'?'#f2b451':'#f4dbae'}/>
              {#if motif===0}
                {#each Array(5) as _,i}
                  <ellipse rx={46+i*8} ry={13+i*2} fill="none" stroke="#fff1ce" stroke-width="1.3" transform={'rotate('+(branch==='a'?-32:32)+')'}/>
                {/each}
              {:else if motif===1}
                <g transform={'translate('+(branch==='a'?37:-37)+' -32)'} fill="none" stroke="#fff1ce" stroke-width="2">
                  <path d="M-17 0Q0 29 17 0ZM0 15V60"/>
                  {#each [6,13,20] as r}<path d={'M-'+r+' -9Q0 '+(-9-r)+' '+r+' -9'}/>{/each}
                </g>
              {:else}
                <ellipse rx="95" ry="19" fill="none" stroke="#f7f0d9" stroke-width="1.6" transform={'rotate('+(branch==='a'?-36:36)+')'}/>
              {/if}
              {#each ['#e7b778','#c96739','#202e40'] as color,i}
                <path d={'M-90 90 '+Array.from({length:12},(_,j)=>(j*17-90)+' '+(i*22+hash(plan.seed+i,j)%34-12)).join(' ')+' 96 90Z'} fill={color}/>
              {/each}
            </g>
            <g fill="#202e40" text-anchor="middle" font-family="monospace" font-size="13" font-weight="bold" letter-spacing="1">
              <text y="-89">AI IN SPACE</text><text y="101">{patchCode}</text>
            </g>
          </svg>
        </div>
      {/if}
      <figcaption>{photo} &nbsp; / &nbsp; {plan.code}</figcaption>
    </figure>
    <div class="message" aria-live="polite">
      {#key chapter}
        <div class="transmission">
          <small>{result?(ru?'Ответ экипажа':'Crew reply'):(ru?'Решение за вами':'Mission decision')} &nbsp; / &nbsp; {result?result[0][lang]:plan.code}</small>
          <h2>{result?result[1][lang]:data.title[lang]}</h2>
          <p>{result?result[2][lang]:data.prompt[lang]}</p>
          <div class="options">
            {#if result}
              <button class="download" onclick={download}>{ru?'Скачать эмблему':'Save mission patch'} <Icon name="arrow" rotate={90}/></button>
              <button class="retry" onclick={()=>navigate('call')}><Icon name="refresh" size={17}/>{ru?'Выбрать снова':'Choose again'}</button>
            {:else}
              <button class="choice" onclick={()=>navigate('call/a')}><b>A</b>{data.a[0][lang]}<Icon name="arrow"/></button>
              <button class="choice" onclick={()=>navigate('call/b')}><b>B</b>{data.b[0][lang]}<Icon name="arrow"/></button>
            {/if}
          </div>
        </div>
      {/key}
    </div>
  </div>
  <footer>
    <button onclick={()=>navigate('home')}>AI IN SPACE <Icon name="arrow" rotate={-90} size={16}/></button>
    <button class="shuffle" onclick={shuffle}><Icon name="shuffle" size={17}/>{ru?'Новый сайт':'New site'}</button>
  </footer>
</article>

<style>
  article {display:flex;flex-direction:column;min-height:100svh;padding:0 var(--pad);position:relative;isolation:isolate;overflow:clip;--rule:color-mix(in srgb,currentColor 35%,transparent)}
  header,footer {display:flex;align-items:center;justify-content:space-between;gap:12px;padding-block:clamp(12px,2svh,30px);font:600 clamp(14px,1.1vw,22px) var(--sans)}
  header {border-bottom:1px solid var(--rule)}
  header span {position:absolute;left:50%;translate:-50% 0}
  footer {border-top:1px solid var(--rule)}
  footer button:first-child {font:820 1.12em var(--display);letter-spacing:-.055em}
  button {min-height:44px}
  .shuffle {border:1px solid var(--rule);border-radius:40px;padding:0 1.15em}
  .story {flex:1;display:grid;grid-template-columns:46% 47%;align-items:center;justify-content:space-between;padding-block:5svh}
  .message {min-width:0}
  .transmission {animation:materialize .42s ease-out}
  small,figcaption,header span {font:500 clamp(11px,.95vw,18px)/1.5 var(--mono);text-transform:uppercase;letter-spacing:.09em}
  h2 {font:760 clamp(50px,6.4vw,155px)/.96 var(--display);letter-spacing:-.065em;text-wrap:balance;overflow-wrap:anywhere;margin:2.8svh 0}
  p {font:450 clamp(17px,1.5vw,32px)/1.45 var(--sans);max-width:42ch}
  figure {position:relative;align-self:stretch;min-height:54svh}
  img {position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:scale 1s ease-out}
  figcaption {position:absolute;bottom:0;left:0;background:var(--paper);color:var(--ink);padding:12px 20px 0 0}
  .patch {position:absolute;right:-6%;top:7%;width:min(18vw,36svh);aspect-ratio:1;rotate:12deg;filter:drop-shadow(0 6px 7px #22140855);animation:stamp .55s ease-out}
  .patch svg {width:100%;height:auto;display:block}
  @keyframes stamp {from {scale:1.6;opacity:0}}
  .options {display:flex;flex-direction:column;align-items:start;gap:10px;margin-top:4svh}
  .options button {font:580 clamp(16px,1.32vw,26px) var(--sans);padding:.85em 1.2em;border:1px solid var(--rule);gap:1em;border-radius:7px}
  .options .choice {width:100%;text-align:left;justify-content:start}
  .choice b {font:500 .85em var(--mono);border-right:1px solid var(--rule);padding-right:1.15em}
  .choice :global(svg) {margin-left:auto}
  .options .choice:hover,.options .download {background:var(--ink);color:var(--paper);opacity:1}
  .options .retry {border:none;padding-left:0}
  .print h2 {font:560 clamp(45px,5.6vw,130px)/1.02 var(--serif);letter-spacing:-.055em}
  .print.reverse figure {order:2}
  .print.reverse .patch {right:auto;left:-6%;rotate:-12deg}
  .cinematic {color:#fffdf0;--rule:#ffffff73;background:#263442}
  .cinematic .story {display:flex;align-items:end}
  .cinematic .message {width:100%}
  .cinematic figure {position:absolute;inset:0;z-index:-1;overflow:hidden}
  .cinematic figure:after {content:'';position:absolute;inset:0;background:linear-gradient(0deg,#111c26db,transparent 85%),linear-gradient(90deg,#101828aa,transparent 80%),linear-gradient(180deg,#101c2c80,transparent 23%)}
  .cinematic figcaption {display:none}
  .cinematic .patch {right:5%;top:20%;width:min(23vw,42svh);z-index:1;pointer-events:none}
  .cinematic.answered img {scale:1.09}
  .cinematic h2 {max-width:78%;font:840 clamp(64px,9vw,200px)/.91 var(--tall);text-transform:uppercase;letter-spacing:-.04em}
  .cinematic.answered h2 {max-width:65%}
  .cinematic .options {flex-direction:row;flex-wrap:wrap;gap:16px}
  .cinematic .options .choice {width:auto;min-width:25vw;background:#14212b55;backdrop-filter:blur(14px)}
  .cinematic .options .choice:hover,.cinematic .download {background:#fffdf0;color:#152231}
  .panorama .story {display:flex;align-items:stretch;flex-direction:column;gap:4svh}
  .panorama figure {flex:1;min-height:32svh}
  .panorama .transmission {display:grid;grid-template-columns:48% 46%;align-items:center;justify-content:space-between}
  .panorama .options {grid-area:1/2/4/3;margin:0}
  .panorama h2 {font-size:clamp(44px,5vw,128px);margin:1.8svh 0}
  .panorama .patch {width:min(21vw,32svh);right:4%;top:-5%}
  @media(max-width:800px),(max-aspect-ratio:1/1) {
    header,footer {font-size:13px}
    header span {font-size:10px}
    .story,.panorama .story {display:flex;flex-direction:column;align-items:stretch;gap:3.5svh;padding-block:3svh}
    .story figure,.panorama figure,.print.reverse figure {min-height:28svh;flex:1;order:0}
    .panorama .transmission {display:block}
    .panorama .options,.options {margin-top:3svh}
    h2,.print h2,.panorama h2 {font-size:clamp(36px,10vw,82px);margin:1.8svh 0}
    .cinematic h2,.cinematic.answered h2 {max-width:100%;font-size:clamp(46px,13vw,97px)}
    .cinematic .story {justify-content:end}
    .cinematic.answered .story {padding-top:27svh}
    .cinematic .patch {width:min(45vw,25svh);right:7%;top:11%}
    .cinematic .options {flex-direction:column;gap:10px}
    .cinematic .options .choice {width:100%}
    .patch,.panorama .patch,.print.reverse .patch {width:min(42vw,25svh);right:3%;top:2%;left:auto}
    figcaption {font-size:10px;padding:7px 8px 0 0}
    .options button {font-size:15px}
  }
</style>
