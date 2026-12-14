/**
 * Эмблемы школ-заготовок (Venom, Abyss, Martyr, Blight, Chimera, Steel, Deadeye).
 * Рисуются в том же языке, что иконки статусов: stroke-width 2.5,
 * round caps, fill-opacity 0.18, viewBox 64x64.
 * Цвет берётся из currentColor (--school), поэтому эмблема
 * автоматически совпадает с акцентом карточки.
 */
const SCHOOL_EMBLEMS = {
  venom: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M32 8 C20 8, 14 18, 14 28 C14 38, 22 46, 32 46 C42 46, 50 38, 50 28 C50 18, 44 8, 32 8 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <circle cx="24" cy="26" r="4" fill="currentColor" fill-opacity="0.55"/>
      <circle cx="40" cy="26" r="4" fill="currentColor" fill-opacity="0.55"/>
      <path d="M22 38 L26 50 L30 40 M42 38 L38 50 L34 40"/>
      <path d="M8 20 L14 24 M8 30 L14 30 M56 20 L50 24 M56 30 L50 30" stroke-opacity="0.6"/>
    </svg>`,
  abyss: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M32 12 C20 12, 14 20, 14 30 C14 40, 22 48, 32 52 C42 48, 50 40, 50 30 C50 20, 44 12, 32 12 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <ellipse cx="32" cy="30" rx="13" ry="8"/>
      <circle cx="32" cy="30" r="4.5" fill="currentColor" fill-opacity="0.6"/>
      <path d="M16 46 C12 52, 16 58, 22 56 M48 46 C52 52, 48 58, 42 56 M24 54 C22 60, 28 62, 31 58" stroke-opacity="0.6"/>
    </svg>`,
  martyr: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M32 10 C22 10, 16 18, 16 28 C16 38, 22 46, 32 50 C42 46, 48 38, 48 28 C48 18, 42 10, 32 10 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <path d="M32 12 L30 26 L36 30 L31 42" stroke-opacity="0.85"/>
      <circle cx="24" cy="26" r="3" fill="currentColor" fill-opacity="0.5"/>
      <circle cx="40" cy="26" r="3" fill="currentColor" fill-opacity="0.5"/>
      <path d="M12 16 L20 20 M12 26 L20 26 M12 36 L20 32 M52 16 L44 20 M52 26 L44 26 M52 36 L44 32" stroke-opacity="0.55"/>
      <path d="M26 50 C24 56, 28 60, 32 58 C36 60, 40 56, 38 50" stroke-opacity="0.6"/>
    </svg>`,
  blight: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M32 10 C21 10, 15 18, 15 27 C15 36, 21 43, 32 47 C43 43, 49 36, 49 27 C49 18, 43 10, 32 10 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <circle cx="24" cy="25" r="3.5" fill="currentColor" fill-opacity="0.55"/>
      <circle cx="40" cy="25" r="3.5" fill="currentColor" fill-opacity="0.55"/>
      <path d="M32 11 L29 22 L35 26 L30 36" stroke-opacity="0.85"/>
      <path d="M26 38 L28 43 M32 38 L32 44 M38 38 L36 43" stroke-opacity="0.7"/>
      <path d="M18 44 C14 50, 18 57, 24 54 M46 44 C50 50, 46 57, 40 54" stroke-opacity="0.55"/>
    </svg>`,
  chimera: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M32 14 C22 14, 16 21, 16 30 C16 38, 22 45, 32 48 C42 45, 48 38, 48 30 C48 21, 42 14, 32 14 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <path d="M20 18 C12 14, 10 22, 16 26 C18 27, 20 26, 21 24"/>
      <path d="M44 18 C52 14, 54 22, 48 26 C46 27, 44 26, 43 24"/>
      <path d="M24 32 C24 28, 29 28, 29 32 M35 32 C35 28, 40 28, 40 32" stroke-opacity="0.8"/>
      <path d="M28 40 L32 43 L36 40" stroke-opacity="0.75"/>
      <path d="M20 44 C16 48, 20 54, 26 51 M44 44 C48 48, 44 54, 38 51" stroke-opacity="0.55"/>
    </svg>`,
  steel: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <!-- голова-шлем: скруглённый овал с заливкой -->
      <path d="M32 10 C20 10, 14 19, 14 29 C14 39, 21 47, 32 50 C43 47, 50 39, 50 29 C50 19, 44 10, 32 10 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <!-- гребень шлема -->
      <path d="M32 12 L32 24" stroke-opacity="0.85"/>
      <!-- глаза -->
      <circle cx="24" cy="29" r="3.6" fill="currentColor" fill-opacity="0.55"/>
      <circle cx="40" cy="29" r="3.6" fill="currentColor" fill-opacity="0.55"/>
      <!-- прорезь-рот -->
      <path d="M26 39 L38 39" stroke-opacity="0.75"/>
      <!-- заклёпки по бокам -->
      <path d="M12 22 L18 25 M12 32 L18 33 M52 22 L46 25 M52 32 L46 33" stroke-opacity="0.55"/>
    </svg>`,
  deadeye: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <!-- голова-прицел: овал с заливкой -->
      <path d="M32 12 C20 12, 14 20, 14 30 C14 40, 21 48, 32 51 C43 48, 50 40, 50 30 C50 20, 44 12, 32 12 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <!-- глаза-прицелы -->
      <circle cx="24" cy="28" r="4.2" fill="currentColor" fill-opacity="0.55"/>
      <circle cx="40" cy="28" r="4.2" fill="currentColor" fill-opacity="0.55"/>
      <circle cx="24" cy="28" r="1.6" fill="currentColor" fill-opacity="0.9" stroke="none"/>
      <circle cx="40" cy="28" r="1.6" fill="currentColor" fill-opacity="0.9" stroke="none"/>
      <!-- перекрестье прицела на «лбу» -->
      <path d="M32 13 L32 19 M29 16 L35 16" stroke-opacity="0.8"/>
      <!-- метка-рот -->
      <path d="M27 40 L32 43 L37 40" stroke-opacity="0.7"/>
    </svg>`,
  carnage: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 22 C16 12, 26 8, 32 8 C38 8, 48 12, 52 22 C54 28, 53 36, 48 42 C44 47, 38 50, 32 50 C26 50, 20 47, 16 42 C11 36, 10 28, 12 22 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <path d="M14 28 C22 24, 42 24, 50 28" stroke-opacity="0.85"/>
      <path d="M18 28 L21 37 L24 28 M28 27 L30 38 L33 27 M36 27 L38 38 L41 27 M45 28 L47 36 L49 28"
            stroke-opacity="0.9"/>
      <path d="M20 20 L24 24 M32 16 L32 22 M44 20 L40 24" stroke-opacity="0.55"/>
      <path d="M22 46 L26 42 M32 49 L32 44 M42 46 L38 42" stroke-opacity="0.55"/>
    </svg>`,
  duelist: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <!-- голова-маска фехтовальщика: овал с заливкой -->
      <path d="M32 11 C20 11, 14 19, 14 29 C14 39, 21 47, 32 50 C43 47, 50 39, 50 29 C50 19, 44 11, 32 11 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <!-- скрещённые клинки над головой -->
      <path d="M18 12 L28 20 M46 12 L36 20" stroke-opacity="0.7"/>
      <!-- глаза -->
      <circle cx="24" cy="28" r="3.6" fill="currentColor" fill-opacity="0.55"/>
      <circle cx="40" cy="28" r="3.6" fill="currentColor" fill-opacity="0.55"/>
      <!-- надменная ухмылка -->
      <path d="M25 39 C29 43, 35 43, 39 38" stroke-opacity="0.8"/>
      <!-- гарда-воротник -->
      <path d="M18 46 L26 43 M46 46 L38 43" stroke-opacity="0.55"/>
    </svg>`,
  beast: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <!-- голова-морда зверя: овал с заливкой -->
      <path d="M32 12 C21 12, 15 20, 15 30 C15 39, 21 46, 32 50 C43 46, 49 39, 49 30 C49 20, 43 12, 32 12 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <!-- уши -->
      <path d="M20 16 C15 11, 13 6, 15 4 C20 5, 24 10, 25 15" stroke-opacity="0.75"/>
      <path d="M44 16 C49 11, 51 6, 49 4 C44 5, 40 10, 39 15" stroke-opacity="0.75"/>
      <!-- глаза -->
      <circle cx="24" cy="27" r="3.6" fill="currentColor" fill-opacity="0.55"/>
      <circle cx="40" cy="27" r="3.6" fill="currentColor" fill-opacity="0.55"/>
      <!-- нос и клыки -->
      <path d="M32 34 L29 38 L35 38 Z" stroke-opacity="0.8"/>
      <path d="M27 42 L29 46 M37 42 L35 46" stroke-opacity="0.7"/>
    </svg>`,
  shadow: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <!-- голова-капюшон: овал с заливкой -->
      <path d="M32 11 C20 11, 14 19, 14 30 C14 40, 21 48, 32 51 C43 48, 50 40, 50 30 C50 19, 44 11, 32 11 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <!-- капюшон: остроконечный верх -->
      <path d="M32 11 C28 8, 24 6, 22 4 C28 5, 32 7, 35 10" stroke-opacity="0.75"/>
      <!-- глаза-щели -->
      <path d="M21 28 C24 25, 28 25, 30 28 C28 31, 24 31, 21 28 Z" fill="currentColor" fill-opacity="0.55"/>
      <path d="M34 28 C36 25, 40 25, 43 28 C40 31, 36 31, 34 28 Z" fill="currentColor" fill-opacity="0.55"/>
      <!-- тень-ухмылка -->
      <path d="M26 39 C29 42, 35 42, 38 39" stroke-opacity="0.75"/>
      <!-- кинжал-тень сбоку -->
      <path d="M52 20 C56 28, 56 36, 52 44" stroke-opacity="0.5"/>
    </svg>`,
  tempest: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <!-- голова-туча: овал с заливкой -->
      <path d="M32 12 C20 12, 14 20, 14 30 C14 40, 21 47, 32 50 C43 47, 50 40, 50 30 C50 20, 44 12, 32 12 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <!-- глаза-разряды -->
      <circle cx="24" cy="27" r="3.6" fill="currentColor" fill-opacity="0.55"/>
      <circle cx="40" cy="27" r="3.6" fill="currentColor" fill-opacity="0.55"/>
      <!-- молния-рот -->
      <path d="M31 34 L27 41 L33 41 L29 48" stroke-opacity="0.8"/>
      <!-- дуги-разряды по бокам -->
      <path d="M12 24 C9 29, 9 35, 12 40" stroke-opacity="0.55"/>
      <path d="M52 24 C55 29, 55 35, 52 40" stroke-opacity="0.55"/>
    </svg>`,
  jester: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <!-- голова-маска шута: овал с заливкой -->
      <path d="M32 14 C21 14, 15 22, 15 32 C15 41, 21 48, 32 51 C43 48, 49 41, 49 32 C49 22, 43 14, 32 14 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <!-- колпак: два рога с бубенцами -->
      <path d="M24 18 C19 12, 16 8, 15 5 C20 7, 25 12, 27 17" stroke-opacity="0.8"/>
      <path d="M40 18 C45 12, 48 8, 49 5 C44 7, 39 12, 37 17" stroke-opacity="0.8"/>
      <circle cx="15" cy="5" r="3" fill="currentColor" fill-opacity="0.6"/>
      <circle cx="49" cy="5" r="3" fill="currentColor" fill-opacity="0.6"/>
      <!-- глаза -->
      <circle cx="25" cy="30" r="3.4" fill="currentColor" fill-opacity="0.55"/>
      <circle cx="39" cy="30" r="3.4" fill="currentColor" fill-opacity="0.55"/>
      <!-- широкая ухмылка -->
      <path d="M24 39 C28 45, 36 45, 40 39" stroke-opacity="0.8"/>
    </svg>`,
  crusader: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <!-- голова-шлем крестоносца: овал с заливкой -->
      <path d="M32 11 C20 11, 14 19, 14 29 C14 39, 21 47, 32 51 C43 47, 50 39, 50 29 C50 19, 44 11, 32 11 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <!-- крест на «лбу» -->
      <path d="M32 14 L32 24 M27 19 L37 19" stroke-opacity="0.85"/>
      <!-- глаза -->
      <circle cx="24" cy="31" r="3.5" fill="currentColor" fill-opacity="0.55"/>
      <circle cx="40" cy="31" r="3.5" fill="currentColor" fill-opacity="0.55"/>
      <!-- прорезь-рот -->
      <path d="M26 41 L38 41" stroke-opacity="0.75"/>
      <!-- аура-нимб по бокам -->
      <path d="M12 20 C8 26, 8 34, 12 40" stroke-opacity="0.5"/>
      <path d="M52 20 C56 26, 56 34, 52 40" stroke-opacity="0.5"/>
    </svg>`,
};
