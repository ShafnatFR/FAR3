
import React, { useState } from 'react';
import { Home, User as UserIcon, Store, FileText } from 'lucide-react';
import { ScreenName } from './types';

// Auth
import { LoginScreen, SignupScreen, ForgotPasswordScreen, VerificationScreen, NewPasswordScreen } from './components/AuthScreens';

// Domain: Penerima (Localized)
import { LayarBeranda } from './components/Penerima/LayarBeranda';
import { LayarProfilPenerima } from './components/Penerima/LayarProfil';
import { LayarEksplorasi } from './components/Penerima/LayarEksplorasi';
import { LayarDetailMitra, LayarFormReservasi, LayarSuksesReservasi } from './components/Penerima/LayarDetailDanReservasi';
import { LayarRiwayatPesanan, LayarRiwayatUlasan, LayarLaporanDampak } from './components/Penerima/LayarAktivitas';
import { LayarPilihLokasi, LayarBuatPermintaan, LayarPeta } from './components/Penerima/LayarLokasiDanRequest';
import { LayarLaporProduk } from './components/Penerima/LayarLaporan';

// Domain: Mitra
import { LayarProfilMitra } from './components/Mitra/LayarProfil';
import { LayarDashboardMitra, LayarTransaksiMitra } from './components/Mitra/LayarDashboard';
import { LayarInventoryMitra, LayarUploadProduk, LayarBerhasilUpload } from './components/Mitra/LayarInventory';
import { LayarQualityCheck } from './components/Mitra/LayarQualityCheck';

// Domain: Admin
import { LayarDashboardAdmin, LayarPengaturanSistem, SidebarAdmin } from './components/Admin/LayarUtama';
import { LayarModerasiLaporan, LayarKelolaPengguna, LayarKelolaProduk } from './components/Admin/LayarManajemen';

// Shared
import { LayarEditProfil, LayarNotifikasi, LayarFAQ } from './components/Umum/LayarShared';
import { ChangePasswordScreen, NotificationSettingsScreen, AddAddressScreen } from './components/AppScreens'; // Sementara masih di sini sampai refaktor selesai penuh

const INITIAL_GLOBAL_STATE = {
  user: { name: 'Budi Santoso', email: 'user@gmail.com', phone: '+62 812-3456-7890', avatar: 'https://picsum.photos/200/200?random=1', role: 'USER' },
  savedItems: [],
  qualityHistory: [],
  reviews: [
    { id: 1, partnerName: 'Bakery Pagi Sore', productName: 'Roti Manis & Donat Sisa Produksi', user: 'Rina W.', rating: 5, comment: "Makanannya masih segar banget, mantap!", date: "2 hari lalu" }
  ],
  partnerInventory: [
    { 
      id: 1, name: "Roti Manis & Donat Sisa Produksi", partnerName: "Bakery Pagi Sore", 
      partnerAvatar: "https://picsum.photos/100/100?random=1", status: "Buka", 
      distance: "0.5 km", serviceStart: "17:00", serviceEnd: "21:00", amountValue: 5, 
      amountUnit: "Paket", category: "Roti & Kue", image: "https://picsum.photos/400/200?random=101", 
      description: "Roti sisa produksi hari ini.", qualityPercentage: 95, rating: 4.8
    }
  ], 
  currentLocationName: 'Jakarta Pusat',
  addresses: [{ id: 1, title: 'Rumah', desc: 'Jl. Melati No. 12', type: 'home' }],
  historyItems: [{ id: 104, partner: "Sate Khas Senayan", item: "10 Tusuk Sate", date: "Hari ini", status: "Active", method: 'pickup' }]
};

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('LOGIN');
  const [userMode, setUserMode] = useState<'USER' | 'PARTNER' | 'ADMIN'>('USER');
  const [history, setHistory] = useState<ScreenName[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Persist Global State
  const [globalState, setGlobalState] = useState<any>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('food_ai_state');
        return saved ? JSON.parse(saved) : INITIAL_GLOBAL_STATE;
      } catch (e) {
        console.error("Failed to load state", e);
        return INITIAL_GLOBAL_STATE;
      }
    }
    return INITIAL_GLOBAL_STATE;
  });

  const navigate = (screen: ScreenName) => {
    setHistory((prev) => [...prev, currentScreen]);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    setHistory((prev) => {
      const newHistory = [...prev];
      const previousScreen = newHistory.pop();
      if (previousScreen) setCurrentScreen(previousScreen);
      return newHistory;
    });
  };

  const updateGlobalState = (key: string, value: any) => {
    setGlobalState((prev: any) => {
      const newState = { ...prev, [key]: value };
      localStorage.setItem('food_ai_state', JSON.stringify(newState));
      return newState;
    });
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  
  const handleLogout = () => { 
    setUserMode('USER'); 
    setCurrentScreen('LOGIN'); 
    setHistory([]); 
    localStorage.removeItem('food_ai_state');
    setGlobalState(INITIAL_GLOBAL_STATE); 
  };

  if (userMode === 'ADMIN') {
    return (
      <div className={`flex min-h-screen font-sans ${isDarkMode ? 'dark bg-gray-950 text-white' : 'bg-gray-50 text-slate-800'}`}>
        <SidebarAdmin currentScreen={currentScreen} navigate={setCurrentScreen} onLogout={handleLogout} />
        <main className="flex-1 p-8 overflow-y-auto h-screen">
          {(() => {
            switch (currentScreen) {
              case 'ADMIN_DASHBOARD': return <LayarDashboardAdmin />;
              case 'ADMIN_USERS': return <LayarKelolaPengguna />;
              case 'ADMIN_PRODUCTS': return <LayarKelolaProduk />;
              case 'ADMIN_REPORTS': return <LayarModerasiLaporan />;
              case 'ADMIN_SETTINGS': return <LayarPengaturanSistem />;
              default: return <LayarDashboardAdmin />;
            }
          })()}
        </main>
      </div>
    );
  }

  const commonProps = { navigate, goBack, globalState, setGlobalState: updateGlobalState, isDarkMode, toggleTheme, onLogout: handleLogout };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'LOGIN': return <LoginScreen navigate={navigate} onLoginSuccess={(role) => { updateGlobalState('user', { ...globalState.user, role }); setUserMode(role); setCurrentScreen(role === 'ADMIN' ? 'ADMIN_DASHBOARD' : role === 'PARTNER' ? 'PARTNER_DASHBOARD' : 'HOME'); }} />;
      case 'SIGNUP': return <SignupScreen navigate={navigate} />;
      case 'FORGOT_PASSWORD': return <ForgotPasswordScreen navigate={navigate} />;
      case 'VERIFICATION': return <VerificationScreen navigate={navigate} />;
      case 'NEW_PASSWORD': return <NewPasswordScreen navigate={navigate} />;
      case 'HOME': return <LayarBeranda {...commonProps} />;
      case 'PROFILE': return userMode === 'PARTNER' ? <LayarProfilMitra {...commonProps} /> : <LayarProfilPenerima {...commonProps} />;
      case 'EDIT_PROFILE': return <LayarEditProfil {...commonProps} />;
      case 'CHANGE_PASSWORD': return <ChangePasswordScreen {...commonProps} />;
      case 'NOTIFICATION_SETTINGS': return <NotificationSettingsScreen {...commonProps} />;
      case 'ADD_ADDRESS': return <AddAddressScreen {...commonProps} />;
      case 'CHECK_QUALITY': return <LayarQualityCheck {...commonProps} />;
      case 'NOTIFICATIONS': return <LayarNotifikasi goBack={goBack} />;
      case 'HELP_FAQ': return <LayarFAQ goBack={goBack} />;
      case 'MAP_VIEW': return <LayarPeta {...commonProps} />;
      case 'PARTNER_DETAIL': return <LayarDetailMitra {...commonProps} />;
      case 'REPORT_PRODUCT': return <LayarLaporProduk {...commonProps} />;
      case 'RESERVATION_FORM': return <LayarFormReservasi {...commonProps} />;
      case 'RESERVATION_SUCCESS': return <LayarSuksesReservasi {...commonProps} />;
      case 'IMPACT_REPORT': return <LayarLaporanDampak {...commonProps} />;
      case 'HISTORY': return <LayarRiwayatPesanan {...commonProps} />;
      case 'RATING_HISTORY': return <LayarRiwayatUlasan {...commonProps} />;
      case 'EXPLORE': return <LayarEksplorasi {...commonProps} viewMode="ALL" />;
      case 'SAVED_ITEMS': return <LayarEksplorasi {...commonProps} viewMode="SAVED" />;
      case 'LOCATION_SELECT': return <LayarPilihLokasi {...commonProps} />;
      case 'CREATE_REQUEST': return <LayarBuatPermintaan {...commonProps} />;
      case 'PARTNER_DASHBOARD': return <LayarDashboardMitra {...commonProps} />;
      case 'PARTNER_INVENTORY': return <LayarInventoryMitra {...commonProps} />;
      case 'TRANSACTIONS': return <LayarTransaksiMitra {...commonProps} />;
      case 'UPLOAD_PRODUCT': return <LayarUploadProduk {...commonProps} />;
      case 'SUCCESS': return <LayarBerhasilUpload {...commonProps} />;
      default: return <LoginScreen navigate={navigate} />;
    }
  };

  const isMainScreen = ['HOME', 'PROFILE', 'PARTNER_DASHBOARD', 'PARTNER_INVENTORY', 'TRANSACTIONS', 'CHECK_QUALITY'].includes(currentScreen);

  return (
    <div className={`min-h-screen bg-gray-100 flex items-center justify-center p-0 md:p-4 font-sans ${isDarkMode ? 'dark' : ''}`}>
      <div className={`w-full h-[100dvh] md:h-[844px] md:w-[390px] bg-white md:rounded-[40px] shadow-2xl overflow-hidden relative flex flex-col text-slate-900 dark:text-white transition-colors duration-300`}>
        <div className="flex-1 overflow-hidden relative bg-white dark:bg-gray-900 transition-colors duration-300">
          {renderScreen()}
        </div>
        
        {isMainScreen && (
          <div className="absolute bottom-0 left-0 w-full bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 px-4 py-4 flex justify-evenly items-center z-50 rounded-t-2xl shadow-lg transition-colors">
             {userMode === 'USER' && (
               <>
                 <button onClick={() => { setHistory([]); setCurrentScreen('HOME'); }} className={`flex flex-col items-center gap-1 transition-colors min-w-[64px] ${currentScreen === 'HOME' ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}>
                   <Home size={24} /> <span className="text-[10px] font-medium">Beranda</span>
                 </button>
                 <button onClick={() => { setHistory([]); setCurrentScreen('PROFILE'); }} className={`flex flex-col items-center gap-1 transition-colors min-w-[64px] ${currentScreen === 'PROFILE' ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}>
                   <UserIcon size={24} /> <span className="text-[10px] font-medium">Profil</span>
                 </button>
               </>
             )}
             {userMode === 'PARTNER' && (
               <>
                 <button onClick={() => { setHistory([]); setCurrentScreen('PARTNER_DASHBOARD'); }} className={`flex flex-col items-center gap-1 transition-colors min-w-[64px] ${currentScreen === 'PARTNER_DASHBOARD' || currentScreen === 'CHECK_QUALITY' ? 'text-primary' : 'text-gray-400'}`}>
                   <Home size={24} /> <span className="text-[10px] font-medium">Beranda</span>
                 </button>
                 <button onClick={() => { setHistory([]); setCurrentScreen('TRANSACTIONS'); }} className={`flex flex-col items-center gap-1 transition-colors min-w-[64px] ${currentScreen === 'TRANSACTIONS' ? 'text-primary' : 'text-gray-400'}`}>
                   <FileText size={24} /> <span className="text-[10px] font-medium">Transaksi</span>
                 </button>
                 <button onClick={() => { setHistory([]); setCurrentScreen('PARTNER_INVENTORY'); }} className={`flex flex-col items-center gap-1 transition-colors min-w-[64px] ${currentScreen === 'PARTNER_INVENTORY' ? 'text-primary' : 'text-gray-400'}`}>
                   <Store size={24} /> <span className="text-[10px] font-medium">Mitra</span>
                 </button>
                 <button onClick={() => { setHistory([]); setCurrentScreen('PROFILE'); }} className={`flex flex-col items-center gap-1 transition-colors min-w-[64px] ${currentScreen === 'PROFILE' ? 'text-primary' : 'text-gray-400'}`}>
                   <UserIcon size={24} /> <span className="text-[10px] font-medium">Profil</span>
                 </button>
               </>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
