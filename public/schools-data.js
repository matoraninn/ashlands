const SCHOOLS_DATA = [
  {
    id: 'blood',
    name: 'Blood Mastery',
    en: 'Магия Крови',
    stats: ['E', 'C'],
    color: '#c4473a',
    art: '/img/schools/blood-full.png',
    thumb: '/img/schools/blood-thumb.png',
    status: 'ready',
    quote: 'Власть над витальной энергией. Кровь подчиняется только сильнейшей воле.',
    ranks: [
      { level: 1, type: 'Пассивно', name: 'Алая связь', desc: '1 раз в раунд при нанесении урона — накладываешь на цель стаки <a class="status-tag status-bleeding" href="rulebook.html#status-bleeding">[Кровотечение]</a> в количестве = Ранг [C] (макс. 3 на цель).' },
      { level: 2, type: '2 AP, 1/раунд', name: 'Удар Смерти', desc: 'Атака оружием ближнего боя + хил 1d6 + Ранг [C] (2d6 + Ранг [C] если на цели есть <a class="status-tag status-bleeding" href="rulebook.html#status-bleeding">[Кровотечение]</a>). Можно как реакцию при атаке врага в ближнем бою (если не использовал в свой ход). Лимит: 1 раз за раунд.' },
      { level: 3, type: '3 AP, 1/бой', name: 'Кровавый Фонтан', desc: 'Все враги с <a class="status-tag status-bleeding" href="rulebook.html#status-bleeding">[Кровотечением]</a> в радиусе 3 гексов получают урон = стаки × (2 + Ранг [C]), теряют статус. Хил 100% от суммы.' },
    ],
  },
  {
    id: 'flame',
    name: 'Flame Mastery',
    en: 'Пиромантия',
    stats: ['I', 'E'],
    color: '#ff6b35',
    status: 'soon',
    quote: 'В разработке...',
    ranks: [],
  },
];
