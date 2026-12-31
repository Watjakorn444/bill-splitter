(() => {
  const applyFontPatch = () => {
    if (!document.getElementById('patch-font-athiti-link')) {
      const link = document.createElement('link');
      link.id = 'patch-font-athiti-link';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Athiti:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }

    if (!document.getElementById('patch-font-athiti-style')) {
      const style = document.createElement('style');
      style.id = 'patch-font-athiti-style';
      style.textContent = `
        *, html, body, button, input, select, textarea {
          font-family: "Athiti", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
        }
        html {
          font-size: 125%;
        }
        body {
          font-size: 1.05rem;
          font-weight: 500;
          line-height: 1.45;
        }
        header h1 {
          font-size: 1.85rem !important;
          font-weight: 700 !important;
        }
        header p, label, .receipt-hint, .history-date, .history-person-sub, .merge-sub {
          font-size: 0.95rem !important;
        }
        .card h2, .sub-title, .history-modal-title, .history-title {
          font-size: 1.15rem !important;
          font-weight: 700 !important;
        }
        .btn, .tab-btn, .drawer-nav-btn, .member-check, .item-header, .summary-row, .history-detail {
          font-size: 1.05rem !important;
        }
        input[type="number"], input[type="text"], input[type="tel"] {
          font-size: 1.12rem !important;
          font-weight: 600 !important;
        }
        .amount, .history-total {
          font-size: 1.2rem !important;
          font-weight: 700 !important;
        }
        .total-box .amount {
          font-size: 1.65rem !important;
        }
        .who-tag, .merge-chip, .history-qr-btn, .cat-pill {
          font-size: 0.92rem !important;
          font-weight: 600 !important;
        }
      `;
      document.head.appendChild(style);
    }
  };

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

  const run = () => {
    applyFontPatch();
    applyDrawerPatch();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
