import { generateDesign, randomSeedDistinctFrom, randomSeed, type Design } from './designs';
import { worldFor, worlds, alternate, formatFor, paletteFor, profile, framing, delivery, mastFor, paperFor, type World } from './worlds/plan';
import { mission } from './worlds/experiments/catalog';

const storageKey = 'ai-in-space.round.40b';
const familyGap = worlds.length - 8;
function identity(d: Design) {
  const seed = d.seed ?? 0;
  const mode = worldFor(seed, d.editionSize);
  return {
    topic: d.topic, mode, alt: alternate(seed), palette: paletteFor(seed),
    reading: formatFor(mode, seed, !!d.editionSize),
    layout: d.layout, scene: d.scene, message: d.messageId
  };
}
type Visit = ReturnType<typeof identity>;
type Session = {recent: Visit[]; upcoming: World[]};
let session: Session = { recent: [], upcoming: [] };

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null');
    if (Array.isArray(saved?.recent) && saved.recent.every((v: Visit) => worlds.includes(v?.mode))
        && Array.isArray(saved.upcoming) && saved.upcoming.every((w: World) => worlds.includes(w))
        && new Set(saved.upcoming).size === saved.upcoming.length) session = saved;
  } catch { /* Keep the in-memory round when storage is unavailable. */ }
}

function fits(w:World, recent:World[]) {
  return !recent.slice(0,familyGap).includes(w)
    && !recent.slice(0,2).some(last => profile[w] === profile[last])
    && (!recent[0] || (framing[w] !== framing[recent[0]] && mastFor(w) !== mastFor(recent[0])));
}
// Draw the whole order together. Retry a blocked tail, never discard a family.
function round(history: Visit[], families = worlds): World[] {
  const prior = history.map(v => v.mode);
  for (let attempt = 0; attempt < 100; attempt++) {
    const recent = [...prior], remaining = new Set(families), order: World[] = [];
    while (remaining.size) {
      const choices = [...remaining].filter(w => fits(w, recent));
      if (!choices.length) break;
      // Weight large framing groups so the round rarely ends with an
      // impossible run of split screens.
      const pool = [...choices];
      if (remaining.size < worlds.length/2) {
        for (const w of choices) for (const v of choices) if (framing[v] === framing[w]) pool.push(w);
      }
      const next = pool[randomSeed() % pool.length]!;
      remaining.delete(next);
      order.push(next);
      recent.unshift(next);
    }
    if (!remaining.size) return order;
  }
  // Even a broken random source must leave the whole catalog reachable.
  return [...families].sort((a,b) => prior.indexOf(b) - prior.indexOf(a));
}

function remember(visit: Visit) {
  const { recent } = session;
  // A reload of a shared link or a copy change is still the same family.
  if (recent[0]?.mode === visit.mode) recent.shift();
  session.recent = [visit, ...recent].slice(0, worlds.length * 2);
  try { localStorage.setItem(storageKey, JSON.stringify(session)); } catch { /* optional */ }
}

// Explicit URLs always win. Cross that family off the same list used by
// automatic rolls, including when the first visit is a shared link.
export function rememberLinkedVisit(design: Design) {
  load();
  const visit = identity(design);
  if (session.upcoming.length) {
    session.upcoming = session.upcoming.filter(w => w !== visit.mode);
  } else if (session.recent[0]?.mode !== visit.mode) {
    session.upcoming = round([visit, ...session.recent], worlds.filter(w => w !== visit.mode));
  }
  remember(visit);
}

export function freshVisit(): Design {
  load();
  const { recent } = session;
  if (!session.upcoming.length) session.upcoming = round(recent);
  // A link can change which family came last. Prefer a contrasting one
  // without ever putting a seen family back in the queue.
  const priorModes = recent.map(v => v.mode);
  const index = session.upcoming.findIndex(w => fits(w, priorModes));
  const mode = session.upcoming.splice(Math.max(0, index), 1)[0]!;
  const prior = recent.find(v => v.mode === mode);
  // Find matching seeds before constructing a design. Changing the initial
  // family or the copy later would break reproducible shared links.
  const lastDelivery = recent[0] && delivery[recent[0].reading];
  const lastPaper = recent[0] && paperFor(recent[0].mode, recent[0].palette);
  let seed = randomSeed();
  for (let attempt=0; ; seed=(seed+0x9e3779b9)>>>0) {
    if (worldFor(seed)!==mode || alternate(seed)===prior?.alt) continue;
    const format = formatFor(mode, seed);
    if (format===prior?.reading || delivery[format]===lastDelivery) continue;
    const palette = paletteFor(seed);
    if (palette===prior?.palette || paperFor(mode,palette)===lastPaper) continue;
    const candidate = generateDesign(seed, undefined, randomSeedDistinctFrom(seed));
    const next = identity(candidate);
    if (++attempt < 256 && recent.some((v,i) =>
      (i<2 && (next.topic===v.topic || mission(next.topic,next.message).kind===mission(v.topic,v.message).kind)) || (i<4 && next.layout===v.layout) ||
      (i<20 && next.scene===v.scene) || (i<40 && next.message===v.message)
    )) continue;
    remember(next);
    return candidate;
  }
}
