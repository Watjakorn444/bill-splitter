<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="default">
  <meta name="apple-mobile-web-app-title" content="คิดเงินครับพี่">
  <meta name="theme-color" content="#2563eb">
  <meta name="description" content="คำนวณง่าย พร้อมส่งสรุปเข้า LINE & QR พร้อมเพย์">
  <title>คิดเงินครับพี่ (Bill Splitter)</title>
  <link rel="manifest" href="./manifest.json?v=20261231_back">
  <link rel="apple-touch-icon" href="./icon.jpg">
  <!-- ไลบรารีสร้าง QR Code บนเครื่องโดยตรง (ไม่ติด CORS) -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
  <style>
    :root {
      --primary: #2563eb;
      --primary-dark: #1d4ed8;
      --bg: #f1f5f9;
      --card: #ffffff;
      --text: #0f172a;
      --muted: #64748b;
      --border: #e2e8f0;
      --success: #16a34a;
      --danger: #dc2626;
      --food: #ea580c;
      --drink: #0284c7;
      --healthy: #059669;
    }
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    html, body {
      overscroll-behavior-y: none;
    }
    body {
      margin: 0; padding: 56px 16px 40px; background: var(--bg); color: var(--text);
    }
    .container { max-width: 520px; margin: 0 auto; }
    header { text-align: center; margin-bottom: 16px; }
    header h1 { margin: 0; font-size: 1.5rem; color: var(--primary); }
    header p { margin: 4px 0 0; font-size: 0.85rem; color: var(--muted); }

    /* ปุ่มเปิดเมนูสไลด์ข้าง */
    .menu-btn {
      position: fixed; top: 14px; left: 14px; z-index: 90;
      width: 40px; height: 40px; border: 1px solid var(--border);
      border-radius: 12px; background: #fff; color: var(--text);
      font-size: 1.2rem; font-weight: 700; cursor: pointer;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
      display: flex; align-items: center; justify-content: center;
    }
    .menu-btn:active { transform: scale(0.96); }

    .drawer-backdrop {
      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.45); z-index: 150;
    }
    .drawer-panel {
      position: fixed; top: 0; left: 0; bottom: 0; width: 260px; max-width: 80vw;
      background: #fff; padding: 20px 16px calc(20px + env(safe-area-inset-bottom, 0px)); z-index: 160;
      box-shadow: 8px 0 28px rgba(15, 23, 42, 0.18);
      display: flex; flex-direction: column; gap: 10px;
      transform: translateX(-100%); transition: transform 0.22s ease;
    }
    .drawer-panel.open { transform: translateX(0); }
    .drawer-head {
      display: flex; justify-content: space-between; align-items: center;
      padding-bottom: 10px; border-bottom: 1px solid var(--border); margin-bottom: 4px;
    }
    .drawer-nav-btn {
      width: 100%; padding: 12px 14px; border-radius: 12px; border: 1px solid var(--border);
      background: #f8fafc; color: var(--text); font-size: 0.98rem; font-weight: 700;
      text-align: left; cursor: pointer; display: flex; align-items: center; gap: 10px;
    }
    .drawer-icon {
      width: 22px; display: inline-flex; align-items: center; justify-content: center;
      font-size: 1.05rem; flex-shrink: 0;
    }
    .drawer-bottom-btn {
      margin-top: auto;
    }
    .drawer-nav-btn.primary {
      background: var(--primary); color: #fff; border-color: var(--primary);
    }
    .drawer-nav-btn:active { transform: scale(0.99); }

    /* หน้าต่างประวัติบิลย้อนหลัง */
    .history-modal-backdrop {
      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.6);
      z-index: 180; display: flex; align-items: center; justify-content: center; padding: 14px;
    }
    .history-modal-sheet {
      width: 100%; max-width: 520px; max-height: 88vh; overflow-y: auto;
      background: #fff; border-radius: 18px; padding: 16px;
      box-shadow: 0 20px 44px rgba(15, 23, 42, 0.28);
      overscroll-behavior: contain;
    }
    .history-modal-head {
      display: flex; justify-content: space-between; align-items: center; gap: 8px;
      position: sticky; top: -16px; background: #fff; padding: 4px 0 12px;
      margin-bottom: 10px; border-bottom: 1px solid var(--border); z-index: 2;
    }
    .history-modal-title { font-size: 1.05rem; font-weight: 800; color: var(--text); margin: 0; }

    .tabs {
      display: flex; background: #e2e8f0; border-radius: 12px; padding: 4px; margin-bottom: 16px;
    }
    .tab-btn {
      flex: 1; padding: 10px; border: none; background: transparent; border-radius: 8px;
      font-weight: 600; font-size: 0.95rem; color: var(--muted); cursor: pointer; transition: 0.2s;
    }
    .tab-btn.active { background: var(--card); color: var(--primary); box-shadow: 0 2px 4px rgba(0,0,0,0.06); }

    .card {
      background: var(--card); border-radius: 16px; padding: 16px; margin-bottom: 14px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid var(--border);
    }
    .card h2 { margin: 0 0 12px; font-size: 1rem; display: flex; justify-content: space-between; align-items: center; }

    label { display: block; font-size: 0.85rem; color: var(--muted); margin-bottom: 6px; font-weight: 500; }
    input[type="number"], input[type="text"], input[type="tel"] {
      width: 100%; padding: 12px; border: 1px solid var(--border); border-radius: 10px;
      font-size: 1rem; outline: none; background: #f8fafc;
    }
    input:focus { border-color: var(--primary); background: #fff; }
    input[readonly] { cursor: pointer; }
    .row { display: flex; gap: 10px; margin-bottom: 10px; }
    .row > * { flex: 1; }

    .pp-header {
      display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px;
    }
    .pp-badge {
      font-size: 0.75rem; font-weight: 700; padding: 2px 9px; border-radius: 999px;
      background: #f1f5f9; color: var(--muted);
    }
    .pp-badge.ok { background: #dcfce7; color: #15803d; }

    .btn {
      width: 100%; padding: 12px; border: none; border-radius: 10px; font-size: 0.95rem;
      font-weight: 600; cursor: pointer; transition: 0.2s;
    }
    .btn-primary { background: var(--primary); color: #fff; }
    .btn-primary:active { background: var(--primary-dark); }
    .btn-success { background: var(--success); color: #fff; }
    .btn-dark { background: #0f172a; color: #fff; }
    .btn-outline { background: #fff; border: 1px solid var(--primary); color: var(--primary); }
    .btn-food { background: var(--food); color: #fff; }
    .btn-drink { background: var(--drink); color: #fff; }
    .btn-healthy { background: var(--healthy); color: #fff; }
    .btn-sm { width: auto; padding: 6px 12px; font-size: 0.8rem; border-radius: 8px; }
    .btn-danger { background: #fee2e2; color: var(--danger); }

    /* สไตล์ช่องติ๊กสมาชิก */
    .member-list { display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px; }
    .member-item {
      display: flex; align-items: center; justify-content: space-between;
      padding: 10px 12px; background: #f8fafc; border: 1px solid var(--border); border-radius: 10px;
    }
    .member-check {
      display: flex; align-items: center; gap: 10px; margin: 0; cursor: pointer;
      font-size: 0.95rem; font-weight: 500; color: var(--text); flex: 1; user-select: none;
    }
    .member-check input[type="checkbox"] {
      width: 20px; height: 20px; accent-color: var(--primary); cursor: pointer;
    }
    .member-del {
      border: none; background: #fee2e2; color: var(--danger); border-radius: 6px;
      padding: 4px 10px; font-size: 0.8rem; font-weight: 600; cursor: pointer;
    }

    .sub-section {
      padding: 12px; border: 1px solid var(--border); border-radius: 12px; background: #f8fafc; margin-bottom: 12px;
    }
    .sub-section:last-child { margin-bottom: 0; }
    .sub-title {
      font-size: 0.95rem; font-weight: 700; margin: 0 0 8px; display: flex; align-items: center; gap: 6px;
    }
    .sub-title.food { color: var(--food); }
    .sub-title.drink { color: var(--drink); }
    .sub-title.healthy { color: var(--healthy); }

    .chip-list { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }

    .item-box {
      border: 1px solid var(--border); border-radius: 10px; padding: 10px; margin-top: 8px; background: #fff;
    }
    .item-box.needs-who { border-color: var(--danger); background: #fef2f2; }
    .item-warn-badge {
      display: inline-block; margin-top: 6px; padding: 2px 8px; border-radius: 999px;
      font-size: 0.74rem; font-weight: 700; color: var(--danger); background: #fee2e2;
    }
    .item-header { display: flex; justify-content: space-between; align-items: center; font-weight: 600; font-size: 0.95rem; }
    .item-who { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    .who-tag {
      padding: 4px 10px; border-radius: 16px; font-size: 0.8rem; border: 1px solid var(--border);
      background: #f8fafc; color: var(--muted); cursor: pointer; user-select: none;
    }
    .who-tag.selected { background: var(--primary); color: #fff; border-color: var(--primary); }

    .summary-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 10px 0; border-bottom: 1px dashed var(--border); font-size: 0.95rem; gap: 8px;
    }
    .summary-row:last-child { border-bottom: none; }
    .summary-right { display: flex; align-items: center; gap: 8px; }
    .amount { font-weight: 700; color: var(--primary); font-size: 1.05rem; }
    .total-box {
      background: #eff6ff; border-radius: 12px; padding: 12px; margin-top: 10px;
      display: flex; justify-content: space-between; align-items: center;
    }
    .total-box .amount { font-size: 1.4rem; }

    /* ช่องรวมบิล (Merge Bills) */
    .merge-box {
      margin-top: 12px; padding: 12px; border-radius: 12px;
      border: 1px solid #bfdbfe; background: #f8fafc;
    }
    .merge-header {
      display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px;
    }
    .merge-title { font-size: 0.9rem; font-weight: 700; color: #0f172a; }
    .merge-chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .merge-chip {
      padding: 5px 11px; border-radius: 999px; font-size: 0.82rem; font-weight: 600;
      border: 1px solid #cbd5e1; background: #fff; color: #334155; cursor: pointer; user-select: none;
    }
    .merge-chip.active { background: var(--primary); color: #fff; border-color: var(--primary); }
    .merge-result {
      margin-top: 10px; padding: 10px 12px; border-radius: 10px;
      background: #eff6ff; border: 1px solid #bfdbfe;
    }
    .merge-total-row {
      display: flex; justify-content: space-between; align-items: center; gap: 8px;
    }
    .merge-total-amt { font-size: 1.2rem; font-weight: 800; color: var(--primary-dark); }
    .merge-sub { font-size: 0.78rem; color: #475569; margin-top: 4px; line-height: 1.45; }
    .merge-actions { display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap; }

    /* สไตล์ประวัติบิลย้อนหลัง */
    .history-item {
      border: 1px solid var(--border); border-radius: 12px; padding: 12px; margin-bottom: 10px; background: #f8fafc;
    }
    .history-item.editing { border-color: var(--primary); background: #eff6ff; }
    .history-item:last-child { margin-bottom: 0; }
    .history-top {
      display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 6px;
    }
    .history-title { font-weight: 700; font-size: 0.92rem; color: var(--text); }
    .history-date { font-size: 0.78rem; color: var(--muted); margin-top: 2px; }
    .history-total { font-weight: 700; font-size: 1rem; color: var(--primary); white-space: nowrap; }
    .history-cats {
      display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; font-size: 0.75rem; font-weight: 600;
    }
    .cat-pill { padding: 2px 8px; border-radius: 99px; background: #fff; border: 1px solid var(--border); }
    .cat-pill.food { color: var(--food); border-color: #fed7aa; background: #fff7ed; }
    .cat-pill.drink { color: var(--drink); border-color: #bae6fd; background: #f0f9ff; }
    .cat-pill.healthy { color: var(--healthy); border-color: #a7f3d0; background: #ecfdf5; }
    .history-detail { font-size: 0.82rem; color: #334155; margin-bottom: 8px; line-height: 1.5; }
    .history-person-line { margin-bottom: 4px; }
    .history-person-sub { color: var(--muted); font-size: 0.76rem; }
    .history-actions { display: flex; gap: 6px; flex-wrap: wrap; }

    .history-qr-row { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
    .history-qr-btn {
      padding: 5px 10px; border: 1px solid var(--primary); border-radius: 999px;
      background: #eff6ff; color: var(--primary-dark); font-size: 0.76rem; font-weight: 700; cursor: pointer;
    }
    .history-qr-btn:active { background: var(--primary); color: #fff; }

    .history-items-toggle {
      margin-bottom: 10px; padding: 6px 10px; border: 1px solid var(--border); border-radius: 8px;
      background: #fff; color: var(--text); font-size: 0.78rem; font-weight: 600; cursor: pointer;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .history-items-box {
      margin-bottom: 10px; padding: 8px 10px; border-radius: 10px; background: #fff;
      border: 1px dashed var(--border); font-size: 0.78rem; color: #334155;
    }
    .history-item-row {
      display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;
      padding: 5px 0; border-bottom: 1px solid #f1f5f9;
    }
    .history-item-row:last-child { border-bottom: none; padding-bottom: 0; }
    .history-item-who { color: var(--muted); font-size: 0.73rem; margin-top: 2px; }

    .edit-banner {
      display: flex; justify-content: space-between; align-items: center; gap: 8px;
      background: #fef3c7; border: 1px solid #fcd34d; color: #92400e;
      border-radius: 10px; padding: 8px 12px; margin-bottom: 10px; font-size: 0.82rem; font-weight: 600;
    }

    .history-receipts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 10px; }
    .history-receipt-thumb {
      width: 100%; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 8px;
      border: 1px solid var(--border); background: #fff; cursor: pointer; display: block;
    }

    .divider { border: none; border-top: 1px solid var(--border); margin: 16px 0; }
    .qr-area { text-align: center; margin-top: 12px; padding-top: 12px; border-top: 1px dashed var(--border); }
    .qr-area img { max-width: 220px; border-radius: 12px; border: 1px solid var(--border); background: #fff; padding: 8px; }
    .hidden { display: none !important; }
    .toast {
      position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
      background: #0f172a; color: #fff; padding: 10px 18px; border-radius: 20px;
      font-size: 0.9rem; opacity: 0; pointer-events: none; transition: 0.3s; z-index: 300;
    }
    .toast.show { opacity: 1; }

    /* แป้นพิมพ์เครื่องคิดเลข */
    .numpad-backdrop {
      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.45);
      z-index: 100; display: flex; align-items: flex-end; justify-content: center;
    }
    .numpad-sheet {
      width: 100%; max-width: 520px; background: #fff;
      border-radius: 20px 20px 0 0; padding: 14px 14px 20px;
      box-shadow: 0 -8px 24px rgba(0,0,0,0.15);
    }
    .numpad-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    .numpad-title { font-size: 0.9rem; font-weight: 700; color: var(--muted); }
    .numpad-close {
      border: none; background: #f1f5f9; color: var(--text); border-radius: 8px;
      padding: 6px 12px; font-size: 0.85rem; font-weight: 600; cursor: pointer;
    }
    .numpad-display {
      background: #f8fafc; border: 1px solid var(--border); border-radius: 12px;
      padding: 10px 14px; text-align: right; margin-bottom: 12px;
    }
    .numpad-expr { font-size: 1.45rem; font-weight: 700; color: var(--text); min-height: 30px; word-break: break-all; }
    .numpad-res { font-size: 0.9rem; font-weight: 600; color: var(--primary); min-height: 20px; }
    .numpad-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .np-key {
      padding: 15px 0; border: 1px solid var(--border); border-radius: 12px;
      background: #fff; font-size: 1.3rem; font-weight: 700; color: var(--text); cursor: pointer;
    }
    .np-key:active { background: #e2e8f0; }
    .np-key.op { background: #eff6ff; color: var(--primary); border-color: #bfdbfe; font-size: 1.6rem; }
    .np-key.clear { background: #fee2e2; color: var(--danger); border-color: #fecaca; }
    .np-key.span-v2 { grid-row: span 2; display: flex; align-items: center; justify-content: center; }
    .np-key.add { background: var(--primary); color: #fff; border-color: var(--primary); font-size: 1.05rem; grid-column: span 2; }

    /* Modal แสดงรูปภาพบิล */
    .bill-modal-backdrop {
      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.7);
      z-index: 200; display: flex; align-items: center; justify-content: center; padding: 16px;
    }
    .bill-modal-content {
      background: #fff; border-radius: 16px; width: 100%; max-width: 400px;
      max-height: 90vh; overflow-y: auto; padding: 16px; text-align: center;
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    }
    .bill-preview-img {
      width: 100%; height: auto; border-radius: 12px; border: 1px solid var(--border);
      display: block; margin: 10px 0 14px;
    }

    /* แนบรูปบิล */
    .receipt-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    .receipt-title { font-size: 0.95rem; font-weight: 700; color: var(--text); }
    .receipt-count {
      font-size: 0.78rem; font-weight: 600; color: var(--primary);
      background: #eff6ff; padding: 2px 8px; border-radius: 999px;
    }
    .receipt-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .receipt-add-btn {
      aspect-ratio: 1 / 1; border: 2px dashed #cbd5e1; border-radius: 10px;
      background: #f8fafc; display: flex; flex-direction: column; align-items: center;
      justify-content: center; cursor: pointer; color: var(--muted);
    }
    .receipt-add-btn.camera { border-style: solid; border-color: #bfdbfe; background: #eff6ff; color: var(--primary); }
    .receipt-plus { font-size: 22px; line-height: 1; margin-bottom: 4px; }
    .receipt-add-text { font-size: 11px; font-weight: 600; }
    .receipt-thumb-box {
      position: relative; aspect-ratio: 1 / 1; border-radius: 10px; overflow: hidden;
      border: 1px solid var(--border); background: #f8fafc;
    }
    .receipt-thumb-box img { width: 100%; height: 100%; object-fit: cover; display: block; cursor: pointer; }
    .receipt-remove-btn {
      position: absolute; top: 4px; right: 4px; width: 22px; height: 22px; border: none;
      border-radius: 50%; background: rgba(15, 23, 42, 0.72); color: #fff; font-size: 14px;
      cursor: pointer; display: flex; align-items: center; justify-content: center;
    }
    .receipt-hint { margin: 8px 0 0; font-size: 0.76rem; color: var(--muted); }
    .receipt-hint.warn { color: var(--danger); font-weight: 500; }
    .receipt-modal {
      position: fixed; inset: 0; z-index: 9999; background: rgba(15, 23, 42, 0.88);
      display: flex; align-items: center; justify-content: center; padding: 20px;
    }
    .receipt-modal[hidden] { display: none; }
    .receipt-modal img { max-width: 100%; max-height: 85vh; border-radius: 10px; }
    .receipt-modal-close {
      position: absolute; top: 16px; right: 16px; width: 36px; height: 36px; border: none;
      border-radius: 50%; background: rgba(255, 255, 255, 0.2); color: #fff; font-size: 24px; cursor: pointer;
    }
  </style>
</head>
<body>
  <button type="button" class="menu-btn" id="menuBtn" onclick="openDrawer()" aria-label="เปิดเมนู">☰</button>
  <div id="drawer-backdrop" class="drawer-backdrop hidden" onclick="closeDrawer()"></div>
  <aside id="drawer-panel" class="drawer-panel" aria-label="เมนูหลัก">
    <div class="drawer-head">
      <strong>เมนู</strong>
      <button type="button" class="numpad-close" onclick="closeDrawer()">ปิด</button>
    </div>
    <button type="button" class="drawer-nav-btn primary" onclick="closeDrawer(); startNewBill();"><span class="drawer-icon">+</span><span>บิลใหม่</span></button>
    <button type="button" class="drawer-nav-btn" onclick="closeDrawer(); goToHistory();"><span class="drawer-icon">🕒</span><span>ประวัติ</span></button>
    <button type="button" class="drawer-nav-btn drawer-bottom-btn" onclick="closeDrawer(); refreshApp();"><span class="drawer-icon">🔄</span><span>รีเฟรช</span></button>
  </aside>

  <!-- หน้าต่างประวัติบิลย้อนหลัง -->
  <div id="history-modal" class="history-modal-backdrop hidden" onclick="if(event.target===this) closeHistoryModal()">
    <div class="history-modal-sheet">
      <div class="history-modal-head">
        <h2 class="history-modal-title">ประวัติบิลย้อนหลัง</h2>
        <div style="display:flex; gap:6px;">
          <button type="button" class="btn btn-danger btn-sm hidden" id="clear-history-btn" onclick="clearAllHistory()">ล้างทั้งหมด</button>
          <button type="button" class="numpad-close" onclick="closeHistoryModal()">ปิด</button>
        </div>
      </div>
      <div id="history-list">
        <p style="font-size:0.85rem; color:var(--muted); margin:0;">ยังไม่มีประวัติบิลที่บันทึกไว้</p>
      </div>
    </div>
  </div>

  <div class="container">
    <header>
      <h1>คิดเงินครับพี่</h1>
      <p>คำนวณง่าย พร้อมส่งสรุปเข้า LINE & QR พร้อมเพย์</p>
    </header>

    <div class="tabs">
      <button class="tab-btn active" onclick="switchTab('equal')">หารเท่ากัน</button>
      <button class="tab-btn" onclick="switchTab('itemized')">หารตามสมาชิก</button>
    </div>

    <div id="edit-banner" class="edit-banner hidden">
      <span id="edit-banner-text">กำลังอัปเดตบิลนี้เมื่อกดสรุปยอด</span>
      <button type="button" class="btn btn-sm btn-danger" onclick="cancelEditHistory()">ยกเลิกผูกบิล</button>
    </div>

    <!-- โหมด 1: หารเท่ากัน -->
    <div id="tab-equal" class="card">
      <div class="row">
        <div>
          <label>ยอดค่าอาหาร (บาท)</label>
          <input type="number" id="eq-total" placeholder="เช่น 1000" step="any" inputmode="decimal" pattern="[0-9]*" enterkeyhint="next" oninput="markDirty()" onkeydown="handleEqualKey(event, 'eq-people')">
        </div>
        <div>
          <label>จำนวนคน</label>
          <input type="number" id="eq-people" placeholder="ใส่จำนวนคน" min="1" step="1" inputmode="numeric" pattern="[0-9]*" enterkeyhint="done" oninput="markDirty()" onkeydown="handleEqualKey(event, 'submit')">
        </div>
      </div>
    </div>

    <!-- โหมด 2: หารตามสมาชิก -->
    <div id="tab-itemized" class="hidden">
      <div class="card">
        <h2>1. สมาชิก</h2>
        <div class="member-list" id="people-list"></div>
        <div class="row" style="margin-bottom: 0;">
          <input type="text" id="person-name" placeholder="เพิ่มสมาชิกใหม่..." enterkeyhint="done" onkeydown="if(event.key==='Enter'){event.preventDefault(); addPerson(); this.blur();}">
          <button class="btn btn-primary btn-sm" style="flex: 0 0 90px;" onclick="addPerson()">เพิ่ม</button>
        </div>
      </div>

      <div class="card">
        <h2>2. ค่าอาหาร & มิกเซอร์</h2>

        <div class="sub-section">
          <div class="sub-title food">1. ค่าอาหาร</div>
          <div class="row" style="margin-bottom: 0;">
            <input type="text" id="food-price" readonly placeholder="แตะเพื่อกดเครื่องคิดเลข" onclick="openNumpad('food')">
            <button class="btn btn-food btn-sm" style="flex: 0 0 90px;" onclick="addCategoryItem('food')">+ เพิ่ม</button>
          </div>
          <div id="food-list"></div>
        </div>

        <div class="sub-section">
          <div class="sub-title drink">2. ค่ามิกเซอร์</div>
          <div class="row" style="margin-bottom: 0;">
            <input type="text" id="drink-price" readonly placeholder="แตะเพื่อกดเครื่องคิดเลข" onclick="openNumpad('drink')">
            <button class="btn btn-drink btn-sm" style="flex: 0 0 90px;" onclick="addCategoryItem('drink')">+ เพิ่ม</button>
          </div>
          <div id="drink-list"></div>
        </div>

        <div class="sub-section">
          <div class="sub-title healthy">3. เครื่องดื่มเพื่อสุขภาพ</div>
          <div class="row" style="margin-bottom: 0;">
            <input type="text" id="healthy-price" readonly placeholder="แตะเพื่อกดเครื่องคิดเลข" onclick="openNumpad('healthy')">
            <button class="btn btn-healthy btn-sm" style="flex: 0 0 90px;" onclick="addCategoryItem('healthy')">+ เพิ่ม</button>
          </div>
          <div id="healthy-list"></div>
        </div>
      </div>
    </div>

    <!-- กล่องแนบรูปบิล / สลิป -->
    <div class="card" style="padding: 14px 16px;">
      <div class="receipt-header">
        <span class="receipt-title">แนบรูปบิล / สลิป</span>
        <span class="receipt-count" id="receiptCount">0/3 รูป</span>
      </div>
      <div class="receipt-grid" id="receiptGrid">
        <label class="receipt-add-btn camera" id="receiptCameraBtn">
          <input type="file" id="receiptCameraInput" accept="image/*" capture="environment" hidden>
          <span class="receipt-plus">📷</span>
          <span class="receipt-add-text">ถ่ายรูปบิล</span>
        </label>
        <label class="receipt-add-btn" id="receiptAddBtn">
          <input type="file" id="receiptInput" accept="image/*" multiple hidden>
          <span class="receipt-plus">+</span>
          <span class="receipt-add-text">อัลบั้ม</span>
        </label>
      </div>
      <p class="receipt-hint" id="receiptHint"></p>
    </div>

    <!-- เลขพร้อมเพย์ (อยู่เหนือปุ่มสรุปยอด) -->
    <div class="card" id="pp-card" style="padding: 14px 16px;">
      <div class="pp-header">
        <label for="pp-id" style="margin: 0; font-weight: 700; color: var(--text);">พร้อมเพย์ (เบอร์โทร 10 หลัก หรือบัตร 13 หลัก)</label>
        <span class="pp-badge" id="pp-status">ยังไม่กรอก</span>
      </div>
      <input type="tel" id="pp-id" placeholder="เช่น 0812345678" inputmode="numeric" pattern="[0-9]*" enterkeyhint="done" oninput="savePP()" onkeydown="if(event.key==='Enter'){event.preventDefault(); savePP(); this.blur();}">
    </div>

    <!-- ปุ่มสรุปยอด + QR อัตโนมัติสำหรับหน้าหารเท่ากัน -->
    <div class="card">
      <button class="btn btn-primary" style="font-size: 1.05rem; padding: 14px;" onclick="summarizeAndSaveHistory()">สรุปยอด</button>
      <div id="equal-qr-box" class="qr-area hidden" style="margin-top: 14px;">
        <p id="equal-qr-label" style="margin: 0 0 8px; font-weight: 700;"></p>
        <img id="equal-qr-img" src="" alt="Equal Split PromptPay QR Code">
        <p style="font-size: 0.78rem; color: var(--muted); margin: 8px 0 0;">สแกนด้วยแอปธนาคารได้เลย</p>
      </div>
    </div>

    <!-- สรุปยอด -->
    <div class="card" id="summary-card">
      <h2>สรุปยอดที่ต้องจ่าย & QR พร้อมเพย์</h2>
      <div id="summary-content">
        <p style="font-size:0.9rem; color:var(--muted); margin:0;">กรอกข้อมูลแล้วกดปุ่ม <strong>"สรุปยอด"</strong> ด้านบน</p>
      </div>
      <div class="total-box">
        <span>ยอดรวมสุทธิ</span>
        <span class="amount" id="grand-total">0.00 ฿</span>
      </div>

      <!-- ช่องรวมบิล (ด้านล่างยอดรวมสุทธิ) -->
      <div id="merge-bills-box" class="merge-box hidden">
        <div class="merge-header">
          <span class="merge-title">รวมบิล (เลือกว่าจะรวมบิลของใคร)</span>
          <button type="button" class="btn btn-danger btn-sm" onclick="clearMergeSelection()">ล้าง</button>
        </div>
        <div id="merge-chips" class="merge-chips"></div>
        <div id="merge-result" class="merge-result hidden">
          <div class="merge-total-row">
            <strong id="merge-label">บิลรวม</strong>
            <span class="merge-total-amt" id="merge-total">0.00 ฿</span>
          </div>
          <div class="merge-sub" id="merge-breakdown"></div>
          <div class="merge-actions">
            <button type="button" class="btn btn-primary btn-sm" onclick="createMergedQR()">สร้าง QR บิลรวม</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="copyMergedBill()">คัดลอกบิลรวม</button>
          </div>
        </div>
      </div>

      <hr class="divider">

      <button class="btn btn-success" onclick="copySummary()">คัดลอกข้อความสรุปเข้า LINE</button>
      <button id="update-history-btn" class="btn btn-outline hidden" style="margin-top: 8px;" onclick="summarizeAndSaveHistory()">อัปเดตบิลเข้าประวัติ</button>

      <div style="margin-top: 14px;">
        <label style="margin-bottom: 4px;">สร้าง QR Code เพื่อนสแกนจ่าย:</label>
        <div id="pp-buttons" class="chip-list" style="margin-top: 6px;">
          <p style="font-size:0.85rem; color:var(--muted); margin:0;">กดปุ่ม "สรุปยอด" เพื่อแสดงปุ่มสร้าง QR</p>
        </div>
      </div>

      <div id="qr-container" class="qr-area hidden">
        <p id="qr-label" style="margin: 0 0 8px; font-weight: 600;"></p>
        <img id="qr-img" src="" alt="PromptPay QR Code">
        <p style="font-size: 0.78rem; color: var(--muted); margin: 8px 0 0;">สแกนด้วยแอปธนาคารได้เลย</p>
      </div>
    </div>
  </div>

  <!-- แป้นพิมพ์เครื่องคิดเลข -->
  <div id="numpad-modal" class="numpad-backdrop hidden" onclick="if(event.target===this) closeNumpad()">
    <div class="numpad-sheet">
      <div class="numpad-header">
        <span class="numpad-title" id="numpad-title">กดราคา</span>
        <button class="numpad-close" onclick="closeNumpad()">ปิด</button>
      </div>
      <div class="numpad-display">
        <div class="numpad-expr" id="numpad-expr">0</div>
        <div class="numpad-res" id="numpad-res"></div>
      </div>
      <div class="numpad-grid">
        <button class="np-key" onclick="npInput('7')">7</button>
        <button class="np-key" onclick="npInput('8')">8</button>
        <button class="np-key" onclick="npInput('9')">9</button>
        <button class="np-key clear" onclick="npBackspace()">⌫</button>
        <button class="np-key" onclick="npInput('4')">4</button>
        <button class="np-key" onclick="npInput('5')">5</button>
        <button class="np-key" onclick="npInput('6')">6</button>
        <button class="np-key clear" onclick="npClear()">C</button>
        <button class="np-key" onclick="npInput('1')">1</button>
        <button class="np-key" onclick="npInput('2')">2</button>
        <button class="np-key" onclick="npInput('3')">3</button>
        <button class="np-key op span-v2" onclick="npInput('+')">+</button>
        <button class="np-key" onclick="npInput('0')">0</button>
        <button class="np-key" onclick="npInput('.')">.</button>
        <button class="np-key add" onclick="npSubmit()" style="grid-column: span 1;">เพิ่ม</button>
      </div>
    </div>
  </div>

  <!-- Modal รูปบิลสรุป -->
  <div id="bill-modal" class="bill-modal-backdrop hidden" onclick="if(event.target===this) closeBillModal()">
    <div class="bill-modal-content">
      <div class="numpad-header" style="margin-bottom: 4px;">
        <span class="numpad-title" id="bill-modal-title">รูปภาพสรุปบิล</span>
        <button class="numpad-close" onclick="closeBillModal()">ปิด</button>
      </div>
      <img id="bill-preview-img" class="bill-preview-img" src="" alt="Bill Summary Image">
      <div class="row" style="margin-bottom: 0;">
        <button class="btn btn-primary" onclick="downloadBillImage()">บันทึกรูปภาพ</button>
      </div>
      <p style="font-size: 0.78rem; color: var(--muted); margin: 8px 0 0;">หรือแตะค้างที่รูปภาพเพื่อบันทึก/แชร์</p>
    </div>
  </div>

  <!-- Modal ดูรูปแนบเต็มจอ -->
  <div class="receipt-modal" id="receiptModal" hidden>
    <button type="button" class="receipt-modal-close" id="receiptModalClose">×</button>
    <img id="receiptModalImg" src="" alt="ดูรูปบิลขนาดใหญ่">
  </div>

  <canvas id="bill-canvas" class="hidden"></canvas>
  <div id="qr-temp" style="position:fixed; left:-9999px; top:-9999px;"></div>
  <div id="toast" class="toast">คัดลอกแล้ว!</div>

  <script>
    const HISTORY_KEY = 'bill_splitter_history_v1';
    const MAX_RECEIPT_IMAGES = 3;
    const RECEIPT_DB_NAME = 'bill_splitter_db';
    const RECEIPT_STORE_NAME = 'receipts';

    let mode = 'equal';
    let people = [
      { name: 'ฟาร์น', active: true },
      { name: 'แนน', active: true },
      { name: 'วอย', active: true }
    ];
    let items = [];
    let summaryLines = [];
    let ppTargets = [];
    let lastBillData = { title: '', rows: [], grandTotal: 0, qrAmount: 0, categories: null };
    let lastBillDataUrl = '';
    let lastBillFilename = 'bill-summary.png';
    let attachedReceipts = [];
    let editingHistoryId = null;
    let currentActiveBillId = null;
    let mergedSelectedNames = [];
    let currentMergedBill = null;

    const labelMap = { food: 'ค่าอาหาร', drink: 'ค่ามิกเซอร์', healthy: 'เครื่องดื่มเพื่อสุขภาพ' };
    let activeNumpadType = null;
    let npExpr = '';

    const ppInputEl = document.getElementById('pp-id');
    ppInputEl.value = localStorage.getItem('bill_pp_id') || '';

    // ===== กัน Pull-to-Refresh ที่ขอบบนสุดของหน้า =====
    let touchStartY = 0;
    document.addEventListener('touchstart', (e) => {
      touchStartY = e.touches && e.touches.length ? e.touches[0].clientY : 0;
    }, { passive: true });
    document.addEventListener('touchmove', (e) => {
      const historySheet = e.target.closest?.('.history-modal-sheet');
      const billModal = e.target.closest?.('.bill-modal-content');
      if (historySheet || billModal) return;
      const y = e.touches && e.touches.length ? e.touches[0].clientY : 0;
      if (window.scrollY <= 0 && y > touchStartY) {
        e.preventDefault();
      }
    }, { passive: false });

    // ===== เมนูสไลด์ข้าง (Drawer) & หน้าต่างประวัติ =====
    function openDrawer() {
      document.getElementById('drawer-backdrop').classList.remove('hidden');
      document.getElementById('drawer-panel').classList.add('open');
    }
    function closeDrawer() {
      document.getElementById('drawer-panel').classList.remove('open');
      document.getElementById('drawer-backdrop').classList.add('hidden');
    }
    function goToHistory() {
      renderHistory();
      document.getElementById('history-modal').classList.remove('hidden');
      syncMenuBtnVisibility();
    }
    function closeHistoryModal() {
      document.getElementById('history-modal').classList.add('hidden');
      syncMenuBtnVisibility();
    }
    async function refreshApp() {
      showToast('กำลังรีเฟรชโปรแกรม...');
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map(k => caches.delete(k)));
        }
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map(r => r.update()));
        }
      } catch {}
      const url = new URL(window.location.href);
      url.searchParams.set('v', String(Date.now()));
      window.location.replace(url.toString());
    }
    function startNewBill() {
      if ((editingHistoryId !== null || currentActiveBillId !== null) && items.length > 0 && !confirm('เริ่มบิลใหม่เลยไหมครับ?')) return;
      editingHistoryId = null;
      currentActiveBillId = null;
      items = [];
      mergedSelectedNames = [];
      currentMergedBill = null;
      document.getElementById('eq-total').value = '';
      document.getElementById('eq-people').value = '';
      ['food', 'drink', 'healthy'].forEach(t => {
        const el = document.getElementById(`${t}-price`);
        if (el) el.value = '';
      });
      clearReceipts();
      hideQR();
      updateEditBanner();
      renderListsOnly();
      summarizeAll();
      renderHistory();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('เริ่มบิลใหม่แล้ว');
    }
    function syncMenuBtnVisibility() {
      const menuBtn = document.getElementById('menuBtn');
      const historyOpen = !document.getElementById('history-modal').classList.contains('hidden');
      const numpadOpen = !document.getElementById('numpad-modal').classList.contains('hidden');
      const billOpen = !document.getElementById('bill-modal').classList.contains('hidden');
      const receiptOpen = !document.getElementById('receiptModal').hidden;
      menuBtn.classList.toggle('hidden', historyOpen || numpadOpen || billOpen || receiptOpen);
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawer();
        closeHistoryModal();
        closeBillModal();
        document.getElementById('receiptModal').hidden = true;
        syncMenuBtnVisibility();
      }
    });

    function updatePPStatus() {
      const clean = ppInputEl.value.replace(/[^0-9]/g, '');
      const badge = document.getElementById('pp-status');
      if (!badge) return;
      if (clean.length === 10 || clean.length === 13) {
        badge.textContent = 'พร้อมสร้าง QR';
        badge.classList.add('ok');
      } else if (clean.length > 0) {
        badge.textContent = `${clean.length} หลัก`;
        badge.classList.remove('ok');
      } else {
        badge.textContent = 'ยังไม่กรอก';
        badge.classList.remove('ok');
      }
    }

    function savePP() {
      localStorage.setItem('bill_pp_id', ppInputEl.value.trim());
      updatePPStatus();
    }
    updatePPStatus();

    // ===== ระบบแนบรูปบิล =====
    const receiptInput = document.getElementById('receiptInput');
    const receiptCameraInput = document.getElementById('receiptCameraInput');
    const receiptGrid = document.getElementById('receiptGrid');
    const receiptAddBtn = document.getElementById('receiptAddBtn');
    const receiptCameraBtn = document.getElementById('receiptCameraBtn');
    const receiptCount = document.getElementById('receiptCount');
    const receiptHint = document.getElementById('receiptHint');
    const receiptModal = document.getElementById('receiptModal');
    const receiptModalImg = document.getElementById('receiptModalImg');
    const receiptModalClose = document.getElementById('receiptModalClose');

    function openReceiptDB() {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open(RECEIPT_DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(RECEIPT_STORE_NAME)) {
            const store = db.createObjectStore(RECEIPT_STORE_NAME, { keyPath: 'id', autoIncrement: true });
            store.createIndex('billId', 'billId', { unique: false });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    async function saveReceiptsForBill(billId, blobs) {
      if (!blobs || blobs.length === 0) return;
      const db = await openReceiptDB();
      const tx = db.transaction(RECEIPT_STORE_NAME, 'readwrite');
      const store = tx.objectStore(RECEIPT_STORE_NAME);
      blobs.slice(0, MAX_RECEIPT_IMAGES).forEach((blob, order) => {
        store.add({ billId, order, blob, createdAt: Date.now() });
      });
      return new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    }

    async function getReceiptsForBill(billId) {
      const db = await openReceiptDB();
      const tx = db.transaction(RECEIPT_STORE_NAME, 'readonly');
      const index = tx.objectStore(RECEIPT_STORE_NAME).index('billId');
      return new Promise((resolve, reject) => {
        const req = index.getAll(billId);
        req.onsuccess = () => resolve(req.result.sort((a, b) => a.order - b.order));
        req.onerror = () => reject(req.error);
      });
    }

    async function deleteReceiptsForBill(billId) {
      const rows = await getReceiptsForBill(billId);
      if (!rows.length) return;
      const db = await openReceiptDB();
      const tx = db.transaction(RECEIPT_STORE_NAME, 'readwrite');
      const store = tx.objectStore(RECEIPT_STORE_NAME);
      rows.forEach((r) => store.delete(r.id));
      return new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    }

    async function clearAllReceiptsDB() {
      const db = await openReceiptDB();
      const tx = db.transaction(RECEIPT_STORE_NAME, 'readwrite');
      tx.objectStore(RECEIPT_STORE_NAME).clear();
      return new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    }

    async function compressReceipt(file, maxWidth = 800, quality = 0.7) {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, maxWidth / bitmap.width);
      const width = Math.round(bitmap.width * scale);
      const height = Math.round(bitmap.height * scale);
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      canvas.getContext('2d').drawImage(bitmap, 0, 0, width, height);
      bitmap.close?.();
      return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Compress failed'))), 'image/jpeg', quality);
      });
    }

    function openReceiptModal(url) {
      receiptModalImg.src = url;
      receiptModal.hidden = false;
      syncMenuBtnVisibility();
    }

    function renderReceiptGrid() {
      receiptGrid.querySelectorAll('.receipt-thumb-box').forEach((el) => el.remove());
      attachedReceipts.forEach((item, index) => {
        const box = document.createElement('div');
        box.className = 'receipt-thumb-box';
        const img = document.createElement('img');
        img.src = item.url;
        img.alt = `รูปบิลที่ ${index + 1}`;
        img.addEventListener('click', () => openReceiptModal(item.url));
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'receipt-remove-btn';
        removeBtn.textContent = '×';
        removeBtn.addEventListener('click', () => {
          URL.revokeObjectURL(item.url);
          attachedReceipts.splice(index, 1);
          receiptHint.classList.remove('warn');
          receiptHint.textContent = '';
          renderReceiptGrid();
        });
        box.appendChild(img);
        box.appendChild(removeBtn);
        receiptGrid.insertBefore(box, receiptCameraBtn);
      });
      receiptCount.textContent = `${attachedReceipts.length}/${MAX_RECEIPT_IMAGES} รูป`;
      const isFull = attachedReceipts.length >= MAX_RECEIPT_IMAGES;
      receiptAddBtn.style.display = isFull ? 'none' : 'flex';
      receiptCameraBtn.style.display = isFull ? 'none' : 'flex';
    }

    function clearReceipts() {
      attachedReceipts.forEach((item) => URL.revokeObjectURL(item.url));
      attachedReceipts = [];
      receiptHint.classList.remove('warn');
      receiptHint.textContent = '';
      renderReceiptGrid();
    }

    async function handleIncomingReceiptFiles(fileList, sourceInput) {
      const files = Array.from(fileList || []);
      const remaining = MAX_RECEIPT_IMAGES - attachedReceipts.length;
      if (!files.length || remaining <= 0) { sourceInput.value = ''; return; }
      const accepted = files.slice(0, remaining);
      const trimmed = files.length > remaining;
      for (const file of accepted) {
        try {
          const blob = await compressReceipt(file);
          attachedReceipts.push({ blob, url: URL.createObjectURL(blob) });
        } catch {
          alert('ไม่สามารถอ่านไฟล์รูปนี้ได้ แนะนำให้ใช้ไฟล์ JPG หรือ PNG ครับ');
        }
      }
      receiptHint.classList.toggle('warn', trimmed);
      receiptHint.textContent = trimmed ? 'เลือกเกินจำนวนที่กำหนด ระบบเก็บให้สูงสุดแค่ 3 รูปครับ' : '';
      renderReceiptGrid();
      sourceInput.value = '';
    }

    receiptInput.addEventListener('change', (e) => handleIncomingReceiptFiles(e.target.files, receiptInput));
    receiptCameraInput.addEventListener('change', (e) => handleIncomingReceiptFiles(e.target.files, receiptCameraInput));
    receiptModalClose.addEventListener('click', () => { receiptModal.hidden = true; syncMenuBtnVisibility(); });
    receiptModal.addEventListener('click', (e) => { if (e.target === receiptModal) { receiptModal.hidden = true; syncMenuBtnVisibility(); } });

    function safeCalc(expr) {
      if (!expr) return NaN;
      const cleaned = expr.replace(/[^0-9+. ]/g, '').trim();
      if (!cleaned) return NaN;
      const res = cleaned.split('+').reduce((sum, part) => {
        const v = parseFloat(part.trim());
        return sum + (isNaN(v) ? 0 : v);
      }, 0);
      return isFinite(res) ? res : NaN;
    }

    function crc16(str) {
      let crc = 0xFFFF;
      for (let i = 0; i < str.length; i++) {
        crc ^= str.charCodeAt(i) << 8;
        for (let j = 0; j < 8; j++) {
          crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
          crc &= 0xFFFF;
        }
      }
      return crc.toString(16).toUpperCase().padStart(4, '0');
    }

    function generatePromptPayPayload(target, amount) {
      const clean = target.replace(/[^0-9]/g, '');
      if (clean.length !== 10 && clean.length !== 13) return '';
      const targetField = clean.length === 10 ? ('01130066' + clean.substring(1)) : ('0213' + clean);
      const merchantInfo = '0016A000000677010111' + targetField;
      const tag29 = '29' + String(merchantInfo.length).padStart(2, '0') + merchantInfo;
      let payload = '000201' + ((amount && amount > 0) ? '010212' : '010211') + tag29 + '5802TH5303764';
      if (amount && amount > 0) {
        const amtStr = amount.toFixed(2);
        payload += '54' + String(amtStr.length).padStart(2, '0') + amtStr;
      }
      payload += '6304';
      return payload + crc16(payload);
    }

    function createQRCanvas(ppId, amount, size) {
      return new Promise((resolve) => {
        const payload = generatePromptPayPayload(ppId, amount);
        if (!payload || typeof QRCode === 'undefined') return resolve(null);
        const temp = document.getElementById('qr-temp');
        temp.innerHTML = '';
        new QRCode(temp, { text: payload, width: size, height: size, correctLevel: QRCode.CorrectLevel.M });
        setTimeout(() => resolve(temp.querySelector('canvas') || null), 50);
      });
    }

    function openNumpad(type) {
      activeNumpadType = type;
      npExpr = document.getElementById(`${type}-price`).value || '';
      document.getElementById('numpad-title').textContent = `กรอกราคา: ${labelMap[type]}`;
      updateNumpadDisplay();
      document.getElementById('numpad-modal').classList.remove('hidden');
      syncMenuBtnVisibility();
    }
    function closeNumpad() {
      if (activeNumpadType) document.getElementById(`${activeNumpadType}-price`).value = npExpr;
      document.getElementById('numpad-modal').classList.add('hidden');
      activeNumpadType = null;
      syncMenuBtnVisibility();
    }
    function npInput(ch) { npExpr += ch; updateNumpadDisplay(); }
    function npBackspace() { npExpr = npExpr.slice(0, -1); updateNumpadDisplay(); }
    function npClear() { npExpr = ''; updateNumpadDisplay(); }
    function npSubmit() {
      if (!activeNumpadType) return;
      document.getElementById(`${activeNumpadType}-price`).value = npExpr;
      const val = safeCalc(npExpr);
      if (!isNaN(val) && val > 0) {
        addCategoryItem(activeNumpadType);
        npExpr = '';
        document.getElementById('numpad-modal').classList.add('hidden');
        activeNumpadType = null;
        syncMenuBtnVisibility();
      }
    }
    function updateNumpadDisplay() {
      document.getElementById('numpad-expr').textContent = npExpr || '0';
      const resEl = document.getElementById('numpad-res');
      if (npExpr && npExpr.includes('+')) {
        const val = safeCalc(npExpr);
        resEl.textContent = isNaN(val) ? '' : `= ${fmt(val)} ฿`;
      } else resEl.textContent = '';
    }

    function handleEqualKey(e, action) {
      if (e.key === 'Enter' || e.keyCode === 13) {
        e.preventDefault();
        if (action === 'submit') { e.target.blur(); summarizeAndSaveHistory(); }
        else document.getElementById(action).focus();
      }
    }

    function getActiveNames() { return people.filter(p => p.active).map(p => p.name); }
    function hideEqualQR() {
      const box = document.getElementById('equal-qr-box');
      const img = document.getElementById('equal-qr-img');
      if (box) box.classList.add('hidden');
      if (img) img.src = '';
    }
    function hideQR() {
      document.getElementById('qr-container').classList.add('hidden');
      document.getElementById('qr-img').src = '';
      hideEqualQR();
    }
    function markDirty() { hideQR(); }

    async function renderEqualQRAuto() {
      hideEqualQR();
      if (mode !== 'equal' || !ppTargets.length) return;
      const target = ppTargets[0];
      const ppId = ppInputEl.value.trim().replace(/[^0-9]/g, '');
      if (ppId.length !== 10 && ppId.length !== 13) {
        showToast('กรอกพร้อมเพย์ 10 หรือ 13 หลักเพื่อสร้าง QR อัตโนมัติ');
        return;
      }
      savePP();
      const qrCanvas = await createQRCanvas(ppId, Number(target.amount.toFixed(2)), 240);
      if (!qrCanvas) return;
      document.getElementById('equal-qr-label').textContent = `ยอดต่อคน ${fmt(target.amount)} ฿`;
      document.getElementById('equal-qr-img').src = qrCanvas.toDataURL('image/png');
      document.getElementById('equal-qr-box').classList.remove('hidden');
    }

    function switchTab(newMode) {
      mode = newMode;
      document.querySelectorAll('.tab-btn').forEach((b, i) => b.classList.toggle('active', (i === 0 && mode === 'equal') || (i === 1 && mode === 'itemized')));
      document.getElementById('tab-equal').classList.toggle('hidden', mode !== 'equal');
      document.getElementById('tab-itemized').classList.toggle('hidden', mode !== 'itemized');
      hideQR();
      summarizeAll();
    }

    function toggleMember(idx) {
      people[idx].active = !people[idx].active;
      const name = people[idx].name;
      if (!people[idx].active) {
        items.forEach(item => { item.who = item.who.filter(p => p !== name); });
        mergedSelectedNames = mergedSelectedNames.filter(p => p !== name);
      }
      hideQR();
      renderListsOnly();
      renderMergeBillsBox();
    }

    function addPerson() {
      const input = document.getElementById('person-name');
      const name = input.value.trim();
      if (!name) return;
      if (!people.some(p => p.name === name)) people.push({ name, active: true });
      input.value = '';
      hideQR();
      renderListsOnly();
      renderMergeBillsBox();
    }

    function removePerson(idx) {
      const removed = people[idx].name;
      people.splice(idx, 1);
      items.forEach(item => { item.who = item.who.filter(p => p !== removed); });
      mergedSelectedNames = mergedSelectedNames.filter(p => p !== removed);
      hideQR();
      renderListsOnly();
      renderMergeBillsBox();
    }

    function addCategoryItem(type) {
      const priceEl = document.getElementById(`${type}-price`);
      const price = safeCalc(priceEl.value);
      if (isNaN(price) || price <= 0) return;
      const label = labelMap[type];
      const count = items.filter(it => it.type === type).length + 1;
      const isFood = type === 'food';
      items.push({ type, name: count === 1 ? label : `${label} #${count}`, price: Number(price.toFixed(2)), who: isFood ? [] : getActiveNames() });
      priceEl.value = '';
      hideQR();
      renderListsOnly();
      if (isFood) showToast('เลือกว่าเป็นค่าอาหารของใครก่อนครับ');
    }

    function hasUnassignedFoodItems() {
      const activeNames = getActiveNames();
      return items.some(item => item.type === 'food' && (item.who || []).filter(p => activeNames.includes(p)).length === 0);
    }

    function validateFoodAssignments() {
      if (mode === 'itemized' && hasUnassignedFoodItems()) {
        renderListsOnly();
        const firstWarn = document.querySelector('#food-list .item-box.needs-who');
        if (firstWarn) firstWarn.scrollIntoView({ behavior: 'smooth', block: 'center' });
        alert('กรุณาเลือกว่าค่าอาหารรายการที่เพิ่ม เป็นของใครก่อนสรุปยอดครับ');
        return false;
      }
      return true;
    }

    function removeItem(idx) { items.splice(idx, 1); hideQR(); renderListsOnly(); }
    function toggleWho(itemIdx, personName) {
      const item = items[itemIdx];
      item.who = item.who.includes(personName) ? item.who.filter(p => p !== personName) : [...item.who, personName];
      hideQR();
      renderListsOnly();
    }

    function fmt(n) { return n.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

    function renderListsOnly() {
      renderPeople();
      renderCategoryList('food', 'food-list');
      renderCategoryList('drink', 'drink-list');
      renderCategoryList('healthy', 'healthy-list');
    }

    function summarizeAll() {
      hideQR();
      if (mode === 'equal') {
        calcEqual();
        document.getElementById('merge-bills-box').classList.add('hidden');
      } else {
        renderListsOnly();
        calcItemized();
        renderMergeBillsBox();
      }
      renderPPButtons();
    }

    function calcEqual() {
      const total = parseFloat(document.getElementById('eq-total').value) || 0;
      const rawPeople = parseInt(document.getElementById('eq-people').value);
      const count = (!isNaN(rawPeople) && rawPeople >= 1) ? rawPeople : 0;
      if (count === 0) {
        document.getElementById('grand-total').textContent = fmt(total) + ' ฿';
        document.getElementById('summary-content').innerHTML = `<p style="font-size:0.9rem; color:var(--muted); margin:0;">กรุณากรอกจำนวนคนด้านบนแล้วกด <strong>"สรุปยอด"</strong></p>`;
        summaryLines = []; ppTargets = []; lastBillData = { title: '', rows: [], grandTotal: 0, qrAmount: 0, categories: null };
        return;
      }
      const perPerson = total / count;
      document.getElementById('grand-total').textContent = fmt(total) + ' ฿';
      document.getElementById('summary-content').innerHTML = `
        <div class="summary-row"><span>จำนวนคน</span><span>${count} คน</span></div>
        <div class="summary-row"><span><strong>ตกคนละ</strong></span><span class="amount">${fmt(perPerson)} ฿</span></div>
      `;
      summaryLines = [`สรุปค่าอาหาร (หารเท่ากัน ${count} คน)`, `ยอดรวมสุทธิ: ${fmt(total)} บาท`, `ตกคนละ: ${fmt(perPerson)} บาท`];
      ppTargets = perPerson > 0 ? [{ label: `สร้าง QR คนละ ${fmt(perPerson)} ฿`, amount: perPerson }] : [];
      lastBillData = { title: `สรุปบิล (หารเท่ากัน ${count} คน)`, rows: [{ name: `ตกคนละ (${count} คน)`, amount: perPerson }], grandTotal: total, qrAmount: perPerson, categories: null };
    }

    function renderPeople() {
      document.getElementById('people-list').innerHTML = people.map((p, i) => `
        <div class="member-item">
          <label class="member-check"><input type="checkbox" ${p.active ? 'checked' : ''} onchange="toggleMember(${i})"><span>${i + 1}. ${p.name}</span></label>
          <button class="member-del" onclick="removePerson(${i})">ลบ</button>
        </div>
      `).join('');
    }

    function renderCategoryList(type, containerId) {
      const el = document.getElementById(containerId);
      const activeNames = getActiveNames();
      const filtered = items.map((item, idx) => ({ item, idx })).filter(x => x.item.type === type);
      if (!filtered.length) { el.innerHTML = ''; return; }
      el.innerHTML = filtered.map(({ item, idx }) => {
        const missingFoodWho = type === 'food' && (item.who || []).filter(p => activeNames.includes(p)).length === 0;
        return `
          <div class="item-box ${missingFoodWho ? 'needs-who' : ''}">
            <div class="item-header"><span>${item.name} — ${fmt(item.price)} ฿</span><button class="btn btn-danger btn-sm" onclick="removeItem(${idx})">ลบ</button></div>
            <div class="item-who">${activeNames.map(p => `<span class="who-tag ${item.who.includes(p) ? 'selected' : ''}" onclick="toggleWho(${idx}, '${p.replace(/'/g, "\\'")}')">${p}</span>`).join('')}</div>
            ${missingFoodWho ? '<div class="item-warn-badge">ต้องเลือกคนหารก่อน</div>' : ''}
          </div>
        `;
      }).join('');
    }

    function calcItemized() {
      const activeNames = getActiveNames();
      const totals = {}, personCats = {};
      activeNames.forEach(p => { totals[p] = 0; personCats[p] = { food: 0, drink: 0, healthy: 0 }; });
      const catTotals = { food: 0, drink: 0, healthy: 0 };
      let grandTotal = 0;
      items.forEach(item => {
        const validWho = item.who.filter(p => activeNames.includes(p));
        if (validWho.length > 0) {
          grandTotal += item.price;
          if (catTotals[item.type] !== undefined) catTotals[item.type] += item.price;
          const share = item.price / validWho.length;
          validWho.forEach(p => { totals[p] += share; if (personCats[p]) personCats[p][item.type] += share; });
        }
      });
      document.getElementById('grand-total').textContent = fmt(grandTotal) + ' ฿';
      summaryLines = ['สรุปค่าอาหาร & มิกเซอร์'];
      if (catTotals.food > 0) summaryLines.push(`• ค่าอาหารรวม: ${fmt(catTotals.food)} บาท`);
      if (catTotals.drink > 0) summaryLines.push(`• ค่ามิกเซอร์รวม: ${fmt(catTotals.drink)} บาท`);
      if (catTotals.healthy > 0) summaryLines.push(`• เครื่องดื่มเพื่อสุขภาพรวม: ${fmt(catTotals.healthy)} บาท`);
      ppTargets = [];
      const billRows = [];
      const rows = activeNames.map(p => {
        const finalAmt = totals[p], pc = personCats[p], parts = [];
        if (pc.food > 0) parts.push(`อาหาร ${fmt(pc.food)}`);
        if (pc.drink > 0) parts.push(`มิกเซอร์ ${fmt(pc.drink)}`);
        if (pc.healthy > 0) parts.push(`สุขภาพ ${fmt(pc.healthy)}`);
        summaryLines.push(`- ${p}: ${fmt(finalAmt)} บาท${parts.length ? ` (${parts.join(', ')})` : ''}`);
        billRows.push({ name: p, amount: finalAmt, food: pc.food, drink: pc.drink, healthy: pc.healthy });
        if (finalAmt > 0) ppTargets.push({ label: `QR ${p} (${fmt(finalAmt)} ฿)`, amount: finalAmt });
        const safeName = p.replace(/'/g, "\\'");
        return `
          <div class="summary-row">
            <div><span>${p}</span>${parts.length ? `<div style="font-size:0.76rem; color:var(--muted); margin-top:2px;">${parts.join(' • ')}</div>` : ''}</div>
            <div class="summary-right"><span class="amount">${fmt(finalAmt)} ฿</span><button class="btn btn-dark btn-sm" onclick="openPersonBill('${safeName}')">ปริ้นบิล</button></div>
          </div>
        `;
      }).join('');
      summaryLines.push(`รวมทั้งหมด: ${fmt(grandTotal)} บาท`);
      document.getElementById('summary-content').innerHTML = rows || `<p style="font-size:0.85rem; color:var(--muted);">กรุณาติ๊กเลือกสมาชิกด้านบน</p>`;
      lastBillData = { title: 'สรุปบิลค่าอาหาร & มิกเซอร์', rows: billRows, grandTotal, qrAmount: 0, categories: catTotals };
    }

    // ===== ระบบรวมบิล (Merge Bills) =====
    function toggleMergePerson(name) {
      if (mergedSelectedNames.includes(name)) {
        mergedSelectedNames = mergedSelectedNames.filter(p => p !== name);
      } else {
        mergedSelectedNames.push(name);
      }
      renderMergeBillsBox();
    }

    function clearMergeSelection() {
      mergedSelectedNames = [];
      currentMergedBill = null;
      renderMergeBillsBox();
    }

    function renderMergeBillsBox() {
      const box = document.getElementById('merge-bills-box');
      const chipsEl = document.getElementById('merge-chips');
      const resultEl = document.getElementById('merge-result');
      const activeNames = getActiveNames();
      mergedSelectedNames = mergedSelectedNames.filter(n => activeNames.includes(n));

      if (mode !== 'itemized' || activeNames.length < 2) {
        box.classList.add('hidden');
        return;
      }
      box.classList.remove('hidden');

      chipsEl.innerHTML = activeNames.map(name => {
        const row = (lastBillData.rows || []).find(r => r.name === name);
        const amt = row ? Number(row.amount) || 0 : 0;
        const active = mergedSelectedNames.includes(name);
        const safeName = name.replace(/'/g, "\\'");
        return `<button type="button" class="merge-chip ${active ? 'active' : ''}" onclick="toggleMergePerson('${safeName}')">${name} (${fmt(amt)} ฿)</button>`;
      }).join('');

      if (!mergedSelectedNames.length) {
        currentMergedBill = null;
        resultEl.classList.add('hidden');
        return;
      }

      let sum = 0, foodSum = 0, drinkSum = 0, healthySum = 0;
      const parts = [];
      mergedSelectedNames.forEach(name => {
        const row = (lastBillData.rows || []).find(r => r.name === name);
        const amt = row ? Number(row.amount) || 0 : 0;
        sum += amt;
        foodSum += row ? Number(row.food) || 0 : 0;
        drinkSum += row ? Number(row.drink) || 0 : 0;
        healthySum += row ? Number(row.healthy) || 0 : 0;
        parts.push(`${name}: ${fmt(amt)} ฿`);
      });

      const catParts = [];
      if (foodSum > 0) catParts.push(`อาหาร ${fmt(foodSum)}`);
      if (drinkSum > 0) catParts.push(`มิกเซอร์ ${fmt(drinkSum)}`);
      if (healthySum > 0) catParts.push(`สุขภาพ ${fmt(healthySum)}`);

      currentMergedBill = {
        names: [...mergedSelectedNames],
        label: `บิลรวม (${mergedSelectedNames.join(' + ')})`,
        total: sum,
        food: foodSum,
        drink: drinkSum,
        healthy: healthySum
      };

      document.getElementById('merge-label').textContent = currentMergedBill.label;
      document.getElementById('merge-total').textContent = `${fmt(sum)} ฿`;
      document.getElementById('merge-breakdown').textContent =
        `รวมจาก: ${parts.join(' • ')}${catParts.length ? ` | หมวด: ${catParts.join(', ')}` : ''}`;
      resultEl.classList.remove('hidden');
    }

    function createMergedQR() {
      if (!currentMergedBill || currentMergedBill.total <= 0) {
        alert('กรุณาเลือกคนที่รวมบิลและมียอดเงินก่อนครับ');
        return;
      }
      showQR(currentMergedBill.label, currentMergedBill.total.toFixed(2));
      document.getElementById('qr-container').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function copyMergedBill() {
      if (!currentMergedBill) return;
      const ppVal = ppInputEl.value.trim();
      const lines = [
        currentMergedBill.label,
        `รวมจาก: ${currentMergedBill.names.join(', ')}`,
        `ยอดรวมสุทธิ: ${fmt(currentMergedBill.total)} บาท`
      ];
      if (ppVal) lines.push(`พร้อมเพย์: ${ppVal}`);
      navigator.clipboard.writeText(lines.join('\n')).then(() => showToast('คัดลอกบิลรวมแล้ว!'));
    }

    function renderPPButtons() {
      const el = document.getElementById('pp-buttons');
      if (!ppTargets.length) { el.innerHTML = `<p style="font-size:0.85rem; color:var(--muted); margin:0;">ไม่มียอดเงินที่ต้องจ่าย</p>`; return; }
      el.innerHTML = ppTargets.map(t => `<button class="btn btn-outline btn-sm" onclick="showQR('${t.label}', ${t.amount.toFixed(2)})">${t.label}</button>`).join('');
    }

    async function showQR(label, amount) {
      const ppId = ppInputEl.value.trim().replace(/[^0-9]/g, '');
      if (!ppId) { alert('กรุณากรอกเบอร์พร้อมเพย์หรือเลขบัตรประชาชนก่อนครับ'); return; }
      savePP();
      const qrCanvas = await createQRCanvas(ppId, Number(amount), 240);
      if (qrCanvas) {
        document.getElementById('qr-label').textContent = `ยอด ${label}`;
        document.getElementById('qr-img').src = qrCanvas.toDataURL('image/png');
        document.getElementById('qr-container').classList.remove('hidden');
      } else alert('กรุณาตรวจสอบเลขพร้อมเพย์ (10 หรือ 13 หลัก)');
    }

    function copySummary() {
      if (!summaryLines.length) { alert('กรุณากดปุ่ม "สรุปยอด" ก่อนคัดลอกครับ'); return; }
      const ppVal = ppInputEl.value.trim();
      const linesToCopy = [...summaryLines];
      if (ppVal) linesToCopy.push(`พร้อมเพย์: ${ppVal}`);
      navigator.clipboard.writeText(linesToCopy.join('\n')).then(() => showToast('คัดลอกแล้ว!'));
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2000);
    }

    function getHistory() { try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch { return []; } }
    function setHistory(list) { localStorage.setItem(HISTORY_KEY, JSON.stringify(list)); }

    function updateEditBanner() {
      const banner = document.getElementById('edit-banner');
      const updateBtn = document.getElementById('update-history-btn');
      const activeId = editingHistoryId || currentActiveBillId;
      if (activeId) {
        const item = getHistory().find(x => x.id === activeId);
        document.getElementById('edit-banner-text').textContent = `ผูกกับบิล: ${item ? item.dateStr : activeId} (กดสรุปยอดซ้ำจะอัปเดตบิลนี้)`;
        banner.classList.remove('hidden');
        updateBtn?.classList.remove('hidden');
      } else {
        banner.classList.add('hidden');
        updateBtn?.classList.add('hidden');
      }
    }

    function cancelEditHistory() {
      editingHistoryId = null;
      currentActiveBillId = null;
      updateEditBanner();
      renderHistory();
      showToast('ยกเลิกการผูกบิลแล้ว (กดสรุปยอดจะสร้างบิลใหม่)');
    }

    async function summarizeAndSaveHistory() {
      if (!validateFoodAssignments()) return;
      summarizeAll();
      if (!lastBillData.rows || !lastBillData.rows.length || lastBillData.grandTotal <= 0) {
        alert('กรุณากรอกยอดหรือรายการบิลก่อนสรุปยอดครับ'); return;
      }
      const history = getHistory();
      const targetId = editingHistoryId || currentActiveBillId;
      const existing = targetId ? history.find(x => x.id === targetId) : null;
      const isUpdating = Boolean(existing);
      const billId = isUpdating ? existing.id : Date.now();
      const now = new Date();
      const timeStr = now.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
      const dateStr = now.toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' }) + ' ' + timeStr;
      const ppVal = ppInputEl.value.trim();
      const linesToSave = [...summaryLines];
      if (ppVal) linesToSave.push(`พร้อมเพย์: ${ppVal}`);
      const blobs = attachedReceipts.map(x => x.blob);
      let finalReceiptCount = existing ? (existing.receiptCount || 0) : 0;
      if (blobs.length > 0) {
        await deleteReceiptsForBill(billId).catch(() => {});
        await saveReceiptsForBill(billId, blobs).catch(() => {});
        finalReceiptCount = blobs.length;
      }
      const baseDate = existing ? existing.dateStr.replace(/\s*\(แก้ล่าสุด[^)]*\)/g, '') : dateStr;
      const entry = {
        id: billId,
        dateStr: isUpdating ? `${baseDate} (แก้ล่าสุด ${timeStr})` : dateStr,
        mode,
        eqTotal: mode === 'equal' ? (parseFloat(document.getElementById('eq-total').value) || 0) : 0,
        eqPeople: mode === 'equal' ? (parseInt(document.getElementById('eq-people').value) || 0) : 0,
        people: JSON.parse(JSON.stringify(people)),
        items: JSON.parse(JSON.stringify(items)),
        title: lastBillData.title,
        grandTotal: lastBillData.grandTotal,
        qrAmount: lastBillData.qrAmount || 0,
        categories: lastBillData.categories || null,
        rows: lastBillData.rows,
        textSummary: linesToSave.join('\n'),
        receiptCount: finalReceiptCount
      };
      const idx = history.findIndex(x => x.id === billId);
      if (idx >= 0) history[idx] = entry; else history.unshift(entry);
      if (history.length > 50) {
        const removed = history.splice(50);
        for (const r of removed) await deleteReceiptsForBill(r.id).catch(() => {});
      }
      setHistory(history);
      currentActiveBillId = billId;
      editingHistoryId = billId;
      updateEditBanner();
      renderHistory();
      if (mode === 'equal') await renderEqualQRAuto();
      showToast(isUpdating ? 'อัปเดตบิลเดิมแล้ว!' : 'สรุปและบันทึกประวัติแล้ว!');
    }

    async function editHistoryBill(id) {
      const item = getHistory().find(x => x.id === id);
      if (!item) return;
      editingHistoryId = item.id;
      currentActiveBillId = item.id;
      updateEditBanner();
      if (Array.isArray(item.people) && item.people.length) people = JSON.parse(JSON.stringify(item.people));
      items = Array.isArray(item.items) ? JSON.parse(JSON.stringify(item.items)) : [];
      mergedSelectedNames = [];
      currentMergedBill = null;
      mode = item.mode || 'equal';
      document.querySelectorAll('.tab-btn').forEach((b, i) => b.classList.toggle('active', (i === 0 && mode === 'equal') || (i === 1 && mode === 'itemized')));
      document.getElementById('tab-equal').classList.toggle('hidden', mode !== 'equal');
      document.getElementById('tab-itemized').classList.toggle('hidden', mode !== 'itemized');
      if (mode === 'equal') {
        document.getElementById('eq-total').value = item.eqTotal || item.grandTotal || '';
        const m = (item.title || '').match(/(\d+)\s*คน/);
        document.getElementById('eq-people').value = item.eqPeople || (m ? m[1] : '');
      }
      clearReceipts();
      const rows = await getReceiptsForBill(item.id).catch(() => []);
      for (const r of rows.slice(0, MAX_RECEIPT_IMAGES)) attachedReceipts.push({ blob: r.blob, url: URL.createObjectURL(r.blob) });
      renderReceiptGrid(); renderListsOnly(); summarizeAll(); renderHistory();
      closeHistoryModal();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('ดึงข้อมูลบิลกลับมาหน้าหลักแล้ว');
    }

    function buildHistoryItemsHtml(item) {
      if (!Array.isArray(item.items) || !item.items.length) {
        return `<div class="history-item-row"><span>${item.title || 'บิลหารเท่ากัน'}</span><strong>${fmt(item.grandTotal || 0)} ฿</strong></div>`;
      }
      return item.items.map(it => {
        const catName = labelMap[it.type] || it.type || 'รายการ';
        const whoText = Array.isArray(it.who) && it.who.length ? it.who.join(', ') : 'ไม่ได้ระบุคนหาร';
        return `<div class="history-item-row"><div><div><strong>${it.name || catName}</strong> <span class="history-person-sub">(${catName})</span></div><div class="history-item-who">หาร: ${whoText}</div></div><strong style="white-space:nowrap;">${fmt(Number(it.price) || 0)} ฿</strong></div>`;
      }).join('');
    }

    function toggleHistoryItems(id) { document.getElementById(`history-items-${id}`)?.classList.toggle('hidden'); }

    async function loadHistoryReceipts(billId, containerEl) {
      const rows = await getReceiptsForBill(billId).catch(() => []);
      if (!rows.length) return;
      containerEl.innerHTML = '';
      rows.forEach((row, idx) => {
        const url = URL.createObjectURL(row.blob);
        const img = document.createElement('img');
        img.src = url; img.alt = `สลิป/บิลที่ ${idx + 1}`; img.className = 'history-receipt-thumb';
        img.addEventListener('click', () => openReceiptModal(url));
        containerEl.appendChild(img);
      });
    }

    function renderHistory() {
      const history = getHistory();
      const listEl = document.getElementById('history-list');
      const clearBtn = document.getElementById('clear-history-btn');
      if (!history.length) {
        listEl.innerHTML = `<p style="font-size:0.85rem; color:var(--muted); margin:0;">ยังไม่มีประวัติบิลที่บันทึกไว้</p>`;
        clearBtn.classList.add('hidden'); return;
      }
      clearBtn.classList.remove('hidden');
      listEl.innerHTML = history.map(item => {
        let catsHtml = '';
        if (item.categories) {
          const pills = [];
          if (item.categories.food > 0) pills.push(`<span class="cat-pill food">ค่าอาหาร ${fmt(item.categories.food)} ฿</span>`);
          if (item.categories.drink > 0) pills.push(`<span class="cat-pill drink">ค่ามิกเซอร์ ${fmt(item.categories.drink)} ฿</span>`);
          if (item.categories.healthy > 0) pills.push(`<span class="cat-pill healthy">เพื่อสุขภาพ ${fmt(item.categories.healthy)} ฿</span>`);
          if (pills.length) catsHtml = `<div class="history-cats">${pills.join('')}</div>`;
        }
        const detailHtml = item.rows.map(r => {
          const sub = [];
          if (r.food > 0) sub.push(`อาหาร ${fmt(r.food)}`);
          if (r.drink > 0) sub.push(`มิกเซอร์ ${fmt(r.drink)}`);
          if (r.healthy > 0) sub.push(`เพื่อสุขภาพ ${fmt(r.healthy)}`);
          return `<div class="history-person-line">• <strong>${r.name}</strong>: ${fmt(r.amount)} ฿${sub.length ? ` <span class="history-person-sub">(${sub.join(', ')})</span>` : ''}</div>`;
        }).join('');
        const personQrButtonsHtml = (item.rows || []).filter(r => Number(r.amount) > 0).map(r => {
          const safeName = String(r.name).replace(/'/g, "\\'");
          return `<button type="button" class="history-qr-btn" onclick="openHistoryPersonQR(${item.id}, '${safeName}')">QR ${r.name} (${fmt(Number(r.amount))} ฿)</button>`;
        }).join('');
        const hasItems = Array.isArray(item.items) && item.items.length > 0;
        const itemsToggleHtml = hasItems
          ? `<button type="button" class="history-items-toggle" onclick="toggleHistoryItems(${item.id})">ดูรายการทั้งหมด (${item.items.length})</button><div id="history-items-${item.id}" class="history-items-box hidden">${buildHistoryItemsHtml(item)}</div>`
          : '';
        const isEditingThis = (editingHistoryId || currentActiveBillId) === item.id;
        return `
          <div class="history-item ${isEditingThis ? 'editing' : ''}">
            <div class="history-top"><div><div class="history-title">${item.title}</div><div class="history-date">${item.dateStr}</div></div><div class="history-total">${fmt(item.grandTotal)} ฿</div></div>
            ${catsHtml}
            <div class="history-detail">${detailHtml}</div>
            ${personQrButtonsHtml ? `<div class="history-qr-row">${personQrButtonsHtml}</div>` : ''}
            ${itemsToggleHtml}
            ${item.receiptCount > 0 ? `<div class="history-receipts" data-bill-id="${item.id}"></div>` : ''}
            <div class="history-actions">
              <button class="btn btn-dark btn-sm" onclick="editHistoryBill(${item.id})">ดูบิล</button>
              <button class="btn btn-primary btn-sm" onclick="saveHistoryBillImage(${item.id})">บันทึกภาพบิล</button>
              <button class="btn btn-outline btn-sm" onclick="copyHistoryText(${item.id})">คัดลอก</button>
              <button class="btn btn-danger btn-sm" onclick="deleteHistoryItem(${item.id})">ลบ</button>
            </div>
          </div>
        `;
      }).join('');
      listEl.querySelectorAll('.history-receipts[data-bill-id]').forEach(el => loadHistoryReceipts(Number(el.getAttribute('data-bill-id')), el));
    }

    function wrapCanvasText(ctx, text, maxWidth) {
      const words = String(text || '').split(' ');
      const lines = [];
      let cur = '';
      for (const w of words) {
        const test = cur ? `${cur} ${w}` : w;
        if (ctx.measureText(test).width <= maxWidth) cur = test;
        else { if (cur) lines.push(cur); cur = w; }
      }
      if (cur) lines.push(cur);
      return lines.length ? lines : [''];
    }

    async function saveHistoryBillImage(id) {
      const item = getHistory().find(x => x.id === id);
      if (!item) return;
      showToast('กำลังสร้างรูปบิล...');

      const receiptRows = await getReceiptsForBill(item.id).catch(() => []);
      const receiptImgs = [];
      for (const r of receiptRows.slice(0, MAX_RECEIPT_IMAGES)) {
        try {
          const url = URL.createObjectURL(r.blob);
          const img = new Image();
          img.src = url;
          await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });
          receiptImgs.push(img);
        } catch {}
      }

      const W = 800, pad = 44, innerW = W - pad * 2;
      const canvas = document.getElementById('bill-canvas');
      const ctx = canvas.getContext('2d');

      const personEntries = (item.rows || []).map(r => {
        const sub = [];
        if (r.food > 0) sub.push(`อาหาร ${fmt(r.food)}`);
        if (r.drink > 0) sub.push(`มิกเซอร์ ${fmt(r.drink)}`);
        if (r.healthy > 0) sub.push(`เพื่อสุขภาพ ${fmt(r.healthy)}`);
        ctx.font = '500 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        const subText = sub.length ? `(${sub.join(', ')})` : '';
        const subLines = subText ? wrapCanvasText(ctx, subText, innerW - 24) : [];
        return { name: r.name, amount: Number(r.amount) || 0, subLines };
      });

      const itemsList = Array.isArray(item.items) ? item.items : [];
      const catPills = [];
      if (item.categories?.food > 0) catPills.push(`ค่าอาหาร ${fmt(item.categories.food)} ฿`);
      if (item.categories?.drink > 0) catPills.push(`ค่ามิกเซอร์ ${fmt(item.categories.drink)} ฿`);
      if (item.categories?.healthy > 0) catPills.push(`เพื่อสุขภาพ ${fmt(item.categories.healthy)} ฿`);

      let h = 165;
      if (catPills.length) h += 52;
      personEntries.forEach(p => { h += 38 + p.subLines.length * 28 + 8; });
      if (itemsList.length) {
        h += 56;
        itemsList.forEach(it => {
          const who = Array.isArray(it.who) && it.who.length ? it.who.join(', ') : 'ไม่ได้ระบุ';
          ctx.font = '500 20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          const whoLines = wrapCanvasText(ctx, `หาร: ${who}`, innerW - 160);
          h += 34 + whoLines.length * 25 + 12;
        });
      }
      const thumbSize = 210, thumbGap = 18;
      if (receiptImgs.length) h += thumbSize + 44;
      h += 60;

      canvas.width = W; canvas.height = h;
      ctx.fillStyle = '#f1f5f9'; ctx.fillRect(0, 0, W, h);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.roundRect(20, 20, W - 40, h - 40, 24); ctx.fill();

      let y = 78;
      ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 32px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(item.title || 'สรุปบิล', pad, y);
      ctx.textAlign = 'right'; ctx.fillStyle = '#2563eb';
      ctx.font = 'bold 34px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(`${fmt(item.grandTotal || 0)} ฿`, W - pad, y);

      y += 38;
      ctx.textAlign = 'left'; ctx.fillStyle = '#64748b';
      ctx.font = '500 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(item.dateStr || '', pad, y);

      if (catPills.length) {
        y += 42;
        ctx.fillStyle = '#eff6ff';
        ctx.beginPath(); ctx.roundRect(pad, y - 28, innerW, 42, 12); ctx.fill();
        ctx.fillStyle = '#1d4ed8'; ctx.font = '600 20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(catPills.join('  •  '), pad + 14, y);
      }

      y += 36;
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();

      y += 34;
      personEntries.forEach(p => {
        ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a';
        ctx.font = '600 25px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(`• ${p.name}: ${fmt(p.amount)} ฿`, pad, y);
        p.subLines.forEach(line => {
          y += 28;
          ctx.fillStyle = '#64748b'; ctx.font = '500 21px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          ctx.fillText(line, pad + 22, y);
        });
        y += 36;
      });

      if (itemsList.length) {
        y += 6;
        ctx.strokeStyle = '#cbd5e1'; ctx.setLineDash([8, 8]);
        ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke(); ctx.setLineDash([]);
        y += 36;
        ctx.fillStyle = '#334155'; ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(`รายการทั้งหมด (${itemsList.length})`, pad, y);
        y += 32;
        itemsList.forEach(it => {
          const catName = labelMap[it.type] || it.type || 'รายการ';
          const who = Array.isArray(it.who) && it.who.length ? it.who.join(', ') : 'ไม่ได้ระบุ';
          ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a';
          ctx.font = '600 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          ctx.fillText(`${it.name || catName} (${catName})`, pad, y);
          ctx.textAlign = 'right'; ctx.fillStyle = '#0f172a';
          ctx.fillText(`${fmt(Number(it.price) || 0)} ฿`, W - pad, y);
          ctx.font = '500 20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          const whoLines = wrapCanvasText(ctx, `หาร: ${who}`, innerW - 160);
          whoLines.forEach(line => {
            y += 25;
            ctx.textAlign = 'left'; ctx.fillStyle = '#64748b';
            ctx.fillText(line, pad + 12, y);
          });
          y += 34;
        });
      }

      if (receiptImgs.length) {
        y += 10;
        receiptImgs.forEach((img, i) => {
          const x = pad + i * (thumbSize + thumbGap);
          ctx.save();
          ctx.beginPath(); ctx.roundRect(x, y, thumbSize, thumbSize, 14); ctx.clip();
          const scale = Math.max(thumbSize / img.width, thumbSize / img.height);
          const dw = img.width * scale, dh = img.height * scale;
          ctx.drawImage(img, x + (thumbSize - dw) / 2, y + (thumbSize - dh) / 2, dw, dh);
          ctx.restore();
          URL.revokeObjectURL(img.src);
        });
      }

      lastBillDataUrl = canvas.toDataURL('image/png');
      lastBillFilename = `bill-history-${item.id}.png`;
      document.getElementById('bill-modal-title').textContent = 'รูปภาพบิลย้อนหลัง';
      document.getElementById('bill-preview-img').src = lastBillDataUrl;
      document.getElementById('bill-modal').classList.remove('hidden');
      syncMenuBtnVisibility();
    }

    async function openHistoryPersonQR(billId, personName) {
      const item = getHistory().find(x => x.id === billId);
      if (!item) return;
      const row = (item.rows || []).find(r => r.name === personName);
      if (!row || Number(row.amount) <= 0) { alert(`${personName} ไม่มียอดที่ต้องจ่ายในบิลนี้ครับ`); return; }
      const ppRaw = ppInputEl.value.trim();
      const ppClean = ppRaw.replace(/[^0-9]/g, '');
      if (ppClean.length !== 10 && ppClean.length !== 13) { alert('กรุณากรอกเลขพร้อมเพย์ (10 หรือ 13 หลัก) ก่อนครับ'); return; }
      const win = window.open('', '_blank');
      if (!win) { alert('เบราว์เซอร์บล็อกหน้าต่างใหม่ กรุณาอนุญาต Pop-up แล้วลองอีกครั้งครับ'); return; }
      savePP();
      const amount = Number(row.amount);
      const qrCanvas = await createQRCanvas(ppClean, amount, 260);
      const qrDataUrl = qrCanvas ? qrCanvas.toDataURL('image/png') : '';
      const personItems = Array.isArray(item.items) ? item.items.filter(it => Array.isArray(it.who) && it.who.includes(personName)) : [];
      const itemsHtml = personItems.length ? `<div class="items"><h3>รายการของ ${personName}</h3>` + personItems.map(it => {
        const share = (Number(it.price) || 0) / Math.max(1, it.who.length);
        const cat = labelMap[it.type] || it.type || 'รายการ';
        return `<div class="item-row"><span>${it.name || cat} <small>(หาร ${it.who.length})</small></span><strong>${fmt(share)} ฿</strong></div>`;
      }).join('') + `</div>` : '';
      const safeFileName = `qr-${personName}-${item.id}.png`.replace(/[^a-zA-Z0-9ก-๙._-]/g, '_');

      win.document.open();
      win.document.write(`<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>QR ของ ${personName}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f1f5f9; color: #0f172a; margin: 0; padding: 16px; }
    .card { max-width: 420px; margin: 0 auto; background: #fff; border-radius: 18px; padding: 22px; text-align: center; box-shadow: 0 8px 24px rgba(15,23,42,0.08); }
    .title { font-size: 1.25rem; font-weight: 800; }
    .meta { font-size: 0.82rem; color: #64748b; margin-top: 4px; }
    .amt { font-size: 2rem; font-weight: 800; color: #2563eb; margin: 14px 0; }
    .qr-box img { width: 240px; height: 240px; border: 1px solid #e2e8f0; border-radius: 14px; padding: 10px; background: #fff; }
    .pp { font-size: 0.9rem; font-weight: 600; color: #334155; margin-top: 10px; }
    .items { text-align: left; margin-top: 16px; border-top: 1px dashed #e2e8f0; padding-top: 12px; }
    .items h3 { margin: 0 0 8px; font-size: 0.9rem; color: #475569; }
    .item-row { display: flex; justify-content: space-between; gap: 10px; padding: 5px 0; font-size: 0.85rem; border-bottom: 1px solid #f1f5f9; }
    .actions { display: flex; gap: 8px; margin-top: 18px; }
    button { flex: 1; padding: 11px; border: none; border-radius: 10px; font-weight: 700; cursor: pointer; font-size: 0.9rem; }
    .save-btn { background: #2563eb; color: #fff; }
    .close-btn { background: #0f172a; color: #fff; }
    @media print { .actions { display: none; } body { background: #fff; } }
  </style>
</head>
<body>
  <div class="card">
    <div class="title">QR ของ ${personName}</div>
    <div class="meta">${item.title || ''} • ${item.dateStr || ''}</div>
    <div class="amt">${fmt(amount)} ฿</div>
    <div class="qr-box">${qrDataUrl ? `<img src="${qrDataUrl}" alt="PromptPay QR">` : ''}</div>
    <div class="pp">พร้อมเพย์: ${ppRaw}</div>
    ${itemsHtml}
    <div class="actions">
      <button type="button" class="save-btn" onclick="saveBillPng()">บันทึกบิล</button>
      <button type="button" class="close-btn" onclick="window.close()">ปิดหน้าต่าง</button>
    </div>
  </div>
  <script>
    const billMeta = ${JSON.stringify({
      personName, title: item.title || '', dateStr: item.dateStr || '',
      amountText: fmt(amount) + ' ฿', ppRaw, qrDataUrl,
      personItems: personItems.map(it => ({
        label: `${it.name || (labelMap[it.type] || it.type || 'รายการ')} (หาร ${it.who.length})`,
        amtText: fmt((Number(it.price) || 0) / Math.max(1, it.who.length)) + ' ฿'
      })),
      fileName: safeFileName
    })};
    function drawRoundRect(ctx, x, y, w, h, r) {
      ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    }
    async function saveBillPng() {
      const W = 840, pad = 48, rowH = 56;
      const itemsH = billMeta.personItems.length ? (72 + billMeta.personItems.length * rowH) : 0;
      const canvas = document.createElement('canvas');
      canvas.width = W; canvas.height = 640 + itemsH;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#f1f5f9'; ctx.fillRect(0, 0, W, canvas.height);
      drawRoundRect(ctx, 32, 32, W - 64, canvas.height - 64, 32);
      ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.textAlign = 'center'; ctx.fillStyle = '#0f172a';
      ctx.font = '800 40px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('QR ของ ' + billMeta.personName, W / 2, 108);
      ctx.fillStyle = '#64748b'; ctx.font = '500 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText((billMeta.title ? billMeta.title + ' • ' : '') + billMeta.dateStr, W / 2, 152);
      ctx.fillStyle = '#2563eb'; ctx.font = '800 58px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(billMeta.amountText, W / 2, 232);
      if (billMeta.qrDataUrl) {
        const img = new Image(); img.src = billMeta.qrDataUrl;
        await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });
        const qrSize = 310, qx = (W - qrSize) / 2, qy = 266;
        drawRoundRect(ctx, qx - 16, qy - 16, qrSize + 32, qrSize + 32, 20);
        ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 3; ctx.stroke();
        ctx.drawImage(img, qx, qy, qrSize, qrSize);
        ctx.fillStyle = '#334155'; ctx.font = '600 26px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText('พร้อมเพย์: ' + billMeta.ppRaw, W / 2, qy + qrSize + 52);
      }
      if (billMeta.personItems.length) {
        let y = 688;
        ctx.strokeStyle = '#e2e8f0'; ctx.setLineDash([10, 10]);
        ctx.beginPath(); ctx.moveTo(pad + 24, y - 34); ctx.lineTo(W - pad - 24, y - 34); ctx.stroke(); ctx.setLineDash([]);
        ctx.textAlign = 'left'; ctx.fillStyle = '#475569'; ctx.font = '700 26px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText('รายการของ ' + billMeta.personName, pad + 24, y); y += 44;
        ctx.font = '600 25px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        billMeta.personItems.forEach((it) => {
          ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a'; ctx.fillText(it.label, pad + 24, y);
          ctx.textAlign = 'right'; ctx.fillText(it.amtText, W - pad - 24, y); y += rowH;
        });
      }
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png'); a.download = billMeta.fileName;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    }
  <\/script>
</body>
</html>`);
      win.document.close();
    }

    function copyHistoryText(id) {
      const item = getHistory().find(x => x.id === id);
      if (item) navigator.clipboard.writeText(item.textSummary).then(() => showToast('คัดลอกบิลย้อนหลังแล้ว!'));
    }

    async function deleteHistoryItem(id) {
      if (!confirm('ต้องการลบบิลนี้ออกจากประวัติไหมครับ?')) return;
      if (editingHistoryId === id) editingHistoryId = null;
      if (currentActiveBillId === id) currentActiveBillId = null;
      updateEditBanner();
      setHistory(getHistory().filter(x => x.id !== id));
      await deleteReceiptsForBill(id).catch(() => {});
      renderHistory(); showToast('ลบบิลแล้ว');
    }

    async function clearAllHistory() {
      if (!confirm('ต้องการล้างประวัติบิลทั้งหมดไหมครับ?')) return;
      editingHistoryId = null;
      currentActiveBillId = null;
      updateEditBanner();
      setHistory([]);
      await clearAllReceiptsDB().catch(() => {});
      renderHistory(); showToast('ล้างประวัติแล้ว');
    }

    async function renderBillCanvas(billData, modalTitle, filename) {
      const ppRaw = ppInputEl.value.trim(), ppClean = ppRaw.replace(/[^0-9]/g, ''), qrSize = 260;
      const qrCanvas = (ppClean.length === 10 || ppClean.length === 13) ? await createQRCanvas(ppClean, billData.qrAmount || 0, qrSize) : null;
      const canvas = document.getElementById('bill-canvas'), ctx = canvas.getContext('2d');
      const hasCatSummary = billData.categories && (billData.categories.food > 0 || billData.categories.drink > 0 || billData.categories.healthy > 0);
      const catSummaryH = hasCatSummary ? 52 : 0, W = 720, pad = 48, rowH = 66, headerH = 160 + catSummaryH;
      const rowsH = billData.rows.length * rowH, totalH = 100, qrSectionH = (ppRaw || qrCanvas) ? (qrCanvas ? qrSize + 100 : 70) : 20, footerH = 65;
      canvas.width = W; canvas.height = headerH + rowsH + totalH + qrSectionH + footerH;
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, canvas.height);
      ctx.fillStyle = '#2563eb'; ctx.fillRect(0, 0, W, 12);
      ctx.textAlign = 'center'; ctx.fillStyle = '#0f172a'; ctx.font = 'bold 36px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(billData.title, W / 2, 76);
      const now = new Date();
      ctx.fillStyle = '#64748b'; ctx.font = '22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(`วันที่: ${now.toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' })} ${now.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}`, W / 2, 118);
      if (hasCatSummary) {
        const cParts = [];
        if (billData.categories.food > 0) cParts.push(`อาหาร ${fmt(billData.categories.food)}`);
        if (billData.categories.drink > 0) cParts.push(`มิกเซอร์ ${fmt(billData.categories.drink)}`);
        if (billData.categories.healthy > 0) cParts.push(`เพื่อสุขภาพ ${fmt(billData.categories.healthy)}`);
        ctx.fillStyle = '#475569'; ctx.font = '600 20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(cParts.join('  |  '), W / 2, 158);
      }
      let y = headerH;
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2; ctx.setLineDash([8, 8]);
      ctx.beginPath(); ctx.moveTo(pad, y - 16); ctx.lineTo(W - pad, y - 16); ctx.stroke(); ctx.setLineDash([]);
      billData.rows.forEach((r, idx) => {
        const rowY = y + idx * rowH + 28;
        ctx.textAlign = 'left'; ctx.fillStyle = '#1e293b'; ctx.font = '600 26px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(r.name, pad, rowY);
        const sub = [];
        if (r.food > 0) sub.push(`อาหาร ${fmt(r.food)}`);
        if (r.drink > 0) sub.push(`มิกเซอร์ ${fmt(r.drink)}`);
        if (r.healthy > 0) sub.push(`สุขภาพ ${fmt(r.healthy)}`);
        if (sub.length) { ctx.fillStyle = '#64748b'; ctx.font = '18px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'; ctx.fillText(sub.join(' • '), pad, rowY + 24); }
        ctx.textAlign = 'right'; ctx.fillStyle = '#2563eb'; ctx.font = 'bold 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(`${fmt(r.amount)} บาท`, W - pad, rowY);
      });
      y += rowsH + 14;
      ctx.fillStyle = '#eff6ff'; ctx.fillRect(pad, y, W - pad * 2, 76);
      ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a'; ctx.font = 'bold 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('ยอดรวมสุทธิ', pad + 24, y + 48);
      ctx.textAlign = 'right'; ctx.fillStyle = '#1d4ed8'; ctx.font = 'bold 34px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(`${fmt(billData.grandTotal)} บาท`, W - pad - 24, y + 49);
      y += totalH;
      if (qrCanvas) {
        ctx.textAlign = 'center'; ctx.fillStyle = '#0f172a'; ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText('สแกนจ่ายผ่านพร้อมเพย์', W / 2, y + 26);
        const qrX = (W - qrSize) / 2, qrY = y + 40;
        ctx.fillStyle = '#ffffff'; ctx.fillRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2; ctx.strokeRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);
        ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);
        y = qrY + qrSize + 38;
        if (ppRaw) { ctx.fillStyle = '#334155'; ctx.font = '600 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'; ctx.fillText(`พร้อมเพย์: ${ppRaw}`, W / 2, y); }
        y += 30;
      } else if (ppRaw) {
        ctx.textAlign = 'center'; ctx.fillStyle = '#0f172a'; ctx.font = 'bold 26px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(`พร้อมเพย์: ${ppRaw}`, W / 2, y + 28); y += 70;
      } else y += 20;
      ctx.textAlign = 'center'; ctx.fillStyle = '#94a3b8'; ctx.font = '20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('สร้างจากแอปคิดเงินครับพี่', W / 2, y + 24);
      lastBillDataUrl = canvas.toDataURL('image/png'); lastBillFilename = filename;
      document.getElementById('bill-modal-title').textContent = modalTitle;
      document.getElementById('bill-preview-img').src = lastBillDataUrl;
      document.getElementById('bill-modal').classList.remove('hidden');
      syncMenuBtnVisibility();
    }

    function openPersonBill(personName) {
      if (!validateFoodAssignments()) return;
      const activeNames = getActiveNames(), personRows = [];
      let personTotal = 0;
      items.forEach(item => {
        const validWho = item.who.filter(p => activeNames.includes(p));
        if (validWho.includes(personName)) {
          const share = item.price / validWho.length;
          personTotal += share;
          personRows.push({ name: `${item.name} (หาร ${validWho.length})`, amount: share });
        }
      });
      if (!personRows.length) { alert(`${personName} ยังไม่มีรายการที่ต้องจ่ายครับ`); return; }
      renderBillCanvas({ title: `บิลของคุณ: ${personName}`, rows: personRows, grandTotal: personTotal, qrAmount: personTotal, categories: null }, `บิลของ ${personName}`, `bill-${personName}-${Date.now()}.png`);
    }

    function closeBillModal() { document.getElementById('bill-modal').classList.add('hidden'); syncMenuBtnVisibility(); }
    function downloadBillImage() {
      if (!lastBillDataUrl) return;
      const a = document.createElement('a'); a.href = lastBillDataUrl; a.download = lastBillFilename;
      document.body.appendChild(a); a.click(); document.body.removeChild(a); showToast('บันทึกรูปภาพแล้ว!');
    }

    updateEditBanner();
    renderListsOnly();
    renderHistory();

    // อัปเดต Service Worker และล้างแคชเก่าอัตโนมัติ (ไม่รีโหลดซ้ำเอง)
    if ('caches' in window) {
      caches.keys().then(keys => keys.forEach(k => caches.delete(k))).catch(() => {});
    }
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js?v=20261231_back').then(reg => reg.update()).catch(() => {});
    }
  </script>
  <script src="./patch.js?v=20261231_back" defer></script>
</body>
</html>
