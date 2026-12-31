(() => {
  const applyDrawerPatch = () => {
    const panel = document.getElementById('drawer-panel');
    if (!panel) return;

    const buttons = [...panel.querySelectorAll('button.drawer-nav-btn')];
    const historyBtn = buttons.find((btn) => btn.textContent.includes('ประวัติ'));
    const refreshBtn = buttons.find((btn) => btn.textContent.includes('รีเฟรช'));

    const ensureIcon = (btn, icon, label) => {
      if (!btn || btn.querySelector('.drawer-icon')) return;
      btn.innerHTML = `<span class="drawer-icon" style="width:22px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${icon}</span><span>${label}</span>`;
    };

    ensureIcon(historyBtn, '🕒', 'ประวัติ');
    ensureIcon(refreshBtn, '🔄', 'รีเฟรช');

    if (refreshBtn) {
      Object.assign(panel.style, {
        display: 'flex',
        flexDirection: 'column',
        paddingBottom: 'calc(20px + env(safe-area-inset-bottom, 0px))'
      });
      refreshBtn.classList.add('drawer-bottom-btn');
      refreshBtn.style.marginTop = 'auto';
      panel.appendChild(refreshBtn);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyDrawerPatch);
  } else {
    applyDrawerPatch();
  }
})();
