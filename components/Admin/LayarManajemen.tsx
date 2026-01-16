
import React from 'react';
import { Search, MoreVertical, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const LayarModerasiLaporan: React.FC<any> = () => (
  <div className="max-w-7xl mx-auto">
    <h1 className="text-2xl font-bold mb-8">Moderasi Laporan</h1>
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
       <table className="w-full text-left">
          <thead className="bg-gray-50 text-xs text-gray-500 uppercase font-bold">
             <tr>
                <th className="p-4">Subjek</th>
                <th className="p-4">Tipe</th>
                <th className="p-4">Status</th>
                <th className="p-4">Tindakan</th>
             </tr>
          </thead>
          <tbody className="text-sm divide-y">
             {[1,2,3].map(i => (
                <tr key={i}>
                   <td className="p-4">Produk tidak layak konsumsi...</td>
                   <td className="p-4">Quality Issue</td>
                   <td className="p-4 text-orange-500 font-bold">Tertunda</td>
                   <td className="p-4 flex gap-2">
                      <button className="p-1 hover:bg-red-50 text-red-500"><ShieldAlert size={18}/></button>
                      <button className="p-1 hover:bg-green-50 text-green-500"><CheckCircle2 size={18}/></button>
                   </td>
                </tr>
             ))}
          </tbody>
       </table>
    </div>
  </div>
);

export const LayarKelolaPengguna: React.FC<any> = () => (
  <div className="max-w-7xl mx-auto">
     <h1 className="text-2xl font-bold mb-6">Manajemen Pengguna</h1>
     <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input className="w-full max-w-md pl-10 p-2 border rounded-lg" placeholder="Cari berdasarkan email..." />
     </div>
     <div className="bg-white rounded-xl border">
        <p className="p-10 text-center text-slate-400">Data pengguna akan dimuat di sini.</p>
     </div>
  </div>
);

export const LayarKelolaProduk: React.FC<any> = () => (
  <div className="max-w-7xl mx-auto">
     <h1 className="text-2xl font-bold mb-6">Katalog Produk Global</h1>
     <p className="text-sm text-slate-500 mb-4">Pantau semua item surplus yang sedang aktif di platform.</p>
     <div className="grid grid-cols-4 gap-4">
        {[1,2,3,4].map(i => <div key={i} className="aspect-video bg-gray-100 rounded-xl border flex items-center justify-center text-slate-300">Thumbnail</div>)}
     </div>
  </div>
);
