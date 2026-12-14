<script lang="ts">
  import Icon from './Icon.svelte';
  import { closeRadio, failed, play, playing, playlist, position, seek, setVolume, skip, time, toggle, track, volume } from './radio';
  export let ru: boolean;
  let expanded = false, mini = false;
  let dock: HTMLElement;

  function outside(event: Event) {
    if (!dock.contains(event.target as Node)) expanded = false;
  }

  function minimize() {
    expanded = false;
    mini = !mini;
  }

  $: if ($failed) mini = false;
  $: label = ru ? 'Список треков' : 'Playlist';
</script>

<svelte:window onpointerdown={outside} onkeydown={event=>{if (event.key==='Escape') expanded=false}}/>

<aside class="radio-dock" class:mini bind:this={dock} aria-label="Orbital Radio">
  {#if expanded}
    <div class="queue">
      <div class="station">
        <strong>ORBITAL RADIO</strong>
        <label>
          <Icon name="sound" size={17}/>
          <input aria-label={ru?'Громкость':'Volume'} type="range" min="0" max="1" step=".01"
            value={$volume} oninput={e=>setVolume(e.currentTarget.valueAsNumber)}/>
        </label>
      </div>
      {#each playlist as song,i}
        <button class="song" aria-current={song===$track?'true':undefined} onclick={()=>play(i)}>
          <img src={song.cover} alt=""/>
          <span>{song.title}<small>{song.genre} · {song.bpm} BPM</small></span>
          {#if song===$track && $playing}<Icon name="sound" size={16}/>{/if}
          <time>{time(Math.round(song.seconds))}</time>
        </button>
      {/each}
    </div>
  {/if}
  <div class="transport">
    <button class="now" aria-expanded={expanded} title={label} onclick={()=>expanded=!expanded}>
      <img src={$track.cover} alt=""/>
      <span aria-live="polite">{$track.title}<small><Icon name={expanded?'down':'list'} size={14}/> {label}</small></span>
    </button>
    <button aria-label={ru?'Предыдущий трек':'Previous track'} onclick={()=>skip(-1)}><Icon name="skip" rotate={180} size={17}/></button>
    <button class="play" aria-label={$playing?(ru?'Пауза':'Pause'):(ru?'Слушать':'Play')} onclick={toggle}>
      <svg width="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={$playing?'M2 1h4v14H2zm8 0h4v14h-4z':'M2 0l13 8L2 16Z'}/></svg>
    </button>
    <button aria-label={ru?'Следующий трек':'Next track'} onclick={()=>skip(1)}><Icon name="skip" size={17}/></button>
    <button class="fold" aria-label={mini?(ru?'Развернуть':'Restore player'):(ru?'Свернуть':'Minimize player')} onclick={minimize}>
      <Icon name={mini?'sound':'down'} size={17}/>
    </button>
    <button aria-label={ru?'Остановить и закрыть':'Stop and close'} onclick={closeRadio}><Icon name="close" size={16}/></button>
  </div>
  {#if $failed}
    <div role="alert">{ru?'Не удалось включить трек. Попробуйте ещё раз.':'Playback failed. Press play to retry.'}</div>
  {:else}
    <div class="timeline">
      <time>{time($position)}</time>
      <input type="range" min="0" max={$track.seconds} step=".1" value={$position}
        aria-label={ru?'Позиция':'Seek'} aria-valuetext={time($position)} oninput={e=>seek(e.currentTarget.valueAsNumber)}/>
      <time>{time(Math.round($track.seconds))}</time>
    </div>
  {/if}
</aside>

<style>
  .radio-dock {
    position:fixed;z-index:100;right:18px;bottom:max(18px,env(safe-area-inset-bottom));
    width:min(410px,calc(100vw - 24px));max-height:calc(100dvh - 40px);
    padding:14px 14px 6px;color-scheme:light;color:#24221e;background:#faf8ee;border-radius:18px;
    font:650 15px/1.2 'Onest Variable',sans-serif;box-shadow:0 12px 50px #19170e35,0 2px 6px #0002;
    border:1px solid #211d1724;display:flex;flex-direction:column;accent-color:#c53e1e;
  }
  button,.transport,.timeline,.station,label,small {display:flex;align-items:center}
  button {cursor:pointer;color:inherit;font:inherit;background:none;border:none;padding:0;justify-content:center;min-width:32px;min-height:40px;text-align:left}
  button:hover {color:#b43217}
  img {height:44px;width:44px;object-fit:cover;border-radius:8px}
  .transport {gap:3px}
  .now,.song {justify-content:start;gap:11px;flex:1;letter-spacing:-.02em}
  small,.station,time {font:11px/1.3 'IBM Plex Mono',monospace;letter-spacing:0}
  small {gap:6px;opacity:.78;margin-top:4px}
  .play {border-radius:50%;background:#c53e1e;color:white;width:40px}
  .play:hover {background:#a42c10}
  .timeline {gap:12px;margin-top:3px}
  input {cursor:pointer;min-width:0;flex:1;height:26px;margin:0}
  .queue {overflow:auto;overscroll-behavior:contain;border-bottom:1px solid #26221c38;margin-bottom:13px;padding-bottom:8px}
  .station {justify-content:space-between;padding:0 4px 9px;letter-spacing:.06em}
  label {gap:8px;width:39%}
  .song {width:100%;min-height:56px;padding:6px 8px;border-radius:8px}
  .song span {flex:1}
  .song img {width:37px;height:37px}
  .song[aria-current] {background:#ede8dc;color:#a42c10}
  [role="alert"] {font-size:13px;padding:8px 0}
  @media(max-width:510px){.radio-dock {right:50%;translate:50% 0;bottom:max(12px,env(safe-area-inset-bottom))}}
  @media(max-width:422px){.now img {display:none}.transport {gap:0}.radio-dock {font-size:14px;padding-inline:10px}}
  .radio-dock.mini {width:auto;border-radius:50px;padding:5px;translate:none;right:12px;bottom:max(12px,env(safe-area-inset-bottom))}
  .mini .timeline,.mini .transport button:not(.play,.fold) {display:none}
  .mini .fold {width:40px}
  .radio-dock:not(.mini) ~ :global(.world .outro) {padding-bottom:140px}
</style>
