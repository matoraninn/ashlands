/**
 * characters-auth.js — вход по коду, разделение прав Игрок / Мастер,
 * связывание записи персонажа с полями анкеты.
 *
 * Зависит от characters-store.js (window.CharactersStore).
 * Работает поверх уже существующих полей index.html, ничего не пересоздавая.
 */
(function (global) {
  "use strict";

  const Store = global.CharactersStore;

  /**
   * GM-код. На этапе localStorage задаётся константой ниже.
   * Когда подключим Supabase — переедет в переменные окружения (GM_SECRET_CODE).
   * ВАЖНО: это клиентская проверка для удобства, не защита от подделки.
   */
  const GM_SECRET_CODE = "ASH-GM-2077";

  const $ = id => document.getElementById(id);

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, ch =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function toast(msg) {
    const t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  }

  function viewUrl(id) {
    return location.origin + location.pathname.replace(/[^/]*$/, "") +
      "character.html?id=" + encodeURIComponent(id);
  }

  /* ---------- сбор / применение состояния анкеты ---------- */

  function readSheet() {
    const bag = [...document.querySelectorAll("#bag .bag-cell")].map(c => ({
      item: c.querySelector("[data-bag-item]").value.trim(),
      qty: c.querySelector("[data-bag-qty]").value.trim(),
    })).filter(x => x.item);

    const stats = {};
    if (typeof global.__getStats === "function") Object.assign(stats, global.__getStats());

    return {
      name: $("name").value.trim(),
      level: parseInt($("v-level").textContent, 10) || 1,
      stats_special: stats,
      race: $("race").value,
      race_bonus: $("race-bonus").value,
      school: $("school").value,
      school_b: $("school-b") ? $("school-b").value : "",
      tarot: $("tarot-select").value === "" ? null : $("tarot-select").value,
      origin: { story: $("o-story").value, look: $("o-look").value, goal: $("o-goal").value },
      notes: [$("o-story").value, $("o-look").value, $("o-goal").value].join("\n"),
      gear: {
        right: $("eq-right").value,
        left: $("eq-left").value,
        armor: $("eq-armor").value,
        purse: $("purse").value,
      },
      features: $("features").value,
      inventory: bag,
      pending_bonuses: (typeof global.__getPendingBonuses === "function") ? global.__getPendingBonuses() : [],
      portrait_url: ($("portrait-img").src && !$("portrait-img").hidden) ? $("portrait-img").src : null,
      confirmed: (typeof global.__getConfirmed === "function") ? global.__getConfirmed() : false,
    };
  }

  function applyToSheet(rec) {
    if (!rec) return;
    $("name").value = rec.name || "";

    if (typeof global.__setLevel === "function") global.__setLevel(rec.level || 1);
    else $("v-level").textContent = rec.level || 1;

    $("race").value = rec.race || "";
    if (typeof global.__syncBonus === "function") global.__syncBonus();
    $("race-bonus").value = rec.race_bonus || "";
    $("school").value = rec.school || "";
    if ($("school-b")) $("school-b").value = rec.school_b || "";
    $("tarot-select").value = rec.tarot == null ? "" : rec.tarot;
    if (typeof global.__setSign === "function") global.__setSign(rec.tarot == null ? null : +rec.tarot);
    if (typeof global.__renderCard === "function") global.__renderCard();

    // Флаг «анкета подтверждена» — восстанавливаем из записи
    if (typeof global.__setConfirmed === "function") global.__setConfirmed(!!rec.confirmed);

    // Нераспределённые бонусы за уровень — игрок увидит баннер и выберет стат
    if (typeof global.__setPendingBonuses === "function") {
      global.__setPendingBonuses(rec.pending_bonuses);
    }

    const o = rec.origin || {};
    $("o-story").value = o.story || "";
    $("o-look").value = o.look || "";
    $("o-goal").value = o.goal || "";

    const g = rec.gear || {};
    $("eq-right").value = g.right || "";
    $("eq-left").value = g.left || "";
    $("eq-armor").value = g.armor || "";
    $("purse").value = g.purse || "";
    if ($("features")) $("features").value = rec.features || "";

    if (rec.stats_special && typeof global.__setStats === "function") {
      global.__setStats(rec.stats_special);
    }

    const cells = [...document.querySelectorAll("#bag .bag-cell")];
    (rec.inventory || []).forEach((it, i) => {
      if (!cells[i]) return;
      cells[i].querySelector("[data-bag-item]").value = it.item || "";
      cells[i].querySelector("[data-bag-qty]").value = it.qty || "";
    });

    if (rec.portrait_url && typeof global.__setPortrait === "function") {
      global.__setPortrait(rec.portrait_url);
    }

    if (typeof global.__render === "function") global.__render();
  }

  global.CharactersAuth = {
    GM_SECRET_CODE, readSheet, applyToSheet, viewUrl, escapeHtml, copyText, toast,
  };
})(window);
