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
    // Кровь — капля с бликом (цвет = color школы в schools-data.js)
    blood: svg('<path d="M12 3 C12 3, 6 10, 6 14 a6 6 0 0 0 12 0 C18 10, 12 3, 12 3 Z"/>' +
               '<path d="M9.5 14.5 a2.5 2.5 0 0 0 2.5 2.5" stroke-width="1.2"/>', "#a01038"),

    // Пламя — три языка, рваный контур, как настоящий огонь
    flame: svg('<path d="M12 21 c-3.5 0-6-2.5-6-6 0-2.5 1.5-4 2-6 .3 1.5 1 2.5 2 3 .2-2.5 1-5 2.5-7.5 .5 2.5 1.5 4 2.5 5 .3-1 .5-1.5 1-2 .5 2 2 3.5 2 5.5 0 3.5-2.5 8-6 8 Z"/>' +
               '<path d="M12 21 c-1.8 0-3-1.5-3-3.2 0-1.5 1-2.3 1.5-3.8 .5 1 1.5 1.5 2 2.5 .3-.7.5-1.3.7-2 .8 1.3 1.8 2.2 1.8 3.5 0 1.8-1.2 3-3 3 Z" stroke-width="1.2"/>', "#ff6b35"),

    // Плотоядность — открытая пасть с клыками (цвет = color школы в schools-data.js)
    carnivore: svg('<path d="M3 7 h18 l-2.5 8 H5.5 Z"/>' +
                   '<path d="M6.5 7 v4 M10 7 v5 M14 7 v5 M17.5 7 v4"/>' +
                   '<path d="M8 15 l1.5 2.5 M12 15 v3 M16 15 l-1.5 2.5"/>', "#8B4513"),

    // Резня — два скрещённых тесака с зазубринами (цвет = color школы в schools-data.js)
    carnage: svg('<path d="M3.5 3.5 L14 14 M14 14 l2.5 2.5 M14 14 l2.5-2.5"/>' +
                 '<path d="M20.5 3.5 L10 14 M10 14 l-2.5 2.5 M10 14 l-2.5-2.5"/>' +
                 '<path d="M6 6 l1.5 1.5 M8 4 l1.5 1.5" stroke-width="1.2"/>', "#d92b3a"),

    // Яд — змея с каплей яда
    venom: svg('<path d="M4 17 c0-3 3-3 5-3 s3-3 5-3 3 3 5 3"/>' +
               '<circle cx="19" cy="14" r="1.6"/>' +
               '<path d="M7 9 c1.5 0 2.5-1 3-2" stroke-width="1.4"/>' +
               '<path d="M13 18 c1 1 2 1.5 3 1.5" stroke-width="1.2"/>', "#389852"),

    // Бездна — череп с пустыми глазницами и зубьим рядом
    abyss: svg('<path d="M12 3 a7 7 0 0 1 7 7 v3 l-2 1.5 v3.5 H7 v-3.5 L5 13 v-3 a7 7 0 0 1 7-7 Z"/>' +
               '<circle cx="9.3" cy="10.5" r="1.8"/><circle cx="14.7" cy="10.5" r="1.8"/>' +
               '<path d="M10 17.5 v2 M12 17.5 v2 M14 17.5 v2" stroke-width="1.2"/>', "#7B4B94"),

    // Мученик — терновый шип с обмоткой
    martyr: svg('<path d="M12 2.5 L15.5 10 L12 21.5 L8.5 10 Z"/>' +
                '<path d="M7 7.5 L17 7.5" stroke-width="1.3"/>' +
                '<path d="M6.5 12 L17.5 12" stroke-width="1.1"/>', "#5C768D"),

    // Порча — увядающий лист с прожилками
    blight: svg('<path d="M12 21 V11"/>' +
                '<path d="M12 11 C7 11 4.5 7.5 4.5 3.5 C9 3.5 12 7 12 11 Z"/>' +
                '<path d="M12 15 C17 15 19.5 11.5 19.5 7.5 C15 7.5 12 11 12 15 Z"/>' +
                '<path d="M7 6 l2.5 2 M17 10 l-2.5 2" stroke-width="1.1"/>', "#7A8B2E"),

    // Химера — два рога и звериный глаз
    chimera: svg('<path d="M6.5 9 C2.5 5 6 2 8.5 5.5 M17.5 9 C21.5 5 18 2 15.5 5.5"/>' +
                 '<path d="M12 9.5 c-4 0-6.5 2.5-6.5 5.5 s2.5 5 6.5 5 s6.5-2 6.5-5 s-2.5-5.5-6.5-5.5 Z"/>' +
                 '<ellipse cx="12" cy="15" rx="1.6" ry="2.2" stroke-width="1.2"/>', "#A85D63"),

    // Сталь — рыцарский щит с крестовиной
    steel: svg('<path d="M12 2.5 L20 5.5 v6.5 c0 5-4 8-8 9.5 c-4-1.5-8-4.5-8-9.5 V5.5 Z"/>' +
               '<path d="M12 6.5 v9" stroke-width="1.3"/>' +
               '<path d="M8 11 h8" stroke-width="1.3"/>', "#9AA6B2"),

    // Снайпер — прицел с точкой
    deadeye: svg('<circle cx="12" cy="12" r="7.5"/>' +
                 '<circle cx="12" cy="12" r="2.2"/>' +
                 '<path d="M12 2 v5 M12 17 v5 M2 12 h5 M17 12 h5"/>', "#4B89AC"),
  };
})(window);
