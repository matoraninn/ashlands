const SCHOOLS_DATA = [
  {
    id: 'blood',
    name: 'Blood Mastery',
    en: 'MELEE · DRAIN · SUSTAIN',
    enRu: 'Ближний бой · Отток · Выживание',
    stats: ['E', 'C'],
    color: '#a01038',
    art: './img/schools/blood-full.png',
    thumb: './img/schools/blood-thumb.png',
    status: 'ready',
    quote: 'Власть над витальной энергией. Кровь подчиняется только сильнейшей воле.',
    ranks: [
      { level: 1, type: 'Пассивно, Чистый', name: 'Кровавая метка', icon: '<img src="./img/schools/icons/blood-r1.png" alt="Кровавая метка" class="rank-icon" />', desc: 'При нанесении урона атакой или активной способностью (включая AoE и сплеш-урон от пассивок) — накладываешь на цель стаки <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечение]</a> в количестве = <span class="formula">Ранг [C]</span>. Максимум 3 стака на каждую цель.' },
      { level: 2, type: '2 AP, 1/раунд, Физический', name: 'Удар Смерти', icon: '<img src="./img/schools/icons/blood-r2.png" alt="Удар Смерти" class="rank-icon" />', desc: 'Атака оружием ближнего боя. Наносит урон атаки и восстанавливает <span class="formula">1d6</span> HP. Если на цели есть <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечение]</a>, восстановление здоровья увеличивается до <span class="formula">Ранг [E]d6</span> (количество кубов d6 равно Рангу [E]). Можно использовать как реакцию при атаке врага в ближнем бою (если не использовал в свой ход). <br /><br /><b>Перенаправление:</b> Если этот хил превышает твоё текущее HP (оверхил), разница превращается в <a class="status-tag status-shield" href="statuses.html#status-shield">[Щит]</a> для одного союзника в радиусе 1 гекса (ты выбираешь кого).' },
      { level: 3, type: '3 AP, 1/бой, Чистый', name: 'Кровавый Фонтан', icon: '<img src="./img/schools/icons/blood-r3.png" alt="Кровавый Фонтан" class="rank-icon" />', desc: 'Все враги с <a class="status-tag status-bleeding" href="statuses.html#status-bleeding">[Кровотечением]</a> в радиусе 3 гексов получают урон = <span class="formula">стаки × (2 + Ранг [C] + Ранг [E])</span>, теряют статус. Хил 100% от суммы урона. <br/><br/><b>Поток крови:</b> Сначала хилишься ты (до максимума HP), затем весь оверхил распределяется поровну между всеми союзниками в радиусе 3 гексов как <a class="status-tag status-shield" href="statuses.html#status-shield">[Щит]</a>.' },
    ],
  },
  {
    id: 'flame',
    name: 'Flame Mastery',
    en: 'HYBRID · HAZARD · HIGH RISK',
    enRu: 'Гибрид · Опасность · Высокий риск',
    stats: ['E', 'L'],
    color: '#ff6b35',
    art: './img/schools/flame-full.png',
    thumb: './img/schools/flame-thumb.png',
    status: 'ready',
    quote: 'Пламя не знает пощады. Оно жжёт и своих, и чужих — но мастер владеет обоими.',
    ranks: [
      {
        level: 1,
        type: 'Пассивно, Чистый/Магический',
        name: 'Самосожжение',
        icon: '<img src="./img/schools/icons/flame-r1.png" alt="Самосожжение" class="rank-icon" />',
        desc: 'В начале боя ты <b>зажигаешься</b>: получаешь стаки <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> на себя = <span class="formula">Ранг [E]</span>.<br />Каждый раз, накладывая <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожог]</a> на цель, ты получаешь столько же стаков <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> на себя (до максимума = <span class="formula">Ранг [E]</span>).<br /><br />Пока на тебе горит хотя бы 1 стак <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a>, ты получаешь:<br />• чистый урон по себе = стакам;<br />• <b>ВЕСЬ урон твоих атак считается Магическим и игнорирует P.DR</b> (учитывает только M.DR и True DR);<br />• +1 магический урон от атаки за каждый стак;<br />• порог критического удара снижен на 1 за каждый стак.<br /><br /><i>Примечание: Любой урон от статусов (включая <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожог]</a>) является Чистым и игнорирует всю защиту.</i>'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд, Магический',
        name: 'Возгорание',
        icon: '<img src="./img/schools/icons/flame-r2.png" alt="Возгорание" class="rank-icon" />',
        desc: 'Атака любым оружием. Урон атаки + <span class="formula">1d6 + Ранг [L]</span>. При попадании и нанесении хотя бы 1 урона накладывает на цель стаки <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> = <span class="formula">Ранг [L]</span>. Если атака оказывается критической, урон возрастает не в 2, а в 3 раза, а цель получает 1 стак <a class="status-tag status-madness" href="statuses.html#status-madness">[Безумия]</a>.'
      },
      {
        level: 3,
        type: '3 AP, 1/бой, Магический + Чистый',
        name: 'Катаклизм',
        icon: '<img src="./img/schools/icons/flame-r3.png" alt="Катаклизм" class="rank-icon" />',
        desc: 'Ты сбрасываешь все стаки <a class="status-tag status-burn" href="statuses.html#status-burn">[Ожога]</a> с себя. Все существа в радиусе 2 гексов получают магический огненный урон = <span class="formula">текущие стаки [Ожога] × (4 + Ранг [L])</span>. Ты получаешь 25% от этого урона (округление вниз) в виде чистого урона по себе, остальные получают 100%. Все враги в радиусе получают статус <a class="status-tag status-madness" href="statuses.html#status-madness">[Безумие]</a> = <span class="formula">Ранг [E]</span> стаков.'
      }
    ]
  },
  {
    id: 'carnivore',
    name: 'Carnivore Mastery',
    en: 'MELEE · FINISHER · TRACKER',
    enRu: 'Ближний бой · Добивание · Выслеживание',
    stats: ['E', 'P'],
    color: '#8B4513',
    art: './img/schools/carnivore-full.png',
    thumb: './img/schools/carnivore-thumb.png',
    status: 'ready',
    quote: 'Мясо не портится в желудке того, кто знает, где оно живое.',
    ranks: [
      {
        level: 1,
        type: 'Пассивно, Наследует оружие',
        name: 'Вечный голод',
        icon: '<img src="./img/schools/icons/carnivore-r1.png" alt="Вечный голод" class="rank-icon" />',
        desc: 'Полный иммунитет к <a class="status-tag status-poison" href="statuses.html#status-poison">[Яд]</a>. Когда любое существо умирает на соседнем гексе: восстанавливаешь <span class="formula">2×Ранг [E] + 1d6</span> HP и получаешь 1 стак <a class="status-tag status-rage" href="statuses.html#status-rage">[Раж]</a>.'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд, Физический',
        name: 'Охотничий инстинкт',
        icon: '<img src="./img/schools/icons/carnivore-r2.png" alt="Охотничий инстинкт" class="rank-icon" />',
        desc: 'Ты совершаешь рывок к цели в радиусе 2 гексов и атакуешь оружием ближнего боя. Если цель имеет HP ≤ 50% — <b>атака автоматически попадает</b> (без броска d20). Урон = базовая атака + <span class="formula">Ранг [P]d6</span>.'
      },
      {
        level: 3,
        type: '3 AP, 1/бой, Физический',
        name: 'Казнь',
        icon: '<img src="./img/schools/icons/carnivore-r3.png" alt="Казнь" class="rank-icon" />',
        desc: 'Атака оружием ближнего боя. Наносит цели урон атаки <span class="formula">× 2 + 1d8</span> (игнорирует P.DR). Если HP цели ≤ 50%, урон увеличивается до <span class="formula">урона оружия × 2 + (1d8 × Ранг [P])</span>. Если цель умирает: получаешь <a class="status-tag status-ecstasy" href="statuses.html#status-ecstasy">[Экстаз]</a> на <span class="formula">1 × Ранг [E]</span> хода, а пассивка «Вечный голод» срабатывает 3 раза. Если цель выживает: получает <a class="status-tag status-knockdown" href="statuses.html#status-knockdown">[Нокдаун]</a>.'
      }
    ]
  },
  {
    id: 'carnage',
    name: 'Carnage Mastery',
    en: 'MELEE · SWEEP · CRIPPLE',
    enRu: 'Ближний бой · Размах · Калечение',
    stats: ['S', 'A'],
    color: '#d92b3a',
    art: './img/schools/carnage-full.png',
    thumb: './img/schools/carnage-thumb.png',
    emblem: 'carnage',
    status: 'ready',
    quote: 'Кровь — единственный язык, который понимают все.',
    ranks: [
      {
        level: 1,
        type: 'Пассивно, Физический/Чистый',
        name: 'Мясорубка',
        icon: '<img src="./img/schools/icons/carnage-r1.png" alt="Мясорубка" class="rank-icon" />',
        desc: 'Атаки ближнего боя бьют конусом (цель + 2 соседних гекса). Основная цель получает полный урон. Соседи получают чистый урон = <span class="formula">Ранг [S]</span> (игнорирует P.DR и True DR). Только на базовую атаку.<br /><br /><b>Адреналин толпы:</b> в начале своего хода, если на соседних гексах есть 2+ врагов, ты бесплатно получаешь 1 стак <a class="status-tag status-frenzy" href="statuses.html#status-frenzy">[Неистовство]</a>.'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд, Физический',
        name: 'Яростный удар',
        icon: '<img src="./img/schools/icons/carnage-r2.png" alt="Яростный удар" class="rank-icon" />',
        desc: 'Соверши атаку ближнего боя. При попадании: получи <a class="status-tag status-frenzy" href="statuses.html#status-frenzy">[Неистовство]</a> = <span class="formula">Ранг [A]</span> стаков (макс 3), наложи на цель <a class="status-tag status-cripple" href="statuses.html#status-cripple">[Увечье]</a> на 1 раунд, восстанови HP = <span class="formula">Ранг [A]</span>. Урон атаки увеличивается на <span class="formula">+Ранг [A]</span>. Если промах — стаки, дебафф и хил не применяются.'
      },
      {
        level: 3,
        type: '3 AP, 1/бой, Физический',
        name: 'Вихрь',
        icon: '<img src="./img/schools/icons/carnage-r3.png" alt="Вихрь" class="rank-icon" />',
        desc: 'Ты совершаешь <span class="formula">Ранг [A]</span> вращательных ударов оружием ближнего боя. Каждый удар поражает всех врагов в радиусе 1 гекса (до 6 целей). Урон за удар по каждой цели = <span class="formula">Ранг [S] + 2</span> (физический). Каждая поражённая цель получает <a class="status-tag status-cripple" href="statuses.html#status-cripple">[Увечье]</a> = <span class="formula">Ранг [A]</span> стаков (макс 3). После использования все твои стаки <a class="status-tag status-frenzy" href="statuses.html#status-frenzy">[Неистовство]</a> сбрасываются до нуля.'
      }
    ]
  },
  {
    id: 'crusader',
    name: 'Crusader Mastery',
    en: 'HYBRID · AURA · SUSTAIN',
    enRu: 'Гибрид · Аура · Выживание',
    stats: ['S', 'C'],
    color: '#C5A059',
    emblem: 'crusader',
    status: 'ready',
    quote: 'Свет не прощает отступников — но и своих не оставляет.',
    ranks: [
      {
        level: 1,
        type: 'Пассивно, Аура',
        name: 'Аура Непоколебимости',
        icon: '<img src="./img/schools/icons/crusader-r1.png" alt="Аура Непоколебимости" class="rank-icon" />',
        desc: 'Ты и все союзники в радиусе 2 гексов получают бонус к P.DR, равный твоему Рангу [S] (1, 2 или 3). Дополнительно, пока союзники находятся в этой ауре, они получают иммунитет к статусу <a class="status-tag status-fear" href="statuses.html#status-fear">[Страх]</a>.'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд, Гибрид',
        name: 'Длань Вершителя',
        icon: '<img src="./img/schools/icons/crusader-r2.png" alt="Длань Вершителя" class="rank-icon" />',
        desc: 'Выбери одно действие: <br />• <b>Священная Кара:</b> Магическая атака по цели в радиусе 3 гексов. При попадании (<span class="formula">d20 + Ранг [C]</span>) наносит <span class="formula">1d8 + Ранг [C]</span> Магического урона (игнорирует P.DR) и накладывает на цель статус <a class="status-tag status-cripple" href="statuses.html#status-cripple">[Увечье]</a> на 1 раунд (−2 к её уклонению). <br />• <b>Милость:</b> Ты или один союзник в радиусе 2 гексов мгновенно восстанавливаете <span class="formula">1d6 + Ранг [C]</span> HP и получаете статус <a class="status-tag status-blessing" href="statuses.html#status-blessing">[Благословение]</a> со стаками, равными <span class="formula">Ранг [C]</span>. (Каждый стак даёт +1 к броску атаки d20 и равен 1 раунду длительности; в конце хода носителя спадает 1 стак).'
      },
      {
        level: 3,
        type: '3 AP, 1/бой, Танк',
        name: 'Жертвенный Бастион',
        icon: '<img src="./img/schools/icons/crusader-r3.png" alt="Жертвенный Бастион" class="rank-icon" />',
        desc: 'На 1 раунд весь урон, предназначенный союзникам в радиусе 3 гексов, перенаправляется на тебя. При этом ты получаешь временный True DR, равный сумме твоих Рангов <span class="formula">[S] + [C]</span>, и полный иммунитет к статусам <a class="status-tag status-knockdown" href="statuses.html#status-knockdown">[Нокдаун]</a> и <a class="status-tag status-stun" href="statuses.html#status-stun">[Оглушение]</a>.'
      }
    ],
  },
  {
    id: 'jester',
    name: 'Jester Mastery',
    en: 'SUPPORT · CRIT · TRICKSTER',
    enRu: 'Поддержка · Крит · Трикстер',
    stats: ['C', 'L'],
    color: '#BE37BE',
    emblem: 'jester',
    status: 'ready',
    quote: 'Смех — последнее, что слышит тот, кто принял шута за дурака.',
    ranks: [
      {
        level: 1,
        type: 'Пассивно, Начало боя',
        name: 'Прелюдия хаоса',
        icon: '<img src="./img/schools/icons/jester-r1.png" alt="Прелюдия хаоса" class="rank-icon" />',
        desc: 'В начале боя все союзники в радиусе 2 гексов (включая тебя) получают стаки <a class="status-tag status-blessing" href="statuses.html#status-blessing">[Благословения]</a> = <span class="formula">Ранг [C]</span>. <br /><br />Ты можешь использовать музыкальные инструменты как <b>оружие дальнего боя</b>. Урон определяется типом инструмента (как у обычного оружия), но считается <b>Магическим</b> (игнорирует P.DR, учитывает M.DR и True DR) и масштабируется от <b>Харизмы [C]</b> вместо Восприятия [P].'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд, Контроль',
        name: 'Диссонирующий аккорд',
        icon: '<img src="./img/schools/icons/jester-r2.png" alt="Диссонирующий аккорд" class="rank-icon" />',
        desc: 'Атака по основной цели в радиусе 3 гексов. При попадании цель получает статус <a class="status-tag status-confusion" href="statuses.html#status-confusion">[Смятение]</a> на 1 раунд. Все враги на соседних гексах от основной цели получают магический урон = <span class="formula">Ранг [L]</span> (игнорирует P.DR) и статус <a class="status-tag status-cripple" href="statuses.html#status-cripple">[Увечье]</a> на 1 раунд.'
      },
      {
        level: 3,
        type: '3 AP, 1/бой',
        name: 'Последний смех',
        icon: '<img src="./img/schools/icons/jester-r3.png" alt="Последний смех" class="rank-icon" />',
        desc: 'Все враги в радиусе 3 гексов получают <a class="status-tag status-confusion" href="statuses.html#status-confusion">[Смятение]</a> на <span class="formula">Ранг [L]</span> раундов.<br /><br />Все союзники в радиусе 3 гексов (включая тебя) получают <a class="status-tag status-ardor" href="statuses.html#status-ardor">[Азарт]</a> со стаками = <span class="formula">Ранг [C]</span> (каждый стак даёт +1 к крит-диапазону, длится до конца следующего хода носителя).<br /><br />Пока на союзнике висит <a class="status-tag status-ardor" href="statuses.html#status-ardor">[Азарт]</a>: каждый его критический удар мгновенно возвращает ему <b>1 AP</b>. Лимит возврата по всей группе — <b>4 AP</b> за раунд.'
      }
    ],
  },
  {
    id: 'chimera',
    name: 'Chimera Mastery',
    en: 'MELEE · ADAPT · MUTATE',
    enRu: 'Ближний бой · Адаптация · Мутация',
    stats: ['E', 'I'],
    color: '#A85D63',
    emblem: 'chimera',
    status: 'ready',
    quote: 'Тело — глина. Тот, кто не боится лепить, выживет.',
    ranks: [
      {
        level: 1,
        type: 'Пассивно, Наследует оружие',
        name: 'Живая плоть',
        icon: '<img src="./img/schools/icons/chimera-r1.png" alt="Живая плоть" class="rank-icon" />',
        desc: '<b>Регенерация:</b> В начале каждого твоего хода, если твоё HP ≤ 50%, ты получаешь стаки <a class="status-tag status-regeneration" href="statuses.html#status-regeneration">[Регенерации]</a> = <span class="formula">Ранг [E]</span>. Максимум 3 стака.<br><br><b>Биологическое оружие:</b> Ты можешь выращивать оружие из своего тела. В начале каждого своего хода ты выбираешь тип оружия (бесплатно, 1 раз в ход):<br>• <b>Физическое</b> <i>(когти / лезвие / хлыст / клешни / щупальца / хвост-шипы)</i>: Базовая атака (2 AP) наносит <span class="formula">1d6 + E</span> физического урона.<br>• <b>Энергетическое</b> <i>(кислота / холод / био-свет / пустота / кристаллы / звук / радиация)</i>: Базовая атака (2 AP) наносит <span class="formula">1d6 + I</span> магического урона.'
      },
      {
        level: 2,
        type: '2 AP, 1/раунд, Физический/Магический',
        name: 'Трансформация',
        icon: '<img src="./img/schools/icons/chimera-r2.png" alt="Трансформация" class="rank-icon" />',
        desc: 'Ты принимаешь одну из боевых форм. Смена формы — <b>2 AP</b>. Форма держится до следующей смены. Первая форма принимается бесплатно до начала боя.<br><br>Количество доступных форм зависит от <span class="formula">Ранг [I]</span>:<br>• Ранг [I] 1 — открыта <b>1</b> форма (выбираешь при получении ранга).<br>• Ранг [I] 2 — открыты <b>2</b> формы.<br>• Ранг [I] 3 — открыты все <b>3</b> формы.<br>Переключаться можно только между открытыми формами.<br><br><b>Потрошитель</b> (когти/лезвие): +2 к урону базовой атаки, −1 к уклонению.<br><b>Панцирь</b> (костяной щит): +2 к True DR (стойкость), −2 к урону.<br><b>Хлыст</b> (щупальце): ренж базовой атаки = 2 гекса, −1 к урону.'
      },
      {
        level: 3,
        type: '3 AP, 1/бой, Физический/Магический',
        name: 'Метаморфоза',
        icon: '<img src="./img/schools/icons/chimera-r3.png" alt="Метаморфоза" class="rank-icon" />',
        desc: 'Твоё тело претерпевает радикальную трансформацию на <b>3 раунда</b>. Нарратив на выбор игрока <i>(гигантский зверь / рой / костяной колосс / слияние с окружением)</i>.<br><br><b>При активации:</b> все враги в радиусе <b>1 гекса</b> (соседние гексы) получают статус <a class="status-tag status-fear" href="statuses.html#status-fear">[Страх]</a> на 1 раунд.<br><br><b>Эффект (3 раунда):</b><br>• Урон базовой атаки увеличивается на <span class="formula">Ранг [E] + Ранг [I]</span><br>• В начале каждого своего хода, пока активна форма (включая ход активации), ты получаешь <a class="status-tag status-shield" href="statuses.html#status-shield">[Щит]</a> = <span class="formula">Ранг [E] + Ранг [I]</span><br>• Иммунитет к <a class="status-tag status-knockdown" href="statuses.html#status-knockdown">[Нокдаун]</a>, <a class="status-tag status-stun" href="statuses.html#status-stun">[Оглушение]</a> и <a class="status-tag status-fear" href="statuses.html#status-fear">[Страх]</a><br><br><b>Цена:</b><br>• −3 к уклонению<br>• Нельзя использовать предметы (зелья, свитки, гаджеты). Оружие и способности школ — можно.<br><br>После окончания формы [Щит] исчезает.'
      }
    ],
  },
  /* ===== ЗАГОТОВКИ (муляжи): карточки видны, внутренние страницы — «В разработке» ===== */
  {
    id: 'venom',
    name: 'Venom Mastery',
    en: 'CASTER · POISON · DEBUFF',
    enRu: 'Заклинатель · Яд · Ослабление',
    stats: ['I', 'L'],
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
    enRu: 'Разум · Страх · Безумие',
    stats: ['P', 'L'],
    color: '#7C50A5',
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
    color: '#7C624B',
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
    color: '#267E25',
    emblem: 'beast',
    status: 'wip',
    quote: 'Зверь не служит — он идёт рядом. Пока ты идёшь туда же.',
    ranks: [],
  },
  {
    id: 'shadow',
    name: 'Shadow Mastery',
    en: 'MELEE · STEALTH · CRIT',
    enRu: 'Ближний бой · Скрытность · Крит',
    stats: ['A', 'L'],
    color: '#5A6672',
    emblem: 'shadow',
    status: 'wip',
    quote: 'Тень не прячет — она ждёт, пока ты отвернёшься.',
    ranks: [],
  },
  {
    id: 'tempest',
    name: 'Tempest Mastery',
    en: 'HYBRID · SHOCK · MOBILE',
    enRu: 'Гибрид · Разряд · Мобильность',
    stats: ['I', 'A'],
    color: '#00A8CC',
    emblem: 'tempest',
    status: 'wip',
    quote: 'Гроза не спрашивает, куда бить. Она просто бьёт.',
    ranks: [],
  },
];
