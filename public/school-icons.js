/**
 * school-icons.js — компактные SVG-иконки школ (24×24) для селектов в анкете.
 *
 * Формат: data-URI, чтобы иконку можно было положить прямо в <img src>.
 * Один цвет школы + один тематический символ.
 *
 * Использование: SCHOOL_ICONS[id] -> "data:image/svg+xml,..."
 * Если для школы нет записи, анкета откатывается на эмблему из schools-emblems.js.
 */
(function (global) {
  "use strict";

  /** Собирает data-URI из внутренней разметки SVG. */
  function svg(inner, color) {
    const body =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" ` +
      `stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">` +
      inner +
      `</svg>`;
    return "data:image/svg+xml," + encodeURIComponent(body);
  }

  global.SCHOOL_ICONS = {
    // Кровь — капля
    blood: svg('<path d="M12 3 C12 3, 6 10, 6 14 a6 6 0 0 0 12 0 C18 10, 12 3, 12 3 Z"/>', "#c4473a"),

    // Пламя — язык огня
    flame: svg('<path d="M12 3 C10 8, 6 10, 6 15 a6 6 0 0 0 12 0 C18 12, 15 9, 14 6 C13 9, 11 10, 11 13"/>', "#ff6b35"),

    // Плотоядность — пасть с клыками
    carnivore: svg('<path d="M4 8 h16 l-2 6 H6 Z"/><path d="M7 8 v3 M11 8 v3 M15 8 v3 M19 8 v3"/>', "#389852"),

    // Резня — скрещённые клинки
    carnage: svg('<path d="M4 4 L15 15 M20 4 L9 15"/><path d="M15 15 l3 3 M9 15 l-3 3"/>', "#c4473a"),

    // Яд — змея
    venom: svg('<path d="M5 18 c4 0 4-5 8-5 s4 5 8 5"/><circle cx="18" cy="6" r="2"/>', "#389852"),

    // Бездна — череп
    abyss: svg('<path d="M12 3 a7 7 0 0 1 7 7 v4 l-3 2 v4 H8 v-4 l-3-2 v-4 a7 7 0 0 1 7-7 Z"/><circle cx="9.5" cy="11" r="1.5"/><circle cx="14.5" cy="11" r="1.5"/>', "#7B4B94"),

    // Мученик — шип
    martyr: svg('<path d="M12 3 L15 10 L12 21 L9 10 Z"/><path d="M6 8 L18 8"/>', "#5C768D"),

    // Порча — увядание
    blight: svg('<path d="M12 21 V9"/><path d="M12 12 C8 12 6 9 6 6 C10 6 12 9 12 12 Z"/><path d="M12 15 C16 15 18 12 18 9 C14 9 12 12 12 15 Z"/>', "#7A8B2E"),

    // Химера — рога
    chimera: svg('<path d="M7 8 C4 4 8 3 9 6 M17 8 C20 4 16 3 15 6"/><path d="M12 9 a5 5 0 0 0 0 10 a5 5 0 0 0 0-10 Z"/>', "#A85D63"),

    // Сталь — щит
    steel: svg('<path d="M12 3 L20 6 v6 c0 5-4 8-8 9 c-4-1-8-4-8-9 V6 Z"/>', "#9AA6B2"),

    // Снайпер — прицел
    deadeye: svg('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2 v4 M12 18 v4 M2 12 h4 M18 12 h4"/>', "#4B89AC"),
  };
})(window);
