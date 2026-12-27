/*
 * Галерея Таро — 22 Старших Аркана.
 *
 * ЧТО МЕНЯТЬ, КОГДА ЗАЛИВАЕШЬ НОВЫЕ PNG:
 *   найдите нужную карту по id и поставьте  available: true
 *   (и убедитесь, что файл ./img/tarot/tarotN.png лежит на месте).
 *   available: false = карта показывается закрытой заглушкой.
 *
 * Поля:
 *   id        — 0..21, совпадает с номером файла tarotN.png
 *   numeral   — римская цифра для заглушки и заголовка
 *   name      — название по русской тарологической традиции
 *   en        — английское название (для модалки)
 *   file      — имя файла в public/img/tarot/
 *   available — true = показывать PNG, false = закрытая заглушка
 *   type      — тайминг срабатывания (как в листе персонажа)
 *   bonus     — описание эффекта
 */
const TAROT_CARDS = [
  {
    id: 0, numeral: "0", name: "Шут", en: "The Fool",
    file: "tarot0.png", available: true,
    type: "1 раз за бой",
    bonus: "При выпадении натуральной 1 (крит-промах) на d20 — немедленно перебросить этот кубик."
  },
  {
    id: 1, numeral: "I", name: "Маг", en: "The Magician",
    file: "tarot1.png", available: true,
    type: "Пассивно",
    bonus: "Все ваши атаки древним, стихийным и реликтовым оружием наносят +2 к урону."
  },
  {
    id: 2, numeral: "II", name: "Верховная Жрица", en: "The High Priestess",
    file: "tarot2.png", available: true,
    type: "1 раз за бой (Реакция, 0 AP)",
    bonus: "Когда враг выбрасывает натуральную 20 (крит) по вам или союзнику на соседнем гексе — обратить этот бросок в натуральную 1 (крит-промах)."
  },
  {
    id: 3, numeral: "III", name: "Императрица", en: "The Empress",
    file: "tarot3.png", available: true,
    type: "Пассивно",
    bonus: "Любое лечение (бинты, притирки, экстракты, вампиризм), которое применяете вы или на вас, восстанавливает на +3 HP больше."
  },
  {
    id: 4, numeral: "IV", name: "Император", en: "The Emperor",
    file: "tarot4.png", available: true,
    type: "Пассивно + 1 раз за бой (0 AP)",
    bonus: "Порог VATS навсегда увеличен на <b>+3 к Выносливости</b>. Снять все дебаффы с себя."
  },
  {
    id: 5, numeral: "V", name: "Иерофант", en: "The Hierophant",
    file: "tarot5.png", available: true,
    type: "Пассивно + 1 раз за бой (Реакция, 0 AP)",
    bonus: "Полный иммунитет к <a class=\"status-tag status-madness\" href=\"statuses.html#status-madness\">[Безумию]</a>, <a class=\"status-tag status-fear\" href=\"statuses.html#status-fear\">[Страху]</a> и <a class=\"status-tag status-confusion\" href=\"statuses.html#status-confusion\">[Смятению]</a>. Снять все дебаффы с одного союзника на соседнем гексе."
  },
  {
    id: 6, numeral: "VI", name: "Влюблённые", en: "The Lovers",
    file: "tarot6.png", available: true,
    type: "Пассивно",
    bonus: "Пока вы находитесь на соседнем гексе хотя бы с одним союзником, вы и один союзник на выбор получаете +1 к Броне (DR). Бонус не стакается при нескольких союзниках рядом."
  },
  {
    id: 7, numeral: "VII", name: "Колесница", en: "The Chariot",
    file: "tarot7.png", available: true,
    type: "Пассивно",
    bonus: "Скорость перемещения навсегда увеличена на +1 гекс за каждое потраченное AP."
  },
  {
    id: 8, numeral: "VIII", name: "Сила", en: "Strength",
    file: "tarot8.png", available: true,
    type: "Пассивно",
    bonus: "Диапазон критического удара для любого оружия расширяется на +1 (например, критует на 19–20 вместо 20)."
  },
  {
    id: 9, numeral: "IX", name: "Отшельник", en: "The Hermit",
    file: "tarot9.png", available: true,
    type: "Пассивно",
    bonus: "Если в радиусе 3 гексов нет союзников: +2 к броскам на попадание (d20) и +1 к Уклонению."
  },
  {
    id: 10, numeral: "X", name: "Колесо Фортуны", en: "Wheel of Fortune",
    file: "tarot10.png", available: true,
    type: "Начало боя",
    bonus: "В начале боя бросок d20: при 16–20 (джекпот) вы получаете +1 AP в начале каждого хода ДО КОНЦА БОЯ."
  },
  {
    id: 11, numeral: "XI", name: "Справедливость", en: "Justice",
    file: "tarot11.png", available: true,
    type: "Пассивно",
    bonus: "+2 к урону любыми атаками против противников, чей Уровень строго выше вашего."
  },
  {
    id: 12, numeral: "XII", name: "Повешенный", en: "The Hanged Man",
    file: "tarot12.png", available: true,
    type: "1 раз за бой (Реакция, 0 AP)",
    bonus: "Когда по вам попадает любая атака, полностью свести входящий урон от этого удара к 0 («перетерпел»)."
  },
  {
    id: 13, numeral: "XIII", name: "Смерть", en: "Death",
    file: "tarot13.png", available: true,
    type: "1 раз за бой",
    bonus: "При получении смертельного урона здоровье останавливается на 1 HP, и вы мгновенно проводите бесплатную контратаку (0 AP)."
  },
  {
    id: 14, numeral: "XIV", name: "Умеренность", en: "Temperance",
    file: "tarot14.png", available: true,
    type: "1 раз за ход",
    bonus: "Первое перемещение ровно на 1 гекс за ваш ход стоит 0 AP (вместо 1 AP)."
  },
  {
    id: 15, numeral: "XV", name: "Дьявол", en: "The Devil",
    file: "tarot15.png", available: true,
    type: "1 раз за раунд",
    bonus: "Убийство врага на соседнем с вами гексе мгновенно возвращает 1 AP."
  },
  {
    id: 16, numeral: "XVI", name: "Башня", en: "The Tower",
    file: "tarot16.png", available: true,
    type: "Пассивно",
    bonus: "Все ваши атаки навсегда игнорируют 1 пункт Брони цели (DR 1)."
  },
  {
    id: 17, numeral: "XVII", name: "Звезда", en: "The Star",
    file: "tarot17.png", available: true,
    type: "Пассивно",
    bonus: "Постоянный бонус +2 ко всем броскам на попадание (d20) для любого типа оружия, включая прицельные удары V.A.T.S."
  },
  {
    id: 18, numeral: "XVIII", name: "Луна", en: "The Moon",
    file: "tarot18.png", available: true,
    type: "Пассивно",
    bonus: "Базовое Уклонение навсегда увеличивается на +1 (становится 9 + Ловкость)."
  },
  {
    id: 19, numeral: "XIX", name: "Солнце", en: "The Sun",
    file: "tarot19.png", available: true,
    type: "1-й раунд боя",
    bonus: "В 1-м раунде любого боя: +3 к броскам на попадание (d20) и +1 гекс к дистанции каждого шага за AP."
  },
  {
    id: 20, numeral: "XX", name: "Суд", en: "Judgement",
    file: "tarot20.png", available: true,
    type: "Пассивно",
    bonus: "Шипы воздаяния: когда враг на соседнем гексе промахивается по вам в ближнем бою, он получает чистый урон, равный вашему Уровню."
  },
  {
    id: 21, numeral: "XXI", name: "Мир", en: "The World",
    file: "tarot21.png", available: true,
    type: "1 раз за бой",
    bonus: "В свой ход активировать способность и мгновенно получить +2 AP в текущий пул действий."
  },
];
