/**
 * Эмблемы школ-заготовок (Venom / Abyss / Martyr).
 * Рисуются в том же языке, что иконки статусов: stroke-width 3,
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
};
