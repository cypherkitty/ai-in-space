// Numbered filenames keep gallery order and seeded links stable.
const photos = import.meta.glob<string>('./assets/expedition/*.webp', { eager: true, import: 'default' });
const thumbnails = import.meta.glob<string>('./assets/expedition/previews/*.webp', { eager: true, import: 'default' });

const entries = Object.keys(photos).sort().map((path, index) => {
  const name = path.split('/').pop()!.replace('.webp', '');
  const preview = thumbnails[`./assets/expedition/previews/${name}-preview.webp`];
  if (!preview || Number(name.split('-')[0]) !== index + 1) {
    throw new Error(`Missing picture or preview near ${name}`);
  }
  return { src: photos[path]!, preview };
});

export const scenes = entries.map(entry => entry.src);
const previews = new Map(entries.map(entry => [entry.src, entry.preview]));
export const previewSceneFor = (scene: string): string => previews.get(scene) ?? scene;

const titles = [
  ['Freefall', 'Свободное падение'],
  ['Planetary tide', 'Планетный прилив'],
  ['Sailing on light', 'Под парусом света'],
  ['Saturn rising', 'Восход Сатурна'],
  ['Gravity lens', 'Линза гравитации'],
  ['First footsteps', 'Первые шаги'],
  ['Crest of the wave', 'На гребне волны'],
  ['Ocean drifters', 'Странники глубин'],
  ['Red dust', 'Красная пыль'],
  ['In the visor', 'Отражение в шлеме'],
  ['Mineral kites', 'Над соляными террасами'],
  ['Sky whale', 'Небесный кит'],
  ['Polar camp', 'Полярный лагерь'],
  ['Orbital harvest', 'Урожай на орбите'],
  ['Low gravity', 'Малая гравитация'],
  ['Life in a drop', 'Жизнь в капле'],
  ['Valley crossing', 'Поезд над долиной'],
  ['Solar approach', 'На подступах к Солнцу'],
  ['Atoll station', 'Станция на атолле'],
  ['Into the ice', 'В толще льда'],
  ['A world inside', 'Мир внутри'],
  ['Origami flight', 'Полёт оригами'],
  ['Pollen scout', 'По следам пыльцы'],
  ['Going up', 'Подъём на орбиту'],
  ['Crystal canyon', 'Хрустальный каньон'],
  ['Venus airships', 'Дирижабли Венеры'],
  ['Comet chase', 'В погоне за кометой'],
  ['Liftoff', 'Старт'],
  ['Rock shelter', 'Укрытие в скалах'],
  ['Flight paths', 'Траектории'],
  ['Mechanical wings', 'Механические крылья'],
  ['Coral dive', 'Среди кораллов'],
  ['Listening post', 'Радиообсерватория'],
  ['Twin suns', 'Два солнца'],
  ['Floating orchard', 'Сад в невесомости'],
  ['Above the mist', 'Над туманом'],
  ['Desert mirror', 'Зеркало пустыни'],
  ['Coastal beacon', 'Маяк у моря'],
  ['Solar bloom', 'Цветы Солнца'],
  ['Ice racer', 'Гонки по льду'],
  ['Glass gondola', 'Стеклянная гондола'],
  ['The summit', 'Вершина'],
  ['Ion drive', 'Ионный двигатель'],
  ['Sky harbor', 'Небесный порт'],
  ['Silver flock', 'Серебряная стая'],
  ['Stellar nursery', 'Звёздная колыбель'],
  ['Splashdown', 'Приводнение'],
  ['High five', 'Дай пять'],
  ['Floating islands', 'Парящие острова'],
  ['After the nova', 'След сверхновой']
] as const;

const byScene = new Map(scenes.map((scene, index) => [scene, titles[index]!]));
export function pictureTitle(scene: string, locale: 'en' | 'ru') {
  return byScene.get(scene)?.[locale === 'ru' ? 1 : 0] ?? '';
}
