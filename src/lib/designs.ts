import astronaut from './assets/orbital-pilot.jpg';
import { scenes } from './expedition';
export { previewSceneFor } from './expedition';
import { copyPacks, message, type CopyPack } from './slogans';
import { applyExposure, exposureForSeed, type ExposureBand } from './exposure';

export type Layout =
  | 'origin'
  | 'split'
  | 'editorial'
  | 'poster'
  | 'manifesto'
  | 'radar'
  | 'diagonal'
  | 'monolith'
  | 'terminal'
  | 'atlas'
  | 'horizon'
  | 'aperture'
  | 'zenith'
  | 'broadcast'
  | 'ledger'
  | 'triptych'
  | 'timeline'
  | 'specimen'
  | 'constellation'
  | 'command'
  | 'signalstack';

export type WidgetName =
  | 'stats'
  | 'signal'
  | 'coordinates'
  | 'progress'
  | 'quote'
  | 'mission'
  | 'spectrum'
  | 'delay'
  | 'anomaly'
  | 'orbit'
  | 'solar'
  | 'memory'
  | 'thermal'
  | 'archive';
export type TitleTreatment = 'native' | 'outline' | 'editorial' | 'mono';
export type Texture = 'grid' | 'scan' | 'grain' | 'clean';
export type SceneAlign = 'left' | 'center' | 'right';
export type HeroComposition = 'native' | 'cinema' | 'masthead' | 'viewport' | 'island' | 'magazine' | 'index' | 'horizon-strip';
export type HeaderMode = 'bar' | 'immersive' | 'split' | 'floating';

export interface Design extends CopyPack {
  id: string;
  index: string;
  name: string;
  note: string;
  layout: Layout;
  visual?: 'orbit' | 'neural';
  scene: string;
  accent: string;
  accent2: string;
  bg: string;
  text: string;
  muted: string;
  panel: string;
  widgets: WidgetName[];
  stats: [string, string, string][];
  generated?: boolean;
  editionSize?: 10 | 13;
  seed?: number;
  copySeed?: number;
  treatment?: TitleTreatment;
  texture?: Texture;
  sceneAlign?: SceneAlign;
  composition?: HeroComposition;
  headerMode?: HeaderMode;
  exposure?: number;
  exposureBand?: ExposureBand;
}

const coreStats: [string, string, string][] = [
  ['24', 'survey', 'passes'],
  ['87 TB', 'archive', 'capacity'],
  ['3.2M', 'frames', 'indexed']
];

export const curatedDesigns: Design[] = [
  {
    id: 'orbital-zero', index: '00', name: 'Orbital Zero', note: 'Reference study', layout: 'origin', scene: astronaut,
    visual: 'orbit',
    accent: '#ff723c', accent2: '#ffffff', bg: '#02060b', text: '#f2f7fb', muted: '#8b98a5', panel: 'rgba(3, 10, 17, .55)',
    ...message('reply'), widgets: ['stats', 'orbit'], stats: coreStats
  },
  {
    id: 'solar-archive', index: '01', name: 'Solar Archive', note: 'Copper eclipse', layout: 'split', scene: scenes[17]!,
    visual: 'orbit',
    accent: '#ff8a45', accent2: '#ffe6c9', bg: '#100806', text: '#fff6ed', muted: '#b58f78', panel: 'rgba(22, 8, 2, .62)',
    ...message('corona'), widgets: ['spectrum', 'delay'], stats: [['04', 'active', 'relays'], ['8.3m', 'light-min', 'latency'], ['99.7', 'signal', 'integrity']]
  },
  {
    id: 'lunar-signal', index: '02', name: 'Lunar Signal', note: 'Quiet intelligence', layout: 'editorial', scene: scenes[41]!,
    visual: 'orbit',
    accent: '#8df9e2', accent2: '#e0e9e5', bg: '#303735', text: '#f0f3f1', muted: '#b4beb9', panel: 'rgba(18, 25, 23, .78)', exposure: .16, exposureBand: 'graphite',
    ...message('gpsless'), widgets: ['archive', 'anomaly'], stats: [['12k', 'ice spectra', 'indexed'], ['0.04', 'false signal', 'ratio'], ['06', 'outer moon', 'models']]
  },
  {
    id: 'astral-index', index: '03', name: 'Astral Index', note: 'Data as landscape', layout: 'ledger', scene: scenes[32]!,
    visual: 'neural',
    accent: '#b7ff5a', accent2: '#f2ffe2', bg: '#050805', text: '#efffe1', muted: '#86937c', panel: 'rgba(7, 13, 5, .78)',
    ...message('array'), widgets: ['coordinates', 'memory', 'spectrum'], stats: [['31.4', 'petapixels', 'charted'], ['062', 'candidate', 'worlds'], ['LIVE', 'deep field', 'relay']]
  },
  {
    id: 'deep-field', index: '04', name: 'Deep Field', note: 'Type-first minimalism', layout: 'manifesto', scene: scenes[4]!,
    visual: 'neural',
    accent: '#b8a7ff', accent2: '#ffffff', bg: '#07060c', text: '#faf8ff', muted: '#9a95aa', panel: 'rgba(12, 9, 19, .62)',
    ...message('lens'), widgets: ['quote', 'anomaly'], stats: [['14k', 'galaxies', 'mapped'], ['12', 'lensing', 'arcs'], ['03', 'mass', 'models']]
  },
  {
    id: 'genesis-line', index: '05', name: 'Genesis Line', note: 'Mission poster', layout: 'poster', scene: scenes[27]!,
    visual: 'orbit',
    accent: '#ff4f36', accent2: '#ffdfb1', bg: '#0b0604', text: '#fff0dc', muted: '#b7957e', panel: 'rgba(17, 6, 3, .58)',
    ...message('twin'), widgets: ['mission', 'orbit'], stats: [['2031', 'launch', 'window'], ['18', 'model', 'payloads'], ['227d', 'cruise', 'phase']]
  },
  {
    id: 'cartographer', index: '06', name: 'Cartographer', note: 'Scientific survey', layout: 'radar', scene: scenes[16]!,
    visual: 'orbit',
    accent: '#49c8ff', accent2: '#e2f7ff', bg: '#02080d', text: '#e9f8ff', muted: '#7293a3', panel: 'rgba(1, 12, 18, .68)',
    ...message('trigger'), widgets: ['anomaly', 'progress', 'coordinates'], stats: [['68%', 'survey', 'complete'], ['9.1 AU', 'network', 'reach'], ['004', 'silent', 'nodes']]
  },
  {
    id: 'night-relay', index: '07', name: 'Night Relay', note: 'Broadcast system', layout: 'diagonal', scene: scenes[37]!,
    visual: 'orbit',
    accent: '#ffd24a', accent2: '#fff4c7', bg: '#090804', text: '#fffce8', muted: '#aaa27d', panel: 'rgba(15, 13, 4, .68)',
    ...message('mail'), widgets: ['delay', 'signal'], stats: [['7.4kb', 'uplink', 'rate'], ['14:22', 'next', 'window'], ['AOS', 'carrier', 'state']]
  },
  {
    id: 'helix-dawn', index: '08', name: 'Helix Dawn', note: 'New-world biology', layout: 'monolith', scene: scenes[13]!,
    visual: 'neural',
    accent: '#e6ff65', accent2: '#ffffff', bg: '#050703', text: '#f9ffe5', muted: '#919a75', panel: 'rgba(9, 12, 3, .57)',
    ...message('plants'), widgets: ['anomaly', 'thermal'], stats: [['0.7', 'confidence', 'threshold'], ['41', 'bio-signature', 'classes'], ['08', 'worlds', 'queued']]
  },
  {
    id: 'pale-machine', index: '09', name: 'Pale Machine', note: 'Lunar modernism', layout: 'atlas', scene: scenes[19]!,
    visual: 'orbit',
    accent: '#91dace', accent2: '#e3e7e5', bg: '#3a3d3b', text: '#f2f3f2', muted: '#b9c0bc', panel: 'rgba(24, 28, 26, .8)', exposure: .2, exposureBand: 'graphite',
    ...message('ice'), widgets: ['memory', 'archive'], stats: [['03', 'research', 'programs'], ['128', 'edge model', 'cores'], ['1.0', 'shared', 'protocol']]
  },
  {
    id: 'event-horizon', index: '10', name: 'Event Horizon', note: 'Machine terminal', layout: 'terminal', scene: scenes[45]!,
    visual: 'neural',
    accent: '#00ff88', accent2: '#d4ffe9', bg: '#010603', text: '#dcffeb', muted: '#628b73', panel: 'rgba(0, 12, 5, .8)',
    ...message('compile'), widgets: ['coordinates', 'memory', 'anomaly'], stats: [['READY', 'inference', 'fabric'], ['31ms', 'local', 'response'], ['32k', 'context', 'window']]
  },
  {
    id: 'ring-observer', index: '11', name: 'Ring Observer', note: 'Planetary horizon', layout: 'horizon', scene: scenes[3]!,
    visual: 'orbit',
    accent: '#f0c979', accent2: '#fff8e8', bg: '#080705', text: '#fff9ed', muted: '#aa9a7f', panel: 'rgba(14, 11, 5, .62)',
    ...message('moons'), widgets: ['orbit', 'stats'], stats: [['142k', 'particles', 'tracked'], ['29.4y', 'orbital', 'period'], ['07', 'shepherd', 'moons']]
  },
  {
    id: 'gravity-well', index: '12', name: 'Gravity Well', note: 'Lensing aperture', layout: 'aperture', scene: scenes[36]!,
    visual: 'neural',
    accent: '#8ce8ff', accent2: '#ffd6aa', bg: '#020507', text: '#f4fbff', muted: '#7f959f', panel: 'rgba(2, 8, 11, .7)',
    ...message('curve'), widgets: ['spectrum', 'anomaly'], stats: [['6.4B', 'solar mass', 'estimate'], ['0.02″', 'arc', 'variance'], ['91%', 'model', 'agreement']]
  },
  {
    id: 'pelagic-night', index: '13', name: 'Pelagic Night', note: 'Exoplanet field study', layout: 'zenith', scene: scenes[31]!,
    visual: 'neural',
    accent: '#4ff3e5', accent2: '#dcfffb', bg: '#021016', text: '#edfffd', muted: '#78a4aa', panel: 'rgba(1, 16, 22, .6)',
    ...message('ocean'), widgets: ['thermal', 'spectrum'], stats: [['2.8km', 'ocean', 'depth'], ['0.7g', 'surface', 'gravity'], ['14', 'chemistry', 'passes']]
  },
  {
    id: 'solar-thread', index: '14', name: 'Solar Thread', note: 'Light-driven mission', layout: 'broadcast', scene: scenes[2]!,
    visual: 'orbit',
    accent: '#fff08c', accent2: '#ffffff', bg: '#040506', text: '#fffdf1', muted: '#a5a49c', panel: 'rgba(5, 6, 7, .6)',
    ...message('sail'), widgets: ['solar', 'orbit'], stats: [['0.81g', 'sail', 'mass'], ['84m', 'span', 'deployed'], ['1.6mm/s²', 'solar', 'push']]
  },
  {
    id: 'far-observatory', index: '15', name: 'Far Observatory', note: 'Lunar research ledger', layout: 'ledger', scene: scenes[12]!,
    visual: 'orbit',
    accent: '#ff6d5c', accent2: '#fff5ec', bg: '#070707', text: '#fff8f2', muted: '#9a918c', panel: 'rgba(11, 9, 8, .72)',
    ...message('aurora'), widgets: ['archive', 'delay'], stats: [['0.3K', 'receiver', 'noise'], ['128', 'array', 'elements'], ['18d', 'night', 'cycle']]
  },
  {
    id: 'three-body', index: '16', name: 'Three Body', note: 'Triptych observatory', layout: 'triptych', scene: scenes[33]!,
    visual: 'neural',
    accent: '#ffcf70', accent2: '#fff6dc', bg: '#090806', text: '#fff9ea', muted: '#a99d82', panel: 'rgba(15, 12, 7, .82)',
    ...message('entangle'), widgets: ['spectrum', 'coordinates', 'anomaly'], stats: [['03', 'independent', 'views'], ['0.91', 'agreement', 'index'], ['LIVE', 'cross-check', 'state']]
  },
  {
    id: 'light-year-route', index: '17', name: 'Light-Year Route', note: 'Mission chronology', layout: 'timeline', scene: scenes[29]!,
    visual: 'orbit',
    accent: '#ff6a3d', accent2: '#ffe8dc', bg: '#0d0806', text: '#fff7f2', muted: '#b18f82', panel: 'rgba(18, 9, 6, .76)',
    ...message('cruise'), widgets: ['mission', 'delay'], stats: [['T+00', 'departure', 'phase'], ['227d', 'cruise', 'window'], ['04', 'decision', 'gates']]
  },
  {
    id: 'specimen-forty-six', index: '18', name: 'Specimen Forty-Six', note: 'Scientific dossier', layout: 'specimen', scene: scenes[15]!,
    visual: 'orbit',
    accent: '#9ad5c7', accent2: '#e0e6e2', bg: '#323834', text: '#f0f2f1', muted: '#b1bbb5', panel: 'rgba(23, 28, 25, .82)', exposure: .18, exposureBand: 'graphite',
    ...message('biosphere'), widgets: ['archive', 'anomaly'], stats: [['046', 'candidate', 'object'], ['7σ', 'signal', 'strength'], ['12', 'review', 'passes']]
  },
  {
    id: 'constellation-engine', index: '19', name: 'Constellation Engine', note: 'Networked field map', layout: 'constellation', scene: scenes[44]!,
    visual: 'neural',
    accent: '#bc9cff', accent2: '#f4edff', bg: '#07050d', text: '#fbf8ff', muted: '#9f94b4', panel: 'rgba(12, 8, 21, .66)',
    ...message('swarm'), widgets: ['memory', 'orbit'], stats: [['81', 'active', 'nodes'], ['1.8B', 'linked', 'events'], ['SYNC', 'context', 'state']]
  },
  {
    id: 'periapsis-control', index: '20', name: 'Periapsis Control', note: 'Mission command deck', layout: 'command', scene: scenes[23]!,
    visual: 'orbit',
    accent: '#71e7ff', accent2: '#e6fbff', bg: '#03090c', text: '#effcff', muted: '#7898a1', panel: 'rgba(3, 15, 20, .82)',
    ...message('local'), widgets: ['progress', 'signal', 'thermal'], stats: [['31ms', 'edge', 'response'], ['08', 'bounded', 'agents'], ['NOM', 'mission', 'state']]
  },
  {
    id: 'carrier-bloom', index: '21', name: 'Carrier Bloom', note: 'Layered signal study', layout: 'signalstack', scene: scenes[22]!,
    visual: 'neural',
    accent: '#ff4fa3', accent2: '#ffe5f2', bg: '#0c0409', text: '#fff5fa', muted: '#b5889e', panel: 'rgba(20, 5, 13, .72)',
    ...message('pipeline'), widgets: ['signal', 'spectrum', 'delay'], stats: [['91.4', 'carrier', 'band'], ['06', 'signal', 'layers'], ['AOS', 'receiver', 'state']]
  }
];

const pick = <T>(items: T[], except?: T): T => {
  const options = except === undefined ? items : items.filter((item) => item !== except);
  return options[Math.floor(Math.random() * options.length)]!;
};

type FamilyRule = {
  visuals: ('orbit' | 'neural')[];
  treatments: TitleTreatment[];
  textures: Texture[];
  alignments: SceneAlign[];
  widgets: WidgetName[];
};

const familyRules: Record<Layout, FamilyRule> = {
  origin: { visuals: ['orbit'], treatments: ['native', 'outline'], textures: ['grid', 'grain'], alignments: ['center', 'right'], widgets: ['stats', 'orbit', 'coordinates', 'solar'] },
  split: { visuals: ['orbit'], treatments: ['native', 'outline'], textures: ['grain', 'clean'], alignments: ['center', 'right'], widgets: ['signal', 'spectrum', 'delay', 'mission'] },
  editorial: { visuals: ['orbit', 'neural'], treatments: ['native', 'editorial'], textures: ['grain', 'clean'], alignments: ['center', 'right'], widgets: ['quote', 'archive', 'anomaly', 'thermal'] },
  poster: { visuals: ['orbit'], treatments: ['outline', 'native'], textures: ['grain', 'clean'], alignments: ['center', 'right'], widgets: ['mission', 'orbit', 'delay', 'signal'] },
  manifesto: { visuals: ['neural', 'orbit'], treatments: ['native', 'editorial'], textures: ['grain', 'clean'], alignments: ['center', 'right'], widgets: ['quote', 'anomaly', 'archive', 'memory'] },
  radar: { visuals: ['orbit', 'neural'], treatments: ['native', 'mono'], textures: ['grid', 'scan'], alignments: ['center', 'right'], widgets: ['anomaly', 'progress', 'coordinates', 'spectrum'] },
  diagonal: { visuals: ['orbit'], treatments: ['mono', 'outline'], textures: ['scan', 'grain'], alignments: ['center', 'right'], widgets: ['signal', 'delay', 'solar', 'coordinates'] },
  monolith: { visuals: ['neural', 'orbit'], treatments: ['native', 'editorial'], textures: ['grain', 'clean'], alignments: ['center', 'right'], widgets: ['anomaly', 'thermal', 'quote', 'mission'] },
  terminal: { visuals: ['neural'], treatments: ['mono'], textures: ['scan', 'grid'], alignments: ['center', 'right'], widgets: ['memory', 'archive', 'anomaly', 'coordinates'] },
  atlas: { visuals: ['orbit', 'neural'], treatments: ['editorial', 'native'], textures: ['clean', 'grid'], alignments: ['center', 'right'], widgets: ['stats', 'archive', 'memory', 'coordinates'] },
  horizon: { visuals: ['orbit'], treatments: ['native', 'editorial'], textures: ['grain', 'clean'], alignments: ['center', 'right'], widgets: ['orbit', 'solar', 'stats', 'delay'] },
  aperture: { visuals: ['neural', 'orbit'], treatments: ['native', 'mono'], textures: ['clean', 'grid'], alignments: ['center', 'right'], widgets: ['spectrum', 'anomaly', 'progress', 'thermal'] },
  zenith: { visuals: ['neural', 'orbit'], treatments: ['native', 'editorial'], textures: ['grain', 'clean'], alignments: ['center', 'right'], widgets: ['thermal', 'spectrum', 'quote', 'anomaly'] },
  broadcast: { visuals: ['orbit'], treatments: ['outline', 'mono', 'native'], textures: ['scan', 'grain'], alignments: ['center', 'right'], widgets: ['solar', 'delay', 'signal', 'progress'] },
  ledger: { visuals: ['orbit', 'neural'], treatments: ['mono', 'native'], textures: ['grid', 'clean'], alignments: ['center', 'right'], widgets: ['archive', 'memory', 'coordinates', 'stats'] },
  triptych: { visuals: ['neural', 'orbit'], treatments: ['native', 'mono'], textures: ['clean', 'grain'], alignments: ['center', 'right'], widgets: ['spectrum', 'coordinates', 'anomaly', 'thermal'] },
  timeline: { visuals: ['orbit'], treatments: ['native', 'outline'], textures: ['grain', 'scan'], alignments: ['center', 'right'], widgets: ['mission', 'delay', 'progress', 'solar'] },
  specimen: { visuals: ['orbit', 'neural'], treatments: ['editorial', 'native'], textures: ['clean', 'grid'], alignments: ['left', 'center'], widgets: ['archive', 'anomaly', 'quote', 'memory'] },
  constellation: { visuals: ['neural'], treatments: ['native', 'editorial'], textures: ['grid', 'grain'], alignments: ['center'], widgets: ['memory', 'orbit', 'coordinates', 'anomaly'] },
  command: { visuals: ['orbit', 'neural'], treatments: ['mono', 'native'], textures: ['grid', 'scan'], alignments: ['center', 'right'], widgets: ['progress', 'signal', 'thermal', 'memory'] },
  signalstack: { visuals: ['neural', 'orbit'], treatments: ['outline', 'mono'], textures: ['scan', 'grain'], alignments: ['center', 'right'], widgets: ['signal', 'spectrum', 'delay', 'coordinates'] }
};

// Composition is a layout grammar, not another unrestricted random layer. Each
// base family gets only the structures that preserve its hierarchy and identity.
const compositionRules: Record<Layout, readonly HeroComposition[]> = {
  origin: ['native', 'viewport'],
  split: ['native', 'magazine'],
  editorial: ['native', 'island', 'cinema'],
  poster: ['native', 'viewport'],
  manifesto: ['native', 'cinema'],
  radar: ['native', 'viewport'],
  diagonal: ['native', 'viewport'],
  monolith: ['native', 'island', 'cinema'],
  terminal: ['native'],
  atlas: ['native', 'viewport'],
  horizon: ['native', 'cinema'],
  aperture: ['native', 'viewport'],
  zenith: ['native', 'cinema'],
  broadcast: ['native', 'magazine'],
  ledger: ['native', 'index'],
  triptych: ['native', 'masthead'],
  timeline: ['native', 'horizon-strip'],
  specimen: ['native', 'magazine'],
  constellation: ['native', 'magazine'],
  command: ['native', 'masthead'],
  signalstack: ['native', 'viewport']
};

const generatedPrefixes = ['Aster', 'Silent', 'Far', 'Helio', 'Signal', 'Nova', 'Liminal', 'Outer', 'Vector', 'Echo'];
const generatedSuffixes = ['Memory', 'Relay', 'Atlas', 'Engine', 'Survey', 'Protocol', 'Horizon', 'Field', 'Archive', 'Dawn'];
export const sceneCount = scenes.length;

const seededRandom = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
};

const seededPick = <T>(random: () => number, values: readonly T[]): T => values[Math.floor(random() * values.length)]!;

const pickWidgets = (random: () => number, pool: WidgetName[]): WidgetName[] => {
  if (pool.includes('stats') && random() < 0.28) return ['stats'];
  const compact = pool.filter((widget) => widget !== 'stats');
  for (let i = compact.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [compact[i], compact[j]] = [compact[j]!, compact[i]!];
  }
  return compact.slice(0, random() > 0.72 ? 3 : 2);
};

export function randomSeed(): number {
  if (globalThis.crypto) return globalThis.crypto.getRandomValues(new Uint32Array(1))[0]!;
  return Math.floor(Math.random() * 0xffffffff);
}

export function randomSeedDistinctFrom(...excluded: (number | undefined)[]): number {
  const blocked = new Set(excluded.filter((value): value is number => Number.isFinite(value)));
  let candidate = randomSeed();
  for (let attempt = 0; attempt < 8 && blocked.has(candidate); attempt += 1) candidate = randomSeed();
  while (blocked.has(candidate)) candidate = (candidate + 0x9e3779b9) >>> 0;
  return candidate;
}

// Concrete subjects are tied to expedition IDs. Editing a headline or
// switching languages must never change its eligibility for a scene.
const subjects: Record<string, number[]> = {
  ice: [4,13,20,40,42], ocean: [7,8,19,20,32,38,47], plume: [4,13,20,40,42],
  vent: [7,8,19,20,32], tide: [4,7,13,20,40], salt: [11,15,37,40],
  plants: [14,16,21,23,31,35,39,49], biosphere: [2,8,12,14,16,21,23,31,32,34,39,49],
  green: [14,16,21,23,31,34,35,39,49], dew: [7,19,26,36,38,47,49], lake: [7,19,20,37,40],
  moons: [4,38], comet: [27], sail: [3],
  swarm: [11,22,30,45], team: [9,11,22,30,45], fold: [3,22,39,45],
  array: [33,38,50], mirror: [28,33,38,50], beam: [24,33,38,50], quiet: [4,13,33,38],
  rover: [6,9,15,29], dust: [6,9,15,29], cave: [20,25,29], feet: [1,6,15,20,29,42],
  sample: [6,9,20,25,29,42], wing: [11,12,22,26,30,31,36,45], gpsless: [6,9,20,25,29,36,42],
  aurora: [1,4,13,42], flare: [18,28,34,46,50], weather: [18,34,46,50],
  corona: [2,18,34,46,50], probe: [3,18,34,50], sunquake: [18,34,46,50],
  curve: [5,33,46,50], lens: [5,33,46,50], shadow: [5,46,50],
  crew: [10,14,16,21,24,35,41,48], habitat: [10,14,16,21,24,35,41,48],
  shift: [6,9,15,25,29], asteroid: [6,9,15,25,29,42]
};

const selectCopy = (copySeed: number, layout: Layout, scene: string): CopyPack => {
  const random = seededRandom(copySeed ^ 0x9e3779b9);
  const compact = layout === 'origin' || layout === 'aperture' || layout === 'ledger' || layout === 'triptych' || layout === 'command';
  const medium = layout === 'split' || layout === 'diagonal' || layout === 'broadcast' || layout === 'timeline' || layout === 'specimen' || layout === 'signalstack';
  const maxLength = compact ? 28 : medium ? 34 : 46;
  const maxLineLength = compact ? 14 : medium ? 18 : 24;
  const sceneId = scenes.indexOf(scene) + 1;
  const preferred: CopyPack[] = [];
  const compatible = copyPacks.filter((copy) =>
    `${copy.title} ${copy.titleLine2}`.length <= maxLength
    && copy.title.length <= maxLineLength
    && copy.titleLine2.length <= maxLineLength
  );
  const general = compatible.filter(pack => {
    const ids = subjects[pack.messageId];
    if (ids?.includes(sceneId)) preferred.push(pack);
    return !ids;
  });
  return seededPick(random, preferred.length && random() < .32 ? preferred : general);
};

const headerModesFor = (layout: Layout): readonly HeaderMode[] => {
  if (layout === 'manifesto' || layout === 'monolith' || layout === 'zenith' || layout === 'constellation' || layout === 'horizon') {
    return ['immersive', 'immersive', 'split', 'floating', 'bar'];
  }
  if (layout === 'editorial' || layout === 'atlas' || layout === 'ledger' || layout === 'poster' || layout === 'broadcast' || layout === 'diagonal') {
    return ['split', 'split', 'immersive', 'floating', 'bar'];
  }
  if (layout === 'triptych' || layout === 'specimen' || layout === 'command' || layout === 'aperture') {
    return ['floating', 'floating', 'split', 'immersive', 'bar'];
  }
  return ['bar', 'immersive', 'split'];
};

export function remixCopy(design: Design, copySeed: number): Design {
  const copy = selectCopy(copySeed, design.layout, design.scene);
  return { ...design, ...copy, copySeed };
}

export function generateDesign(seed: number, catalogIndex?: number, copySeed = seed): Design {
  const random = seededRandom(seed);
  const base = seededPick(random, curatedDesigns);
  const rules = familyRules[base.layout];
  const palette = random() < 0.68 ? base : seededPick(random, curatedDesigns);
  const exposureSpec = exposureForSeed(seed);
  const exposedPalette = applyExposure(palette, exposureSpec);
  const visual = seededPick(random, rules.visuals);
  const treatmentPool = rules.treatments;
  const prefix = generatedPrefixes[seed % generatedPrefixes.length]!;
  const suffix = generatedSuffixes[Math.floor(seed / generatedPrefixes.length) % generatedSuffixes.length]!;
  const edition = catalogIndex ?? (seed >= 12001 && seed <= 12000 + scenes.length ? seed - 12000 : undefined);
  const scene = edition
    ? scenes[(edition - 1) % scenes.length]!
    : (base.layout === 'origin' && seed % 2 === 0 ? astronaut : seededPick(random, scenes));

  const copy = selectCopy(copySeed, base.layout, scene);

  return {
    ...base,
    id: `signal-${seed.toString(36)}`,
    index: edition ? `G${edition.toString().padStart(2, '0')}` : `R${(seed % 100).toString().padStart(2, '0')}`,
    name: `${prefix} ${suffix}`,
    note: `${base.name} family · ${visual} core · ${exposureSpec.label}`,
    generated: true,
    seed,
    copySeed,
    visual,
    scene,
    accent: exposedPalette.accent,
    accent2: exposedPalette.accent2,
    bg: exposedPalette.bg,
    text: exposedPalette.text,
    muted: exposedPalette.muted,
    panel: exposedPalette.panel,
    exposure: exposedPalette.exposure,
    exposureBand: exposedPalette.exposureBand,
    ...copy,
    widgets: pickWidgets(random, rules.widgets),
    stats: seededPick(random, curatedDesigns).stats,
    treatment: seededPick(random, treatmentPool.length ? treatmentPool : ['native']),
    texture: seededPick(random, rules.textures),
    sceneAlign: seededPick(random, rules.alignments),
    composition: seededPick(random, compositionRules[base.layout]),
    headerMode: seededPick(random, headerModesFor(base.layout))
  };
}

export const generatedDesigns: Design[] = Array.from({ length: scenes.length }, (_, index) => generateDesign(12001 + index, index + 1));
export const designs: Design[] = [...curatedDesigns, ...generatedDesigns];

export function randomDesign(exceptId?: string): Design {
  return pick(designs, designs.find((design) => design.id === exceptId));
}

export function crazyMix(): Design {
  const seed = randomSeed();
  return generateDesign(seed, undefined, randomSeedDistinctFrom(seed));
}
