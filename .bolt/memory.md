# Project memory

## Product intent & audience

- Digital character sheet/tool for a hex-based tabletop RPG with tarot major-arcana abilities (22 cards), plus a growing "Кодекс" (Codex) encyclopedia of magic schools.
- Fallout-inspired system: d20 rolls, AP, VATS, DR (P.DR/M.DR), True DR, hex-grid movement, crits, knockdown/injury thresholds, mental saves.
- Audience: Russian-speaking tabletop RPG players; all UI in Russian.
- Codex: multi-page static site. **All HTML pages live in `public/`**: `index.html` (character sheet), `schools.html` (list), `school.html` (detail via `?id=`), `rulebook.html`, `lore.html`, `statuses.html`. Shared data file `public/schools-data.js`.
- Statuses catalog page: `public/statuses.html` (nav «Статусы», last nav item on every page). Only approved status so far: [Кровотечение], card anchor `id="status-bleeding"`, debuff. `rulebook.html` holds a full mirror card with the same `id="status-bleeding"`. Status names are ALWAYS written `[Кровотечение]` (square brackets, capitalized, nominative) in every file — including card title, schools-data ranks, rulebook, race trait. Do not use «кровоточит/кровоточащий» as a status reference: write «на цели есть [Кровотечение]», «цель с [Кровотечением]».
- [Кровотечение] is a SYSTEM-WIDE debuff, not a Blood Mastery exclusive: sources are «Колюще-режущее оружие (напр. «Зубчатый тесак»), приёмы ближнего боя, умения школ (Blood Mastery и др.)». Status cards must NOT reference specific schools/skills (no «Синергия» block, no «См. также: Blood Mastery →») — private synergies belong inside the school/rank descriptions only.
- Status cross-links: EVERY textual mention of the status is the clickable badge `<a class="status-tag status-bleeding" href="…">[Кровотечение]</a>`. Inside `rulebook.html` use `href="#status-bleeding"`; on all other pages use `href="rulebook.html#status-bleeding"`. `rulebook.html` carries a `.status-anchor` block with `id="status-bleeding"` (links onward to `./statuses.html#status-bleeding`), so the anchor always resolves. Badge CSS (duplicated per page in `<style>`): padding `1px 5px`, `border-radius: 3px`, `text-decoration: none`, `cursor: pointer`, hover lightens bg/border. Full tick mechanic lives ONLY in the catalog card; skill descriptions stay short («…накладываешь на цель стаки [Кровотечение] в количестве = Ранг [C] (макс. 3 на цель).») with no «→ Каталог статусов» tails. `schools-data.js` `desc` may contain HTML (rendered via `innerHTML`); `index.html` trait text is HTML too, stripped by `stripTags()` for the Discord export.

## Brand personality & voice

- Functional, game-reference tone; precise mechanical wording in Russian.
- Tarot names use Russian tradition (Шут, Маг, …) with Roman numerals; school names keep English `name` + Russian `en` subtitle.

## Visual design & UX direction

- Dark theme, rust/gold accents, Cinzel/Geist fonts, shared `:root` CSS variables — new pages copy header/nav/footer from index.html for identical style.
- Codex card grid: colored placeholder square (background = school color, first letter of name), name, en name, stat chips like [E]+[C], status badge. `soon` cards opacity 0.5, non-clickable; `ready` cards hover lift, link to `school.html?id=...`.
- School page: 300×400 art placeholder div in school color, italic quote, ranks as cards titled «РАНГ X · ТИП»; `soon` schools show large «СКОРО» instead of ranks; unknown id → graceful «Школа не найдена».
- Back button «← Вернуться к Кодексу» on school page.
- Tarot flip animation for «Тянуть карту судьбы»; manual card selection mode for testing.
- Portrait clickable via label `id="portrait-file"`; no separate change/remove buttons.
- Sentinel selector options: Раса/Школа → «— не выбрана —», Расовый бонус → «— не выбран —»; race card clears when no race selected.
- Discord copy + PNG download buttons in «Летопись» share consistent style; inline SVG blood-drop icon for school.

## Decisions, constraints & rationale

- Codex data lives in `schools-data.js` (plain script, loaded via `<script src>` before `</body>` in index.html so both sheet and Codex pages share it).
- School schema: `id, name, en, stats (array of stat letters), color, status ('ready'|'soon'), quote, ranks[]`. Rank: `{ level, type, name, desc }`, optional `statusLink: { href, label }` (e.g. `statuses.html#bleeding`) rendered on school.html as «→ Каталог статусов».
- Current schools: Blood Mastery (id 'blood', color #c4473a, stats E/C, ready, ranks: Алая связь — bleed stacks = Ранг [C]; Удар Смерти — 2 AP attack+heal, usable as reaction; Кровавый Фонтан — 3 AP AoE, heal 100% of damage) and Flame Mastery (id 'flame', #ff6b35, I/E, soon).
- Rank effect text is literal to user-provided wording; never paraphrase.
- Major-arcana deck: 22 cards, each with `id, numeral, name, type, effect`; type categories: Пассивно, 1 раз за бой, 1 раз за бой (Реакция, 0 AP), Начало боя, 1-й раунд боя, 1 раз за ход, 1 раз за раунд.
- Колесница (VII): "+1 гекс за каждое потраченное AP" shown as +1 to final movement.
- S.P.E.C.I.A.L. STATS array: three-tier descriptions (База 1–6, Мастер 7–8, Легенда 9–10); descriptions already include «Р1:/Р2:/Р3:» prefixes — HTML generation must not double-prefix; Discord export has its own single prefix.
- Derived-stat tooltips: Порог VATS, P.DR/M.DR (0–5), True DR (0/1/2 от Выносливости); Discord export derives from same STATS data; null-safe when race unselected.
- RACES: Пепельный Человек, Зверолюд, Бледный, Глубинный; race bonus options sync via `syncBonusOptions()`. SCHOOLS: Blood Mastery.
- PNG export via html2canvas from CDN, 2x scale, filename from character name.
- Main sheet code lives in `public/index.html` (STATS, HTML generation, exports); edits to it must be targeted. Past breakage: function bodies outside braces → "Illegal return statement" killed whole script; verify script parses, and remove orphaned handlers when removing UI.
- Site layout: everything web-facing is in `public/` — that dir is both the static site root and Vite's `publicDir`. `vite.config.ts` sets `build.rollupOptions.input` to `./public/index.html` (Vite's default root `index.html` no longer exists). `tailwind.config.js` content glob is `./public/**/*.html`. `public/img/` holds `seal.png`, `jester.png` and `schools/`. All inter-page links are relative (`./index.html`, `./schools.html`, …).

## Open questions & assumptions

- Codex art: colored placeholders only; real artwork source/format undecided.
- Future schools beyond Blood/Flame Mastery and how they'll be added (data-file growth likely).
- Minor arcana / multi-card draw modes may be requested later.
- html2canvas via CDN requires internet; npm install may be more reliable if requested.