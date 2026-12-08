const SCHOOLS_DATA = [
  {
    id: 'blood',
    name: 'Blood Mastery',
    en: 'MELEE · DRAIN · SUSTAIN',
    stats: ['E', 'C'],
    color: '#c4473a',
    art: './img/schools/blood-full.png',
    thumb: './img/schools/blood-thumb.png',
    status: 'ready',
    quote: 'Власть над витальной энергией. Кровь подчиняется только сильнейшей воле.',
    ranks: [
      { level: 1, type: 'Пассивно', name: 'Кровавая метка', icon: '<img src="./img/schools/icons/blood-r1.png" alt="Кровавая метка" class="rank-icon" />', desc: '1 раз в раунд при нанесении урона — накладываешь на цель стаки <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечение]</a> в количестве = Ранг [C].' },
      { level: 2, type: '2 AP, 1/раунд', name: 'Удар Смерти', icon: '<img src="./img/schools/icons/blood-r2.png" alt="Удар Смерти" class="rank-icon" />', desc: 'Атака оружием ближнего боя + хил 1d6 + Ранг [C] (2d6 + Ранг [C] если на цели есть <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечение]</a>). Можно как реакцию при атаке врага в ближнем бою (если не использовал в свой ход).' },
      { level: 3, type: '3 AP, 1/бой', name: 'Кровавый Фонтан', icon: '<img src="./img/schools/icons/blood-r3.png" alt="Кровавый Фонтан" class="rank-icon" />', desc: 'Все враги с <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечением]</a> в радиусе 3 гексов получают урон = стаки × (2 + Ранг [C]), теряют статус. Хил 100% от суммы.' },
    ],
  },
  {
    id: 'flame',
    name: 'Flame Mastery',
    en: 'HYBRID · HAZARD · HIGH RISK',
    stats: ['E', 'L'],
    color: '#ff6b35',
    art: './img/schools/flame-full.png',
    thumb: './img/schools/flame-thumb.png',
    status: 'ready',
    quote: 'Пламя не знает пощады. Оно жжёт и своих, и чужих — но мастер владеет обоими.',
    ranks: [
      {
        level: 1,
        type: 'Пассивно',
        name: 'Жертвенный огонь',
        icon: '<img src="./img/schools/icons/flame-r1.png" alt="Жертвенный огонь" class="rank-icon" />',
        desc: 'В начале боя ты <b>зажигаешься</b>: получаешь стаки <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> на себя = Ранг [L] (макс. 3).<br />Каждый раз, накладывая <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожог]</a> на цель, ты получаешь столько же стаков <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> на себя (до максимума = Ранг [L]).<br />В конце каждого хода стаки <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> на тебе спадают на 1.<br /><br />Пока на тебе горит хотя бы 1 стак <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a>, ты получаешь:<br />• чистый урон по себе = стакам (в конце хода);<br />• +огненный урон к атакам = стакам;<br />• все атаки игнорируют ЛЮБОЕ DR цели = стакам;<br />• порог критического удара снижен на 1 за каждый стак.'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд',
        name: 'Возгорание',
        icon: '<img src="./img/schools/icons/flame-r2.png" alt="Возгорание" class="rank-icon" />',
        desc: 'Атака любым оружием (ближний/дальний бой, магия): урон 1d6 + Ранг [L]. При попадании и нанесении хотя бы 1 урона накладывает на цель стаки <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> = Ранг [L] (макс 3 на цель); по пассивке ты получаешь столько же стаков на себя. Можно как реакцию на атаку врага в радиусе досягаемости. Лимит: 1 раз за раунд.'
      },
      {
        level: 3,
        type: '3 AP, 1/бой',
        name: 'Катаклизм',
        icon: '<img src="./img/schools/icons/flame-r3.png" alt="Катаклизм" class="rank-icon" />',
        desc: 'Сбрасываешь все стаки <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a>. Все в радиусе 2 гекса (враги, союзники, ты) получают чистый огненный урон = стаки × (3 + Ранг [L]). Кастер получает ПОЛОВИНУ этого урона (округление вниз), союзники и враги — полный. Все враги в радиусе получают <a class="status-tag status-madness" href="statuses.html#status-madness">[Безумие]</a> = Ранг [L] стаков (макс 3). После сброса на тебе 0 стаков.'
      }
    ]
  },
  {
    id: 'carnivore',
    name: 'Carnivore Mastery',
    en: 'MELEE · FINISHER · MOBILE',
    stats: ['E', 'A'],
    color: '#8B4513',
    status: 'ready',
    quote: 'Мясо не портится в желудке того, кто знает, где оно живое.',
    ranks: [
      {
        level: 1,
        type: 'Пассивно',
        name: 'Вечный голод',
        icon: '<img src="./img/schools/icons/carnivore-r1.png" alt="Вечный голод" class="rank-icon" />',
        desc: 'Полный иммунитет к <a class="status-tag status-poison" href="statuses.html#status-poison">[Яд]</a>. Когда любое существо умирает на соседнем гексе: восстанавливаешь Ранг [A] + 1d6 HP и получаешь 1 стак <a class="status-tag status-rage" href="statuses.html#status-rage">[Раж]</a>. Каждый стак <a class="status-tag status-rage" href="statuses.html#status-rage">[Раж]</a> даёт +1 к урону. Длительность = количеству стаков. В начале хода спадает 1 стак.'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд',
        name: 'Натиск',
        icon: '<img src="./img/schools/icons/carnivore-r2.png" alt="Натиск" class="rank-icon" />',
        desc: 'Прыжок на расстояние до Ранг [E] гексов и атака экипированным оружием (урон оружия + Ранг [A]). Если HP цели ≤ 50%, кости урона оружия умножаются на Ранг [A] (например, 1d8 → 1d8 * Ранг [A]).'
      },
      {
        level: 3,
        type: '3 AP, 1/бой',
        name: 'Казнь',
        icon: '<img src="./img/schools/icons/carnivore-r3.png" alt="Казнь" class="rank-icon" />',
        desc: 'Наносит цели урон урон_оружия × 2 + 1d8 (игнорирует P.DR). Если HP цели ≤ 50%, урон увеличивается до урона_оружия × 2 + (1d8 × Ранг [A]). Если цель умирает: получаешь <a class="status-tag status-ecstasy" href="statuses.html#status-ecstasy">[Экстаз]</a> на 1 × Ранг [E] хода, а пассивка «Вечный голод» срабатывает 3 раза. Если цель выживает: получает <a class="status-tag status-knockdown" href="statuses.html#status-knockdown">[Нокдаун]</a>.'
      }
    ]
  },
];
