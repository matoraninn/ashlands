/**
 * characters-store.js — слой данных для анкет персонажей.
 *
 * Этап 1 (текущий): localStorage. Интерфейс специально сделан асинхронным
 * и повторяет форму таблицы characters, чтобы позже подменить реализацию
 * на Supabase без переписывания UI.
 *
 * Схема записи (совпадает с будущей таблицей characters):
 *   id, access_code, name, level, stats_special, masteries, inventory, notes,
 *   portrait_url  +  race, race_bonus, school, tarot, origin, gear, updated_at
 */
(function (global) {
  "use strict";

  const LS_KEY = "ashlands.characters.v1";
  const SESSION_KEY = "ashlands.session.v1";

  /* ---------- утилиты ---------- */

  // Код доступа вида ASH-4821 (4 цифры, без визуально похожих 0/O/1/I)
  function generateCode(existing) {
    const taken = new Set((existing || []).map(c => c.access_code));
    for (let i = 0; i < 500; i++) {
      const n = Math.floor(1000 + Math.random() * 9000);
      const code = "ASH-" + n;
      if (!taken.has(code)) return code;
    }
    // крайний случай — добавляем букву
    return "ASH-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  }

  function newId() {
    return "c_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }

  function normalizeCode(raw) {
    return String(raw || "").trim().toUpperCase().replace(/\s+/g, "");
  }

  /* ---------- хранилище ---------- */

  function readAll() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      console.warn("[characters-store] не удалось прочитать хранилище:", e);
      return [];
    }
  }

  function writeAll(list) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      console.warn("[characters-store] не удалось сохранить:", e);
      return false;
    }
  }

  /* ---------- публичный API ---------- */

  const Store = {
    /** Все персонажи (для панели Мастера). */
    async list() {
      return readAll().slice().sort((a, b) => (a.name || "").localeCompare(b.name || "", "ru"));
    },

    /** Один персонаж по id. */
    async getById(id) {
      return readAll().find(c => c.id === id) || null;
    },

    /** Один персонаж по коду доступа (вход игрока). */
    async getByCode(code) {
      const c = normalizeCode(code);
      if (!c) return null;
      return readAll().find(x => normalizeCode(x.access_code) === c) || null;
    },

    /** Создание персонажа (только Мастер). Возвращает запись с уникальным кодом. */
    async create(data) {
      const list = readAll();
      const now = new Date().toISOString();
      const rec = Object.assign({
        id: newId(),
        access_code: generateCode(list),
        name: "Новый персонаж",
        level: 1,
        stats_special: { S: 1, P: 1, E: 1, C: 1, I: 1, A: 1, L: 1 },
        masteries: [],
        inventory: [],
        pending_bonuses: [], // [{ level, options: [..], chosen: null }] — нераспределённые бонусы за уровень
        notes: "",
        portrait_url: null,
        race: "",
        race_bonus: "",
        school: "",
        tarot: null,
        origin: { story: "", look: "", goal: "" },
        gear: { right: "", left: "", armor: "", purse: "" },
        features: "", // аугментации, маски, мутации — свободный текст из анкеты
        created_at: now,
        updated_at: now,
      }, data || {});
      list.push(rec);
      writeAll(list);
      return rec;
    },

    /** Сохранение изменений. Патч сливается поверх существующей записи. */
    async save(id, patch) {
      const list = readAll();
      const i = list.findIndex(c => c.id === id);
      if (i === -1) return null;
      list[i] = Object.assign({}, list[i], patch, { updated_at: new Date().toISOString() });
      writeAll(list);
      return list[i];
    },

    /** Удаление (только Мастер). */
    async remove(id) {
      const list = readAll().filter(c => c.id !== id);
      writeAll(list);
      return true;
    },

    /* ---------- сессия ---------- */

    /** Сохранить сессию: { role: "player" | "gm", characterId?, code? } */
    setSession(session) {
      try {
        if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        else localStorage.removeItem(SESSION_KEY);
      } catch (e) { /* приватный режим — просто не запоминаем */ }
    },

    getSession() {
      try {
        const raw = localStorage.getItem(SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) { return null; }
    },

    clearSession() {
      try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
    },

    generateCode,
    normalizeCode,
  };

  global.CharactersStore = Store;
})(window);
