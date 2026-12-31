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

  const applyThemePatch = () => {
    if (document.getElementById('patch-theme-fintech')) return;
    const style = document.createElement('style');
    style.id = 'patch-theme-fintech';
    style.textContent = `
      *, html, body, button, input, select, textarea {
        font-family: "Prompt", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
      }
      html { font-size: 100% !important; }
      body {
        background: linear-gradient(180deg, #e0e7ff 0%, #f1f5f9 220px, #f8fafc 100%) !important;
        color: #0f172a !important;
        letter-spacing: -0.01em;
      }

      /* หัวข้อแอป */
      header {
        background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 60%, #0ea5e9 100%);
        color: #fff;
        padding: 18px 16px;
        border-radius: 20px;
        box-shadow: 0 10px 24px rgba(37, 99, 235, 0.22);
        margin-bottom: 16px !important;
      }
      header h1 {
        color: #ffffff !important;
        font-size: 1.45rem !important;
        font-weight: 700 !important;
      }
      header p {
        color: rgba(255, 255, 255, 0.88) !important;
        font-size: 0.82rem !important;
      }

      /* ปุ่มเมนูมุมซ้ายบน */
      .menu-btn {
        background: rgba(255, 255, 255, 0.95) !important;
        backdrop-filter: blur(8px);
        border: 1px solid rgba(226, 232, 240, 0.9) !important;
        border-radius: 14px !important;
        box-shadow: 0 6px 16px rgba(15, 23, 42, 0.12) !important;
      }

      /* แถบสลับโหมด */
      .tabs {
        background: #e2e8f0 !important;
        padding: 5px !important;
        border-radius: 14px !important;
      }
      .tab-btn {
        border-radius: 10px !important;
        transition: all 0.2s ease !important;
      }
      .tab-btn.active {
        background: #ffffff !important;
        color: #1d4ed8 !important;
        box-shadow: 0 3px 10px rgba(15, 23, 42, 0.08) !important;
      }

      /* การ์ดทุกใบ */
      .card {
        border-radius: 20px !important;
        border: 1px solid rgba(226, 232, 240, 0.85) !important;
        box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05) !important;
        padding: 18px !important;
      }
      .card h2 {
        font-size: 1rem !important;
        font-weight: 700 !important;
        color: #0f172a !important;
      }

      /* หมวดอาหาร / มิกเซอร์ / สุขภาพ */
      .sub-section {
        border-radius: 14px !important;
        background: #f8fafc !important;
        border: 1px solid #e2e8f0 !important;
        border-left: 4px solid #cbd5e1 !important;
      }
      .sub-section:has(.sub-title.food) { border-left-color: #ea580c !important; }
      .sub-section:has(.sub-title.drink) { border-left-color: #0284c7 !important; }
      .sub-section:has(.sub-title.healthy) { border-left-color: #059669 !important; }

      /* ช่องกรอกข้อมูล */
      input[type="number"], input[type="text"], input[type="tel"] {
        border-radius: 12px !important;
        border: 1.5px solid #e2e8f0 !important;
        background: #f8fafc !important;
        transition: border-color 0.2s, box-shadow 0.2s !important;
      }
      input:focus {
        border-color: #2563eb !important;
        background: #ffffff !important;
        box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12) !important;
      }

      /* ปุ่มกด */
      .btn {
        border-radius: 12px !important;
        font-weight: 600 !important;
        letter-spacing: 0.01em;
      }
      .btn-primary {
        background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%) !important;
        box-shadow: 0 6px 16px rgba(37, 99, 235, 0.25) !important;
      }
      .btn-success {
        background: linear-gradient(135deg, #16a34a 0%, #15803d 100%) !important;
        box-shadow: 0 6px 16px rgba(22, 163, 74, 0.22) !important;
      }

      /* กล่องยอดรวมสุทธิ */
      .total-box {
        background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%) !important;
        border: 1px solid #bfdbfe !important;
        border-radius: 16px !important;
        padding: 14px 16px !important;
      }
      .total-box .amount {
        color: #1d4ed8 !important;
        font-size: 1.45rem !important;
      }

      /* ป้ายสถานะและตัวเลขห้ามตัดบรรทัด */
      .pp-badge, .amount, .history-total, .total-box .amount {
        white-space: nowrap !important;
        flex-shrink: 0 !important;
      }
      .pp-badge {
        font-size: 0.72rem !important;
        padding: 3px 10px !important;
      }
    `;
    document.head.appendChild(style);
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
    applyThemePatch();
    applyDrawerPatch();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
