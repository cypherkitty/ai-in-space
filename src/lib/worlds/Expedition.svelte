<script lang="ts">
  import { onDestroy, tick } from 'svelte';
  import { playing, toggle as sound, track } from '../radio';
  import { fit } from '../fit';
  import { pictureTitle } from '../expedition';
  import { researchFor, t, type Locale } from '../i18n';
  import { trackEvent } from '../analytics';
  import type { Design } from '../designs';
  import { mission } from './experiments/catalog';
  import { mastFor, planFor, type Stage, type World } from './plan';
  import Icon from '../Icon.svelte';
  import Field from '../Field.svelte';
  import Widget from '../Widget.svelte';
  import Flight from './Flight.svelte';
  import Pulse from './Pulse.svelte';
  import Lens from './Lens.svelte';
  import Vinyl from './Vinyl.svelte';
  import Trail from './Trail.svelte';
  import Bloom from './Bloom.svelte';
  import Zine from './Zine.svelte';
  import Sundial from './Sundial.svelte';
  import Folds from './Folds.svelte';
  import Pixel from './Pixel.svelte';
  import Forms from './Forms.svelte';
  import Console from './Console.svelte';
  import Orrery from './Orrery.svelte';
  import Postcard from './collection/Postcard.svelte';
  import Gazette from './collection/Gazette.svelte';
  import Boarding from './collection/Boarding.svelte';
  import Blueprint from './collection/Blueprint.svelte';
  import Instant from './collection/Instant.svelte';
  import Cinema from './collection/Cinema.svelte';
  import Cover from './collection/Cover.svelte';
  import Blinds from './collection/Blinds.svelte';
  import Broadcast from './collection/Broadcast.svelte';
  import Metro from './collection/Metro.svelte';
  import Prism from './collection/Prism.svelte';
  import Cube from './collection/Cube.svelte';
  import Meridian from './collection/Meridian.svelte';
  import Mobile from './collection/Mobile.svelte';
  import Mosaic from './collection/Mosaic.svelte';
  import Shell from './collection/Shell.svelte';
  import Rover from './collection/Rover.svelte';
  import Ascii from './collection/Ascii.svelte';
  import Cells from './collection/Cells.svelte';
  import Loom from './collection/Loom.svelte';
  import Tape from './collection/Tape.svelte';
  import Flag from './collection/Flag.svelte';
  import Fan from './collection/Fan.svelte';
  import Stars from './collection/Stars.svelte';
  import Dossier from './collection/Dossier.svelte';
  import Knot from './collection/Knot.svelte';
  import Summit from './collection/Summit.svelte';
  import './collection/base.css';
  import Decision from './Decision.svelte';
  import type { Chapter } from './chapters';
  import Reading from './Reading.svelte';
  import './world.css';

  export let design: Design;
  export let locale: Locale;
  export let settings: string;
  export let onLocaleChange: (locale: Locale) => void;
  export let onCopy: (settings: string) => void;
  export let onMix: () => void;
  export let chapter:Chapter;
  export let navigate:(page:Chapter)=>void;
  export let onShare: (settings: string, page?: Chapter) => Promise<boolean>;

  const stages = {flight: Flight, pulse: Pulse, lens: Lens, vinyl: Vinyl, trail: Trail, bloom: Bloom, zine: Zine, sundial: Sundial, folds: Folds,
    pixel: Pixel, forms: Forms, console: Console, orrery: Orrery,
    postcard: Postcard,
    gazette: Gazette,
    boarding: Boarding,
    blueprint: Blueprint,
    instant: Instant,
    cinema: Cinema,
    cover: Cover,
    blinds: Blinds,
    broadcast: Broadcast,
    metro: Metro,
    prism: Prism,
    cube: Cube,
    meridian: Meridian,
    mobile: Mobile,
    mosaic: Mosaic,
    shell: Shell,
    rover: Rover,
    ascii: Ascii,
    cells: Cells,
    loom: Loom,
    tape: Tape,
    flag: Flag,
    fan: Fan,
    stars: Stars,
    dossier: Dossier,
    knot: Knot,
    summit: Summit,
  } satisfies Record<World,typeof Vinyl>;
  $: plan = planFor(design);
  $: task = mission(design.topic, design.messageId);
  $: story = researchFor({...design,topic:task.topic},locale);
  $: ru = locale === 'ru';
  $: caption = pictureTitle(design.scene,locale) || (ru ? 'На орбите' : 'Earth orbit');
  $: action = task[locale];
  let panel: HTMLDialogElement;
  let view: 'menu' | 'lab' | 'join' = 'menu';
  const baseVariant = planFor(design).variant;
  let copied = false, joined = false, timer = 0;
  let focusX=0, focusY=0, form: number, amount: number, speed: number;
  $: {
    const [shape, distortion, rate] = settings.split(',').map(Number);
    form = Number.isInteger(shape) && shape! >= 0 && shape! <= 4 && settings ? shape! : 1+baseVariant%4;
    amount = distortion! >= 0 && distortion! <= 2 ? distortion! : .65;
    speed = rate! >= 0 && rate! <= 3 ? rate! : 1;
  }
  $: fx = [form,amount,speed].join(',');
  async function open(page: typeof view) {
    view = page;
    await tick();
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    panel.querySelector('button')?.focus();
  }
  function visit(page:Chapter) {
    panel.close();
    navigate(page);
  }
  function read() { visit('lab'); }
  function lab() { open('lab'); }
  function remix() { panel.close(); onCopy(fx); }
  function shuffle() {
    trackEvent('experience_control',{control_name:'new_site',design_id:design.id});
    onMix();
  }
  function key(e: KeyboardEvent) {
    if (!panel.open && e.code==='Space' && (e.target === document.body || (e.target instanceof HTMLElement && e.target.matches('.world, #experiment, #decision'))) && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      shuffle();
    }
  }
  function share() { copyPage('home'); }
  async function copyPage(page: Chapter) {
    copied = await onShare(fx,page);
    clearTimeout(timer);
    timer = window.setTimeout(()=>copied=false,2000);
  }
  function focusField(e: PointerEvent) {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    focusX = 2*(e.clientX-r.left)/r.width-1;
    focusY = 1-2*(e.clientY-r.top)/r.height;
  }
  onDestroy(()=>{clearTimeout(timer);});
</script>

<svelte:window onkeydown={key}/>

{#snippet tools()}
  <div class="switches">
    <button class="shuffle" onclick={shuffle} aria-keyshortcuts="Space" title={ru?'Новый сайт (Пробел)':'New site (Space)'}><Icon name="shuffle" size={18}/>{ru?'Новый сайт':'New site'}</button>
    {#if !['vinyl','sundial','console','pulse','tape'].includes(plan.mode)}
      <button class="music" onclick={sound} aria-pressed={$playing} aria-label={ru?'Музыка':'Music'} title={$track.title}><Icon name="sound" size={19}/></button>
    {/if}
    <button class="more" onclick={()=>open('menu')} aria-label={ru?'Меню':'Menu'} aria-haspopup="dialog"><Icon name="menu" size={21}/></button>
  </div>
{/snippet}
{#snippet mast(mark:string, label:string)}
  <header class="mast"><strong><i>{mark}</i> AI in Space</strong><span>{label} &nbsp; / &nbsp; {plan.code}</span>{@render tools()}</header>
{/snippet}
{#snippet link()}
  <button class="primary" onclick={read}>{action} <Icon name="arrow" rotate={90} size={19}/></button>
{/snippet}
{#snippet lead()}
  <div class="lead">
    <div class="micro">{design.kicker}</div>
    {@render heading()}
    <p>{design.summary}</p>
    {@render link()}
  </div>
{/snippet}
{#snippet heading()}
  {#key design.messageId + locale}
    <h1 use:fit={design.title + design.titleLine2}><span>{design.title}</span> <span>{design.titleLine2}</span></h1>
  {/key}
{/snippet}
{#snippet image()}
  <img class="shot" src={design.scene} alt={caption} fetchpriority="high" draggable="false"/>
{/snippet}

<main class="world" tabindex="-1" class:ru data-mode={plan.mode} data-mast={mastFor(plan.mode)} data-seed={plan.seed} data-layout={design.layout} data-variant={plan.alt ? 1:0}
  style:--paper={plan.bg} style:--ink={plan.ink} style:--spot={plan.spot} style:--onspot={plan.contrast}
  style:--pos={plan.x+'% '+plan.y+'%'} style:--accent={design.accent} style:--accent2={design.accent2}>
  <svelte:component this={stages[plan.mode]} c={{plan,story,caption,ru,tools,heading,image,mast,lead,link,action,read,lab,sound,playing:$playing,d:design} satisfies Stage}/>
  {#key design.messageId}
    <section id="experiment" class="readout" tabindex="-1" aria-label={action}>
      <Reading {story} {plan} {ru} {task} kicker={design.kicker} share={()=>copyPage('lab')} {copied}
        back={()=>navigate('home')} next={()=>navigate('call')}/>
    </section>
    <section id="decision" class="outro" tabindex="-1" aria-label={ru?'Ваше решение':'Mission decision'}>
      <Decision {plan} {ru} topic={task.topic} scene={design.scene} {chapter} {navigate}
        share={()=>copyPage(chapter.startsWith('call')?chapter:'call')} {copied} {shuffle}/>
    </section>
  {/key}
  <dialog class="deck" bind:this={panel} class:lab={view==='lab'} aria-label={view==='lab'?t(locale,'telemetry'):'AI in Space'} onclose={()=>view='menu'}>
    <div class="panel-head">
      <button onclick={()=>view==='menu'?panel.close():open('menu')}><Icon name={view==='menu'?'close':'arrow'} rotate={view==='menu'?0:180}/>{view==='menu'?(ru?'Закрыть':'Close'):(ru?'Меню':'Menu')}</button>
      <button class="lang" onclick={()=>onLocaleChange(ru?'en':'ru')}><Icon name="globe" size={17}/>{ru?'English':'Русский'}</button>
    </div>
    {#if view==='menu'}
      <div class="identity"><img src={design.scene} alt={caption}/><div><small>AI IN SPACE &nbsp; / &nbsp; {plan.code}</small><h2>{design.title} {design.titleLine2}</h2></div></div>
      <nav>
        <button onclick={read}>02 &nbsp; {action} <Icon name="arrow" rotate={90}/></button>
        <button onclick={()=>visit('call')}>03 &nbsp; {ru?'Ваше решение':'Mission decision'} <Icon name="arrow" rotate={90}/></button>
        <button onclick={lab}>{t(locale,'telemetry')} <Icon name="scan"/></button>
        <button class="waveform" aria-pressed={$playing} onclick={()=>{panel.close();sound()}}>
          {ru?'Музыка':'Music'}<span>{$track.title} <Icon name="sound" size={16}/></span>
        </button>
        <button class="rewrite" onclick={remix}>{t(locale,'newMessage')} <Icon name="refresh"/></button>
        <button class="share" onclick={share}>{copied?t(locale,'copied'):t(locale,'share')} <Icon name="link"/></button>
        <button onclick={()=>open('join')}>{t(locale,'join')} <Icon name="arrow" rotate={-45}/></button>
      </nav>
      <button class="panel-shuffle" onclick={shuffle}><Icon name="shuffle"/>{ru?'Новый сайт':'New site'}</button>
    {:else if view==='lab'}
      <div class="laboratory">
        <h2>{t(locale,'telemetry')}</h2>
        <div class="scope" role="presentation" onpointermove={focusField}>
          {#key form}<Field image={design.scene} seed={plan.seed} {form} {amount} {speed} accent={design.accent} {focusX} {focusY} anchor={[plan.x/100,plan.y/100]}/>{/key}
        </div>
        <div class="meters">{#each design.widgets as type}<Widget {type} {design} {locale} shell="ghost"/>{/each}</div>
        <div class="controls">
          <button class="scan-action" onclick={()=>form=(form+1)%5}><Icon name="refresh" size={17}/>{form?(ru?'Форма':'Shape')+' 0'+form:(ru?'Скан':'Scan')}</button>
          <label>{ru?'Искажение':'Distortion'} <input type="range" min="0" max="2" step=".01" bind:value={amount}/></label>
          <label>{ru?'Скорость':'Speed'} <input type="range" min="0" max="3" step=".01" bind:value={speed}/></label>
          <button onclick={share}><Icon name="link" size={17}/>{copied?t(locale,'copied'):t(locale,'share')}</button>
        </div>
      </div>
    {:else}
      <h2>{t(locale,'join')}</h2>
      <p>{ru?'Демо. Адрес не сохраняется.':'Demo only. No address is saved or sent.'}</p>
      {#if !joined}
        <form onsubmit={e=>{e.preventDefault();joined=true}}>
          <input type="email" required placeholder={t(locale,'email')} aria-label={t(locale,'email')}/>
          <button>{t(locale,'submit')}</button>
        </form>
      {:else}<p>{ru?'Демо завершено.':'Demo complete.'}</p>{/if}
    {/if}
  </dialog>
</main>
