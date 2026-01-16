
/**
 * DATABASE SERVICE (GOOGLE SHEETS INTEGRATION)
 * Menggunakan Google Apps Script sebagai REST API Backend.
 */

// Ganti dengan URL Deployment dari Google Apps Script Anda
const SHEETS_API_URL = "https://script.google.com/macros/s/AKfycby_MOCK_URL_GAD/exec";

export interface SyncData {
  userId: string;
  globalState: any;
}

/**
 * Sinkronisasi data ke Google Sheets
 * Gunakan Gemini untuk merapikan data sebelum dikirim jika perlu.
 */
export const syncToSheets = async (data: SyncData): Promise<boolean> => {
  try {
    // Note: Di browser lokal, ini mungkin akan terkena CORS jika tidak dihandle di GAS
    // Gunakan mode: 'no-cors' atau handle CORS headers di script.google.com
    console.log("💾 Syncing data to Google Sheets DB...", data);
    
    // Logika Mock: Simpan ke localStorage sebagai database utama saat offline/tanpa hosting
    localStorage.setItem(`foodrescue_db_${data.userId}`, JSON.stringify(data.globalState));
    
    /* IMPLEMENTASI NYATA:
    const response = await fetch(SHEETS_API_URL, {
      method: 'POST',
      body: JSON.stringify({
        action: 'saveState',
        ...data
      }),
      headers: { 'Content-Type': 'application/json' }
    });
    return response.ok;
    */
    
    return true;
  } catch (error) {
    console.error("Sheets Sync Error:", error);
    return false;
  }
};

/**
 * Mengambil data dari Google Sheets saat aplikasi dibuka
 */
export const fetchFromSheets = async (userId: string): Promise<any | null> => {
  try {
    const localData = localStorage.getItem(`foodrescue_db_${userId}`);
    if (localData) {
      console.log("📂 Local Database Loaded.");
      return JSON.parse(localData);
    }
    
    /* IMPLEMENTASI NYATA:
    const response = await fetch(`${SHEETS_API_URL}?action=getState&userId=${userId}`);
    const result = await response.json();
    return result.data;
    */
    
    return null;
  } catch (error) {
    console.error("Fetch Data Error:", error);
    return null;
  }
};
