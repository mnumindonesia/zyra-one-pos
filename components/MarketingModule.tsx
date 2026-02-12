
import React, { useState } from 'react';
import { Megaphone, Users, Target, BarChart2, Calendar, Plus, Edit, Tag, PieChart, TrendingUp, Filter } from 'lucide-react';
import { MOCK_CAMPAIGNS } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const MarketingModule = () => {
    const [activeTab, setActiveTab] = useState<'campaigns' | 'promos' | 'segmentation'>('campaigns');

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex gap-1 overflow-x-auto w-fit">
                <button onClick={() => setActiveTab('campaigns')} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'campaigns' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}><Megaphone size={16}/> Kampanye & Iklan</button>
                <button onClick={() => setActiveTab('promos')} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'promos' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}><Tag size={16}/> Atur Promosi</button>
                <button onClick={() => setActiveTab('segmentation')} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'segmentation' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}><Users size={16}/> Segmentasi Pelanggan</button>
            </div>

            {activeTab === 'campaigns' && <CampaignView />}
            {activeTab === 'promos' && <PromoManagerView />}
            {activeTab === 'segmentation' && <CustomerSegmentationView />}
        </div>
    );
};

const CampaignView = () => {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {MOCK_CAMPAIGNS.map(camp => (
                    <div key={camp.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                        <div className="flex justify-between items-start mb-4">
                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase border ${camp.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>{camp.status}</span>
                            <span className="text-[10px] font-bold text-gray-400">{camp.channel}</span>
                        </div>
                        <h3 className="font-bold text-lg text-gray-900 mb-1">{camp.name}</h3>
                        <p className="text-xs text-gray-500 mb-4">{camp.startDate} - {camp.endDate}</p>
                        
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                            <div>
                                <p className="text-[10px] text-gray-400 font-bold uppercase">ROI</p>
                                <p className="text-xl font-black text-indigo-600">{camp.roi}x</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400 font-bold uppercase">Revenue</p>
                                <p className="text-sm font-bold text-gray-900">Rp {(camp.revenueGenerated/1000000).toFixed(1)}M</p>
                            </div>
                        </div>
                    </div>
                ))}
                <button className="border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-gray-400 hover:border-indigo-300 hover:text-indigo-500 transition-colors p-6">
                    <Plus size={32} className="mb-2"/>
                    <span className="text-sm font-bold">Buat Kampanye Baru</span>
                </button>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-lg text-gray-900 mb-6 flex items-center gap-2"><TrendingUp size={18}/> Kinerja Kampanye Keseluruhan</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={[
                            { name: 'W1', sales: 4000 },
                            { name: 'W2', sales: 3000 },
                            { name: 'W3', sales: 6000 }, // Promo effect
                            { name: 'W4', sales: 5000 },
                        ]}>
                            <defs>
                                <linearGradient id="colorSales2" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB"/>
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                            <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}}/>
                            <Area type="monotone" dataKey="sales" stroke="#8884d8" fillOpacity={1} fill="url(#colorSales2)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

const PromoManagerView = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-gray-900 text-lg">Aturan Promosi Aktif</h3>
                    <button className="text-indigo-600 text-xs font-bold hover:underline">+ Tambah Aturan</button>
                </div>
                <div className="space-y-4">
                    {[
                        { name: 'Buy 2 Get 1 Free Scarf', type: 'BOGO', trigger: 'Product: Scarf', status: 'Active' },
                        { name: 'Diskon 10% Member Baru', type: 'Discount', trigger: 'Customer: New', status: 'Active' },
                        { name: 'Flash Sale Lebaran (20%)', type: 'Flash Sale', trigger: 'Time: 12-14 PM', status: 'Scheduled' },
                    ].map((promo, i) => (
                        <div key={i} className="p-4 border border-gray-200 rounded-xl flex justify-between items-center hover:border-indigo-200 transition-colors cursor-pointer group">
                            <div>
                                <h4 className="font-bold text-sm text-gray-900">{promo.name}</h4>
                                <p className="text-xs text-gray-500 mt-1">{promo.trigger}</p>
                            </div>
                            <div className="text-right">
                                <span className={`text-[10px] font-bold px-2 py-1 rounded ${promo.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'}`}>
                                    {promo.status}
                                </span>
                                <Edit size={14} className="text-gray-400 mt-2 ml-auto opacity-0 group-hover:opacity-100 transition-opacity"/>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="bg-indigo-900 text-white p-8 rounded-2xl relative overflow-hidden flex flex-col justify-center">
                <div className="absolute top-0 right-0 p-8 opacity-10"><Target size={150}/></div>
                <h3 className="text-2xl font-black mb-4 relative z-10">Optimalkan Strategi</h3>
                <p className="text-indigo-200 text-sm mb-6 leading-relaxed relative z-10">
                    AI kami menganalisis bahwa promo "Buy 2 Get 1" memiliki konversi 20% lebih tinggi daripada diskon langsung 30% untuk produk Scarf.
                </p>
                <button className="bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors shadow-lg w-fit relative z-10">
                    Terapkan Rekomendasi
                </button>
            </div>
        </div>
    );
};

const CustomerSegmentationView = () => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 text-lg mb-6 flex items-center gap-2"><PieChart size={18}/> Segmentasi Berbasis Data</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 rounded-xl bg-purple-50 border border-purple-100">
                    <h4 className="font-bold text-purple-900 text-sm mb-1">Big Spenders (Sultan)</h4>
                    <p className="text-2xl font-black text-purple-700">120</p>
                    <p className="text-xs text-purple-600 mt-2">Belanja &gt; Rp 10jt / bulan. Target untuk koleksi eksklusif.</p>
                </div>
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                    <h4 className="font-bold text-blue-900 text-sm mb-1">Loyal Regulars</h4>
                    <p className="text-2xl font-black text-blue-700">850</p>
                    <p className="text-xs text-blue-600 mt-2">Belanja rutin tiap bulan. Target untuk program poin.</p>
                </div>
                <div className="p-4 rounded-xl bg-orange-50 border border-orange-100">
                    <h4 className="font-bold text-orange-900 text-sm mb-1">At Risk (Churn)</h4>
                    <p className="text-2xl font-black text-orange-700">340</p>
                    <p className="text-xs text-orange-600 mt-2">Tidak belanja &gt; 3 bulan. Target untuk promo 'We Miss You'.</p>
                </div>
            </div>
        </div>
    );
};
