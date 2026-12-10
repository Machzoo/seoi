function renderAllMenus() {
  const menus = window.DANCE_MENUS || {};

  Object.keys(menus).forEach((tabKey) => {
    const tabEl = document.getElementById(tabKey);
    if (!tabEl) return;

    const menu = menus[tabKey];
    const cols = menu.cols || 3;
    const items = Array.isArray(menu.items) ? menu.items : [];
    const rowsPerCol = Math.max(1, Math.ceil(items.length / cols));

    let gridHtml = `<div class="dance-grid" style="--cols: ${cols};">`;

    for (let c = 0; c < cols; c++) {
      gridHtml += `<div class="dance-col">`;
      const start = c * rowsPerCol;
      const end = Math.min(start + rowsPerCol, items.length);

      for (let i = start; i < end; i++) {
        const item = items[i];
        gridHtml += `
          <div class="dance-row">
            <span class="dance-ko">${escapeHtml(item.ko)}</span>
            <span class="dance-en">${escapeHtml(item.en)}</span>
          </div>
        `;
      }
      gridHtml += `</div>`;
    }

    gridHtml += `</div>`;

    tabEl.innerHTML = `
      <div class="image-top-caption">${menu.topCaption}</div>
      <div class="menu-sheet">${gridHtml}</div>
      <div class="image-bottom-caption">${menu.bottomCaption}</div>
    `;
  });
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function openTab(evt, tabName) {
  const tabcontent = document.getElementsByClassName("tab-content");
  for (let i = 0; i < tabcontent.length; i++) {
    tabcontent[i].classList.remove("active");
  }
  const tablinks = document.getElementsByClassName("tab-button");
  for (let i = 0; i < tablinks.length; i++) {
    tablinks[i].classList.remove("active");
  }
  const target = document.getElementById(tabName);
  if (target) target.classList.add("active");
  if (evt && evt.currentTarget) evt.currentTarget.classList.add("active");
}

function enableCopyProtection() {
  const container = document.querySelector(".menu-container");
  if (container) {
    ["contextmenu", "copy", "cut", "selectstart", "dragstart"].forEach((evt) => {
      container.addEventListener(evt, (e) => e.preventDefault());
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && ["c", "x", "a", "u", "s"].includes(e.key.toLowerCase())) {
      e.preventDefault();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderAllMenus();
  enableCopyProtection();
});
