import { derived, get, writable } from 'svelte/store';
import { previewSceneFor, scenes } from './expedition';
import velocity from './tracks/escape-velocity.json';
import daylight from './tracks/daylight-relay.json';
import reset from './tracks/soft-reset.json';
import doppler from './tracks/doppler-kiss.json';
import dawn from './tracks/faster-than-dawn.json';

const files = import.meta.glob<string>('./tracks/*.mp3', { eager: true, import: 'default' });
const covers = [0, 17, 9, 3, 26];
export const playlist = [velocity, daylight, reset, doppler, dawn].map((track, i) => ({
  ...track,
  cover: previewSceneFor(scenes[covers[i]!]!),
  url: files[`./tracks/${track.file}.mp3`]!
}));

// The player belongs to the visit. Only an untouched player follows the edition seed.
const index = writable(0);
export const track = derived(index, n => playlist[n]!);
export const playing = writable(false);
export const visible = writable(false);
export const failed = writable(false);
export const position = writable(0);
export const volume = writable(.55);
let audio: HTMLAudioElement | undefined;
let request = 0;

export function cue(seed: number) {
  if (!audio) index.set(seed % playlist.length);
}

function createPlayer() {
  const el = new Audio();
  el.volume = get(volume);
  el.ontimeupdate = () => position.set(el.currentTime);
  el.onplay = () => playing.set(true);
  el.onpause = () => playing.set(false);
  el.onended = () => skip(1);
  el.onerror = () => {
    playing.set(false);
    failed.set(true);
  };
  if ('mediaSession' in navigator) {
    navigator.mediaSession.setActionHandler('nexttrack', () => skip(1));
    navigator.mediaSession.setActionHandler('previoustrack', () => skip(-1));
  }
  return el;
}

export async function play(n = get(index)) {
  const id = ++request;
  const el = audio ??= createPlayer();
  const song = playlist[n]!;
  if (!el.src || el.error || n !== get(index)) {
    index.set(n);
    position.set(0);
    el.src = song.url;
    if ('mediaSession' in navigator && typeof MediaMetadata !== 'undefined') {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: song.title, artist: 'AI in Space', album: 'Orbital Radio',
        artwork: [{ src: song.cover, type: 'image/webp' }]
      });
    }
  }
  visible.set(true);
  failed.set(false);
  try {
    await el.play();
  } catch {
    if (id === request) {
      playing.set(false);
      failed.set(true);
    }
  }
}

export function skip(delta: number) {
  void play((get(index) + delta + playlist.length) % playlist.length);
}

export function toggle() {
  if (!audio || audio.paused) void play();
  else {
    request++;
    audio.pause();
  }
}

export function seek(seconds: number) {
  if (!audio) return;
  audio.currentTime = seconds;
  position.set(seconds);
}

export function setVolume(value: number) {
  volume.set(value);
  if (audio) audio.volume = value;
}

export function closeRadio() {
  request++;
  if (audio) {
    audio.ontimeupdate = audio.onplay = audio.onpause = audio.onended = audio.onerror = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    audio = undefined;
    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.setActionHandler('nexttrack', null);
      navigator.mediaSession.setActionHandler('previoustrack', null);
    }
  }
  playing.set(false);
  visible.set(false);
  position.set(0);
  failed.set(false);
}

export function time(value: number) {
  return Math.floor(value/60) + ':' + String(Math.floor(value%60)).padStart(2,'0');
}

// The visualizer samples the media clock between the slower timeupdate events.
export const playhead = () => audio?.currentTime ?? 0;
