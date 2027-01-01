  const applyMergedQRModalPatch = () => {
    window.createMergedQR = () => {
      if (typeof currentMergedBill === 'undefined' || !currentMergedBill || currentMergedBill.total <= 0) {
        alert('กรุณาเลือกคนที่รวมบิลและมียอดเงินก่อนครับ');
        return;
      }

      const ppClean = (ppInputEl?.value || '').trim().replace(/[^0-9]/g, '');
      if (ppClean.length !== 10 && ppClean.length !== 13) {
        alert('กรุณากรอกเลขพร้อมเพย์ (10 หรือ 13 หลัก) ก่อนครับ');
        return;
      }
      if (typeof savePP === 'function') savePP();

      // รวบรวมรายชื่อและยอดของแต่ละคนที่ถูกนำมารวมบิล
      const rows = (currentMergedBill.names || []).map((name) => {
        const found = (lastBillData?.rows || []).find((r) => r.name === name);
        return {
          name,
          amount: found ? Number(found.amount) || 0 : 0,
          food: found ? Number(found.food) || 0 : 0,
          drink: found ? Number(found.drink) || 0 : 0,
          healthy: found ? Number(found.healthy) || 0 : 0
        };
      });

      const billData = {
        title: currentMergedBill.label || 'บิลรวม',
        rows,
        grandTotal: currentMergedBill.total,
        qrAmount: currentMergedBill.total,
        categories: {
          food: currentMergedBill.food || 0,
          drink: currentMergedBill.drink || 0,
          healthy: currentMergedBill.healthy || 0
        }
      };

      const safeFile = `merged-bill-${Date.now()}.png`;
      if (typeof renderBillCanvas === 'function') {
        renderBillCanvas(billData, currentMergedBill.label || 'QR บิลรวม', safeFile);
      }
    };
  };
