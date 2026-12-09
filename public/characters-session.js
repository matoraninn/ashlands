/**
 * characters-session.js — вход по коду, панель Мастера, переключение режимов.
 * Зависит от characters-store.js, characters-auth.js, characters-access.js.
 */
(function (global) {
  "use strict";

  const Store = global.CharactersStore;
  const Auth = global.CharactersAuth;
  const Access = global.CharactersAccess;
  const $ = id => document.getElementById(id);

  let session = null;
  let currentId = null;

  function setCurrent(id) { currentId = id; }

  function showSessionBar(role, label) {
    $("session-bar").hidden = false;
    const r = $("session-role");
    r.textContent = role === "gm" ? "Мастер" : "Игрок";
    r.className = "session-role " + (role === "gm" ? "gm" : "player");
    $("session-name").innerHTML = label;
  }

  function enterSheet(role, rec) {
    $("gate").hidden = true;
    $("sheet-body").hidden = false;
    $("gm-panel").classList.toggle("open", role === "gm");

    if (role === "gm") Access.unlockForGm();
    else Access.lockForPlayer();

    if (rec) {
      setCurrent(rec.id);
      Auth.applyToSheet(rec);
      showSessionBar(role, "Код <b>" + Auth.escapeHtml(rec.access_code) + "</b> · " +
        Auth.escapeHtml(rec.name || "Без имени"));
    } else {
      setCurrent(null);
      showSessionBar("gm", "полный доступ");
      renderGmList();
    }
  }

  function showGate() {
    $("gate").hidden = false;
    $("sheet-body").hidden = true;
    $("gm-panel").classList.remove("open");
    $("session-bar").hidden = true;
    document.body.classList.remove("is-gm");
    setCurrent(null);
  }

  /* ---------- панель Мастера ---------- */

  async function renderGmList() {
    const list = await Store.list();
    const box = $("gm-list");
    $("gm-count").textContent = list.length + " персонаж(ей)";
    if (!list.length) {
      box.innerHTML = '<p class="gm-empty">Пока никого нет. Нажмите «Создать персонажа».</p>';
      return;
    }
    box.innerHTML = list.map(c => `
      <div class="gm-row" data-id="${Auth.escapeHtml(c.id)}">
        <div class="gm-row-main">
          <div class="gm-row-name">${Auth.escapeHtml(c.name || "Без имени")}</div>
          <div class="gm-row-meta">Уровень ${c.level || 1}${c.school ? " · школа: " + Auth.escapeHtml(c.school) : ""}</div>
        </div>
        <span class="gm-row-code">${Auth.escapeHtml(c.access_code)}</span>
        <div class="gm-row-actions">
          <button type="button" data-act="open">Открыть</button>
          <button type="button" data-act="link">Ссылка</button>
          <button type="button" data-act="delete" class="danger">Удалить</button>
        </div>
      </div>`).join("");
  }

  /* ---------- инициализация ---------- */

  async function init() {
    $("gate-form").addEventListener("submit", async e => {
      e.preventDefault();
      const code = Store.normalizeCode($("gate-code").value);
      const err = $("gate-error");
      err.textContent = "";

      if (!code) { err.textContent = "Введите код доступа."; return; }

      if (code === Auth.GM_SECRET_CODE.toUpperCase()) {
        session = { role: "gm" };
        Store.setSession(session);
        enterSheet("gm", null);
        return;
      }

      const rec = await Store.getByCode(code);
      if (!rec) {
        err.textContent = "Код не найден. Проверьте раскладку и дефис.";
        $("gate-code").select();
        return;
      }
      session = { role: "player", characterId: rec.id, code: rec.access_code };
      Store.setSession(session);
      enterSheet("player", rec);
    });

    $("btn-logout").addEventListener("click", () => {
      Store.clearSession();
      session = null;
      showGate();
      $("gate-code").value = "";
      $("gate-error").textContent = "";
      $("gate-code").focus();
    });

    $("btn-view-link").addEventListener("click", async () => {
      if (!currentId) { Auth.toast("Сначала откройте персонажа"); return; }
      const url = Auth.viewUrl(currentId);
      const ok = await Auth.copyText(url);
      Auth.toast(ok ? "Ссылка скопирована" : url);
    });

    $("gm-create").addEventListener("click", async () => {
      const rec = await Store.create({ name: "Новый персонаж" });
      await renderGmList();
      session = { role: "gm" };
      enterSheet("gm", rec);
      Auth.toast("Создан: " + rec.access_code);
    });

    $("gm-list").addEventListener("click", async e => {
      const btn = e.target.closest("button[data-act]");
      if (!btn) return;
      const id = btn.closest(".gm-row").dataset.id;
      const act = btn.dataset.act;

      if (act === "open") {
        const rec = await Store.getById(id);
        if (rec) enterSheet("gm", rec);
      } else if (act === "link") {
        const url = Auth.viewUrl(id);
        const ok = await Auth.copyText(url);
        Auth.toast(ok ? "Ссылка скопирована" : url);
      } else if (act === "delete") {
        const rec = await Store.getById(id);
        if (!confirm("Удалить персонажа «" + (rec.name || "Без имени") + "»?")) return;
        await Store.remove(id);
        await renderGmList();
        Auth.toast("Удалён");
      }
    });

    $("sheet-body").addEventListener("input", Access.scheduleAutosave);
    $("sheet-body").addEventListener("change", Access.scheduleAutosave);

    // автовход по сохранённой сессии
    const saved = Store.getSession();
    if (saved && saved.role === "gm") {
      session = saved;
      enterSheet("gm", null);
    } else if (saved && saved.role === "player" && saved.characterId) {
      const rec = await Store.getById(saved.characterId);
      if (rec) { session = saved; enterSheet("player", rec); }
      else { Store.clearSession(); showGate(); }
    } else {
      showGate();
    }
  }

  global.CharactersSession = { init, renderGmList, enterSheet, showGate };
})(window);
