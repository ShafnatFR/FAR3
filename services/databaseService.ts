
/**
 * DATABASE SERVICE (ZERO COST ARCHITECTURE)
 * Menghubungkan Food AI Rescue ke Google Sheets via Apps Script
 */

// GANTI URL INI dengan URL Web App dari Deploy Google Apps Script kamu
// Note: Ini adalah URL placeholder. Anda harus menggantinya dengan URL Deployment GAS Anda sendiri.
const GAS_API_URL = "https://script.google.com/macros/s/AKfycby_MOCK_URL_GAD/exec";

// Tipe Data Generik
interface PayloadData {
  action: 'register_user' | 'add_inventory' | 'create_order' | 'log_quality_check';
  payload: any;
}

/**
 * Fungsi Utama Pengirim Data
 * Menggunakan mode 'no-cors' agar browser tidak memblokir request ke Google
 */
const sendToGoogleSheets = async (data: PayloadData): Promise<boolean> => {
  try {
    // 1. Simpan Backup ke LocalStorage (Optimistic UI & Offline Support)
    const backupKey = `unsynced_${Date.now()}`;
    localStorage.setItem(backupKey, JSON.stringify(data));

    // 2. Kirim ke Cloud (Google Sheets)
    await fetch(GAS_API_URL, {
      method: "POST",
      mode: "no-cors", // Wajib untuk GAS
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    console.log(`✅ Data [${data.action}] terkirim ke Sheets`);
    
    // Hapus backup jika sukses (opsional, karena no-cors tidak mengembalikan status pasti)
    localStorage.removeItem(backupKey);
    return true;

  } catch (error) {
    console.error("❌ Gagal kirim ke Sheets:", error);
    return false;
  }
};

// --- EXPORTED FUNCTIONS UNTUK DIGUNAKAN DI KOMPONEN ---

export const dbRegisterUser = async (user: any) => {
  return sendToGoogleSheets({
    action: 'register_user',
    payload: user
  });
};

export const dbAddInventory = async (item: any, partnerName: string) => {
  return sendToGoogleSheets({
    action: 'add_inventory',
    payload: { ...item, partnerName }
  });
};

export const dbCreateOrder = async (order: any, userName: string) => {
  return sendToGoogleSheets({
    action: 'create_order',
    payload: { ...order, userName }
  });
};

export const dbLogQualityCheck = async (result: any, partnerName: string) => {
  return sendToGoogleSheets({
    action: 'log_quality_check',
    payload: { 
      partnerName,
      isSafe: result.isSafe,
      qualityPercentage: result.qualityPercentage,
      reasoning: result.reasoning,
      shelfLifePrediction: result.shelfLifePrediction
    }
  });
};
