
import React, { useState } from 'react';
import { Package, Plus, Trash2, Edit2, Search, Camera, Check } from 'lucide-react';
import { FiturProps } from '../../types';
import { ScreenLayout, Header, ScrollableContent, Card, Button, Badge, Input, Section } from '../ui';
import { dbAddInventory } from '../../services/databaseService';

// --- LAYAR INVENTORY MITRA ---
export const LayarInventoryMitra: React.FC<FiturProps> = ({ navigate, globalState, setGlobalState, goBack }) => {
  const inventory = globalState.partnerInventory || [];
  const handleDelete = (id: number) => {
    if(confirm("Hapus produk?")) setGlobalState('partnerInventory', inventory.filter((p: any) => p.id !== id));
  };
  return (
    <ScreenLayout>
      <Header title="Kelola Inventory" onBack={goBack} />
      <div className="p-6 pb-2">
         <div className="flex gap-3">
            <div className="relative flex-1">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
               <Input placeholder="Cari..." className="pl-10 h-10 border-none bg-slate-50" />
            </div>
            <Button className="h-10 rounded-xl px-4" onClick={() => navigate('UPLOAD_PRODUCT')}><Plus size={18} /></Button>
         </div>
      </div>
      <ScrollableContent>
        {inventory.length > 0 ? (
          <div className="space-y-4">
            {inventory.map((p: any) => (
              <Card key={p.id} className="p-4 flex gap-4 border-slate-50 shadow-sm relative">
                <img src={p.image} className="w-20 h-20 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                   <h4 className="font-bold text-sm truncate">{p.name}</h4>
                   <Badge color="blue" className="mt-1">{p.category}</Badge>
                   <p className="text-xs font-black text-primary mt-2">{p.amountValue} {p.amountUnit}</p>
                </div>
                <div className="flex flex-col gap-2">
                   <button className="p-2 bg-slate-50 rounded-lg text-slate-400"><Edit2 size={16} /></button>
                   <button onClick={() => handleDelete(p.id)} className="p-2 bg-rose-50 rounded-lg text-rose-400"><Trash2 size={16} /></button>
                </div>
              </Card>
            ))}
          </div>
        ) : <div className="text-center py-20 text-slate-300 font-bold"><Package size={48} className="mx-auto mb-2 opacity-20"/> Inventory Kosong</div>}
      </ScrollableContent>
    </ScreenLayout>
  );
};

// --- LAYAR UPLOAD PRODUK ---
export const LayarUploadProduk: React.FC<FiturProps> = ({ navigate, goBack, globalState, setGlobalState }) => {
   const [name, setName] = useState('');
   const [amount, setAmount] = useState('');
   const [isLoading, setIsLoading] = useState(false);

   const handleUpload = async () => {
      if (!name || !amount) return alert("Mohon lengkapi data produk");
      
      setIsLoading(true);

      const newItem = {
          id: Date.now(),
          name: name,
          amountValue: parseInt(amount),
          amountUnit: "Porsi",
          category: "Makanan Berat",
          image: "https://picsum.photos/400/200?random=" + Math.floor(Math.random() * 100),
          qualityPercentage: 100,
          partnerName: globalState.user?.name || "Mitra",
          partnerAvatar: globalState.user?.avatar,
          status: "Buka",
          distance: "0 km",
          serviceStart: "Now",
          serviceEnd: "22:00",
          rating: 5.0
      };

      // 1. Update State Lokal (Optimistic UI)
      const currentInv = globalState.partnerInventory || [];
      setGlobalState('partnerInventory', [newItem, ...currentInv]);

      // 2. Kirim ke Google Sheets (Background)
      await dbAddInventory(newItem, globalState.user?.name || "Mitra");

      setIsLoading(false);
      navigate('SUCCESS');
   };

   return (
      <ScreenLayout>
         <Header title="Tambah Produk" onBack={goBack} />
         <ScrollableContent>
            <div className="aspect-video border-2 border-dashed border-slate-200 rounded-[2.5rem] bg-slate-50 flex flex-col items-center justify-center text-slate-400">
               <Camera size={40} className="mb-2" />
               <p className="text-xs font-bold uppercase tracking-widest">Ketuk untuk Foto</p>
            </div>
            <Section title="Informasi Dasar">
               <div className="space-y-4">
                  <Input 
                     label="Nama Makanan" 
                     placeholder="Contoh: Nasi Goreng Spesial" 
                     value={name}
                     onChange={(e) => setName(e.target.value)}
                  />
                  <Input 
                     label="Jumlah Sisa" 
                     placeholder="Contoh: 5" 
                     type="number" 
                     value={amount}
                     onChange={(e) => setAmount(e.target.value)}
                  />
               </div>
            </Section>
            <Button 
               className="w-full h-14 rounded-2xl font-black uppercase tracking-widest mt-8" 
               onClick={handleUpload}
               isLoading={isLoading}
            >
               Upload & Simpan
            </Button>
         </ScrollableContent>
      </ScreenLayout>
   );
};

// --- LAYAR BERHASIL UPLOAD ---
export const LayarBerhasilUpload: React.FC<FiturProps> = ({ navigate }) => (
  <ScreenLayout className="items-center justify-center text-center p-8">
     <div className="w-24 h-24 bg-emerald-100 rounded-[2rem] flex items-center justify-center mb-8">
        <Check size={48} className="text-emerald-500" />
     </div>
     <h2 className="text-2xl font-black mb-2 uppercase">Produk Live!</h2>
     <p className="text-sm text-slate-500 mb-10">Produk Anda kini sudah terlihat oleh pengguna sekitar.</p>
     <Button className="w-full h-14 rounded-2xl" onClick={() => navigate('PARTNER_INVENTORY')}>Cek Inventory</Button>
  </ScreenLayout>
);
