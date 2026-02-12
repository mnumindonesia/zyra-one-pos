
import React, { useState } from 'react';
import { 
    Activity, Clock, ArrowRightLeft, AlertTriangle, TrendingUp, 
    Package, Archive, RefreshCw, BarChart2, Filter, Search, 
    ArrowUpRight, ArrowDownRight, Truck, Store
} from 'lucide-react';
import { MOCK_INVENTORY_HEALTH, MOCK_STOCK_MOVEMENTS } from '../constants';
import { ExportService } from '../services/exportService';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie, Legend } from 'recharts';

export const InventoryAnalytics = () => {
    const [activeTab, setActiveTab] = useState<'health' | 'movements' | 'optimization'>('health');
    const [selectedProduct, setSelectedProduct] = useState('All');

    // Chart Data Preparation
    const turnoverData = [
        { name: 'Jan', rate: 4.2 },
        { name: 'Feb', rate: 3.8 },
        { name: 'Mar', rate: 5.1 }, // Peak season
        { name: 'Apr', rate: 4.9 },
        { name: 'May', rate: 4.0 },
    ];

    const ageingData = [
        { name: '< 30 Hari (Fresh)', value: 65, color: '#10B981' },
        { name: '30-90 Hari (Slow)', value: 25, color: '#F59E0B' },
        { name: '> 90 Hari (Dead)', value: 10, color: '#EF4444' },
    ];

    const handleDownloadReport = () => {
        ExportService.exportToExcel(MOCK_STOCK_MOVEMENTS, 'Laporan_Pergerakan_Stok_Cardex');
        alert('Laporan Cardex berhasil diunduh (Excel).');
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header Tabs */}
            <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex gap-1 overflow-x-auto w-fit">
                <button 
                    onClick={() => setActiveTab('health')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'health' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
                >
                    <Activity size={16} /> Kesehatan & Perputaran
                </button>
                <button 
                    onClick={() => setActiveTab('movements')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'movements' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
                >
                    <ArrowRightLeft size={16} /> Lacak Pergerakan (Cardex)
                </button>
                <button 
                    onClick={() => setActiveTab('optimization')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'optimization' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
                >
                    <RefreshCw size={16} /> Optimasi Stok
                </button>
            </div>

            {/* TAB: HEALTH CHECK */}
            {activeTab === 'health' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Rata-rata Turnover</p>
                            <h3 className="text-3xl font-black text-gray-900">4.5x</h3>
                            <p className="text-[10px] text-green-600 font-bold mt-1 flex items-center gap-1"><ArrowUpRight size={12}/> +0.2 vs bulan lalu</p>
                        </div>
                        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Dead Stock Value</p>
                            <h3 className="text-3xl font-black text-red-600">Rp 125M</h3>
                            <p className="text-[10px] text-red-400 font-bold mt-1">Barang {'>'} 90 hari</p>
                        </div>
                        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Stock Coverage</p>
                            <h3 className="text-3xl font-black text-blue-600">22 Hari</h3>
                            <p className="text-[10px] text-gray-400 font-bold mt-1">Aman untuk bulan ini</p>
                        </div>
                        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Items Health</p>
                            <h3 className="text-3xl font-black text-green-600">85%</h3>
                            <p className="text-[10px] text-gray-400 font-bold mt-1">SKU dalam performa baik</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Turnover Chart */}
                        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <TrendingUp size={18} className="text-indigo-500"/> Tren Perputaran Stok
                            </h3>
                            <div className="h-72">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={turnoverData}>
                                        <defs>
                                            <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB"/>
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10}/>
                                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}}/>
                                        <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}}/>
                                        <Area type="monotone" dataKey="rate" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRate)"/>
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Ageing Pie Chart */}
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <Clock size={18} className="text-orange-500"/> Evaluasi Umur Stok
                            </h3>
                            <div className="h-60 relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={ageingData}
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {ageingData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    <div className="text-center">
                                        <p className="text-3xl font-black text-gray-900">Total</p>
                                        <p className="text-xs text-gray-500 font-bold">1,250 SKU</p>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2 mt-4">
                                {ageingData.map((item, i) => (
                                    <div key={i} className="flex justify-between text-xs font-bold text-gray-600">
                                        <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}}></div> {item.name}</span>
                                        <span>{item.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-gray-900">Detail Kesehatan Produk</h3>
                            <button className="text-xs font-bold text-blue-600 hover:underline">Lihat Semua</button>
                        </div>
                        <table className="w-full text-sm text-left">
                            <thead className="bg-white text-gray-500 font-bold uppercase text-[10px] tracking-widest border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4">Produk</th>
                                    <th className="px-6 py-4 text-center">Turnover Rate</th>
                                    <th className="px-6 py-4 text-center">Umur Stok</th>
                                    <th className="px-6 py-4 text-center">Status</th>
                                    <th className="px-6 py-4 text-right">Pergerakan Terakhir</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {MOCK_INVENTORY_HEALTH.map((item, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-bold text-gray-900">{item.productName}</td>
                                        <td className="px-6 py-4 text-center font-mono text-gray-600">{item.turnoverRate}x</td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                                                item.ageClass === 'Fresh' ? 'bg-green-100 text-green-700' : 
                                                item.ageClass === 'Slow Moving' ? 'bg-orange-100 text-orange-700' : 
                                                'bg-red-100 text-red-700'
                                            }`}>
                                                {item.ageClass}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-2 py-1 rounded text-[10px] font-bold border ${
                                                item.status === 'Healthy' ? 'bg-green-50 text-green-700 border-green-200' :
                                                item.status === 'Understock' ? 'bg-red-50 text-red-700 border-red-200' :
                                                'bg-yellow-50 text-yellow-700 border-yellow-200'
                                            }`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right text-xs text-gray-500">{item.lastMovement}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* TAB: MOVEMENT HISTORY (CARDEX) */}
            {activeTab === 'movements' && (
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-end">
                        <div className="w-full md:w-auto flex-1">
                            <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Filter Produk</label>
                            <div className="relative group">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500" size={16}/>
                                <input type="text" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-sm outline-none focus:border-blue-500 transition-all" placeholder="Cari SKU atau Nama Barang..." defaultValue="Dress Gamis - Navy" />
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button className="px-4 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold text-xs hover:bg-gray-200 flex items-center gap-2"><Filter size={14}/> Filter Tanggal</button>
                            <button onClick={handleDownloadReport} className="px-4 py-3 bg-indigo-600 text-white rounded-xl font-bold text-xs hover:bg-indigo-700 shadow-lg shadow-indigo-200">Unduh Laporan</button>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden relative">
                        <div className="absolute left-[29px] top-16 bottom-0 w-0.5 bg-gray-100 z-0"></div>
                        <div className="p-6 border-b border-gray-100">
                            <h3 className="font-bold text-gray-900">Riwayat Pergerakan: Dress Gamis - Navy</h3>
                        </div>
                        <div className="p-6 space-y-6 relative z-10">
                            {MOCK_STOCK_MOVEMENTS.map((move) => (
                                <div key={move.id} className="flex gap-4">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2 ${
                                        move.qty > 0 ? 'bg-green-50 border-green-200 text-green-600' : 'bg-red-50 border-red-200 text-red-600'
                                    }`}>
                                        {move.qty > 0 ? <ArrowDownRight size={16}/> : <ArrowUpRight size={16}/>}
                                    </div>
                                    <div className="flex-1 bg-gray-50 p-4 rounded-xl border border-gray-200 hover:border-indigo-200 hover:bg-white hover:shadow-sm transition-all group">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <p className="font-bold text-gray-900 text-sm">{move.type}</p>
                                                <p className="text-xs text-gray-500 font-mono mt-0.5">{move.reference}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className={`text-sm font-black ${move.qty > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                    {move.qty > 0 ? '+' : ''}{move.qty}
                                                </span>
                                                <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Stok Akhir: {move.balanceAfter}</p>
                                            </div>
                                        </div>
                                        <div className="flex justify-between items-center pt-2 border-t border-gray-200/50">
                                            <span className="text-[10px] font-bold text-gray-500 uppercase flex items-center gap-1"><Store size={10}/> {move.warehouseId}</span>
                                            <span className="text-[10px] text-gray-400">{move.date} • {move.time}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* TAB: OPTIMIZATION */}
            {activeTab === 'optimization' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-orange-50 border border-orange-100 p-6 rounded-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-orange-900 flex items-center gap-2">
                                <AlertTriangle size={18}/> Rekomendasi Rebalancing
                            </h3>
                            <span className="bg-orange-200 text-orange-800 text-[10px] px-2 py-1 rounded-full font-bold">2 Items</span>
                        </div>
                        <p className="text-xs text-orange-700 mb-6 leading-relaxed">
                            Sistem mendeteksi ketidakseimbangan stok antar toko. Transfer barang ini untuk mencegah Lost Sales di toko yang ramai.
                        </p>
                        
                        <div className="space-y-3">
                            <div className="bg-white p-4 rounded-xl border border-orange-200 shadow-sm">
                                <div className="flex justify-between mb-2">
                                    <span className="font-bold text-gray-900 text-sm">Dress Gamis - Navy</span>
                                    <span className="text-xs font-bold text-gray-500">ID: APP-DRS-003</span>
                                </div>
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="flex-1 bg-red-50 p-2 rounded text-center border border-red-100">
                                        <p className="text-[10px] text-red-500 uppercase font-bold">Grand Indonesia</p>
                                        <p className="font-black text-red-700">Sisa 2</p>
                                    </div>
                                    <ArrowRightLeft size={16} className="text-gray-400"/>
                                    <div className="flex-1 bg-green-50 p-2 rounded text-center border border-green-100">
                                        <p className="text-[10px] text-green-500 uppercase font-bold">Gudang Pusat</p>
                                        <p className="font-black text-green-700">Ada 150</p>
                                    </div>
                                </div>
                                <button className="w-full py-2 bg-orange-600 text-white rounded-lg text-xs font-bold hover:bg-orange-700 flex items-center justify-center gap-2">
                                    <Truck size={14}/> Buat Transfer (10 Pcs)
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-blue-900 flex items-center gap-2">
                                <Package size={18}/> Dead Stock Clearance
                            </h3>
                            <span className="bg-blue-200 text-blue-800 text-[10px] px-2 py-1 rounded-full font-bold">1 Item</span>
                        </div>
                        <p className="text-xs text-blue-700 mb-6 leading-relaxed">
                            Barang ini tidak bergerak &gt; 90 hari. Pertimbangkan untuk membuat promo diskon atau bundle.
                        </p>

                        <div className="space-y-3">
                            <div className="bg-white p-4 rounded-xl border border-blue-200 shadow-sm">
                                <div className="flex justify-between mb-2">
                                    <span className="font-bold text-gray-900 text-sm">Scarf Voal - Lime (Old Season)</span>
                                    <span className="text-xs font-bold text-red-500">Age: 120 Days</span>
                                </div>
                                <p className="text-xs text-gray-500 mb-3">Total Inventory Value: Rp 15.000.000 (Terkunci)</p>
                                <div className="flex gap-2">
                                    <button className="flex-1 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-xs font-bold hover:bg-gray-50">
                                        Return to Supplier
                                    </button>
                                    <button className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700">
                                        Create Promo 50%
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
