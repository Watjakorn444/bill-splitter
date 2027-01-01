(() => {
  const applyFontPatch = () => {
    if (!document.getElementById('patch-font-prompt-link')) {
      const link = document.createElement('link');
      link.id = 'patch-font-prompt-link';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Prompt:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
  };

  const applyFoodAllTagStyle = () => {
    if (document.getElementById('patch-food-all-tag-style')) return;
    const style = document.createElement('style');
    style.id = 'patch-food-all-tag-style';
    style.textContent = `
      .who-tag.all {
        background: rgba(16, 185, 129, 0.16) !important;
        color: #6ee7b7 !important;
        border-color: rgba(52, 211, 153, 0.45) !important;
        font-weight: 700 !important;
      }
      .who-tag.all.active {
        background: #059669 !important;
        color: #ffffff !important;
        border-color: #34d399 !important;
        box-shadow: 0 2px 8px rgba(5, 150, 105, 0.4) !important;
      }
    `;
    document.head.appendChild(style);
  };

  const applyFoodAllWhoPatch = () => {
    if (typeof window.renderCategoryList !== 'function') return;

    window.toggleAllWho = (itemIdx) => {
      const list = window.items;
      if (!Array.isArray(list)) return;
      const item = list[itemIdx];
      if (!item) return;

      const activeNames = typeof window.getActiveNames === 'function' ? window.getActiveNames() : [];
      item.who = Array.isArray(item.who) ? item.who : [];
      const isAllSelected = activeNames.length > 0 && activeNames.every((name) => item.who.includes(name));

      if (isAllSelected) {
        item.who = item.who.filter((name) => !activeNames.includes(name));
      } else {
        item.who = Array.from(new Set([...item.who, ...activeNames]));
      }

      if (typeof window.hideQR === 'function') window.hideQR();
      if (typeof window.renderListsOnly === 'function') window.renderListsOnly();
    };

    const origRenderCategoryList = window.renderCategoryList;
    window.renderCategoryList = (type, containerId) => {
      origRenderCategoryList(type, containerId);
      if (type !== 'food') return;

      const el = document.getElementById(containerId);
      const list = window.items;
      if (!el || !Array.isArray(list)) return;

      const activeNames = typeof window.getActiveNames === 'function' ? window.getActiveNames() : [];
      const filtered = list.map((item, idx) => ({ item, idx })).filter((x) => x.item.type === 'food');
      const boxes = el.querySelectorAll('.item-box');

      filtered.forEach(({ item, idx }, i) => {
        const box = boxes[i];
        if (!box) return;
        const whoContainer = box.querySelector('.item-who');
        if (!whoContainer) return;

        const whoList = Array.isArray(item.who) ? item.who : [];
        const isAllSelected = activeNames.length > 0 && activeNames.every((p) => whoList.includes(p));

        let allBtn = whoContainer.querySelector('.who-tag.all');
        if (!allBtn) {
          allBtn = document.createElement('span');
          allBtn.className = 'who-tag all';
          allBtn.setAttribute('onclick', `toggleAllWho(${idx})`);
          whoContainer.prepend(allBtn);
        } else {
          allBtn.setAttribute('onclick', `toggleAllWho(${idx})`);
        }

        allBtn.textContent = isAllSelected ? 'ล้างทุกคน' : 'ทุกคน';
        allBtn.classList.toggle('active', isAllSelected);
      });
    };

    if (typeof window.renderListsOnly === 'function') {
      window.renderListsOnly();
    }
  };

  const run = () => {
    applyFontPatch();
    applyFoodAllTagStyle();
    applyFoodAllWhoPatch();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
