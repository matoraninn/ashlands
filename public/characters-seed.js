/**
 * characters-seed.js — тестовые данные для проверки системы доступа.
 *
 * Подключается ТОЛЬКО на странице /seed.html. В обычные страницы не входит.
 *
 * Что делает:
 *   1. создаёт двух персонажей с фиксированными кодами (ASH-4821, ASH-7364);
 *   2. показывает их коды и ссылки для проверки;
 *   3. даёт кнопку «Стереть все данные» для чистого старта.
 */
(function (global) {
  "use strict";

  const Store = global.CharactersStore;
  const LS_KEY = "ashlands.characters.v1";

  const DEMO = [
    {
      id: "c_demo_ash_4821",
      access_code: "ASH-4821",
      name: "Ржавый Клинок",
      level: 4,
      stats_special: { S: 6, P: 4, E: 5, C: 2, I: 3, A: 5, L: 4 },
      masteries: ["blood", "carnivore"],
      inventory: [
        { item: "Зубчатый тесак", qty: "1" },
        { item: "Бинт пропитанный пеплом", qty: "3" },
        { item: "Фляга мутной воды", qty: "1" },
      ],
      notes: "",
      portrait_url: null,
      race: "1",
      race_bonus: "",
      school: "0",
      tarot: "0",
      origin: {
        story: "Вырос в пепельных трущобах у стен Старого Улья. Помнит только дым, ржавчину и голос матери, зовущий из горящего дома.",
        look: "Высокий, жилистый. Левая рука от запястья до локтя покрыта шрамами от ожогов. Глаза цвета мутного стекла.",
        goal: "Найти того, кто поджёг квартал. И задать ему один вопрос.",
      },
      gear: { right: "Зубчатый тесак", left: "Баклер", armor: "Стёганый жилет", purse: "240" },
    },
    {
      id: "c_demo_ash_7364",
      access_code: "ASH-7364",
      name: "Тихая Сестра",
      level: 2,
      stats_special: { S: 2, P: 6, E: 3, C: 5, I: 6, A: 4, L: 5 },
      masteries: ["abyss"],
      inventory: [
        { item: "Костяной нож", qty: "1" },
        { item: "Сушёные травы", qty: "5" },
      ],
      notes: "",
      portrait_url: null,
      race: "0",
      race_bonus: "",
      school: "1",
      tarot: "6",
      origin: {
        story: "Служила при храме, пока тот не сгорел. Теперь слушает то, что осталось после людей.",
        look: "Худая, замотанная в серые тряпки. Лицо скрыто капюшоном, видны только бледные губы.",
        goal: "Понять, почему бездна отвечает именно ей.",
      },
      gear: { right: "Костяной нож", left: "", armor: "Лохмотья", purse: "15" },
    },
  ];

  function writeDemo() {
    const now = new Date().toISOString();
    const recs = DEMO.map(d => Object.assign({}, d, {
      created_at: now,
      updated_at: now,
    }));
    localStorage.setItem(LS_KEY, JSON.stringify(recs));
    localStorage.removeItem("ashlands.session.v1");
    return recs;
  }

  function wipe() {
    localStorage.removeItem(LS_KEY);
    localStorage.removeItem("ashlands.session.v1");
  }

  global.CharactersSeed = { DEMO, writeDemo, wipe };
})(window);
