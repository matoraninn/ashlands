/**
 * character-view.js — публичная карточка персонажа (только чтение).
 * Открывается по адресу character.html?id=<id> без ввода кода.
 */
(function () {
  "use strict";

  const Store = window.CharactersStore;
  const root = document.getElementById("view");

  const STAT_NAMES = { S: "Сила", P: "Восприятие", E: "Выносливость", C: "Харизма", I: "Интеллект", A: "Ловкость", L: "Удача" };
  const STAT_ORDER = ["S", "P", "E", "C", "I", "A", "L"];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, ch =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function schoolName(val) {
    if (!val) return "";
    // в анкете школа хранится индексом в списке школ
    const arr = window.SCHOOLS_DATA || [];
    const byIndex = arr[Number(val)];
    if (byIndex) return byIndex.name;
    const byId = arr.find(s => s.id === val);
    return byId ? byId.name : String(val);
  }

  function tarotName(val) {
    if (val == null || val === "") return "";
    const arr = window.TAROT_CARDS || [];
    const card = arr[Number(val)];
    return card ? card.numeral + " · " + card.name : String(val);
  }

  function renderNotFound() {
    root.innerHTML = `
      <div class="notfound">
        <h1>Персонаж не найден</h1>
        <p>Возможно, ссылка устарела или персонаж был удалён.</p>
        <a class="back-link" href="./index.html">← На главную</a>
      </div>`;
  }

  function renderCard(c) {
    const stats = c.stats_special || {};
    const statsHTML = STAT_ORDER.map(k => `
      <div class="stat-cell">
        <div class="stat-k">${k}</div>
        <div class="stat-v">${esc(stats[k] != null ? stats[k] : "—")}</div>
        <div class="stat-name">${STAT_NAMES[k]}</div>
      </div>`).join("");

    const inv = (c.inventory || []).filter(i => i && i.item);
    const invHTML = inv.length
      ? `<ul class="inv-list">${inv.map(i =>
          `<li><span>${esc(i.item)}</span>${i.qty ? `<span class="inv-qty">×${esc(i.qty)}</span>` : ""}</li>`).join("")}</ul>`
      : `<p class="empty-note">Рюкзак пуст.</p>`;

    const o = c.origin || {};
    const g = c.gear || {};

    const portrait = c.portrait_url
      ? `<img src="${esc(c.portrait_url)}" alt="Портрет: ${esc(c.name || "персонаж")}" />`
      : `<span class="portrait-empty" aria-hidden="true">
           <svg viewBox="0 0 100 130" fill="#2a2622">
             <path d="M50 14c-17 0-28 14-28 32 0 10 3 19 8 25l-4 6c-14 5-24 14-26 30v23h100v-23c-2-16-12-25-26-30l-4-6c5-6 8-15 8-25 0-18-11-32-28-32z"/>
           </svg>
         </span>`;

    const pills = [
      c.level ? `<span class="pill">Уровень <b>${esc(c.level)}</b></span>` : "",
      c.race ? `<span class="pill">Раса <b>${esc(c.race)}</b></span>` : "",
      c.school ? `<span class="pill">Школа <b>${esc(schoolName(c.school))}</b></span>` : "",
      tarotName(c.tarot) ? `<span class="pill">Аркан <b>${esc(tarotName(c.tarot))}</b></span>` : "",
    ].filter(Boolean).join("");

    const gearBits = [
      g.right ? ["Правая рука", g.right] : null,
      g.left ? ["Левая рука", g.left] : null,
      g.armor ? ["Броня", g.armor] : null,
      g.purse ? ["Пепел / монеты", g.purse] : null,
      c.features ? ["Особенности", c.features] : null,
    ].filter(Boolean);

    root.innerHTML = `
      <header>
        <h1>Карточка персонажа</h1>
        <div class="subtitle">Хроники Пепельных Земель</div>
        <div class="divider"></div>
      </header>

      <section class="panel">
        <div class="head-row">
          <div class="portrait">${portrait}</div>
          <div class="id-info">
            <div class="id-name cinzel">${esc(c.name || "Безымянный странник")}</div>
            <div class="id-meta">${pills}</div>
          </div>
        </div>
      </section>

      <section class="panel">
        <h2>S.P.E.C.I.A.L.</h2>
        <div class="stats-grid">${statsHTML}</div>
      </section>

      ${(o.story || o.look || o.goal) ? `
      <section class="panel">
        <h2>Предыстория</h2>
        <dl class="rows">
          ${o.story ? `<div class="row"><dt>История</dt><dd>${esc(o.story)}</dd></div>` : ""}
          ${o.look ? `<div class="row"><dt>Внешность</dt><dd>${esc(o.look)}</dd></div>` : ""}
          ${o.goal ? `<div class="row"><dt>Цель</dt><dd>${esc(o.goal)}</dd></div>` : ""}
        </dl>
      </section>` : ""}

      <section class="panel">
        <h2>Снаряжение и инвентарь</h2>
        ${gearBits.length ? `<dl class="rows">${gearBits.map(([k, v]) =>
          `<div class="row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
        <div style="margin-top:14px">${invHTML}</div>
      </section>

      <footer class="seal">
        <img src="./img/seal.png" alt="Jester Studio" class="seal-logo" />
        <span>JESTER STUDIO</span>
      </footer>`;

    document.title = (c.name || "Персонаж") + " — Хроники Пепельных Земель";
  }

  async function boot() {
    const id = new URLSearchParams(location.search).get("id");
    if (!id) { renderNotFound(); return; }
    const rec = await Store.getById(id);
    if (!rec) { renderNotFound(); return; }
    renderCard(rec);
  }

  boot();
})();
