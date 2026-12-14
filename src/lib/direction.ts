import type { Design, HeroComposition, Layout } from './designs';
import { scenes } from './expedition';

// The family sets the default choreography. Secondary compositions share
// compatible grids, but borrow the original family's instruments and colors.
const native = {
  origin: 'cinema', split: 'pass', editorial: 'journal', poster: 'poster',
  manifesto: 'kinetic', radar: 'porthole', diagonal: 'blade', monolith: 'portal',
  terminal: 'desktop', atlas: 'gazette', horizon: 'panorama', aperture: 'lens',
  zenith: 'theater', broadcast: 'reel', ledger: 'gazette', triptych: 'strips',
  timeline: 'pass', specimen: 'print', constellation: 'portal',
  command: 'console', signalstack: 'signal'
} as const satisfies Record<Layout,string>;
export type LayoutMode = typeof native[Layout];

const variants: Record<Exclude<HeroComposition,'native'>, LayoutMode> = {
  cinema: 'cinema', masthead: 'kinetic', viewport: 'console', island: 'porthole',
  magazine: 'journal', index: 'desktop', 'horizon-strip': 'reel'
};

export function modeFor(d: Design): LayoutMode {
  if (!d.composition || d.composition === 'native') return native[d.layout];
  if (d.composition === 'viewport') {
    if (d.layout === 'origin') return 'reel';
    if (d.layout === 'poster') return 'kinetic';
    if (d.layout === 'radar') return 'lens';
    if (d.layout === 'aperture') return 'portal';
    if (d.layout === 'signalstack') return 'blade';
  }
  if (d.composition === 'magazine' && d.layout === 'specimen') return 'print';
  if (d.layout === 'constellation') return 'signal';
  if (d.layout === 'broadcast') return 'gazette';
  if (d.layout === 'horizon') return 'lens';
  if (d.layout === 'monolith' && d.composition === 'cinema') return 'theater';
  return variants[d.composition];
}

// Keep the silhouette changing even across distinct modes that share a grid.
export const silhouette = {
  cinema: 'bleed', theater: 'bleed', reel: 'bleed', signal: 'bleed',
  journal: 'split', strips: 'split', print: 'split', porthole: 'split', blade: 'split', poster: 'split',
  desktop: 'workspace', console: 'workspace', kinetic: 'type', gazette: 'type',
  panorama: 'wide', lens: 'wide', portal: 'object', pass: 'object'
} as const satisfies Record<LayoutMode,string>;

// Subject positions in expedition order. The image and shader must use the
// same crop in a wide strip, tall aperture or full-screen comparison.
const subjects = [
  [64,39],[83,69],[62,49],[73,44],[67,46],
  [38,44],[60,45],[40,52],[46,46],[50,43],
  [39,29],[49,36],[29,34],[54,49],[49,25],
  [52,32],[54,42],[35,48],[50,42],[66,45],
  [49,52],[39,42],[44,43],[19,35],[45,46],
  [36,43],[62,52],[55,37],[31,53],[49,47],
  [54,47],[44,40],[56,57],[44,45],[45,37],
  [45,49],[38,59],[27,45],[61,53],[41,54],
  [60,42],[24,23],[50,42],[60,35],[34,46],
  [48,49],[48,39],[46,36],[46,49],[79,67]
] as const;

// Background, ink, spot color, button text.
const paper = [
  ['#f3eee2','#22251d','#ad4021','#fffaf1'],
  ['#e5eef0','#102c38','#1556c0','#ffffff'],
  ['#f5e6d8','#351e24','#a12835','#ffffff'],
  ['#e7ecdb','#1a2f22','#246444','#ffffff'],
  ['#eee9f4','#302140','#6832b5','#ffffff']
] as const;
const pigments = [
  ['#213dc4','#fff7e9','#ffdf5b','#161921'],
  ['#a8311a','#fff3d7','#ffe5a6','#321609'],
  ['#164b42','#f7f5d9','#ccf87f','#0d3525'],
  ['#4c3087','#fff4ec','#ffd2b3','#28223d'],
  ['#f0b734','#232013','#231f14','#fff3cb']
] as const;

const stock = [
  ['#ecd4fe','#29122f','#17181c','#fff'],
  ['#dcec87','#1b2410','#17181c','#fff'],
  ['#ffc568','#321808','#17181c','#fff'],
  ['#c0d5ff','#141d33','#17181c','#fff']
] as const;

export const focusFor = (d: Design) => subjects[scenes.indexOf(d.scene)] ?? [73,40] as const;

export function artDirection(d: Design) {
  const seed = d.seed ?? (Number(d.index) + 1) * 271;
  const mode = modeFor(d);
  const [focus, horizon] = focusFor(d);
  const full = ['cinema','theater','desktop','reel'].includes(mode);
  const reverse = mode === 'journal' || (mode === 'cinema' ? focus < 45 :
    ['strips','porthole','blade','poster','print'].includes(mode) && seed % 3 === 0);
  const dark = [d.bg, '#fffdf8', d.accent, '#07090c'] as const;
  const swatch = Math.floor(seed / 13) % paper.length;
  const [bg, ink, accent, button] = mode === 'gazette' ? ['#f7f3e8','#20211d','#a32d16','#fffaf1'] as const
    : mode === 'desktop' ? ['#e7e5dc','#111318',['#3538ad','#165452','#833354'][seed % 3]!, '#fff'] as const
    : mode === 'kinetic' ? stock[seed % stock.length]!
    : mode === 'poster' ? pigments[swatch]!
    : ['journal','print','portal','pass','lens'].includes(mode) || (['panorama','porthole','strips'].includes(mode) && seed % 4 !== 1)
    ? paper[swatch]! : dark;
  const type = ['journal','print','gazette','portal'].includes(mode) || (mode === 'theater' && seed % 2) ? 'serif'
    : ['poster','kinetic','reel'].includes(mode) || (mode === 'blade' && seed % 2 === 0) ? 'tall'
    : ['console','pass'].includes(mode) || (mode === 'signal' && seed % 2) ? 'wide'
    : d.treatment === 'editorial' ? 'italic' : 'sans';
  const story = ['journal','gazette','print','pass'].includes(mode) ? 'columns'
    : ['desktop','console','signal','blade','lens'].includes(mode) ? 'instruments'
    : ['portal','theater','reel','cinema'].includes(mode) ? 'chapters' : 'sequence';
  return { mode, type, full, reverse, story, seed, focus, horizon, bg, ink, accent, button };
}
