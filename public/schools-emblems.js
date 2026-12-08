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
      <path d="M32 9 C25 13, 19 14, 14 15 C14 30, 18 42, 32 51 C46 42, 50 30, 50 15 C45 14, 39 13, 32 9 Z"
            fill="currentColor" fill-opacity="0.18"/>
      <path d="M32 17 L32 43" stroke-opacity="0.85"/>
      <path d="M22 24 L42 24" stroke-opacity="0.85"/>
      <path d="M22 24 C22 34, 26 40, 32 44 C38 40, 42 34, 42 24" stroke-opacity="0.55"/>
      <path d="M27 30 L32 35 L37 30" stroke-opacity="0.7"/>
    </svg>`,
  deadeye: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="32" cy="32" r="17" fill="currentColor" fill-opacity="0.18"/>
      <circle cx="32" cy="32" r="9"/>
      <circle cx="32" cy="32" r="2.6" fill="currentColor" fill-opacity="0.75"/>
      <path d="M32 9 L32 19 M32 45 L32 55 M9 32 L19 32 M45 32 L55 32"/>
      <path d="M17 17 L23 23 M47 17 L41 23 M17 47 L23 41 M47 47 L41 41" stroke-opacity="0.55"/>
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
};
