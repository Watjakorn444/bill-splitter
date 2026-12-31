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

  const applyDarkPubTheme = () => {
    if (document.getElementById('patch-theme-dark-pub')) return;
    const style = document.createElement('style');
    style.id = 'patch-theme-dark-pub';
    style.textContent = `
      *, html, body, button, input, select, textarea {
        font-family: "Prompt", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
      }
      html {
        font-size: 100% !important;
      }
      body {
        background: radial-gradient(circle at 20% 0%, #1e1b4b 0%, #0f172a 45%, #090d16 100%) !important;
        color: #f1f5f9 !important;
        letter-spacing: -0.01em;
      }

      /* หัวข้อแอป */
      header {
        background: linear-gradient(135deg, #1d4ed8 0%, #4338ca 55%, #581c87 100%) !important;
        border: 1px solid rgba(129, 140, 248, 0.35) !important;
        padding: 18px 16px !important;
        border-radius: 20px !important;
        box-shadow: 0 12px 28px rgba(30, 27, 75, 0.65) !important;
        margin-bottom: 16px !important;
      }
      header h1 {
        color: #ffffff !important;
        font-size: 1.45rem !important;
        font-weight: 700 !important;
        text-shadow: 0 2px 10px rgba(56, 189, 248, 0.35);
      }
      header p {
        color: rgba(226, 232, 240, 0.85) !important;
        font-size: 0.82rem !important;
      }

      /* ปุ่มเมนูมุมซ้ายบน */
      .menu-btn {
        background: rgba(30, 41, 59, 0.9) !important;
        backdrop-filter: blur(10px);
        color: #f8fafc !important;
        border: 1px solid rgba(148, 163, 184, 0.25) !important;
        border-radius: 14px !important;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45) !important;
      }

      /* เมนูสไลด์ข้าง (Drawer) */
      .drawer-panel {
        background: #0f172a !important;
        color: #f1f5f9 !important;
        border-right: 1px solid rgba(148, 163, 184, 0.2) !important;
        box-shadow: 10px 0 32px rgba(0, 0, 0, 0.65) !important;
      }
      .drawer-head {
        border-bottom-color: rgba(148, 163, 184, 0.2) !important;
      }
      .drawer-nav-btn {
        background: #1e293b !important;
        color: #f1f5f9 !important;
        border-color: rgba(148, 163, 184, 0.22) !important;
      }
      .drawer-nav-btn.primary {
        background: linear-gradient(135deg, #2563eb 0%, #4f46e5 100%) !important;
        color: #ffffff !important;
        border-color: transparent !important;
      }

      /* แถบสลับโหมด */
      .tabs {
        background: #1e293b !important;
        border: 1px solid rgba(148, 163, 184, 0.18) !important;
        padding: 5px !important;
        border-radius: 14px !important;
      }
      .tab-btn {
        color: #94a3b8 !important;
        border-radius: 10px !important;
      }
      .tab-btn.active {
        background: linear-gradient(135deg, #2563eb 0%, #3b82f6 100%) !important;
        color: #ffffff !important;
        box-shadow: 0 4px 12px rgba(37, 99, 235, 0.45) !important;
      }

      /* การ์ดทุกใบ */
      .card {
        background: rgba(30, 41, 59, 0.86) !important;
        backdrop-filter: blur(8px);
        border: 1px solid rgba(148, 163, 184, 0.18) !important;
        border-radius: 20px !important;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.35) !important;
        padding: 18px !important;
      }
      .card h2 {
        color: #f8fafc !important;
        font-size: 1rem !important;
        font-weight: 700 !important;
      }
      label, .receipt-title, .merge-title {
        color: #cbd5e1 !important;
      }
      .receipt-hint, .history-date, .history-person-sub, .merge-sub, .history-item-who {
        color: #94a3b8 !important;
      }

      /* รายชื่อสมาชิก */
      .member-item {
        background: rgba(15, 23, 42, 0.65) !important;
        border-color: rgba(148, 163, 184, 0.18) !important;
      }
      .member-check {
        color: #f1f5f9 !important;
      }
      .member-del {
        background: rgba(239, 68, 68, 0.18) !important;
        color: #fca5a5 !important;
      }

      /* หมวด 1. ค่าอาหาร / 2. ค่ามิกเซอร์ / 3. เพื่อสุขภาพ */
      .sub-section {
        border-radius: 14px !important;
        background: rgba(15, 23, 42, 0.65) !important;
        border: 1px solid rgba(148, 163, 184, 0.2) !important;
        border-left: 4px solid #475569 !important;
      }
      .sub-section:has(.sub-title.food) {
        background: linear-gradient(135deg, rgba(234, 88, 12, 0.16) 0%, rgba(15, 23, 42, 0.78) 100%) !important;
        border-color: rgba(251, 146, 60, 0.35) !important;
        border-left-color: #fb923c !important;
      }
      .sub-section:has(.sub-title.drink) {
        background: linear-gradient(135deg, rgba(2, 132, 199, 0.18) 0%, rgba(15, 23, 42, 0.78) 100%) !important;
        border-color: rgba(56, 189, 248, 0.35) !important;
        border-left-color: #38bdf8 !important;
      }
      .sub-section:has(.sub-title.healthy) {
        background: linear-gradient(135deg, rgba(5, 150, 105, 0.18) 0%, rgba(15, 23, 42, 0.78) 100%) !important;
        border-color: rgba(52, 211, 153, 0.35) !important;
        border-left-color: #34d399 !important;
      }
      .sub-title.food { color: #fdba74 !important; }
      .sub-title.drink { color: #7dd3fc !important; }
      .sub-title.healthy { color: #6ee7b7 !important; }

      /* กล่องรายการที่เพิ่ม */
      .item-box {
        background: rgba(15, 23, 42, 0.85) !important;
        border-color: rgba(148, 163, 184, 0.22) !important;
        color: #f1f5f9 !important;
      }
      .item-box.needs-who {
        background: rgba(127, 29, 29, 0.35) !important;
        border-color: #f87171 !important;
      }
      .who-tag {
        background: #1e293b !important;
        color: #cbd5e1 !important;
        border-color: rgba(148, 163, 184, 0.25) !important;
      }
      .who-tag.selected {
        background: #2563eb !important;
        color: #ffffff !important;
        border-color: #3b82f6 !important;
        box-shadow: 0 2px 8px rgba(37, 99, 235, 0.45);
      }

      /* ช่องกรอกข้อมูล */
      input[type="number"], input[type="text"], input[type="tel"] {
        background: #0f172a !important;
        color: #f8fafc !important;
        border: 1.5px solid rgba(148, 163, 184, 0.25) !important;
        border-radius: 12px !important;
      }
      input::placeholder {
        color: #64748b !important;
      }
      input:focus {
        border-color: #38bdf8 !important;
        box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.18) !important;
      }

      /* กล่องแนบรูปบิล */
      .receipt-add-btn {
        background: rgba(15, 23, 42, 0.75) !important;
        border-color: rgba(148, 163, 184, 0.3) !important;
        color: #94a3b8 !important;
      }
      .receipt-add-btn.camera {
        background: rgba(37, 99, 235, 0.18) !important;
        border-color: rgba(56, 189, 248, 0.4) !important;
        color: #7dd3fc !important;
      }
      .receipt-count {
        background: rgba(56, 189, 248, 0.16) !important;
        color: #7dd3fc !important;
      }

      /* ป้ายสถานะพร้อมเพย์ */
      .pp-badge {
        background: rgba(148, 163, 184, 0.16) !important;
        color: #94a3b8 !important;
        border: 1px solid rgba(148, 163, 184, 0.25) !important;
        font-size: 0.72rem !important;
        padding: 3px 10px !important;
        white-space: nowrap !important;
        flex-shrink: 0 !important;
      }
      .pp-badge.ok {
        background: rgba(16, 185, 129, 0.18) !important;
        color: #6ee7b7 !important;
        border-color: rgba(52, 211, 153, 0.45) !important;
      }

      /* ปุ่มกดต่างๆ */
      .btn {
        border-radius: 12px !important;
        font-weight: 600 !important;
      }
      .btn-primary {
        background: linear-gradient(135deg, #2563eb 0%, #4f46e5 100%) !important;
        color: #ffffff !important;
        box-shadow: 0 6px 18px rgba(37, 99, 235, 0.4) !important;
      }
      .btn-success {
        background: linear-gradient(135deg, #16a34a 0%, #059669 100%) !important;
        color: #ffffff !important;
        box-shadow: 0 6px 18px rgba(16, 185, 129, 0.35) !important;
      }
      .btn-dark {
        background: #0f172a !important;
        color: #e2e8f0 !important;
        border: 1px solid rgba(148, 163, 184, 0.28) !important;
      }
      .btn-outline {
        background: rgba(37, 99, 235, 0.14) !important;
        border: 1px solid rgba(96, 165, 250, 0.5) !important;
        color: #93c5fd !important;
      }
      .btn-danger {
        background: rgba(239, 68, 68, 0.18) !important;
        color: #fca5a5 !important;
      }

      /* สรุปยอด & ยอดรวมสุทธิ */
      .summary-row {
        border-bottom-color: rgba(148, 163, 184, 0.18) !important;
        color: #e2e8f0 !important;
      }
      .amount, .history-total {
        color: #38bdf8 !important;
        white-space: nowrap !important;
        flex-shrink: 0 !important;
      }
      .total-box {
        background: linear-gradient(135deg, rgba(30, 58, 138, 0.55) 0%, rgba(15, 23, 42, 0.9) 100%) !important;
        border: 1px solid rgba(56, 189, 248, 0.35) !important;
        border-radius: 16px !important;
      }
      .total-box .amount {
        color: #38bdf8 !important;
        font-size: 1.45rem !important;
        text-shadow: 0 0 14px rgba(56, 189, 248, 0.35);
      }
      .divider {
        border-top-color: rgba(148, 163, 184, 0.18) !important;
      }

      /* กล่องรวมบิล (Merge Bills) */
      .merge-box {
        background: rgba(15, 23, 42, 0.65) !important;
        border-color: rgba(56, 189, 248, 0.3) !important;
      }
      .merge-chip {
        background: #1e293b !important;
        color: #cbd5e1 !important;
        border-color: rgba(148, 163, 184, 0.25) !important;
      }
      .merge-chip.active {
        background: #2563eb !important;
        color: #ffffff !important;
        border-color: #38bdf8 !important;
      }
      .merge-result {
        background: rgba(30, 58, 138, 0.4) !important;
        border-color: rgba(56, 189, 248, 0.35) !important;
      }
      .merge-total-amt {
        color: #38bdf8 !important;
      }

      /* QR Code ต้องมีพื้นหลังขาวเสมอเพื่อให้กล้องสแกนติดง่าย */
      .qr-area {
        border-top-color: rgba(148, 163, 184, 0.2) !important;
      }
      .qr-area img {
        background: #ffffff !important;
        border: 2px solid rgba(56, 189, 248, 0.45) !important;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      }

      /* แป้นพิมพ์เครื่องคิดเลข */
      .numpad-sheet {
        background: #0f172a !important;
        color: #f1f5f9 !important;
        border-top: 1px solid rgba(148, 163, 184, 0.25) !important;
      }
      .numpad-close {
        background: #1e293b !important;
        color: #e2e8f0 !important;
      }
      .numpad-display {
        background: #1e293b !important;
        border-color: rgba(148, 163, 184, 0.22) !important;
      }
      .numpad-expr { color: #f8fafc !important; }
      .numpad-res { color: #38bdf8 !important; }
      .np-key {
        background: #1e293b !important;
        color: #f8fafc !important;
        border-color: rgba(148, 163, 184, 0.2) !important;
      }
      .np-key:active { background: #334155 !important; }
      .np-key.op {
        background: rgba(37, 99, 235, 0.25) !important;
        color: #7dd3fc !important;
        border-color: rgba(56, 189, 248, 0.4) !important;
      }
      .np-key.clear {
        background: rgba(239, 68, 68, 0.22) !important;
        color: #fca5a5 !important;
        border-color: rgba(248, 113, 113, 0.35) !important;
      }

      /* หน้าต่างประวัติบิลย้อนหลัง */
      .history-modal-sheet, .bill-modal-content {
        background: #0f172a !important;
        color: #f1f5f9 !important;
        border: 1px solid rgba(148, 163, 184, 0.22) !important;
      }
      .history-modal-head {
        background: #0f172a !important;
        border-bottom-color: rgba(148, 163, 184, 0.2) !important;
      }
      .history-modal-title, .history-title { color: #f8fafc !important; }
      .history-item {
        background: #1e293b !important;
        border-color: rgba(148, 163, 184, 0.2) !important;
      }
      .history-item.editing {
        background: rgba(30, 58, 138, 0.4) !important;
        border-color: #38bdf8 !important;
      }
      .history-detail { color: #cbd5e1 !important; }
      .history-items-toggle, .history-items-box {
        background: #0f172a !important;
        color: #e2e8f0 !important;
        border-color: rgba(148, 163, 184, 0.22) !important;
      }
      .history-item-row { border-bottom-color: rgba(148, 163, 184, 0.14) !important; }
      .history-qr-btn {
        background: rgba(37, 99, 235, 0.2) !important;
        color: #93c5fd !important;
        border-color: rgba(96, 165, 250, 0.45) !important;
      }
      .cat-pill { background: #0f172a !important; border-color: rgba(148, 163, 184, 0.25) !important; }
      .cat-pill.food { color: #fdba74 !important; border-color: rgba(251, 146, 60, 0.4) !important; }
      .cat-pill.drink { color: #7dd3fc !important; border-color: rgba(56, 189, 248, 0.4) !important; }
      .cat-pill.healthy { color: #6ee7b7 !important; border-color: rgba(52, 211, 153, 0.4) !important; }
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
    applyDarkPubTheme();
    applyDrawerPatch();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
