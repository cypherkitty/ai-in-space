import type research from '../content/research.json';
import { scenes } from '../expedition';
import { hash } from './plan';

type Text = [string, string];
type Choice = [Text, Text, Text]; // Command, outcome title and consequence.
type Decision = { art: number[], title: Text, prompt: Text, a: Choice, b: Choice };

// Fictional transmissions, with a trade-off on each branch.
const decisions: Record<keyof typeof research,Decision> = {
  robots: {
    art:[9,6,25,29],
    title:['The ridge is slipping','Осыпается склон'],
    prompt:['The rover sees a fresh rock face above the dune. There’s enough daylight for one more stop.','Ровер заметил свежий скол над дюной. До заката успеем сделать одну остановку.'],
    a:[['Climb the ridge','Подняться'],['Three meters short','Трёх метров не хватило'],['The wheels dig in. From here the camera catches thin layers in the exposed rock, but the drill can’t reach them.','Колёса вязнут. Камера различает тонкие слои породы, но бур до них не достаёт.']],
    b:[['Take the valley','Через долину'],['A sample in hand','Образец взят'],['The firm valley floor gets you to a fallen slab. The drill fills a tube. Which layer it came from is still a mystery.','По твёрдому грунту ровер добирается до обломка. Пробирка заполнена, но из какого слоя образец — пока загадка.']]
  },
  radio: {
    art:[33,38,13,36],
    title:['A third echo','Третье эхо'],
    prompt:['A faint copy of the burst arrives late. The last minute of telescope time is yours.','Слабая копия импульса пришла с опозданием. Осталась минута наблюдений.'],
    a:[['Keep listening','Слушать дальше'],['It repeats','Снова сигнал'],['A second burst has the same trailing echo. You have a timing pattern, but only one station saw it.','У второго импульса такое же эхо. Задержка повторяется, но её видит только одна станция.']],
    b:[['Call the array','Подключить сеть'],['Two dishes agree','Две антенны согласны'],['A distant receiver finds the echo in its buffer. The clocks agree. The next burst passes while you transfer the data.','Другая станция находит эхо в буфере. Время совпадает. Пока идут данные, следующий импульс проходит мимо.']]
  },
  gravity: {
    art:[42,24,36],
    title:['Two clocks disagree','Часы расходятся'],
    prompt:['The summit clock gains a little more time than predicted. You have one clear night to investigate.','Часы на вершине спешат сильнее, чем ожидалось. Для проверки есть одна ясная ночь.'],
    a:[['Swap clocks','Поменять часы'],['The offset moves','Сдвиг переехал'],['The extra drift follows the instrument down the mountain. The summit keeps its predicted signal.','Лишний сдвиг спускается с прибором. На вершине остаётся предсказанная разница.']],
    b:[['Check the link','Проверить канал'],['A clean link','Канал чист'],['A return pulse rules out the fiber. The clocks stay online all night, but the extra drift is still there.','Обратный импульс исключает проблему в оптоволокне. Часы работают всю ночь, а лишний сдвиг остаётся.']]
  },
  quantum: {
    art:[5,37,23],
    title:['The count drops','Фотонов всё меньше'],
    prompt:['Clouds cross the optical link halfway through the run. You have one pass left.','Облака закрыли оптический канал в середине опыта. Остался один пролёт.'],
    a:[['Hold alignment','Сохранить угол'],['A smaller sample','Меньше данных'],['The geometry stays fixed. The last few pairs extend the original run, with more uncertainty than planned.','Геометрия не меняется. Последние пары дополняют серию, но погрешность выше расчётной.']],
    b:[['Run calibration','Калибровка'],['A shifted axis','Сдвинутая ось'],['The reference beam reveals a small rotation in the receiver. You can correct the next run, but this pass is over.','Опорный луч выявляет поворот приёмника. Следующий сеанс можно скорректировать, но этот пролёт закончен.']]
  },
  orbit: {
    art:[4,27,2],
    title:['Crossing in shadow','Встреча в тени'],
    prompt:['The target disappears behind the planet just before rendezvous. The last position fix is getting old.','Цель уходит за планету перед сближением. Последние координаты уже устарели.'],
    a:[['Wait for light','Ждать света'],['A wider pass','Дальняя встреча'],['The first sunlit frame reveals a slight drift. You keep a safe distance and get a full view of the target.','Первый кадр на свету показывает дрейф. С расстояния видна вся цель целиком.']],
    b:[['Follow the model','Довериться модели'],['Close to the edge','На краю кадра'],['The predicted track gets you closer. A small drift clips the target, leaving a sharp image of just one side.','Расчётная траектория ведёт ближе. Из-за дрейфа в кадр попадает только одна сторона, зато в деталях.']]
  },
  solar: {
    art:[18,39,34],
    title:['A loop breaks free','Петля разомкнулась'],
    prompt:['A bright arc lifts away from the Sun. The camera can follow its leading edge or stay on the source.','Яркая дуга поднимается над Солнцем. Камера может следить за фронтом или остаться у источника.'],
    a:[['Track the arc','Следить за дугой'],['A speed trace','График скорости'],['The front accelerates across six frames. You can estimate when it reaches the probe, but the source has faded.','На шести кадрах фронт ускоряется. Можно оценить время встречи с зондом, но источник уже погас.']],
    b:[['Stay on source','Снимать источник'],['A second loop','Вторая петля'],['A smaller arc rises from the same spot. You catch its birth while the first one leaves the frame.','Из той же точки поднимается вторая дуга. Видно её рождение, а первая уже за кадром.']]
  },
  spectra: {
    art:[2,4,34],
    title:['One line too faint','Слабая линия'],
    prompt:['A possible absorption line appears as the planet crosses the star. The transit is almost over.','При прохождении планеты появилась слабая линия поглощения. Транзит почти закончился.'],
    a:[['Expose longer','Увеличить выдержку'],['A deeper line','Линия стала чётче'],['The dip stands out against the noise. You have a stronger candidate and no second band to confirm it.','Провал виден на фоне шума. Сигнал стал убедительнее, но второй полосы для проверки нет.']],
    b:[['Switch bands','Сменить диапазон'],['A missing partner','Без второй линии'],['The companion line never rises above the noise. You flag the molecule for another transit.','Вторая линия теряется в шуме. Проверку молекулы придётся повторить при следующем транзите.']]
  },
  autonomy: {
    art:[1,44,30],
    title:['No time for Earth','Земля не успеет'],
    prompt:['A flash interrupts the survey. The spacecraft has ten seconds to decide where to point next.','Вспышка прерывает обзор. У аппарата десять секунд на выбор следующего кадра.'],
    a:[['Turn back','Развернуться'],['A fading trail','Тускнеющий след'],['The second frame catches a moving speck. You have its direction and a gap in the survey.','На втором снимке движущаяся точка. Направление известно, но в обзоре остался пробел.']],
    b:[['Keep scanning','Продолжать обзор'],['A complete map','Карта готова'],['The survey finishes on schedule. The flash survives in one frame, with no way to measure its motion.','Обзор завершён вовремя. Вспышка осталась на одном кадре, измерить движение нельзя.']]
  },
  learning: {
    art:[10,23,31],
    title:['Below threshold','Ниже порога'],
    prompt:['A second detector flags a flash your model discarded. The next batch arrives in seconds.','Второй детектор заметил вспышку, которую модель отбросила. Через секунду придут новые кадры.'],
    a:[['Lower the cutoff','Снизить порог'],['The queue fills','Очередь полна'],['Two more faint pulses survive. So do hundreds of noise spikes. The review queue runs into tomorrow.','Сохранились ещё два импульса и сотни шумовых пиков. Проверка затянется до завтра.']],
    b:[['Sample rejects','Проверить отсев'],['A blind spot','Слепое пятно'],['A small audit finds the same miss near bright stars. You keep the data rate steady and mark a gap in training.','В выборке нашлись такие же пропуски у ярких звёзд. Поток данных стабилен, а в обучении обнаружен пробел.']]
  },
  cosmos: {
    art:[46,50,5],
    title:['A hole in the sky','Пустой участок неба'],
    prompt:['One field contains far fewer galaxies than the simulation predicts. One night of observing remains.','На участке неба гораздо меньше галактик, чем в модели. Осталась одна ночь наблюдений.'],
    a:[['Look deeper','Смотреть глубже'],['Faint neighbors','Тусклые соседи'],['A long exposure reveals a cluster just below the survey limit. The apparent void shrinks.','Длинная выдержка выявляет скопление за пределом чувствительности обзора. Пустота уменьшается.']],
    b:[['Widen the map','Расширить карту'],['A wider gap','Разрыв шире'],['The neighboring fields are sparse too. Now you have a boundary to test with a deeper survey.','В соседних полях галактик тоже мало. Теперь известна граница для более глубокого обзора.']]
  },
  hardware: {
    art:[14,3,22,24],
    title:['Sunset in orbit','Закат на орбите'],
    prompt:['The battery can carry one more load through the eclipse. The camera and radio are both waiting.','В тени батареи хватит ещё на одну задачу. В очереди камера и передатчик.'],
    a:[['Power the camera','Включить камеру'],['One last frame','Последний кадр'],['You catch the night side in a single exposure. The image stays in memory until the next ground pass.','Ночная сторона попала в кадр. Снимок останется в памяти до следующего сеанса связи.']],
    b:[['Send the data','Передать данные'],['Received on Earth','Земля приняла'],['The day’s observations reach the ground. The camera wakes as the panels see sunlight again.','Дневные наблюдения доставлены. Камера просыпается, когда панели снова видят свет.']]
  },
  routing: {
    art:[33,30,38],
    title:['The link is closing','Связь прерывается'],
    prompt:['The relay sets in forty seconds. One raw image or a contact sheet of the whole pass will fit.','Ретранслятор скроется через сорок секунд. Успеем передать один исходный снимок или миниатюры всей серии.'],
    a:[['Send one frame','Один кадр'],['Every pixel','Каждый пиксель'],['The full frame reveals a fine crack in the ice. You’ll need another pass to learn how far it runs.','На снимке видна тонкая трещина во льду. Чтобы узнать её длину, нужен ещё один пролёт.']],
    b:[['Send the series','Вся серия'],['The whole coast','Весь берег'],['The thumbnails trace the entire shoreline. One bright patch earns a full-resolution request for tomorrow.','По миниатюрам видна вся береговая линия. Завтра станция запросит один яркий участок в полном разрешении.']]
  },
  life: {
    art:[8,16,19,32],
    title:['A changing ocean','Океан меняет цвет'],
    prompt:['The coast changes color each time the planet turns. You have one telescope slot left.','С каждым оборотом планеты берег меняет цвет. Остался один сеанс наблюдений.'],
    a:[['Revisit at dawn','Снять на рассвете'],['The color returns','Цвет вернулся'],['The pattern repeats at the same local hour. Sun angle is back on the list of possible causes.','В тот же местный час рисунок повторился. Возможно, дело в угле освещения.']],
    b:[['Try infrared','Перейти в ИК'],['Under the clouds','Под облаками'],['The infrared map shows a cloud bank crossing the coast. The origin of the color is still open.','На инфракрасной карте облака проходят над берегом. Причина смены цвета пока неясна.']]
  },
  code: {
    art:[10,28,43],
    title:['The reboot loop','Цикл перезагрузки'],
    prompt:['The camera crashes again on frame 17. Only one command can reach the probe before blackout.','Камера снова зависла на кадре 17. До потери связи зонд примет одну команду.'],
    a:[['Skip frame 17','Пропустить кадр'],['Survey resumed','Съёмка продолжена'],['Frame 18 lands cleanly. The survey moves on, leaving a single blank tile and an unresolved bug.','Кадр 18 записан. Съёмка продолжается, но на карте пробел, а ошибка осталась.']],
    b:[['Capture the trace','Записать трассу'],['A reproducible fault','Ошибка повторилась'],['The trace catches a buffer filling twice. The survey pauses, but the ground team can now replay the failure.','Видно, как буфер заполняется дважды. Съёмка стоит, зато на Земле можно повторить сбой.']]
  },
  archive: {
    art:[33,13,42],
    title:['An old sky changes','Старое небо изменилось'],
    prompt:['A new pipeline finds a moving dot in last year’s data. There’s time for one comparison before the team meets.','Новая программа нашла движущуюся точку на прошлогодних снимках. До встречи команды есть время на одну проверку.'],
    a:[['Run the old build','Старая версия'],['Lost in a filter','Потеря в фильтре'],['The old filter removes the dot with the noise. You know why the catalogs disagree, but not what moved.','Старый фильтр удаляет точку вместе с шумом. Причина расхождения ясна, природа объекта пока нет.']],
    b:[['Check another night','Другая ночь'],['Two positions','Две позиции'],['A second image puts the dot farther east. The two points give the telescope a direction to search tonight.','На втором снимке точка восточнее. Теперь известно, куда направить телескоп сегодня ночью.']]
  },
  distributed: {
    art:[45,30,17,44],
    title:['Two skies disagree','Две разные карты'],
    prompt:['Two satellites report different positions for the same star. The relay link is about to close.','Два спутника передали разные координаты одной звезды. Канал связи скоро закроется.'],
    a:[['Keep both readings','Хранить обе'],['A double star','Двойная звезда'],['The raw records fill the link. Later, a sharper image resolves two stars where the catalog listed one.','Записи заняли весь канал. Позже на чётком снимке видны две звезды там, где каталог указывал одну.']],
    b:[['Send the midpoint','Передать среднее'],['A ghost coordinate','Призрачная точка'],['Every node agrees on a single position. The next telescope points into the gap between two stars.','Все узлы согласовали одну позицию. Следующий телескоп смотрит в промежуток между двумя звёздами.']]
  }
};

export function decisionFor(topic:string, seed:number, original:string) {
  const decision = decisions[topic as keyof typeof decisions];
  const art = decision.art.map(i => scenes[i-1]!).filter(src => src !== original);
  return { ...decision, image:art[hash(seed,27)%art.length]! };
}
