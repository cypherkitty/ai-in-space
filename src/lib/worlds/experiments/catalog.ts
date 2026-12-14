import type research from '../../content/research.json';

// The experiment follows the *message*, independent of the visual seed.
const missions = {
  robots: ['drive','Drive the rover','Вести ровер'],
  radio: ['sync','Align signals','Свести сигналы'],
  gravity: ['sync','Sync clocks','Сверить часы'],
  quantum: ['optics','Turn the filter','Повернуть фильтр'],
  orbit: ['eclipse','Find the transit','Найти транзит'],
  solar: ['eclipse','Mask the Sun','Закрыть Солнце'],
  spectra: ['eclipse','Scan the star','Изучить звезду'],
  autonomy: ['blink','Find the flash','Найти вспышку'],
  learning: ['blink','Test detection','Найти сигнал'],
  cosmos: ['blink','Compare skies','Сравнить небо'],
  hardware: ['budget','Balance power','Расчёт энергии'],
  routing: ['budget','Plan a downlink','План связи'],
  life: ['budget','Book a telescope','План съёмки'],
  code: ['recover','Reboot','Перезагрузка'],
  archive: ['recover','Restore a run','Повторить опыт'],
  distributed: ['relay','Sync the nodes','Связать узлы']
} as const satisfies Record<keyof typeof research, readonly [string,string,string]>;

// Some messages describe a specific task outside their broad subject.
// Use the same selection for the action, notes, experiment and visit history.
const byMessage: Record<string, keyof typeof missions> = {
  eclipse:'hardware', watts:'hardware', prune:'hardware', repair:'hardware',
  reply:'routing', delay:'routing', patch:'routing', weights:'routing', compress:'routing',
  mesh:'distributed', protocol:'distributed', paths:'distributed', team:'distributed',
  swarm:'distributed', git:'distributed', formation:'distributed',
  diff:'cosmos', rows:'cosmos', archive:'spectra', universe:'archive', scale:'archive',
  clockdrift:'gravity', deadline:'gravity', chirp:'radio', echo:'radio',
  local:'learning', attention:'learning', jitter:'autonomy', sunrise:'solar'
};

export function mission(subject: string, message: string) {
  const topic = byMessage[message] ?? subject;
  const [kind, en, ru] = missions[topic as keyof typeof missions];
  return {kind, topic, en, ru};
}
