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
      { level: 1, type: 'Пассивно', name: 'Кровавая метка', icon: '<img src="./img/schools/icons/blood-r1.png" alt="Кровавая метка" class="rank-icon" />', desc: '1 раз в раунд при нанесении урона — накладываешь на цель стаки <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечение]</a> в количестве = <span class="formula">Ранг [C]</span>.' },
      { level: 2, type: '2 AP, 1/раунд', name: 'Удар Смерти', icon: '<img src="./img/schools/icons/blood-r2.png" alt="Удар Смерти" class="rank-icon" />', desc: 'Атака оружием ближнего боя (<span class="formula">урон оружия + хил 1d6 + Ранг [C]</span> (<span class="formula">2d6 + Ранг [C]</span> если на цели есть <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечение]</a>)). Можно как реакцию при атаке врага в ближнем бою (если не использовал в свой ход).' },
      { level: 3, type: '3 AP, 1/бой', name: 'Кровавый Фонтан', icon: '<img src="./img/schools/icons/blood-r3.png" alt="Кровавый Фонтан" class="rank-icon" />', desc: 'Все враги с <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечением]</a> в радиусе 3 гексов получают урон = <span class="formula">стаки × (2 + Ранг [C])</span>, теряют статус. Хил 100% от суммы.' },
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
        desc: 'В начале боя ты <b>зажигаешься</b>: получаешь стаки <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> на себя = <span class="formula">Ранг [L]</span>.<br />Каждый раз, накладывая <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожог]</a> на цель, ты получаешь столько же стаков <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> на себя (до максимума = <span class="formula">Ранг [L]</span>).<br /><br />Пока на тебе горит хотя бы 1 стак <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a>, ты получаешь:<br />• чистый урон по себе = стакам;<br />• +огненный урон к атакам = стакам;<br />• все атаки игнорируют ЛЮБОЕ DR цели = стакам;<br />• порог критического удара снижен на 1 за каждый стак.'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд',
        name: 'Возгорание',
        icon: '<img src="./img/schools/icons/flame-r2.png" alt="Возгорание" class="rank-icon" />',
        desc: 'Атака любым оружием (ближний/дальний бой, магия) + <span class="formula">1d6 + Ранг [L]</span>. При попадании и нанесении хотя бы 1 урона накладывает на цель стаки <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> = <span class="formula">Ранг [L]</span>.'
      },
      {
        level: 3,
        type: '3 AP, 1/бой',
        name: 'Катаклизм',
        icon: '<img src="./img/schools/icons/flame-r3.png" alt="Катаклизм" class="rank-icon" />',
        desc: 'Сбрасываешь все стаки <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a>. Все в радиусе 2 гекса (враги, союзники, ты) получают чистый огненный урон = <span class="formula">стаки × (3 + Ранг [L])</span>. Кастер получает ПОЛОВИНУ этого урона (округление вниз), союзники и враги — полный. Все враги в радиусе получают <a class="status-tag status-madness" href="statuses.html#status-madness">[Безумие]</a> = <span class="formula">Ранг [L]</span> стаков (макс 3). После сброса на тебе 0 стаков.'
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
        desc: 'Полный иммунитет к <a class="status-tag status-poison" href="statuses.html#status-poison">[Яд]</a>. Когда любое существо умирает на соседнем гексе: восстанавливаешь <span class="formula">Ранг [A] + 1d6</span> HP и получаешь 1 стак <a class="status-tag status-rage" href="statuses.html#status-rage">[Раж]</a>.'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд',
        name: 'Натиск',
        icon: '<img src="./img/schools/icons/carnivore-r2.png" alt="Натиск" class="rank-icon" />',
        desc: 'Прыжок на расстояние до <span class="formula">Ранг [E]</span> гексов и атака оружием ближнего боя (<span class="formula">урон оружия + Ранг [A]</span>). Если HP цели ≤ 50%, кости урона оружия умножаются на <span class="formula">Ранг [A]</span> (например, <span class="formula">1d8 → 1d8 * Ранг [A]</span>).'
      },
      {
        level: 3,
        type: '3 AP, 1/бой',
        name: 'Казнь',
        icon: '<img src="./img/schools/icons/carnivore-r3.png" alt="Казнь" class="rank-icon" />',
        desc: 'Атака оружием ближнего боя. Наносит цели урон <span class="formula">урон оружия × 2 + 1d8</span> (игнорирует P.DR). Если HP цели ≤ 50%, урон увеличивается до <span class="formula">урона оружия × 2 + (1d8 × Ранг [A])</span>. Если цель умирает: получаешь <a class="status-tag status-ecstasy" href="statuses.html#status-ecstasy">[Экстаз]</a> на <span class="formula">1 × Ранг [E]</span> хода, а пассивка «Вечный голод» срабатывает 3 раза. Если цель выживает: получает <a class="status-tag status-knockdown" href="statuses.html#status-knockdown">[Нокдаун]</a>.'
      }
    ]
  },
  {
    id: 'carnage',
    name: 'Carnage Mastery',
    en: 'MELEE · BURST · BLEED',
    stats: ['S', 'A'],
    color: '#B82538',
    emblem: 'carnage',
    status: 'ready',
    quote: 'Кровь — единственный язык, который понимают все.',
    ranks: [
      {
        level: 1,
        type: 'Пассивно',
        name: 'Кровавый азарт',
        desc: 'Каждый раз, когда ты наносишь урон по цели с <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечением]</a>, восстанавливаешь <span class="formula">Ранг [A]</span> HP. В начале боя накладываешь на себя 1 стак <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечения]</a> — ярость требует жертвы.'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд',
        name: 'Мясорубка',
        desc: 'Две атаки оружием ближнего боя подряд (<span class="formula">урон оружия + Ранг [S]</span> каждая). Каждое попадание накладывает 1 стак <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечения]</a>. Против цели с <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечением]</a> обе атаки получают <span class="formula">+1d6</span> урона.'
      },
      {
        level: 3,
        type: '3 AP, 1/бой',
        name: 'Кровавая бойня',
        desc: 'Удар по всем врагам в радиусе 1 гекса: <span class="formula">урон оружия + Ранг [S] + стаки [Кровотечения] × 2</span>. Все задетые получают 2 стака <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечения]</a>. Ты восстанавливаешь HP = половине нанесённого урона (округление вниз).'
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
];
