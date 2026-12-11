const SCHOOLS_DATA = [
  {
    id: 'blood',
    name: 'Blood Mastery',
    en: 'MELEE · DRAIN · SUSTAIN',
    stats: ['E', 'C'],
    color: '#a01038',
    art: './img/schools/blood-full.png',
    thumb: './img/schools/blood-thumb.png',
    status: 'ready',
    quote: 'Власть над витальной энергией. Кровь подчиняется только сильнейшей воле.',
    ranks: [
      { level: 1, type: 'Пассивно', name: 'Кровавая метка', icon: '<img src="./img/schools/icons/blood-r1.png" alt="Кровавая метка" class="rank-icon" />', desc: 'При нанесении урона атакой или активной способностью (включая AoE и сплеш-урон от пассивок) — накладываешь на цель стаки <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечение]</a> в количестве = <span class="formula">Ранг [C]</span>. Максимум 3 стака на каждую цель.' },
      { level: 2, type: '2 AP, 1/раунд', name: 'Удар Смерти', icon: '<img src="./img/schools/icons/blood-r2.png" alt="Удар Смерти" class="rank-icon" />', desc: 'Атака оружием ближнего боя. Урон атаки + хил <span class="formula">1d6 + Ранг [E]</span>. Если на цели есть <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечение]</a> — хил удваивается (<span class="formula">2d6 + Ранг [E]</span>). Можно как реакцию при атаке врага в ближнем бою (если не использовал в свой ход).' },
      { level: 3, type: '3 AP, 1/бой, радиус 3 гекса', name: 'Кровавый Фонтан', icon: '<img src="./img/schools/icons/blood-r3.png" alt="Кровавый Фонтан" class="rank-icon" />', desc: 'Все враги с <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечением]</a> в радиусе 3 гексов получают урон = <span class="formula">стаки × (2 + Ранг [C] + Ранг [E])</span>, теряют статус. Хил 100% от суммы урона.' },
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
        name: 'Самосожжение',
        icon: '<img src="./img/schools/icons/flame-r1.png" alt="Самосожжение" class="rank-icon" />',
        desc: 'В начале боя ты <b>зажигаешься</b>: получаешь стаки <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> на себя = <span class="formula">Ранг [L]</span>.<br />Каждый раз, накладывая <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожог]</a> на цель, ты получаешь столько же стаков <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> на себя (до максимума = <span class="formula">Ранг [L]</span>).<br /><br />Пока на тебе горит хотя бы 1 стак <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a>, ты получаешь:<br />• чистый урон по себе = стакам;<br />• +огненный урон к атакам = стакам;<br />• все атаки игнорируют ЛЮБОЕ DR цели = стакам;<br />• порог критического удара снижен на 1 за каждый стак.'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд',
        name: 'Возгорание',
        icon: '<img src="./img/schools/icons/flame-r2.png" alt="Возгорание" class="rank-icon" />',
        desc: 'Атака любым оружием. Урон атаки + <span class="formula">1d6 + Ранг [L]</span>. При попадании и нанесении хотя бы 1 урона накладывает на цель стаки <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> = <span class="formula">Ранг [L]</span>. Если атака оказывается критической, урон возрастает не в 2, а в 3 раза, а цель получает 1 стак <a class="status-tag status-madness" href="statuses.html#status-madness">[Безумия]</a>.'
      },
      {
        level: 3,
        type: '3 AP, 1/бой, радиус 2 гекса',
        name: 'Катаклизм',
        icon: '<img src="./img/schools/icons/flame-r3.png" alt="Катаклизм" class="rank-icon" />',
        desc: 'Ты сбрасываешь все стаки <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> с себя. Все существа в радиусе 2 гексов получают магический огненный урон = <span class="formula">текущие стаки [Ожога] × (4 + Ранг [L])</span>. Ты получаешь 25% от этого урона (округление вниз) в виде чистого урона по себе, остальные получают 100%. Все враги в радиусе получают статус <a class="status-tag status-madness" href="statuses.html#status-madness">[Безумие]</a> = <span class="formula">Ранг [E]</span> стаков.'
      }
    ]
  },
  {
    id: 'carnivore',
    name: 'Carnivore Mastery',
    en: 'MELEE · FINISHER · MOBILE',
    stats: ['E', 'A'],
    color: '#8B4513',
    art: './img/schools/carnivore-full.png',
    thumb: './img/schools/carnivore-thumb.png',
    status: 'ready',
    quote: 'Мясо не портится в желудке того, кто знает, где оно живое.',
    ranks: [
      {
        level: 1,
        type: 'Пассивно',
        name: 'Вечный голод',
        icon: '<img src="./img/schools/icons/carnivore-r1.png" alt="Вечный голод" class="rank-icon" />',
        desc: 'Полный иммунитет к <a class="status-tag status-poison" href="statuses.html#status-poison">[Яд]</a>. Когда любое существо умирает на соседнем гексе: восстанавливаешь <span class="formula">2×Ранг [E] + 1d6</span> HP и получаешь 1 стак <a class="status-tag status-rage" href="statuses.html#status-rage">[Раж]</a>.'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд, радиус 3 гекса',
        name: 'Натиск',
        icon: '<img src="./img/schools/icons/carnivore-r2.png" alt="Натиск" class="rank-icon" />',
        desc: 'Прыжок на расстояние до 3 гексов и атака оружием ближнего боя. Если HP цели ≤ 50%, кости урона атаки умножаются на <span class="formula">Ранг [A]</span> (например, <span class="formula">1d8 + A → (1d8 + A) × Ранг [A]</span>).'
      },
      {
        level: 3,
        type: '3 AP, 1/бой',
        name: 'Казнь',
        icon: '<img src="./img/schools/icons/carnivore-r3.png" alt="Казнь" class="rank-icon" />',
        desc: 'Атака оружием ближнего боя. Наносит цели урон атаки <span class="formula">× 2 + 1d8</span> (игнорирует P.DR). Если HP цели ≤ 50%, урон увеличивается до <span class="formula">урона оружия × 2 + (1d8 × Ранг [A])</span>. Если цель умирает: получаешь <a class="status-tag status-ecstasy" href="statuses.html#status-ecstasy">[Экстаз]</a> на <span class="formula">1 × Ранг [E]</span> хода, а пассивка «Вечный голод» срабатывает 3 раза. Если цель выживает: получает <a class="status-tag status-knockdown" href="statuses.html#status-knockdown">[Нокдаун]</a>.'
      }
    ]
  },
  {
    id: 'carnage',
    name: 'Carnage Mastery',
    en: 'MELEE · BURST · BLEED',
    stats: ['S', 'A'],
    color: '#d92b3a',
    emblem: 'carnage',
    status: 'ready',
    quote: 'Кровь — единственный язык, который понимают все.',
    ranks: [
      {
        level: 1,
        type: 'Пассивно',
        name: 'Мясорубка',
        icon: '<img src="./img/schools/icons/carnage-r1.png" alt="Мясорубка" class="rank-icon" />',
        desc: 'Атаки ближнего боя бьют конусом (цель + 2 соседних гекса). Основная цель получает полный урон атаки. Соседи получают урон = <span class="formula">Ранг [S] + 1</span>. Этот сплеш-урон игнорирует P.DR и True DR цели. Только на базовую атаку, не на реакции и спецприёмы.'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд',
        name: 'Дикая Ярость',
        icon: '<img src="./img/schools/icons/carnage-r2.png" alt="Дикая Ярость" class="rank-icon" />',
        desc: 'Входишь в состояние берсерка на <span class="formula">Ранг [A]</span> ходов. Получаешь +2 к урону и −2 к увороту (статус <a class="status-tag status-frenzy" href="statuses.html#status-frenzy">[Неистовство]</a>).'
      },
      {
        level: 3,
        type: '3 AP, 1/бой, радиус 1 гекс',
        name: 'Вихрь',
        icon: '<img src="./img/schools/icons/carnage-r3.png" alt="Вихрь" class="rank-icon" />',
        desc: 'Ты наносишь <span class="formula">1 × Ранг [A]</span> ударов по всем врагам в радиусе 1 гекса (до 6 целей). Урон по каждой цели = <span class="formula">(урон базовой атаки)/2 + Ранг [S]</span>. Все пораженные цели получают статус <a class="status-tag status-cripple" href="statuses.html#status-cripple">[Увечье]</a> (−2 к увороту на 1 раунд, макс. 3 стака).'
      }
    ]
  },
  /* ===== ЗАГОТОВКИ (муляжи): карточки видны, внутренние страницы — «В разработке» ===== */
  {
    id: 'venom',
    name: 'Venom Mastery',
    en: 'AGILE · POISON · DEBUFF',
    stats: ['I', 'A'],
    color: '#389852',
    emblem: 'venom',
    status: 'wip',
    quote: 'Яд не спрашивает разрешения. Он просто ждёт.',
    ranks: [],
  },
  {
    id: 'abyss',
    name: 'Abyss Mastery',
    en: 'MIND · FEAR · MADNESS',
    stats: ['P', 'L'],
    color: '#7B4B94',
    emblem: 'abyss',
    status: 'wip',
    quote: 'Тот, кто смотрит в бездну, слышит, как она смотрит в ответ.',
    ranks: [],
  },
  {
    id: 'martyr',
    name: 'Martyr Mastery',
    en: 'MELEE · BERSERK · HIGH RISK',
    stats: ['S', 'E'],
    color: '#5C768D',
    emblem: 'martyr',
    status: 'wip',
    quote: 'Боль — это не наказание. Это счёт, который ты выставляешь сам.',
    ranks: [],
  },
  {
    id: 'blight',
    name: 'Blight Mastery',
    en: 'CASTER · DOT · DEBUFF',
    stats: ['I', 'C'],
    color: '#7A8B2E',
    emblem: 'blight',
    status: 'wip',
    quote: 'Всё, к чему прикоснулась порча, уже не вернётся прежним.',
    ranks: [],
  },
  {
    id: 'chimera',
    name: 'Chimera Mastery',
    en: 'TANK · MUTATION · ADAPTIVE',
    stats: ['E', 'I'],
    color: '#A85D63',
    emblem: 'chimera',
    status: 'wip',
    quote: 'Тело — глина. Тот, кто не боится лепить, выживет.',
    ranks: [],
  },
  {
    id: 'steel',
    name: 'Steel Mastery',
    en: 'MELEE · ARMOR · FRONTLINE',
    stats: ['S', 'P'],
    color: '#9AA6B2',
    emblem: 'steel',
    status: 'wip',
    quote: 'Сталь не спорит с ударом. Она его принимает.',
    ranks: [],
  },
  {
    id: 'deadeye',
    name: 'Deadeye Mastery',
    en: 'RANGED · PRECISION · CRIT',
    stats: ['P', 'A'],
    color: '#4B89AC',
    emblem: 'deadeye',
    status: 'wip',
    quote: 'Один вдох. Один выстрел. Больше не потребуется.',
    ranks: [],
  },
  {
    id: 'duelist',
    name: 'Duelist Mastery',
    en: 'MELEE · AGILE · PARRY',
    stats: ['C', 'A'],
    color: '#1E7882',
    emblem: 'duelist',
    status: 'wip',
    quote: 'Клинок не побеждает — побеждает тот, кто знает, когда его опустить.',
    ranks: [],
  },
  {
    id: 'beast',
    name: 'Beast Mastery',
    en: 'SUMMON · TRACKER · SYNERGY',
    stats: ['P', 'C'],
    color: '#2E6B56',
    emblem: 'beast',
    status: 'wip',
    quote: 'Зверь не служит — он идёт рядом. Пока ты идёшь туда же.',
    ranks: [],
  },
];
