<script lang="ts">
  import { onMount } from 'svelte';
  export let ru: boolean;
  export let preview: boolean;
  export let caption: string;
  export let serial: string;

  let player: HTMLDivElement;
  let playing = false, position = 0;
  const duration = 24;
  onMount(() => {
    if (preview) return;
    const scene = player.closest<HTMLElement>('.composition')!;
    playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0, last = 0, visible = true;
    const observer = new IntersectionObserver(([e]) => visible = !!e?.isIntersecting);
    observer.observe(scene);
    function update(now: number) {
      frame = requestAnimationFrame(update);
      if (playing && visible) position = (position + Math.min(60,now-last)/1000) % duration;
      last = now;
    }
    frame = requestAnimationFrame(update);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  });
  $: if (player) player.closest<HTMLElement>('.composition')!.style.setProperty('--zoom', String(1.02 + .07*(1-Math.cos(position * Math.PI / 12))));
</script>

<div class="reel-player" bind:this={player}>
  <button aria-label={playing ? (ru?'Пауза':'Pause') : (ru?'Пуск':'Play')} onclick={() => playing = !playing}>
    <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
      <path d={playing?'M1 0h4v16H1ZM9 0h4v16H9Z':'M1 0L14 8L1 16Z'}/>
    </svg>
  </button>
  <span>00:{String(Math.floor(position)).padStart(2,'0')} / 00:24</span>
  <input aria-label={ru?'Время':'Playhead'} type="range" min="0" max={duration} step=".01" bind:value={position} />
  <span>{caption} &nbsp; / &nbsp; {serial.slice(-4)}</span>
</div>

<style>
  .reel-player { grid-area: player; display: flex; align-items: center; gap: 18px; font: 11px var(--font-mono); letter-spacing: .08em; text-transform: uppercase; }
  .reel-player button { width: 40px; height: 40px; background: #fff2; border-radius: 50%; border: 1px solid #fff7; }
  input { flex: 1; min-width: 0; width: 100%; accent-color: var(--spot); cursor: ew-resize; height: 4px; }
  @media(max-width: 760px) { span:last-child { display: none; } }
</style>
