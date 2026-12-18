/**
 * characters-access.js — экран входа, режимы Игрок/Мастер, панель Мастера,
 * блокировка полей «Управляется Мастером» и автосохранение.
 *
 * Зависит от characters-store.js и characters-auth.js.
 */
(function (global) {
  "use strict";

  const Store = global.CharactersStore;
  const Auth = global.CharactersAuth;
  const $ = id => document.getElementById(id);

  let session = null;
  let currentId = null;
  let saveTimer = null;

  /* ---------- права ---------- */

  const GM_ONLY = ["v-level", "lvl-inc", "lvl-dec"];

  /* Поля, которые игрок заполняет при создании анкеты и теряет после
     подтверждения. Мастер может менять их в любой момент. */
  const BUILD_FIELDS = ["features"];

  function lockForPlayer() {
    document.body.classList.remove("is-gm");

    GM_ONLY.forEach(id => {
      const el = $(id);
      if (!el) return;
      el.disabled = true;
      el.closest(".field-level")?.classList.add("locked-field");
    });
    const lvlLabel = document.querySelector(".field-level .field-label");
    if (lvlLabel && !lvlLabel.querySelector(".locked-badge")) {
      lvlLabel.insertAdjacentHTML("beforeend", '<span class="locked-badge">Управляется Мастером</span>');
    }

    // Особенности и прочие поля сборки — только чтение после подтверждения
    BUILD_FIELDS.forEach(id => {
      const el = $(id);
      if (!el) return;
      el.disabled = true;
      const field = el.closest(".field, .equip-slot");
      if (field) field.classList.add("locked-field");
    });

    $("purse").disabled = true;
    document.querySelectorAll("#bag input").forEach(i => { i.disabled = true; });
    document.querySelectorAll(".bag-cell").forEach(c => c.classList.add("locked-field"));

    const gearH = $("h-gear");
    if (gearH && !gearH.querySelector(".locked-badge")) {
      gearH.insertAdjacentHTML("beforeend", '<span class="locked-badge">Управляется Мастером</span>');
    }

    document.querySelectorAll(".bag-remove, .bag-add").forEach(b => b.remove());
  }

  function unlockForGm() {
    document.body.classList.add("is-gm");
    document.querySelectorAll(".locked-badge").forEach(b => b.remove());

    GM_ONLY.forEach(id => {
      const el = $(id);
      if (!el) return;
      el.disabled = false;
      el.closest(".field-level")?.classList.remove("locked-field");
    });

    // Мастер снова может править поля сборки (Особенности и т.п.)
    BUILD_FIELDS.forEach(id => {
      const el = $(id);
      if (!el) return;
      el.disabled = false;
      const field = el.closest(".field, .equip-slot");
      if (field) field.classList.remove("locked-field");
    });

    // Мастер может менять любые статы — снимаем блокировку кнопок ±
    document.querySelectorAll(".stat button[data-d]").forEach(b => { b.disabled = false; });
    document.querySelectorAll(".stat").forEach(s => s.classList.remove("locked-field"));

    // Школы тоже разблокированы
    ["school", "school-b"].forEach(id => {
      const el = $(id);
      if (el) el.disabled = false;
    });

    $("purse").disabled = false;
    document.querySelectorAll("#bag input").forEach(i => { i.disabled = false; });
    document.querySelectorAll(".bag-cell").forEach(c => c.classList.remove("locked-field"));

    buildBagControls();
  }

  /** Кнопки удаления/добавления предметов — только в режиме Мастера. */
  function buildBagControls() {
    document.querySelectorAll(".bag-remove, .bag-add").forEach(b => b.remove());

    document.querySelectorAll("#bag .bag-cell").forEach(cell => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bag-remove";
      btn.textContent = "✕";
      btn.setAttribute("aria-label", "Удалить предмет");
      btn.addEventListener("click", () => {
        cell.querySelector("[data-bag-item]").value = "";
        cell.querySelector("[data-bag-qty]").value = "";
        if (typeof global.__render === "function") global.__render();
        scheduleAutosave();
      });
      cell.appendChild(btn);
    });

    const grid = $("bag");
    if (grid) {
      const add = document.createElement("button");
      add.type = "button";
      add.className = "bag-add";
      add.textContent = "+ Добавить предмет";
      add.addEventListener("click", () => {
        const empty = [...document.querySelectorAll("#bag .bag-cell")]
          .find(c => !c.querySelector("[data-bag-item]").value.trim());
        if (!empty) { Auth.toast("Рюкзак заполнен"); return; }
        empty.querySelector("[data-bag-item]").focus();
      });
      grid.insertAdjacentElement("afterend", add);
    }
  }

  /* ---------- автосохранение ---------- */

  function scheduleAutosave() {
    if (!currentId || !session) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      const rec = Auth.readSheet();
      if (session.role === "player") {
        // игрок не распоряжается уровнем и инвентарём
        delete rec.level;
        delete rec.inventory;
      }
      await Store.save(currentId, rec);
    }, 600);
  }

  global.CharactersAccess = { lockForPlayer, unlockForGm, buildBagControls, scheduleAutosave };
})(window);
