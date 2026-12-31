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
          font-size: 100%;
        }
        body {
          font-size: 16px;
          font-weight: 500;
          line-height: 1.45;
        }
        header h1 {
          font-size: 28px !important;
          font-weight: 700 !important;
        }
        header p, label, .receipt-hint, .history-date, .history-person-sub, .merge-sub {
          font-size: 14px !important;
          line-height: 1.35 !important;
        }
        .pp-badge {
          font-size: 12px !important;
          white-space: nowrap !important;
          flex-shrink: 0 !important;
          padding: 4px 10px !important;
        }
        .card h2, .sub-title, .history-modal-title, .history-title {
          font-size: 18px !important;
          font-weight: 700 !important;
        }
        #summary-content p,
        #pp-buttons p {
          font-size: 14px !important;
          line-height: 1.45 !important;
        }
        .btn, .tab-btn, .drawer-nav-btn, .member-check, .item-header, .summary-row, .history-detail {
          font-size: 16px !important;
        }
        input[type="number"], input[type="text"], input[type="tel"] {
          font-size: 17px !important;
          font-weight: 600 !important;
        }
        .amount, .history-total {
          font-size: 18px !important;
          font-weight: 700 !important;
          white-space: nowrap !important;
        }
        .total-box .amount {
          font-size: 24px !important;
        }
        .who-tag, .merge-chip, .history-qr-btn, .cat-pill {
          font-size: 13px !important;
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
