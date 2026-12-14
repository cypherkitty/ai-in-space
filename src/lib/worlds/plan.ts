import type { Snippet } from 'svelte';
import type { Design } from '../designs';
import type { researchFor } from '../i18n';
import { focusFor } from '../direction';

const inks = {
  letter: [['#e1e2cd','#243932','#b23724','#fff'],['#ebdcca','#282f48','#334da8','#fff'],['#cfdee2','#242732','#a53728','#fff']],
  paper: [['#ede9de','#232320','#ae402e','#fff'],['#ece5d1','#291f1d','#386346','#fff'],['#ece9ef','#201d2a','#634487','#fff']],
  amber: [['#f3e5c7','#242327','#d94822','#fff'],['#f2e2d8','#321923','#9e274c','#fff'],['#dde6dd','#172e39','#1c5388','#fff']],
  blue: [['#2246a0','#fcf7eb','#f2d44e','#17255a'],['#285a61','#edffed','#f2c6a7','#142e25'],['#533f83','#f8f0fa','#cef0a7','#252139']],
  chalk: [['#e9e9e3','#1c1c19','#a5cf60','#151815'],['#ece8df','#252422','#ffb751','#242219'],['#f1eee4','#172133','#9ac2ee','#181c34']],
  berry: [['#edb8cb','#392332','#99244e','#fff'],['#c6d5f0','#192541','#273ea0','#fff'],['#efe3c6','#28211b','#ad391a','#fff']],
  mint: [['#ceded3','#123928','#125534','#fff'],['#e7e6c6','#293027','#4d5325','#fff'],['#d4e1eb','#1a334b','#144477','#fff']],
  mist: [['#cfdae6','#192c4c','#354ea6','#fff'],['#e1d9eb','#351f47','#713086','#fff'],['#e9dac9','#4a2114','#a73e21','#fff']]
} as const;

// [paper, ink, spot, ink on spot]. The UI and the generative artwork
// share pigments. Change the message seed without redrawing either.
const palettes = {
  vinyl: [['#efeadb','#221f1a','#c83d20','#fff'],['#c4d5e4','#142234','#273c96','#fff'],['#f2dbb8','#272110','#0b6050','#fff']],
  trail: [['#243634','#fffdf1','#ffdd72','#23261f'],['#273b48','#ffffff','#c2fcdb','#162529'],['#453632','#fff','#ffb892','#351310']],
  bloom: [['#f0eedf','#0b319e','#1537b6','#fff'],['#f8e0d6','#8d2814','#bf3721','#fff'],['#e0ecdd','#00584b','#0e6f58','#fff']],
  zine: [['#e9e4d9','#191912','#f45532','#191912'],['#efece2','#131719','#d3ed5b','#161616'],['#e6e5ed','#19151b','#f399ba','#121418']],
  sundial: [['#253954','#fff','#ffe39f','#29221a'],['#53523f','#fff','#fff2d6','#2b261d'],['#472842','#fff','#ffd6d8','#2a1621']],
  folds: [['#f5e3d2','#462619','#af3921','#fff'],['#e9ebd9','#163128','#185b42','#fff'],['#eee5f8','#33234f','#644495','#fff']],
  pixel: [['#d1e294','#132c23','#153a2c','#d1e294'],['#e4e5e4','#0a2580','#1737b8','#fff'],['#f0c497','#4b231d','#5c271e','#fff']],
  forms: [['#f4eddf','#20201a','#e4562c','#1a140f'],['#e7e9de','#151f18','#b9ce49','#131512'],['#f1e6df','#231c18','#f8b132','#221e16']],
  console: [['#e3e1d8','#282d30','#d44c1e','#fff'],['#d2dbe0','#13212c','#2b51b7','#fff'],['#e0dbcd','#242720','#997129','#fff']],
  orrery: [['#eae3cf','#302921','#ae3c25','#fff'],['#dce7ef','#172942','#2354a0','#fff'],['#e2e8d4','#203529','#18523d','#fff']],
  flight: [['#e5edf0','#111f2b','#e94a1a','#fff'],['#e7e5d6','#182329','#bf3921','#fff'],['#e9e9ea','#172342','#254eaf','#fff']],
  pulse: [['#efe1cc','#192852','#313ea4','#fff'],['#edddcc','#43212e','#a33021','#fff'],['#e4eee9','#0c393e','#146357','#fff']],
  lens: [['#dfded6','#1b211c','#e7ff5c','#181b17'],['#e6dcce','#211d20','#ffd04f','#1f1c14'],['#e8ecef','#18222e','#96edd6','#101f20']],
  postcard: inks.letter,
  gazette: inks.paper,
  boarding: inks.amber,
  blueprint: inks.blue,
  instant: inks.chalk,
  cinema: inks.chalk,
  cover: inks.berry,
  blinds: inks.amber,
  broadcast: inks.chalk,
  metro: inks.chalk,
  prism: inks.berry,
  cube: inks.mist,
  meridian: inks.letter,
  mobile: inks.chalk,
  mosaic: inks.amber,
  shell: inks.mint,
  rover: inks.mint,
  ascii: inks.blue,
  cells: inks.mist,
  loom: inks.berry,
  tape: inks.letter,
  flag: inks.mist,
  fan: inks.paper,
  stars: inks.mist,
  dossier: inks.letter,
  knot: inks.blue,
  summit: inks.amber,
} as const;
export type World = keyof typeof palettes;
export const profile = {
  vinyl:'disc',orrery:'disc',trail:'photo',sundial:'photo',forms:'collage',zine:'collage',
  console:'display',pixel:'display',bloom:'print',folds:'print',flight:'sky',pulse:'wave',lens:'optics',
  postcard:'paper',
  gazette:'print',
  boarding:'object',
  blueprint:'drawing',
  instant:'collage',
  cinema:'photo',
  cover:'photo',
  blinds:'photo',
  broadcast:'display',
  metro:'drawing',
  prism:'disc',
  cube:'object',
  meridian:'disc',
  mobile:'drawing',
  mosaic:'collage',
  shell:'display',
  rover:'landscape',
  ascii:'print',
  cells:'disc',
  loom:'wave',
  tape:'object',
  flag:'sky',
  fan:'collage',
  stars:'drawing',
  dossier:'paper',
  knot:'wave',
  summit:'landscape',
} as const satisfies Record<World,string>;
export const worlds = Object.keys(palettes) as World[];
// Independent streams for layout, colors, geometry and sound.
export function hash(seed: number, channel: number) {
  let n = (seed ^ Math.imul(channel,0x9e3779b1)) >>> 0;
  n = Math.imul(n ^ n >>> 16, 0x7feb352d);
  n = Math.imul(n ^ n >>> 15, 0x846ca68b);
  return (n ^ n >>> 16) >>> 0;
}
// Append only. Older links address the first 10 (/s) or 13 (/next) entries.
export const worldFor = (seed: number, size: number = worlds.length) => worlds[hash(seed,1) % size]!;
export const alternate = (seed: number) => !!(hash(seed,2) % 2);
const reading = {
  vinyl:'grooves',trail:'journal',bloom:'grooves',zine:'print',sundial:'journal',folds:'journal',
  pixel:'print',forms:'print',console:'logbook',orrery:'journal',flight:'logbook',pulse:'grooves',lens:'logbook',
  postcard:'journal',
  gazette:'print',
  boarding:'logbook',
  blueprint:'logbook',
  instant:'journal',
  cinema:'journal',
  cover:'print',
  blinds:'journal',
  broadcast:'logbook',
  metro:'logbook',
  prism:'grooves',
  cube:'print',
  meridian:'journal',
  mobile:'grooves',
  mosaic:'print',
  shell:'logbook',
  rover:'logbook',
  ascii:'logbook',
  cells:'grooves',
  loom:'print',
  tape:'grooves',
  flag:'journal',
  fan:'print',
  stars:'journal',
  dossier:'logbook',
  knot:'grooves',
  summit:'journal',
} as const satisfies Record<World,string>;
// Similar subjects can still have very different framing, and vice versa.
// Include the common half-and-half mobile stack in a single group.
export const framing = {
  vinyl:'pair',trail:'bleed',bloom:'base',zine:'pair',sundial:'bleed',
  folds:'document',pixel:'pair',forms:'top',console:'panel',orrery:'pair',
  flight:'bleed',pulse:'center',lens:'bleed',postcard:'document',gazette:'document',
  boarding:'document',blueprint:'pair',instant:'pair',cinema:'bleed',cover:'bleed',
  blinds:'base',broadcast:'bleed',metro:'top',prism:'pair',cube:'pair',
  meridian:'base',mobile:'base',mosaic:'pair',shell:'panel',rover:'center',
  ascii:'base',cells:'pair',loom:'base',tape:'pair',flag:'base',fan:'base',
  stars:'center',dossier:'document',knot:'pair',summit:'center'
} as const satisfies Record<World,string>;

// Keep shared navigation treatments apart even across unrelated artwork.
const headers: Partial<Record<World, string>> = {
  blueprint:'band',metro:'band',ascii:'band',tape:'band',flag:'band',cinema:'band',
  instant:'spine',knot:'spine',mobile:'spine',cube:'spine',stars:'spine',loom:'spine',
  summit:'plate',boarding:'plate',fan:'plate',meridian:'plate',prism:'plate',
  rover:'mast',postcard:'mast',dossier:'mast',cells:'mast',blinds:'mast'
};
export const mastFor = (mode:World) => headers[mode] ?? mode;
export const paperFor = (mode:World, palette:number) => palettes[mode][palette]?.[0];

const formats = {
  journal: ['margin','sheet','takeover'],
  logbook: ['panorama','tray','takeover'],
  grooves: ['strip','plate','takeover'],
  print: ['strip','sheet','takeover']
} as const;
export const delivery = {
  margin:'panorama', panorama:'panorama', strip:'panorama',
  sheet:'print', tray:'print', plate:'print', takeover:'cinematic'
} as const;
export const formatFor = (mode:World, seed:number, original=false) =>
  formats[reading[mode]][original ? 0 : hash(seed,11)%3]!;
export const paletteFor = (seed:number) => hash(seed,3)%3;

export function planFor(d: Design) {
  const seed = d.seed!;
  const mode = worldFor(seed, d.editionSize);
  const alt = alternate(seed);
  const [bg,ink,spot,contrast] = palettes[mode][paletteFor(seed)]!;
  const [x,y] = focusFor(d);
  const code = seed.toString(36).padStart(5,'0').toUpperCase();
  return { mode, reading:formatFor(mode, seed, !!d.editionSize), seed, code, bg, ink, spot, contrast, alt, x, y, variant: hash(seed,4) };
}
export type Stage = {
  d: Design;
  plan: ReturnType<typeof planFor>;
  story: ReturnType<typeof researchFor>;
  caption: string;
  ru: boolean;
  tools: Snippet;
  heading: Snippet;
  mast: Snippet<[string,string]>;
  lead: Snippet;
  link: Snippet;
  image: Snippet;
  action: string;
  read: () => void;
  lab: () => void;
  sound: () => void;
  playing: boolean;
};
