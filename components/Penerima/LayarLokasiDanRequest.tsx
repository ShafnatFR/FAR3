
import React, { useState } from 'react';
import { PlusCircle, MapPin, Home, Map as MapIcon, Info, Search } from 'lucide-react';
import { FiturProps } from '../../types';
import { ScreenLayout, Header, ScrollableContent, Section, Button, Card, Input } from '../ui';
import { ManualLocationForm } from '../LocationComponents';

// --- LAYAR PILIH LOKASI ---
export const LayarPilihLokasi: React.FC<FiturProps> = ({ goBack, globalState, setGlobalState }) => {
   const [isAdding, setIsAdding] = useState(false);
   const [formData, setFormData] = useState({ fullAddress: "" });

   const handleSave = () => {
     if (!formData.fullAddress.includes('maps')) return alert("Masukkan link Google Maps valid!");
     const newAddr = { id: Date.now(), title: "Titik Lokasi", desc: formData.fullAddress, type: 'gps' };
     setGlobalState('addresses', [newAddr, ...(globalState.addresses || [])]);
     setGlobalState('currentLocationName', "Lokasi Terpilih");
     setIsAdding(false);
   };

   return (
      <ScreenLayout bgClass="bg-slate-50 dark:bg-slate-950">
         <Header title="Pilih Alamat" onBack={goBack} />
         <ScrollableContent>
            {isAdding ? <ManualLocationForm formData={formData} setFormData={setFormData} onSave={handleSave} onCancel={() => setIsAdding(false)} /> : (
               <Button variant="outline" className="w-full h-14 border-dashed border-2 bg-white dark:bg-slate-900 border-primary/40 text-primary font-bold" onClick={() => setIsAdding(true)}>
                  <PlusCircle size={20} className="mr-2" /> Tambah Alamat Baru
               </Button>
            )}
            <Section title="Alamat Tersimpan">
               <div className="space-y-3">
                  {(globalState.addresses || []).map((addr: any) => (
                     <Card key={addr.id} className="flex gap-4 p-4 border-none shadow-sm cursor-pointer" onClick={() => { setGlobalState('currentLocationName', addr.title); goBack(); }}>
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                           {addr.type === 'home' ? <Home size={18}/> : <MapPin size={18}/>}
                        </div>
                        <div className="flex-1 min-w-0">
                           <h4 className="font-bold text-sm">{addr.title}</h4>
                           <p className="text-xs text-slate-500 truncate mt-0.5">{addr.desc}</p>
                        </div>
                     </Card>
                  ))}
               </div>
            </Section>
         </ScrollableContent>
      </ScreenLayout>
   );
};

// --- LAYAR BUAT PERMINTAAN ---
export const LayarBuatPermintaan: React.FC<FiturProps> = ({ goBack }) => (
  <ScreenLayout>
    <Header title="Buat Permintaan" onBack={goBack} />
    <ScrollableContent>
       <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 flex gap-3 mb-6">
          <Info className="text-orange-500 shrink-0" size={20} />
          <p className="text-xs text-orange-700">Mitra akan melihat permintaan Anda dan merespon jika tersedia.</p>
       </div>
       <div className="space-y-4">
          <Input label="Makanan yang dicari" placeholder="Contoh: Roti Tawar, Nasi Kotak..." />
          <Input label="Budget (Opsional)" placeholder="Rp 0 (Gratis)" />
          <Button className="w-full h-14 mt-6 font-black uppercase tracking-widest">Kirim Permintaan</Button>
       </div>
    </ScrollableContent>
  </ScreenLayout>
);

// --- LAYAR PETA INTERAKTIF ---
export const LayarPeta: React.FC<FiturProps> = ({ goBack }) => (
  <ScreenLayout>
    <Header title="Peta Makanan" onBack={goBack} />
    <div className="flex-1 bg-slate-100 flex items-center justify-center opacity-50">
       <div className="text-center p-6">
          <MapIcon size={64} className="mx-auto mb-4 text-slate-400" />
          <p className="font-bold text-slate-500">Peta akan muncul di sini</p>
       </div>
    </div>
  </ScreenLayout>
);
