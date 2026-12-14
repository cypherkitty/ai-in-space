<script lang="ts">
  import Brand from './Brand.svelte';
  import Icon from './Icon.svelte';
  import Landing from './Landing.svelte';
  import { trackEvent } from './analytics';
  import type { Design } from './designs';
  import { t, type Locale } from './i18n';
  export let designs: Design[];
  export let onOpen: (design: Design) => void;
  export let onMix: () => void;
  export let locale: Locale;
  export let onLocaleChange: (locale: Locale) => void;

  const filters = ['curated','generated','all'] as const;
  let filter: typeof filters[number] = 'all';
  let count = 6;
  let width = 0;
  $: visible = designs.filter(d => filter === 'all' || !!d.generated === (filter === 'generated'));
  $: ru = locale === 'ru';
</script>

<main class="atlas">
  <header>
    <button onclick={onMix}><Brand /></button>
    <button onclick={() => onLocaleChange(ru?'en':'ru')}>{ru?'EN':'RU'}</button>
    <button class="mix" onclick={onMix}><Icon name="shuffle" size={17}/>{ru?'Новый сайт':'New site'}</button>
  </header>
  <nav>
    <h1>{t(locale,'atlas')}<span>.</span></h1>
    {#each filters as key}
      <button aria-pressed={key === filter} onclick={() => {
        filter = key;
        count = 6;
        trackEvent('gallery_filter', {filter_name:key});
      }}>{t(locale,key)}</button>
    {/each}
  </nav>
  <div class="editions">
    {#each visible.slice(0,count) as design,i (design.id)}
      <article>
        <div class="frame" bind:clientWidth={width}>
          <div inert class="miniature" style:transform={'scale(' + width / 1440 + ')'}>
            <Landing {design} {locale} preview />
          </div>
        </div>
        <button onclick={() => onOpen(design)}>
          <span>{design.index}</span>{design.name}<Icon name="arrow" rotate={-45}/>
        </button>
      </article>
    {/each}
  </div>
  {#if count < visible.length}
    <button class="more" onclick={() => count += 6}>{ru?'Ещё варианты':'More editions'} <Icon name="plus" size={16}/></button>
  {/if}
</main>

<style>
  .atlas { color: #f8f8f9; background: #090b0d; min-height: 100svh; padding: 0 5vw 8vh; font: 600 14px 'Manrope Variable',sans-serif; }
  header,nav,button { display: flex; align-items: center; gap: 12px; }
  header { height: 95px; gap: 2vw; }
  header button:first-child,h1 { margin-right: auto; }
  button { color: inherit; font: inherit; border: none; background: none; padding: 0; min-height: 44px; cursor: pointer; transition: .25s; }
  button:hover,h1 span,article span { color: #ff7447; }
  .mix, .more { border: 1px solid #fff6; padding-inline: 20px; border-radius: 50px; }
  .more { margin: 40px auto 0; }
  h1 { font-size: clamp(44px,5vw,92px); letter-spacing: -.05em; font-weight: 550; }
  nav button { padding-inline: 16px; border-radius: 30px; }
  button[aria-pressed=true] { background: #ffffff1c; }
  .editions { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 3vw; }
  article { position: relative; }
  .frame { aspect-ratio: 1.6; overflow: hidden; outline: 1px solid #fff2; }
  .miniature { width: 1440px; height: 900px; transform-origin: top left; }
  article button { font-size: 18px; width: 100%; padding-top: 12px; }
  article span { font: 12px 'IBM Plex Mono',monospace; }
  article button::after { content:''; position:absolute; inset:0; }
  article button :global(svg) { margin-left:auto; }
  @media (max-width: 800px) {
    .atlas { --brand-size: 11px; font-size: 12px; }
    .editions { grid-template-columns: minmax(0,1fr); gap: 32px; }
    header { height: 74px; gap: 15px; }
    .mix { padding-inline: 12px; }
    nav { flex-wrap: wrap; gap: 4px; margin: 12px 0 28px; }
    h1 { width: 100%; margin: 0 0 16px; }
    nav button { padding-inline: 10px; }
  }
</style>
