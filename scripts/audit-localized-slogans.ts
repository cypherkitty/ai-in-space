import assert from 'node:assert/strict';
import research from '../src/lib/content/research.json';
import englishSlogans from '../src/lib/content/slogans.en.json';
import russianManifests from '../src/lib/content/manifests.ru.json';
import type { CopyPack } from '../src/lib/slogans.ts';

const requiredCounts = { en: 224, ru: 224 } as const;
const requiredFields: (keyof CopyPack)[] = ['messageId', 'topic', 'kicker', 'title', 'titleLine2', 'summary', 'action'];
const aiVocabulary = /(ИИ|модел|алгоритм|систем|машин|автомат|интеллект|нейросет)/iu;

const auditLibrary = (locale: string, packs: CopyPack[]): void => {
  const requiredCount = requiredCounts[locale as keyof typeof requiredCounts];
  if (packs.length !== requiredCount) throw new Error(`${locale}: expected ${requiredCount} manifests, found ${packs.length}`);

  const headlines = new Set<string>();
  packs.forEach((pack, index) => {
    for (const field of requiredFields) {
      if (!pack[field]?.trim()) throw new Error(`${locale}[${index}]: missing ${field}`);
    }

    const headline = `${pack.title} ${pack.titleLine2}`.toLocaleLowerCase(locale).replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    if (headlines.has(headline)) throw new Error(`${locale}[${index}]: duplicate headline “${pack.title} ${pack.titleLine2}”`);
    headlines.add(headline);

    if (pack.title.length > 28) throw new Error(`${locale}[${index}]: first title line is too long (${pack.title.length})`);
    if (pack.titleLine2.length > 34) throw new Error(`${locale}[${index}]: second title line is too long (${pack.titleLine2.length})`);
    if (locale === 'ru' && index >= 48 && !aiVocabulary.test(Object.values(pack).join(' '))) {
      throw new Error(`ru[${index}]: new manifesto is not explicitly about AI`);
    }
  });

  console.log(`${locale}: ${packs.length} complete, unique manifests`);
};

auditLibrary('en', englishSlogans);
auditLibrary('ru', russianManifests);

const translations = new Map(russianManifests.map(pack => [pack.messageId, pack]));
assert.equal(translations.size, russianManifests.length);
assert.equal(new Set(englishSlogans.map(pack => pack.messageId)).size, englishSlogans.length);
const compactTopics = new Set<string>();
for (const pack of englishSlogans) {
  assert.equal(translations.get(pack.messageId)?.topic, pack.topic, pack.messageId);
  assert.ok(Object.hasOwn(research, pack.topic), pack.topic);
  const longestLine = Math.max(pack.title.length, pack.titleLine2.length);
  const width = pack.title.length + 1 + pack.titleLine2.length;
  assert.ok(longestLine <= 24 && width <= 46, pack.messageId);
  if (longestLine <= 14 && width <= 28) compactTopics.add(pack.topic);
}
assert.deepEqual(compactTopics, new Set(Object.keys(research)));
for (const entry of Object.values(research)) {
  for (const lang of ['en','ru'] as const) {
    const story = entry[lang];
    assert.ok(story.title && story.intro);
    assert.equal(story.principles.length, 3);
    assert.ok(story.principles.every(step => step.title && step.description));
  }
}
console.log(`Verified translations and compact headline coverage across ${compactTopics.size} research topics.`);
