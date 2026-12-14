import assert from 'node:assert/strict';
import { createServer } from 'vite';
import type { Design } from '../src/lib/designs';

// Use Vite's asset resolution, including the same image manifest as the app.
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom'
});

try {
  const { generateDesign, generatedDesigns, sceneCount, remixCopy } = await server.ssrLoadModule('/src/lib/designs.ts');
  const { artDirection, modeFor, silhouette } = await server.ssrLoadModule('/src/lib/direction.ts');
  const { decisionFor } = await server.ssrLoadModule('/src/lib/worlds/decisions.ts');
  const { chapterOf, chapterPath } = await server.ssrLoadModule('/src/lib/worlds/chapters.ts');
  const { mission } = await server.ssrLoadModule('/src/lib/worlds/experiments/catalog.ts');
  const { planFor, worlds, profile, framing, delivery, mastFor } = await server.ssrLoadModule('/src/lib/worlds/plan.ts');
  for (const path of ['#/mix/69','#/mix/69/123','#/s/18','#/next/54/54']) {
    for (const chapter of ['home','lab','call','call/a','call/b']) {
      assert.equal(chapterOf(path + chapterPath(chapter)),chapter);
    }
  }
  assert.equal(chapterOf('#/v/lab'),'home');
  const topics = new Set<string>();
  const variations = new Set<string>();
  const formats = new Set<string>();
  const { localizeDesign, researchFor } = await server.ssrLoadModule('/src/lib/i18n.ts');
  const { freshVisit, rememberLinkedVisit } = await server.ssrLoadModule('/src/lib/visits.ts');
  const modes = new Set<string>();
  const families = new Set<string>();
  const visuals = (design: Design) => [
    planFor(design), artDirection(design), design.layout, design.scene, design.texture, design.headerMode,
    design.treatment, design.visual, design.widgets, design.stats
  ];

  assert.equal(new Set(generatedDesigns.map((d: Design) => d.scene)).size, sceneCount);
  for (const design of generatedDesigns) {
    assert.deepEqual(design, generateDesign(design.seed));
  }
  for (let seed = 0; seed < 4096; seed++) {
    const design = generateDesign(seed);
    const rewrite = generateDesign(seed, undefined, (seed + 12345) >>> 0);
    assert.equal(remixCopy(design, rewrite.copySeed).messageId, rewrite.messageId);
    const localized = localizeDesign(design, 'ru');
    assert.equal(localized.messageId, design.messageId);
    assert.equal(localized.topic, design.topic);
    assert.ok(researchFor(localized, 'ru').title && researchFor(design, 'en').title);
    assert.deepEqual(visuals(design), visuals(rewrite), 'Message seed changed the art for seed ' + seed);
    assert.ok(design.scene && design.widgets.length && design.title && design.summary);
    const plan = planFor(design);
    const { topic } = mission(design.topic, design.messageId);
    topics.add(topic);
    const decision = decisionFor(topic, seed, design.scene);
    assert.ok(decision.image && decision.image !== design.scene);
    for (const lang of [0,1]) {
      assert.ok(decision.title[lang] && decision.prompt[lang]);
      for (const field of [0,1,2]) {
        assert.ok(decision.a[field][lang] && decision.b[field][lang]);
        assert.notEqual(decision.a[field][lang],decision.b[field][lang]);
      }
    }
    assert.deepEqual(plan,planFor(localized));
    formats.add(plan.reading);
    variations.add([plan.mode,plan.alt,plan.bg].join('/'));
    modes.add(modeFor(design));
    families.add(design.layout);
  }
  assert.ok(modes.size >= 18 && families.size >= 21);
  assert.deepEqual(modes, new Set(Object.keys(silhouette)));
  assert.equal(variations.size,worlds.length*2*3);
  assert.equal(formats.size,7);
  assert.equal(topics.size,16);
  const combinations = new Set<string>();
  for (let seed=0; seed<16384; seed++) {
    const {mode,alt,bg,reading} = planFor(generateDesign(seed));
    combinations.add([mode,alt,bg,reading].join('/'));
  }
  assert.equal(combinations.size, worlds.length*2*3*3);
  // The new sampler must not silently reinterpret old saved links.
  const originals = new Map([
    [18,'vinyl'], [17,'trail'], [5,'bloom'], [30,'zine'], [19,'sundial'],
    [2,'folds'], [56,'pixel'], [26,'forms'], [7,'console'], [14,'orrery']
  ]);
  for (const [seed,mode] of originals) {
    const saved = { ...generateDesign(seed), editionSize: 10 };
    assert.equal(planFor(saved).mode, mode);
    assert.equal(planFor(remixCopy(saved, 902)).mode, mode);
  }
  assert.equal(planFor({...generateDesign(54),editionSize:13}).mode,'flight');
  assert.equal(planFor({...generateDesign(90),editionSize:13}).mode,'pulse');
  assert.equal(planFor({...generateDesign(19),editionSize:13}).mode,'lens');
  const skate = generatedDesigns[14];
  const glacier = generatedDesigns[19];
  for (let seed = 0; seed < 500; seed++) {
    const copy = remixCopy(skate, seed);
    assert.doesNotMatch(copy.title + ' ' + copy.titleLine2, /alien ice|the comet|the ocean/i);
  }
  assert.ok(Array.from({length: 500}, (_, i) => remixCopy(glacier, i)).some(d => d.titleLine2.includes('alien ice')));
  const recent: Design[] = [];
  for (let i = 0; i < 800; i++) {
    const next = freshVisit();
    for (const prior of recent.slice(-2)) {
      assert.notEqual(prior.topic,next.topic);
      assert.notEqual(mission(prior.topic,prior.messageId).kind, mission(next.topic,next.messageId).kind);
      assert.notEqual(profile[planFor(prior).mode], profile[planFor(next).mode]);
    }
    for (const prior of recent.slice(-32)) {
      assert.notEqual(planFor(prior).mode, planFor(next).mode);
    }
    for (const prior of recent.slice(-20)) {
      assert.notEqual(prior.scene, next.scene);
      assert.notEqual(prior.title + prior.titleLine2, next.title + next.titleLine2);
    }
    assert.deepEqual(next, generateDesign(next.seed, undefined, next.copySeed));
    const prior = recent.slice().reverse().find(v => planFor(v).mode === planFor(next).mode);
    if (prior) {
      assert.notEqual(planFor(prior).alt, planFor(next).alt);
      assert.notEqual(planFor(prior).bg, planFor(next).bg);
      assert.notEqual(planFor(prior).reading, planFor(next).reading);
    }
    if (i) {
      const last = planFor(recent[i-1]), current = planFor(next);
      assert.notEqual(delivery[last.reading],delivery[current.reading]);
      assert.notEqual(framing[last.mode],framing[current.mode]);
      assert.notEqual(mastFor(last.mode),mastFor(current.mode));
      assert.notEqual(last.bg,current.bg);
    }
    assert.ok(!recent.slice(-40).some(v => v.messageId === next.messageId));
    recent.push(next);
    if (recent.length % worlds.length === 0) {
      assert.deepEqual(new Set(recent.slice(-worlds.length).map(v => planFor(v).mode)),new Set(worlds));
    }
  }
  // A shared link starts the round. Reopening it must not consume another
  // family, and a second direct link must come out of the remaining queue.
  const linked = generatedDesigns.find((d: Design) => planFor(d).mode !== planFor(recent[recent.length-1]).mode)!;
  const seen = new Set([planFor(linked).mode]);
  rememberLinkedVisit(linked);
  rememberLinkedVisit(linked);
  for (let i=1; i<worlds.length; i++) {
    if (i===5) {
      const second = generatedDesigns.find((d: Design) => !seen.has(planFor(d).mode))!;
      rememberLinkedVisit(second);
      seen.add(planFor(second).mode);
    } else {
      const mode = planFor(freshVisit()).mode;
      assert.ok(!seen.has(mode), 'Repeated a family after opening a shared link');
      seen.add(mode);
    }
  }
  assert.deepEqual(seen, new Set(worlds));
  console.log(`Verified 4096 seed pairs, ${worlds.length} interactive families, ${families.size} source layouts, ${formats.size} experiment formats, ${modes.size} archived compositions, ${combinations.size} family, variant, palette and experiment combinations and 800 fresh visits.`);
} finally {
  await server.close();
}
