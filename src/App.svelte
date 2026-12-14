<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { chapterOf, chapterPath, type Chapter } from './lib/worlds/chapters';
  import Expedition from './lib/worlds/Expedition.svelte';
  import Radio from './lib/Radio.svelte';
  import { closeRadio, cue, visible } from './lib/radio';
  import { hash as stream, planFor } from './lib/worlds/plan';
  import Gallery from './lib/Gallery.svelte';
  import Landing from './lib/Landing.svelte';
  import { designAnalyticsContext, initAnalytics, trackPageView } from './lib/analytics';
  import { designs, generateDesign, randomSeedDistinctFrom, remixCopy, type Design } from './lib/designs';
  import { localizeDesign, t, type Locale } from './lib/i18n';
  import { materializedDesignForPath } from './lib/materialized-designs';
  import { materializedPageForDesignId } from './lib/materialized-pages';
  import { freshVisit, rememberLinkedVisit } from './lib/visits';
  import { artDirection } from './lib/direction';

  let gallery = false, modern = false;
  let active: Design;
  let locale: Locale = 'en';
  let settings = '';
  let chapter:Chapter = 'home';
  let linkedDesign = false;
  const localeKey = 'ai-in-space-locale';
  $: localized = active && localizeDesign(active, locale);

  function setLocale(next: Locale) {
    locale = next;
    document.documentElement.lang = next;
    try { localStorage.setItem(localeKey, next); } catch { /* Private browsing */ }
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', next);
      history.replaceState(history.state, '', url);
    }
  }

  const seed = (value?: string) => value && /^\d+$/.test(value) && Number(value) <= 0xffffffff ? Number(value) : undefined;
  const byId = (id: string) => {
    const page = materializedPageForDesignId(id);
    return page ? materializedDesignForPath(page.path) : designs.find(item => item.id === id);
  };

  function resolve(hash: string) {
    linkedDesign = false;
    modern = false;
    const [, kind, id = '', message] = hash.split('/');
    if (!hash) {
      const page = materializedDesignForPath(window.location.pathname);
      if (page) {
        linkedDesign = true;
        return page;
      }
    }
    if ((kind === 'g' || kind === 's' || kind === 'next' || kind === 'mix') && seed(id) !== undefined) {
      modern = kind !== 'g';
      const design = generateDesign(Number(id), undefined, seed(message));
      if (kind === 's') design.editionSize = 10;
      if (kind === 'next') design.editionSize = 13;
      if (modern) rememberLinkedVisit(design);
      return design;
    }
    if (kind === 'v' || kind === 'c') {
      const base = byId(id);
      linkedDesign = !!materializedPageForDesignId(id);
      if (base) return kind === 'c' ? remixCopy(base, seed(message) ?? randomSeedDistinctFrom(base.copySeed)) : base;
    }
    if (kind === 'scene') {
      const n = ['orbit', 'eclipse', 'sail', 'rings', 'horizon'].indexOf(id);
      if (n >= 0) return n === 0 ? designs[0]! : generateDesign(12001+n);
    }
    modern = true;
    return freshVisit();
  }

  function syncRoute(event?: HashChangeEvent) {
    // Traversal restores the seed held by the clean URL. A reload of that
    // same URL intentionally ignores it so the generator rolls again.
    const address = location.hash || (event && history.state?.edition) || '';
    const [hash = '', fx = ''] = address.split('?fx=');
    const next = chapterOf(hash);
    const edition = hash.slice(0,hash.length-chapterPath(next).length);
    const sameEdition = active && modern && !gallery && edition === '#' + editionHash(active);
    chapter = next;
    settings = fx;
    gallery = hash === '#/gallery';
    if (!gallery && !sameEdition) {
      active = resolve(edition);
      if (!location.hash && modern) history.replaceState({ edition: '#' + editionHash(active) }, '');
      cue(stream(active.seed ?? artDirection(active).seed, 8));
    }
    if (!sameEdition) window.scrollTo({ top: 0, behavior: 'instant' });
    if (modern && !gallery && (sameEdition || chapter!=='home')) showChapter(chapter, !!sameEdition && !!event);
    tick().then(() => trackPageView(gallery ? { page_type: 'design_gallery' }
      : { page_type: 'landing_design', ...designAnalyticsContext(active), composition: modern ? planFor(active).mode : artDirection(active).mode }));
  }

  onMount(() => {
    const linked = new URLSearchParams(window.location.search).get('lang');
    let saved = null;
    try { saved = localStorage.getItem(localeKey); } catch { /* Private browsing */ }
    locale = linked === 'ru' || (linked !== 'en' && saved === 'ru') ? 'ru' : 'en';
    document.documentElement.lang = locale;
    history.scrollRestoration = 'manual';
    initAnalytics();
    syncRoute();
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      closeRadio();
    };
  });

  function newSite() {
    if (!modern || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      roll();
      return;
    }
    document.startViewTransition(async () => {
      roll();
      await tick();
      const art = Array.from(document.querySelectorAll<HTMLImageElement>('.world > div img[fetchpriority="high"]'));
      // Keep the outgoing design on screen while the new composition loads.
      await Promise.race([
        Promise.all([document.fonts.ready, ...art.map(image => image.decode().catch(() => {}))]),
        new Promise(done => setTimeout(done, 350))
      ]);
    });
  }

  function roll() {
    // A reload after a shuffle must still roll a new design. Only explicitly
    // seeded links should freeze an edition.
    const root = materializedDesignForPath(location.pathname) ? '/' : location.pathname;
    // Give the outgoing roll a permanent address so Back can recover it.
    if (modern && active && !gallery) {
      if (!location.hash) history.replaceState(null, '', '#' + editionHash(active));
      history.pushState(null, '', root + location.search);
    } else history.replaceState(null, '', root + location.search);
    syncRoute();
  }

  function editionHash(d: Design) {
    if (linkedDesign && d.copySeed === materializedPageForDesignId(d.id)?.design.copySeed) return '/v/' + d.id;
    if (!linkedDesign && d.generated && d.seed !== undefined) {
      const version = !modern ? 'g' : d.editionSize === 10 ? 's' : d.editionSize === 13 ? 'next' : 'mix';
      return '/' + version + '/' + d.seed + '/' + (d.copySeed ?? d.seed);
    }
    return d.copySeed === undefined ? '/v/' + d.id : '/c/' + d.id + '/' + d.copySeed;
  }

  async function showChapter(page:Chapter, smooth:boolean) {
    const design = active;
    await tick();
    if (!smooth) await document.fonts.ready;
    if (active!==design || page!==chapter || gallery) return;
    const target = page==='home' ? document.querySelector<HTMLElement>('.world')
      : document.getElementById(page==='lab'?'experiment':'decision');
    target?.scrollIntoView({behavior:smooth?'auto':'instant'});
    target?.focus({preventScroll:true});
  }

  function navigate(page: Chapter) {
    const hash = '#' + editionHash(active) + chapterPath(page) + (settings ? '?fx=' + settings : '');
    if (location.hash === hash || (page==='home' && !location.hash)) showChapter(page,true);
    else location.hash = hash;
  }

  function changeCopy(fx: string) {
    for (let attempt = 0; attempt < 32; attempt++) {
      const next = remixCopy(active, randomSeedDistinctFrom(active.seed, active.copySeed));
      const copy = localizeDesign(next, locale);
      if (copy.messageId === localized.messageId || (attempt < 16 && copy.topic === localized.topic)) continue;
      location.hash = editionHash(next) + (fx ? '?fx=' + fx : '');
      break;
    }
  }

  async function share(fx: string, page:Chapter='home'): Promise<boolean> {
    const url = new URL(location.href);
    url.search = '?lang=' + locale;
    url.hash = editionHash(active) + chapterPath(page) + (fx ? '?fx=' + fx : '');
    try {
      await navigator.clipboard.writeText(url.href);
      return true;
    } catch {
      window.prompt(locale === 'ru' ? 'Скопируйте ссылку' : 'Copy this link', url.href);
      return false;
    }
  }

  function open(design: Design) {
    const stable = materializedPageForDesignId(design.id);
    if (stable) window.location.assign(stable.path + location.search);
    else location.hash = '/v/' + design.id;
  }
</script>

<svelte:head>
  <title>{gallery ? t(locale, 'atlas') : localized?.name ?? 'Mission'} — AI in Space</title>
  <meta name="theme-color" content={gallery || !active ? '#050609' : modern ? planFor(active).bg : artDirection(active).bg} />
</svelte:head>

{#if $visible}<Radio ru={locale === 'ru'}/>{/if}
{#if gallery}
  <Gallery designs={designs.map(d => localizeDesign(byId(d.id) ?? d, locale))} {locale} onLocaleChange={setLocale} onOpen={open} onMix={newSite} />
{:else if localized && modern}
  {#key localized.id + '/' + localized.editionSize}
    <Expedition design={localized} {chapter} {navigate} {settings} {locale} onLocaleChange={setLocale} onCopy={changeCopy} onMix={newSite} onShare={share} />
  {/key}
{:else if localized}
  <Landing design={localized} {settings} {locale} onLocaleChange={setLocale} onCopy={changeCopy} onMix={newSite} onShare={share} />
{/if}
