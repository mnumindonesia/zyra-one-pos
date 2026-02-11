import React, { useState } from 'react';
import { 
  DollarSign, ShoppingBag, Users, Zap, 
  TrendingUp, ArrowUpRight, ArrowDownRight, 
  Sparkles, Crown, Package, Activity, 
  MoreHorizontal, Calendar, Filter,
  AlertTriangle, CheckCircle, Clock, ChevronRight, Store
} from 'lucide-react';
import { Ad, SaleRecord } from '../types';
import { MOCK_PRODUCTS } from '../constants';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, BarChart, Bar, Cell, PieChart, Pie 
} from 'recharts';

interface DashboardProps {
  view: 'overview' | 'analytics';
  onNavigate: (view: any) => void;
  ads: Ad[];
  sales: SaleRecord[];
}

// --- MOCK DATA FOR CHARTS ---
const REVENUE_DATA = [
  { name: 'Sen', current: 4000, previous: 2400 },
  { name: 'Sel', current: 3000, previous: 1398 },
  { name: 'Rab', current: 2000, previous: 9800 },
  { name: 'Kam', current: 2780, previous: 3908 },
  { name: 'Jum', current: 1890, previous: 4800 },
  { name: 'Sab', current: 2390, previous: 3800 },
  { name: 'Min', current: 3490, previous: 4300 },
];

// --- MODERN COMPONENTS ---

const BentoCard = ({ children, className, title, icon: Icon, action }: any) => (
  <div className={`bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden group ${className}`}>
    <div className="flex justify-between items-start mb-6 relative z-10">
      <div className="flex items-center gap-3">
        {Icon && <div className="p-2.5 bg-gray-50 rounded-2xl text-gray-900 group-hover:scale-110 transition-transform duration-300"><Icon size={20} strokeWidth={2.5}/></div>}
        {title && <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">{title}</h3>}
      </div>
      {action && <div className="z-20">{action}</div>}
    </div>
    <div className="relative z-10">{children}</div>
    <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
  </div>
);

const StatCard = ({ title, value, trend, isPositive, icon: Icon, colorClass }: any) => (
  <div className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden group hover:-translate-y-1 transition-all duration-300">
    <div className={`absolute top-0 right-0 p-24 rounded-full blur-3xl opacity-20 ${colorClass}`}></div>
    <div className="relative z-10 flex flex-col h-full justify-between">
      <div className="flex justify-between items-start">
        <div className={`p-3 rounded-2xl ${colorClass.replace('bg-', 'bg-opacity-10 bg-')} text-gray-900`}>
          <Icon size={22} strokeWidth={2.5} />
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold ${isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {trend}
        </div>
      </div>
      <div className="mt-4">
        <h4 className="text-3xl font-black text-gray-900 tracking-tight">{value}</h4>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{title}</p>
      </div>
    </div>
  </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ view, onNavigate, sales }) => {
  const [timeRange, setTimeRange] = useState('Minggu Ini');

  // Logic Calculations
  const totalRevenue = sales.reduce((acc, s) => acc + s.total, 0);
  const unsettledSales = sales.filter(s => s.paymentStatus === 'Unsettled');
  const unsettledAmount = unsettledSales.reduce((acc, s) => acc + s.total, 0);
  const topProducts = MOCK_PRODUCTS.sort((a, b) => b.price - a.price).slice(0, 3);

  // Daily Stats Calculation
  const today = new Date().toLocaleDateString('id-ID');
  const salesToday = sales.filter(s => s.date === today); // Assuming format matches, in real app normalize dates
  const revenueToday = salesToday.reduce((acc, s) => acc + s.total, 0);
  const ordersToday = salesToday.length;
  const lowStockItems = MOCK_PRODUCTS.filter(p => p.stock < 20);

  // --- VIEW: OVERVIEW (OPERATIONAL) ---
  if (view === 'overview') {
    return (
      <div className="space-y-6 animate-fade-in pb-12">
        {/* 1. Hero Section: Operational Focus */}
        <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 bg-gradient-to-r from-gray-900 to-gray-800 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 p-8 opacity-10"><Zap size={120} /></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                            <Store className="text-yellow-400" size={24} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold">Halo, Tim Operasional!</h2>
                            <p className="text-gray-400 text-sm">Berikut ringkasan operasional harian Anda.</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-8 mt-8 border-t border-white/10 pt-8">
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Omzet Hari Ini</p>
                            <h3 className="text-3xl font-black">Rp {(revenueToday/1000).toFixed(0)}k</h3>
                            <p className="text-[10px] text-green-400 font-bold mt-1 flex items-center gap-1"><ArrowUpRight size={10}/> On Track</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Transaksi</p>
                            <h3 className="text-3xl font-black">{ordersToday}</h3>
                            <p className="text-[10px] text-gray-400 font-bold mt-1">Pesanan Diproses</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Tugas Tertunda</p>
                            <h3 className="text-3xl font-black">5</h3>
                            <p className="text-[10px] text-orange-400 font-bold mt-1">Perlu Tindakan</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="lg:w-1/3 bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm flex flex-col">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <AlertTriangle size={18} className="text-orange-500"/> Perlu Tindakan
                </h3>
                <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar">
                    {lowStockItems.slice(0, 3).map(item => (
                        <div key={item.id} className="flex items-center gap-3 p-3 bg-red-50 rounded-xl border border-red-100">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-red-500 shadow-sm">
                                <Package size={18}/>
                            </div>
                            <div className="flex-1">
                                <p className="text-xs font-bold text-gray-900 line-clamp-1">{item.name}</p>
                                <p className="text-[10px] text-red-600 font-bold">Sisa {item.stock} unit!</p>
                            </div>
                            <button onClick={() => onNavigate('stock_transfer')} className="text-[10px] bg-white border border-red-200 text-red-600 px-2 py-1 rounded font-bold hover:bg-red-50 transition-colors">
                                Restock
                            </button>
                        </div>
                    ))}
                    <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl border border-orange-100">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-orange-500 shadow-sm">
                            <Clock size={18}/>
                        </div>
                        <div className="flex-1">
                            <p className="text-xs font-bold text-gray-900">Settlement Tertunda</p>
                            <p className="text-[10px] text-orange-600 font-bold">Rp {(unsettledAmount/1000000).toFixed(1)}M perlu review</p>
                        </div>
                        <button onClick={() => onNavigate('finance_settlement')} className="text-[10px] bg-white border border-orange-200 text-orange-600 px-2 py-1 rounded font-bold hover:bg-orange-50 transition-colors">
                            Lihat
                        </button>
                    </div>
                </div>
            </div>
        </div>

        {/* 2. Recent Transactions List (Operational) */}
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <Activity size={18} className="text-blue-500"/> Transaksi Langsung
                </h3>
                <button onClick={() => onNavigate('sales_list')} className="text-xs font-bold text-gray-500 hover:text-gray-900 flex items-center gap-1">
                    Lihat Semua <ChevronRight size={14}/>
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] tracking-widest">
                        <tr>
                            <th className="px-6 py-4">Waktu</th>
                            <th className="px-6 py-4">ID Pesanan</th>
                            <th className="px-6 py-4">Pelanggan</th>
                            <th className="px-6 py-4">Item</th>
                            <th className="px-6 py-4">Total</th>
                            <th className="px-6 py-4 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {sales.slice(0, 5).map((sale) => (
                            <tr key={sale.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 text-gray-500 font-mono text-xs">{sale.time}</td>
                                <td className="px-6 py-4 font-bold text-gray-900">{sale.id}</td>
                                <td className="px-6 py-4">
                                    <p className="text-gray-900 font-medium">{sale.customer}</p>
                                    <p className="text-[10px] text-gray-400">{sale.customerType}</p>
                                </td>
                                <td className="px-6 py-4 text-gray-600">{sale.products.length} Item</td>
                                <td className="px-6 py-4 font-bold text-gray-900">Rp {sale.total.toLocaleString()}</td>
                                <td className="px-6 py-4 text-center">
                                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-bold border border-green-200 uppercase">
                                        {sale.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    );
  }

  // --- VIEW: ANALYTICS (STRATEGIC) ---
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* 1. Header & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
            Analitik Bisnis
          </h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Analisis mendalam performa penjualan dan tren.</p>
        </div>
        <div className="flex bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
          {['Minggu Ini', 'Bulan', 'Kuartal', 'Tahun'].map(range => (
            <button 
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${timeRange === range ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* 2. STATS GRID (Bento Small) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard 
          title="Total Pendapatan" 
          value={`Rp ${(totalRevenue/1000000).toFixed(1)}M`} 
          trend="+24%" 
          isPositive={true} 
          icon={DollarSign} 
          colorClass="bg-indigo-500"
        />
        <StatCard 
          title="Pesanan Aktif" 
          value={sales.length.toString()} 
          trend="+12%" 
          isPositive={true} 
          icon={ShoppingBag} 
          colorClass="bg-violet-500"
        />
        <StatCard 
          title="Rata-rata Order" 
          value="Rp 450rb" 
          trend="-2%" 
          isPositive={false} 
          icon={Users} 
          colorClass="bg-pink-500"
        />
        <StatCard 
          title="Tingkat Pertumbuhan" 
          value="18.5%" 
          trend="+5%" 
          isPositive={true} 
          icon={Activity} 
          colorClass="bg-cyan-500"
        />
      </div>

      {/* 3. MAIN ANALYTICS GRID (Bento Large) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* A. Revenue Trend (2 Cols) */}
        <BentoCard className="lg:col-span-2 h-[400px]" title="Analitik Pendapatan" icon={TrendingUp}>
          <div className="w-full h-full pb-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA}>
                <defs>
                  <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12, fontWeight: 600}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12, fontWeight: 600}} />
                <Tooltip 
                  contentStyle={{backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(10px)', borderRadius: '16px', border: '1px solid #e5e7eb', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}}
                  itemStyle={{color: '#111827', fontWeight: 700, fontSize: '12px'}}
                />
                <Area type="monotone" dataKey="current" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorCurrent)" />
                <Area type="monotone" dataKey="previous" stroke="#e5e7eb" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </BentoCard>

        {/* B. AI Insights (1 Col) */}
        <BentoCard className="bg-gradient-to-br from-indigo-900 to-violet-900 text-white border-none h-[400px] flex flex-col" title="" icon={Sparkles}>
          <div className="absolute top-0 right-0 p-6 opacity-20"><Sparkles size={120} /></div>
          <div className="flex items-center gap-3 mb-6 relative z-10">
             <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center border border-white/20">
                <Sparkles className="text-yellow-300" fill="currentColor" size={20}/>
             </div>
             <h3 className="font-bold text-lg">Wawasan AI Zyra</h3>
          </div>
          
          <div className="space-y-4 relative z-10 flex-1 overflow-y-auto custom-scrollbar pr-2">
             <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                <p className="text-xs font-bold text-indigo-200 uppercase mb-1">🚀 Tren Meningkat</p>
                <p className="text-sm font-medium leading-relaxed">"Penjualan <strong>Scarf Voal Pink</strong> naik 200% di TikTok. Pertimbangkan tambah stok iklan."</p>
             </div>
             <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                <p className="text-xs font-bold text-green-200 uppercase mb-1">💰 Arus Kas</p>
                <p className="text-sm font-medium leading-relaxed">"Pencairan dana marketplace sebesar <strong>Rp 12.5M</strong> diperkirakan masuk besok."</p>
             </div>
          </div>
          
          <button onClick={() => alert("AI Zyra: Saya sedang menganalisis pola data Anda. Chat penuh segera hadir.")} className="w-full mt-4 py-3 bg-white text-indigo-900 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors shadow-lg relative z-10">
             Tanya Asisten AI
          </button>
        </BentoCard>

      </div>

      {/* 4. SECONDARY METRICS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* C. Top Selling Products */}
        <BentoCard title="Produk Terlaris" icon={Crown} className="h-96">
           <div className="space-y-4 mt-2">
              {topProducts.map((product, i) => (
                 <div key={i} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer group">
                    <span className={`text-lg font-black w-6 text-center ${i === 0 ? 'text-yellow-500' : 'text-gray-300'}`}>#{i+1}</span>
                    <img src={product.image} className="w-12 h-12 rounded-xl object-cover bg-gray-100 shadow-sm group-hover:scale-105 transition-transform" />
                    <div className="flex-1 min-w-0">
                       <h4 className="font-bold text-gray-900 text-sm truncate">{product.name}</h4>
                       <p className="text-xs text-gray-500">Sisa {product.stock} stok</p>
                    </div>
                    <span className="font-bold text-gray-900 text-sm">Rp {(product.price/1000).toFixed(0)}k</span>
                 </div>
              ))}
           </div>
           <button onClick={() => onNavigate('product_list')} className="w-full mt-4 py-3 border border-gray-200 text-gray-600 rounded-xl font-bold text-xs hover:bg-gray-50 transition-colors">
              Lihat Semua Produk
           </button>
        </BentoCard>

        {/* D. Channel Mix (Pie Chart) */}
        <BentoCard title="Komposisi Channel Penjualan" icon={Zap} className="h-96">
           <div className="w-full h-64 relative">
              <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie
                       data={[
                          { name: 'Offline', value: sales.filter(s => s.channel === 'Offline Store').length },
                          { name: 'TikTok', value: sales.filter(s => s.channel === 'TikTok Shop').length },
                          { name: 'Shopee', value: sales.filter(s => s.channel === 'Shopee Mall').length },
                       ]}
                       innerRadius={60}
                       outerRadius={80}
                       paddingAngle={5}
                       dataKey="value"
                       cornerRadius={10}
                    >
                       <Cell fill="#3b82f6" /> {/* Offline - Blue */}
                       <Cell fill="#111827" /> {/* TikTok - Black */}
                       <Cell fill="#f97316" /> {/* Shopee - Orange */}
                    </Pie>
                    <Tooltip />
                 </PieChart>
              </ResponsiveContainer>
           </div>
           <div className="flex justify-center gap-4">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-600"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Offline</div>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-600"><div className="w-2 h-2 rounded-full bg-gray-900"></div> TikTok</div>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-600"><div className="w-2 h-2 rounded-full bg-orange-500"></div> Shopee</div>
           </div>
        </BentoCard>

        {/* E. Unsettled Funds (Finance) */}
        <BentoCard title="Dana Tertahan" icon={Package} className="h-96 flex flex-col justify-between">
           <div>
              <h3 className="text-4xl font-black text-gray-900 tracking-tight mt-2">Rp {(unsettledAmount/1000000).toFixed(1)} M</h3>
              <p className="text-xs font-bold text-orange-500 bg-orange-50 w-fit px-2 py-1 rounded-lg mt-2 border border-orange-100">
                 Menunggu Pencairan (H+3)
              </p>
           </div>
           
           <div className="space-y-3 mt-6">
              {['TikTok Shop', 'Shopee Mall'].map(channel => {
                 const amount = sales.filter(s => s.channel === channel && s.paymentStatus === 'Unsettled').reduce((acc, s) => acc + s.total, 0);
                 const percent = (amount / (unsettledAmount || 1)) * 100;
                 return (
                    <div key={channel}>
                       <div className="flex justify-between text-xs font-bold text-gray-600 mb-1">
                          <span>{channel}</span>
                          <span>Rp {(amount/1000000).toFixed(1)}M</span>
                       </div>
                       <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${channel.includes('TikTok') ? 'bg-gray-900' : 'bg-orange-500'}`} style={{width: `${percent}%`}}></div>
                       </div>
                    </div>
                 )
              })}
           </div>

           <button onClick={() => onNavigate('finance_settlement')} className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold text-xs hover:bg-black transition-colors shadow-lg">
              Rekonsiliasi Sekarang
           </button>
        </BentoCard>

      </div>
    </div>
  );
};