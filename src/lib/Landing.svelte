<script lang="ts">
  import { onDestroy } from 'svelte';
  import Brand from './Brand.svelte';
  import Icon from './Icon.svelte';
  import Field from './Field.svelte';
  import Widget from './Widget.svelte';
  import { artDirection } from './direction';
  import { fit } from './fit';
  import { playing, toggle } from './radio';
  import { starflight } from './starflight';
  import { previewSceneFor, type Design } from './designs';
  import { pictureTitle } from './expedition';
  import { researchFor, t, type Locale } from './i18n';
  import { trackEvent } from './analytics';
  import DesktopIcon from './DesktopIcon.svelte';
  import Reel from './Reel.svelte';
  import { moveWindow } from './moveWindow';
  import './landing.css';
  import './editions.css';

  export let design: Design;
  export let locale: Locale;
  export let preview = false;
  export let settings = '';
  export let onLocaleChange: (locale: Locale) => void = () => {};
  export let onCopy: (settings: string) => void = () => {};
  export let onMix: () => void = () => {};
  export let onShare: (settings: string) => Promise<boolean> = async () => false;

  let story: HTMLElement, instruments: HTMLElement, signup: HTMLDialogElement;
  let joined = false, copied = false, scan = false;
  let timer = 0;
  let x = 0, y = 0, split = 58, chapter = 0;
  let inRange = false;
  function lazyField(node: HTMLElement) {
    const observer = new IntersectionObserver(([entry]) => inRange = !!entry?.isIntersecting, { rootMargin: '250px' });
    observer.observe(node);
    return { destroy: () => observer.disconnect() };
  }
  let form: number, speed: number, amount: number;
  $: art = artDirection(design);
  $: labFirst = art.story === 'instruments';
  $: ru = locale === 'ru';
  $: entry = labFirst ? (ru ? 'К приборам' : 'Open instruments')
    : art.mode === 'gazette' ? (ru ? 'Читать статью' : 'Read feature')
    : art.mode === 'pass' ? (ru ? 'На борт' : 'Board mission')
    : art.story === 'chapters' ? (ru ? 'Читать историю' : 'Read the story')
    : design.action;
  $: image = preview ? previewSceneFor(design.scene) : design.scene;
  $: caption = pictureTitle(design.scene, locale) || (ru ? 'На орбите Земли' : 'Earth orbit');
  $: serial = art.seed.toString(16).toUpperCase().padStart(8,'0');
  $: research = researchFor(design, locale);
  $: principles = research.principles;
  $: {
    const [shape, warp, rate] = settings.split(',').map(Number);
    form = Number.isInteger(shape) && shape! >= 1 && shape! <= 4 ? shape! : design.visual === 'neural' ? (art.seed%2 ? 2 : 3) : (art.seed%2 ? 1 : 4);
    amount = warp! >= 0 && warp! <= 2 ? warp! : .35 + (art.seed % 70)/100;
    speed = rate! >= 0 && rate! <= 3 ? rate! : 1;
  }
  $: fx = [form, amount, speed].join(',');
  $: if (design.id) { scan = false; split = 58; chapter = 0; copied = false; joined = false; }

  function point(event: PointerEvent) {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    x = (event.clientX-rect.left)*2/rect.width-1;
    y = 1-(event.clientY-rect.top)*2/rect.height;
  }
  function shuffle() {
    trackEvent('experience_control',{control_name:'new_site',design_id:design.id});
    onMix();
  }
  function keyboard(event: KeyboardEvent) {
    if (preview || signup?.open || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape') scan = false;
    if (event.code === 'Space' && event.target === document.body && !event.repeat) {
      event.preventDefault();
      shuffle();
    }
  }
  async function share() {
    copied = await onShare(fx);
    window.clearTimeout(timer);
    timer = window.setTimeout(() => copied = false, 2200);
  }
  onDestroy(() => { window.clearTimeout(timer); });
</script>

<svelte:window onkeydown={keyboard} />

<div
  class={`edition ${art.mode} type-${art.type} texture-${design.texture ?? 'clean'} header-${design.headerMode ?? 'bar'}`}
  class:reverse={art.reverse} class:full={art.full} class:preview class:ru
  data-layout={design.layout} data-mode={art.mode} data-seed={design.seed ?? design.id} data-visual={design.visual}
  style:--bg={art.bg} style:--text={art.ink} style:--spot={art.accent} style:--contrast={art.button}
  style:--focus={art.focus + '%'} style:--horizon={art.horizon + '%'} style:--accent={design.accent} style:--accent2={design.accent2}
  style:--panel={design.panel}
>
  {#if !preview}<canvas aria-hidden="true" class="flight" use:starflight={design.id}></canvas>{/if}
  <section class="launch" class:docked={['theater','signal'].includes(art.mode)} aria-label={t(locale,'mission')}>
    <header class="mast">
      <button class="logo" aria-label="AI in Space" onclick={shuffle}>
        {#if art.mode === 'gazette'}
          <span class="paper-title">AI in Space</span>
        {:else}<Brand />{/if}
      </button>
      {#if art.mode === 'gazette'}
        <div class="issue"><b>№ {art.seed % 997 + 1}</b>{ru?'Научный журнал':'Science journal'}</div>
      {:else if art.mode === 'console'}
        <div class="online"><i></i>{ru?'Связь установлена':'Uplink active'}</div>
      {/if}
      <nav>
        <button onclick={() => story.scrollIntoView()}>{#if art.mode === 'desktop'}<DesktopIcon index={0}/>{/if}{t(locale,'research')}</button>
        <button onclick={() => instruments.scrollIntoView()}>{#if art.mode === 'desktop'}<DesktopIcon index={1}/>{/if}{ru ? 'Телеметрия' : 'Telemetry'}</button>
        <button onclick={() => signup.showModal()}>{#if art.mode === 'desktop'}<DesktopIcon index={2}/>{/if}{ru ? 'Участвовать' : 'Join mission'} <Icon name="arrow" size={15} rotate={-45}/></button>
      </nav>
      <div class="tools">
        <button class="waveform" class:playing={!preview && $playing} onclick={toggle} aria-pressed={!preview && $playing} aria-label={ru ? 'Музыка' : 'Music'} title={ru ? 'Музыка' : 'Music'}>
          {#each [6,13,19,9,15,6] as height,i}<b style:height={height+'px'} style:animation-delay={-i*.19+'s'}></b>{/each}
        </button>
        <button class="lang" onclick={() => onLocaleChange(ru?'en':'ru')} title={t(locale,'language')}><Icon name="globe" size={16}/>{ru?'EN':'RU'}</button>
        <button class="shuffle" onclick={shuffle} aria-keyshortcuts="Space" title={ru?'Пробел':'Space'}><Icon name="shuffle" size={18}/>{ru?'Новый сайт':'New site'}</button>
      </div>
    </header>

    {#key design.id}
      <div class="composition" style:--split={split+'%'}>
        {#if art.mode === 'reel'}
          <div class="perfs" aria-hidden="true"></div>
          <Reel {ru} {preview} {caption} {serial}/>
        {:else if art.mode === 'pass'}
          <div class="route"><Icon name="globe" size={18}/> {ru?'Посадочный талон':'Boarding pass'} <b>AIS–{serial.slice(-4)}</b></div>
        {:else if art.mode === 'gazette'}
          <div class="section-head"><span>✦ &nbsp; {ru?'Главная статья':'Cover story'}</span><i></i>{design.name}</div>
        {:else if art.mode === 'console'}
          <div class="instruments-top">
            <div><span>{ru?'Сигнал':'Signal'}</span> <b>RX / 0{form}</b></div>
            <svg viewBox="0 0 300 48" preserveAspectRatio="none" aria-hidden="true">
              {#each Array(100) as _,i}
                <rect x={i*3} width="1.6" y={24-Math.abs(Math.sin(i*.37+form)*Math.cos(i*.086))*23} height={2+Math.abs(Math.sin(i*.37+form)*Math.cos(i*.086))*45} style:animation-delay={-i*.13+'s'}/>
              {/each}
            </svg>
            <div><span>X {(50+x*50).toFixed(2)}%</span> <span>Y {(50-y*50).toFixed(2)}%</span></div>
          </div>
        {/if}
        <div class="picture" onpointermove={point} role="presentation">
          {#if art.mode === 'porthole'}
            <button class="orbit-stop north" aria-label={t(locale,'research')} title={t(locale,'research')} onclick={() => story.scrollIntoView()}><Icon name="down" size={17}/></button>
            <button class="orbit-stop east" aria-label={t(locale,'telemetry')} title={t(locale,'telemetry')} onclick={() => instruments.scrollIntoView()}><Icon name="globe" size={18}/></button>
            <button class="orbit-stop west" aria-label={t(locale,'join')} title={t(locale,'join')} onclick={() => signup.showModal()}><Icon name="plus" size={19}/></button>
            <svg class="orbits" viewBox="0 0 500 500" aria-hidden="true">
              <circle cx="250" cy="250" r="221" />
              <circle cx="250" cy="250" r="238" stroke-dasharray="1 6" stroke-width="6"/>
              <path d="M250 0v65M250 435v65M0 250h65M435 250h65"/>
              <g class="satellite"><circle cx="250" cy="29" r="8" fill="var(--spot)"/><circle cx="250" cy="29" r="13"/></g>
            </svg>
          {/if}
          {#if art.mode === 'portal'}
            <svg class="rings" viewBox="0 0 600 600" aria-hidden="true">
              <g transform="rotate(-28 300 300)">
                <ellipse cx="300" cy="300" rx="455" ry="140"/>
                <ellipse cx="300" cy="300" rx="497" ry="168" stroke-dasharray="1 6"/>
                <circle cx="-155" cy="300" r="9" fill="var(--spot)"/>
                <path d="M755 265Q756 300 787 300Q755 301 755 335Q754 300 723 300Q755 299 755 265" fill="currentColor"/>
              </g>
            </svg>
          {:else if art.mode === 'kinetic'}
            <svg class="asterisk" viewBox="-50 -50 100 100" aria-hidden="true">
              {#each Array(8) as _, i}<rect x="-4" y="-50" width="8" height="100" transform={'rotate('+i*22.5+')'}/>{/each}
            </svg>
          {/if}
          <div class="negative">
            <img src={image} alt={caption} fetchpriority={preview?'auto':'high'}/>
            {#if !preview && (scan || art.mode === 'signal' || art.mode === 'lens')}
              <div class="filter" class:scan>
                <Field {image} form={scan || art.mode === 'lens'?0:form} seed={art.seed} accent={design.accent} {speed} {amount} focusX={x} focusY={y} anchor={[art.focus / 100, art.horizon / 100]} />
              </div>
            {/if}
            {#if art.mode === 'console'}
              <div class="hud" aria-hidden="true">
                <span>REC &nbsp; / &nbsp; {serial.slice(-4)}</span><span>CAM 0{form}</span>
                <svg viewBox="0 0 220 220" style:left={50+x*50+'%'} style:top={50-y*50+'%'}><circle cx="110" cy="110" r="76"/><circle cx="110" cy="110" r="93" stroke-width="6" stroke-dasharray="1 7"/><path d="M110 0v58m0 104v58M0 110h58m104 0h58M100 110h20m-10-10v20"/></svg>
              </div>
            {/if}
          </div>
          {#if art.mode === 'lens' && !scan}
            <div class="divider" aria-hidden="true"><b>‹ ›</b></div>
            <input class="compare" type="range" min="3" max="97" bind:value={split} aria-label={ru?'Сравнить фото и скан':'Compare photo and scan'}/>
            <div class="legend"><span>{ru?'Оптика':'Optical'}</span><span>{ru?'Скан':'Point cloud'}</span></div>
          {/if}
          {#if art.mode === 'print'}<div class="tape"></div><div class="stamp">AIS<br/>✦<br/>{serial.slice(-4)}</div>{/if}
          {#if !art.full && art.mode !== 'signal'}
            <div class="caption"><span>FIG. {serial.slice(-2)}</span>{caption}<i></i></div>
          {/if}
        </div>
        <div class="brief">
          {#if art.mode === 'desktop'}
            <button class="drag" use:moveWindow title={ru?'Перетащите окно, двойной щелчок для возврата':'Drag window, double-click to reset'}>
              <Icon name="globe" size={17}/> {ru?'Задание':'Mission'}_{serial.slice(-4)}.txt <i></i><Icon name="expand" size={16}/>
            </button>
          {/if}
          <div class="lead">
            <div class="kicker"><i></i>{design.kicker}</div>
            {#key design.title + design.titleLine2}
              <h1 use:fit={design.title + design.titleLine2}>
                {#if art.mode === 'kinetic' || art.mode === 'reel'}
                  <span>{design.title} {design.titleLine2}</span>
                {:else}
                  <span>{design.title}</span> <span>{design.titleLine2}</span>
                {/if}
              </h1>
            {/key}
          </div>
          <div class="pitch">
            {#if art.mode === 'pass'}
              <div class="ticket-code"><span>{ru?'Рейс':'Flight'} <b>AI {art.seed%900+100}</b></span><span>{ru?'Место':'Seat'} <b>{art.seed%36+1}A</b></span></div>
              <svg class="trajectory" viewBox="0 0 250 98" aria-hidden="true">
                <ellipse cx="125" cy="49" rx="121" ry="44"/>
                {#each [-50,-23,0,23,50] as i}<ellipse cx={125+i} cy="49" rx={60-Math.abs(i)/2} ry="44"/>{/each}
                <path d="M4 49H246M27 23h196M27 75h196"/>
                <path class="arc" d="M32 72Q100 -28 211 36"/>
                <circle cx="32" cy="72" r="5"/><circle cx="211" cy="36" r="5"/>
              </svg>
            {/if}
            <p>{design.summary}</p>
            <div class="actions">
              <button class="explore" onclick={() => (labFirst ? instruments : story).scrollIntoView()}>{entry} <Icon name="arrow" rotate={45}/></button>
              <button class="scan-action" aria-pressed={scan} onclick={() => scan = !scan}><Icon name="scan" size={18}/>{scan?(ru?'Закрыть':'Exit scan'):(ru?'Скан':'Scan')}</button>
            </div>
          </div>
        </div>
        {#if art.mode === 'cinema'}
          <div class="locator" aria-hidden="true"><span></span><b></b>{caption}</div>
        {/if}
      </div>
    {/key}
    <div class="rail">
      <div class="signature"><span class="barcode"></span><span>{design.name} <b>/ {serial}</b></span></div>
      <button class="scroll" aria-label={entry} onclick={() => (labFirst ? instruments : story).scrollIntoView()}><Icon name="arrow" rotate={90} /></button>
      <button class="rewrite" onclick={() => onCopy(fx)}><Icon name="refresh" size={16}/>{t(locale,'newMessage')}</button>
      <button class="share" onclick={share}><Icon name="link" size={17}/>{copied?t(locale,'copied'):t(locale,'share')}</button>
    </div>
  </section>

  {#if !preview}
    {#if labFirst}{@render telemetry()}{/if}
    <section class={'study '+art.story} bind:this={story}>
      <div class="kicker"><i></i>{labFirst ? '02' : '01'} / {t(locale,'research')}</div>
      <h2>{research.title}</h2>
      <p>{research.intro}</p>
      <div class="principles">
        {#if art.story === 'chapters'}
          <img src={image} alt={caption} loading="lazy"/>
          <div class="reader">
            <div>{#each principles as _,i}<button aria-pressed={i === chapter} onclick={() => chapter = i}>0{i+1}</button>{/each}</div>
            {#key chapter}
              <article aria-live="polite"><h3>{principles[chapter]?.title}</h3><p>{principles[chapter]?.description}</p></article>
            {/key}
          </div>
        {:else}
          {#each principles as principle,i}
            {#if art.story === 'columns'}
              <details open={i===0}><summary><small>0{i+1}</small><h3>{principle.title}</h3><Icon name="plus"/></summary><p>{principle.description}</p></details>
            {:else}
              <article><small>0{i+1}</small><h3>{principle.title}</h3><p>{principle.description}</p></article>
            {/if}
          {/each}
        {/if}
      </div>
    </section>
    {#if !labFirst}{@render telemetry()}{/if}
    {#snippet telemetry()}
      <section class="telemetry" bind:this={instruments}>
        <div class="kicker"><i></i>{labFirst ? '01' : '02'} / {t(locale,'telemetry')}</div>
        <div class="scope" use:lazyField role="presentation" onpointermove={point}>
          {#if art.mode === 'signal'}<img src={image} alt={caption} />{/if}
          {#if inRange}
            {#key design.id}<Field {image} seed={art.seed} {form} {speed} {amount} accent={design.accent} focusX={x} focusY={y}/>{/key}
          {/if}
        </div>
        <div class="readings">
          {#each design.widgets as type}
            <Widget {type} {design} {locale} shell={art.story === 'instruments' ? 'cut' : 'ghost'} />
          {/each}
        </div>
        <div class="adjust">
          <button onclick={() => form = form % 4+1}><Icon name="refresh" size={18} />{ru?'Форма':'Shape'} 0{form}</button>
          <label>{ru?'Искажение':'Distortion'}<input type="range" min="0" max="2" step=".01" bind:value={amount}/></label>
          <label>{ru?'Скорость':'Speed'}<input type="range" min="0" max="3" step=".01" bind:value={speed}/></label>
          <button onclick={share}><Icon name="link" size={18}/>{copied?t(locale,'copied'):t(locale,'share')}</button>
        </div>
      </section>
    {/snippet}
    <footer class="base">
      <button class="logo" onclick={() => window.scrollTo(0,0)}><Brand /></button>
      <a href="#/gallery">{t(locale,'atlas')} <Icon name="grid" size={16}/></a>
      <button onclick={() => signup.showModal()}>{t(locale,'join')} <Icon name="arrow" rotate={-45}/></button>
      <button class="shuffle" onclick={shuffle}><Icon name="shuffle" size={18}/>{ru?'Новый сайт':'New site'}</button>
    </footer>
    <dialog bind:this={signup}>
      <button class="close" aria-label={t(locale,'close')} onclick={() => signup.close()}><Icon name="close"/></button>
      <div class="kicker"><i></i>{design.name}</div>
      <h2>{t(locale,'join')}</h2>
      {#if joined}
        <p>{ru?'Демо завершено. Адрес не сохранён.':'Demo complete. Your address wasn’t saved.'}</p>
      {:else}
        <p>{ru?'Демо. Письма не отправляются.':'Demo only. No email will be sent.'}</p>
        <form onsubmit={(event) => { event.preventDefault(); joined = true; }}>
          <input type="email" required placeholder={t(locale,'email')} aria-label={t(locale,'email')}/>
          <button class="explore">{t(locale,'submit')}</button>
        </form>
      {/if}
    </dialog>
  {/if}
</div>
