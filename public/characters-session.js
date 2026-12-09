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

  /** Показать/скрыть шапку сессии. Управляем напрямую стилем — надёжнее классов. */
  function setSessionBarVisible(visible) {
    const bar = $("session-bar");
    if (!bar) return;
    bar.hidden = !visible;
    bar.style.display = visible ? "" : "none";
  }

  function showSessionBar(role, label) {
    setSessionBarVisible(true);
    const r = $("session-role");
    r.textContent = role === "gm" ? "Мастер" : "Игрок";
    r.className = "session-role " + (role === "gm" ? "gm" : "player");
    $("session-name").innerHTML = label;
  }

  /* ---------- режимы экрана: sandbox | sheet | gm ---------- */

  function setMode(mode) {
    document.body.classList.remove("sandbox-mode", "sheet-mode", "gm-mode");
    document.body.classList.add(mode + "-mode");
    // панель входа (вместе с маскотом) живёт только в песочнице
    $("gate").hidden = mode !== "sandbox";
  }

  /** Игрок вошёл — анкета с его персонажем, вход скрыт. */
  function enterSheet(role, rec) {
    setMode("sheet");

    if (role === "gm") Access.unlockForGm();
    else Access.lockForPlayer();

    if (rec) {
      setCurrent(rec.id);
      Auth.applyToSheet(rec);
      showSessionBar(role, "Код <b>" + Auth.escapeHtml(rec.access_code) + "</b> · " +
        Auth.escapeHtml(rec.name || "Без имени"));
    } else {
      setCurrent(null);
      showSessionBar(role, "полный доступ");
    }
  }

  /** Мастер вошёл — только панель списка, анкета закрыта. */
  function enterGmPanel() {
    setMode("gm");
    setCurrent(null);
    Access.unlockForGm();
    showSessionBar("gm", "полный доступ");
    renderGmList();
  }

  /** Закрыть анкету и вернуться к панели Мастера. */
  function closeSheetToGm() {
    setCurrent(null);
    setMode("gm");
    renderGmList();
  }

  /** Никто не вошёл — компактный вход + песочница. */
  function showGate() {
    setMode("sandbox");
    setSessionBarVisible(false);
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

  /** Песочница: анкета доступна, но инвентарь и уровень не нужны — убираем ГМ-кнопки. */
  function buildSandbox() {
    document.querySelectorAll(".bag-remove, .bag-add").forEach(b => b.remove());
    // уровень в песочнице фиксирован на 1
    const lvl = $("v-level");
    if (lvl) lvl.textContent = "1";
    if (typeof window.__setLevel === "function") window.__setLevel(1);
  }

  /* ---------- инициализация ---------- */

  async function init() {
    // Маскот: если файла нет — прячем картинку и убираем отступ сверху,
    // чтобы плашка не «висела» с пустотой над ней.
    const mascot = $("gate-mascot");
    if (mascot) {
      const dropMascot = () => $("gate").classList.add("no-mascot");
      if (mascot.complete && mascot.naturalWidth === 0) dropMascot();
      mascot.addEventListener("error", dropMascot);
    }

    $("gate-form").addEventListener("submit", async e => {
      e.preventDefault();
      const code = Store.normalizeCode($("gate-code").value);
      const err = $("gate-error");
      err.textContent = "";

      if (!code) { err.textContent = "Введите код доступа."; return; }

      if (code === Auth.GM_SECRET_CODE.toUpperCase()) {
        session = { role: "gm" };
        Store.setSession(session);
        enterGmPanel();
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
      session = { role: "gm" };
      enterSheet("gm", rec);
      Auth.toast("Создан: " + rec.access_code);
    });

    $("btn-close-sheet").addEventListener("click", () => {
      closeSheetToGm();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /* ---------- песочница: только локальные действия, без записи в базу ---------- */

    /** Текстовая сводка билда для отправки Мастеру в чат. */
    function buildSummary() {
      const d = Auth.readSheet();
      const S = d.stats_special || {};
      const statLine = ["S", "P", "E", "C", "I", "A", "L"]
        .map(k => k + " " + (S[k] != null ? S[k] : "—")).join(" · ");

      const raceSel = $("race");
      const raceName = raceSel && raceSel.value !== ""
        ? (raceSel.options[raceSel.selectedIndex] || {}).text || ""
        : "";
      const schoolSel = $("school");
      const schoolName = schoolSel && schoolSel.value !== ""
        ? (schoolSel.options[schoolSel.selectedIndex] || {}).text || ""
        : "";

      const lines = [
        "Билд — Хроники Пепельных Земель",
        "Имя: " + ((d.name || "").trim() || "(не указано)"),
        "S.P.E.C.I.A.L.: " + statLine,
        "Сумма: " + Object.values(S).reduce((a, b) => a + (parseInt(b, 10) || 0), 0),
      ];
      if (raceName) lines.push("Раса: " + raceName);
      if (schoolName) lines.push("Школа: " + schoolName);
      if (d.tarot != null && d.tarot !== "") {
        const cards = global.TAROT_CARDS || [];
        const c = cards[Number(d.tarot)];
        if (c) lines.push("Аркан: " + c.numeral + " · " + c.name);
      }
      const o = d.origin || {};
      if ((o.story || "").trim()) lines.push("История: " + o.story.trim());
      if ((o.look || "").trim()) lines.push("Внешность: " + o.look.trim());
      if ((o.goal || "").trim()) lines.push("Цель: " + o.goal.trim());
      return lines.join("\n");
    }

    // Кнопка «Скопировать сводку билда» живёт в нижней панели действий анкеты
    const copySummaryBtn = $("copy-summary");
    if (copySummaryBtn) {
      copySummaryBtn.addEventListener("click", async () => {
        const text = buildSummary();
        const ok = await Auth.copyText(text);
        if (ok) {
          $("code-result").classList.add("show");
          $("code-result").scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        Auth.toast(ok ? "Сводка скопирована — отправьте Мастеру" : "Не удалось скопировать");
      });
    }

    $("btn-sandbox-reset").addEventListener("click", () => {
      $("reset").click();
      $("code-result").classList.remove("show");
      Auth.toast("Песочница сброшена");
    });

    /* ---------- Мастер: массовая очистка безымянных ---------- */

    $("gm-cleanup").addEventListener("click", async () => {
      const all = await Store.list();
      // безымянные = пустое имя или служебные заглушки
      const isNameless = c => {
        const n = (c.name || "").trim().toLowerCase();
        return n === "" || n === "новый персонаж" || n === "безымянный билд" || n === "без имени";
      };
      const doomed = all.filter(isNameless);

      if (!doomed.length) {
        Auth.toast("Безымянных записей нет");
        return;
      }
      if (!confirm("Удалить " + doomed.length + " безымянных записей?\n\n" +
        "Действие необратимо. Именованные персонажи останутся.")) return;

      for (const c of doomed) await Store.remove(c.id);
      await renderGmList();
      Auth.toast("Удалено: " + doomed.length);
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
      enterGmPanel();
    } else if (saved && saved.role === "player" && saved.characterId) {
      const rec = await Store.getById(saved.characterId);
      if (rec) { session = saved; enterSheet("player", rec); }
      else { Store.clearSession(); showGate(); }
    } else {
      // режим без авторизации: компактный вход + песочница
      showGate();
      Access.unlockForGm();          // песочница: всё редактируется
      document.body.classList.remove("is-gm");
      buildSandbox();
    }
  }

  global.CharactersSession = { init, renderGmList, enterSheet, enterGmPanel, closeSheetToGm, showGate };
})(window);
