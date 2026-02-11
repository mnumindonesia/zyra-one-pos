
import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Activity, AlertTriangle, Map, Video, Eye, Shield, Target, Zap, AlertCircle, ShoppingBag, Clock, Scissors, Globe, ChevronRight, X, User, MessageCircle, BarChart2, Play, Pause } from 'lucide-react';
import { MOCK_VALUATION, MOCK_STORE_PERFORMANCE, MOCK_FRAUD_ALERTS, MOCK_PRODUCTION_TIMELINE, MOCK_SENTIMENT, MOCK_COMPETITORS, MOCK_SALES, MOCK_PRODUCTS } from '../constants';
import { StatCardProps, SaleRecord, StorePerformance } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

interface GodModeDashboardProps {
    sales?: SaleRecord[];
}

// --- COMPONENTS ---

const DarkStatCard: React.FC<StatCardProps> = ({ title, value, trend, trendUp, icon, alert }) => (
  <div className="bg-slate-900/50 backdrop-blur-md border border-slate-700/50 p-6 rounded-2xl relative overflow-hidden group hover:border-indigo-500/50 transition-all duration-500">
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{title}</p>
        <h3 className="text-3xl font-black text-white tracking-tight font-mono">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${alert ? 'bg-red-500/20 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.3)]' : 'bg-indigo-500/20 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.3)]'}`}>
        {icon}
      </div>
    </div>
    <div className="flex items-center gap-2 relative z-10">
       <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${trendUp ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
           {trend}
       </span>
       <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">vs last month</span>
    </div>
    {/* Decorative Glow */}
    <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all duration-700"></div>
  </div>
);

const LiveTransactionFeed = ({ sales }: { sales: SaleRecord[] }) => {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden h-full flex flex-col">
            <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/80 backdrop-blur">
                <h3 className="font-bold text-white flex items-center gap-2 text-sm uppercase tracking-wider">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    Live Transactions
                </h3>
                <span className="text-[10px] font-mono text-slate-500">REAL-TIME</span>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3 max-h-[300px]">
                {sales.map((sale) => (
                    <div key={sale.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 hover:border-indigo-500/30 transition-all animate-fade-in group">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg text-white shadow-lg shrink-0 ${
                            sale.channel.includes('TikTok') ? 'bg-gradient-to-br from-gray-900 to-black' : 
                            sale.channel.includes('Shopee') ? 'bg-gradient-to-br from-orange-500 to-red-500' :
                            'bg-gradient-to-br from-blue-500 to-indigo-600'
                        }`}>
                            {sale.channel.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-0.5">
                                <p className="text-xs font-bold text-white truncate">{sale.id}</p>
                                <p className="text-[10px] font-mono text-emerald-400 font-bold">+ Rp {(sale.total/1000).toFixed(0)}k</p>
                            </div>
                            <div className="flex justify-between items-center">
                                <p className="text-[10px] text-slate-400 truncate w-32">{sale.products[0]?.name}</p>
                                <p className="text-[10px] text-slate-500">{sale.time}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const SupplyChainRiskWidget = () => {
    const riskyProjects = MOCK_PRODUCTION_TIMELINE.filter(p => p.riskLevel !== 'Low');

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-full flex flex-col">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                <Scissors size={16} className="text-rose-500"/> Supply Chain Critical Path
            </h3>
            
            <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
                {riskyProjects.map(project => (
                    <div key={project.id} className="bg-slate-800/50 p-4 rounded-xl border-l-2 border-rose-500 hover:bg-slate-800 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h4 className="font-bold text-slate-200 text-sm">{project.collectionName}</h4>
                                <p className="text-[10px] text-slate-500 uppercase tracking-wide">Launch: {project.launchDate}</p>
                            </div>
                            <span className="text-[10px] font-bold bg-rose-500/10 text-rose-400 px-2 py-1 rounded border border-rose-500/20">
                                {project.riskLevel} Risk
                            </span>
                        </div>
                        
                        <div className="space-y-2">
                            {project.stages.filter(s => s.status === 'In Progress' || s.status === 'Delayed').map((stage, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                                        <span>Current Stage: <span className="text-white font-bold">{stage.stageName}</span></span>
                                        <span className={stage.status === 'Delayed' ? 'text-rose-400 font-bold' : 'text-indigo-400'}>
                                            {stage.status}
                                        </span>
                                    </div>
                                    <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full rounded-full ${stage.status === 'Delayed' ? 'bg-rose-500' : 'bg-indigo-500'}`} 
                                            style={{width: `${stage.progress}%`}}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

const WarRoomMap = ({ onSelectStore }: { onSelectStore: (store: StorePerformance) => void }) => {
    return (
        <div className="relative w-full h-[450px] bg-slate-900 rounded-2xl border border-slate-700 overflow-hidden flex items-center justify-center group">
            {/* Grid Background */}
            <div className="absolute inset-0 opacity-20" 
                style={{ 
                    backgroundImage: 'linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)', 
                    backgroundSize: '40px 40px' 
                }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950 pointer-events-none"></div>
            
            {/* Abstract Map Container */}
            <div className="relative w-[85%] h-[70%] border border-indigo-500/20 rounded-2xl flex items-center justify-center bg-indigo-500/5 backdrop-blur-sm">
                <p className="text-indigo-500/50 text-[10px] font-bold uppercase tracking-[0.2em] absolute top-4 left-4">Strategic Territory Map • Indonesia Region</p>
                
                {/* Store Nodes */}
                {MOCK_STORE_PERFORMANCE.map((store) => (
                    <button 
                        key={store.id}
                        onClick={() => onSelectStore(store)}
                        className="absolute flex flex-col items-center group/node cursor-pointer z-10 transition-transform hover:scale-110"
                        style={{ left: `${store.coordinates.x}%`, top: `${store.coordinates.y}%` }}
                    >
                        <div className={`relative flex items-center justify-center w-4 h-4 rounded-full shadow-[0_0_20px_currentColor] transition-all duration-300 ${
                            store.status === 'Excellent' ? 'bg-emerald-500 text-emerald-500' :
                            store.status === 'Good' ? 'bg-blue-500 text-blue-500' :
                            store.status === 'Warning' ? 'bg-amber-500 text-amber-500' : 'bg-rose-500 text-rose-500'
                        }`}>
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
                        </div>
                        
                        {/* Label */}
                        <div className="mt-2 bg-slate-900/90 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-700 text-center opacity-0 group-hover/node:opacity-100 transition-all transform translate-y-2 group-hover/node:translate-y-0 shadow-xl pointer-events-none">
                            <p className="font-bold text-white text-xs whitespace-nowrap">{store.name}</p>
                            <p className="text-[10px] text-slate-400 font-mono">{(store.dailyAchievement/store.dailyTarget*100).toFixed(0)}% Achieved</p>
                        </div>
                    </button>
                ))}
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur border border-slate-700 p-3 rounded-xl flex gap-4 shadow-xl">
                <div className="flex items-center gap-2 text-[10px] text-slate-300 font-bold uppercase"><div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]"></div> Excellent</div>
                <div className="flex items-center gap-2 text-[10px] text-slate-300 font-bold uppercase"><div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]"></div> Good</div>
                <div className="flex items-center gap-2 text-[10px] text-slate-300 font-bold uppercase"><div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_10px_#f59e0b]"></div> Warning</div>
                <div className="flex items-center gap-2 text-[10px] text-slate-300 font-bold uppercase"><div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e]"></div> Critical</div>
            </div>
        </div>
    )
}

export const GodModeDashboard: React.FC<GodModeDashboardProps> = ({ sales: initialSales = MOCK_SALES }) => {
    const [cctvOpen, setCctvOpen] = useState(false);
    const [selectedStore, setSelectedStore] = useState<StorePerformance | null>(null);
    const [simulating, setSimulating] = useState(false);
    
    // Merge props sales with simulated sales
    const [activeSales, setActiveSales] = useState<SaleRecord[]>(initialSales);
    
    // Sort transactions
    const sortedSales = [...activeSales].sort((a, b) => b.id.localeCompare(a.id)).slice(0, 50);

    // Calculate Dynamic Financials
    const today = new Date().toLocaleDateString('id-ID');
    const salesToday = activeSales.filter(s => s.date === today || s.date === new Date().toLocaleDateString('id-ID')); // loose match for simulation
    const totalDailyRevenue = salesToday.reduce((acc, s) => acc + s.total, 0);
    const netWorth = MOCK_VALUATION.netWorth + (totalDailyRevenue * 0.3);

    // --- SIMULATION ENGINE ---
    useEffect(() => {
        let interval: any;
        if (simulating) {
            interval = setInterval(() => {
                const randomProduct = MOCK_PRODUCTS[Math.floor(Math.random() * MOCK_PRODUCTS.length)];
                const channels = ['TikTok Shop', 'Shopee Mall', 'Offline Store'];
                const randomChannel = channels[Math.floor(Math.random() * channels.length)];
                
                const newSale: SaleRecord = {
                    id: `SIM-${Date.now().toString().slice(-6)}`,
                    customer: 'Pelanggan Baru',
                    customerType: 'New',
                    salesPerson: 'Auto-Sim',
                    channel: randomChannel as any,
                    date: new Date().toLocaleDateString('id-ID'),
                    time: new Date().toLocaleTimeString('id-ID', {hour: '2-digit', minute: '2-digit', second:'2-digit'}),
                    total: randomProduct.price,
                    profit: randomProduct.price * 0.3,
                    status: 'Selesai',
                    paymentStatus: 'Paid',
                    paymentMethod: 'QRIS',
                    items: 1,
                    warehouse: 'w_gi',
                    products: [{name: randomProduct.name, sku: randomProduct.sku, price: randomProduct.price, qty: 1, variant: 'Std'}]
                };

                setActiveSales(prev => [newSale, ...prev]);
            }, 2500); // New sale every 2.5 seconds
        }
        return () => clearInterval(interval);
    }, [simulating]);

    return (
        <div className="min-h-screen bg-[#0B0F19] text-white p-6 lg:p-8 animate-fade-in pb-20 relative overflow-hidden">
            {/* Background Ambient Glow */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/20 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="relative z-10 max-w-[1920px] mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 border-b border-slate-800 pb-6 gap-4">
                    <div>
                        <h1 className="text-4xl font-black tracking-tight flex items-center gap-4 text-white">
                            <Shield className="text-indigo-500 fill-indigo-500/20 w-10 h-10" /> 
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">GOD MODE</span>
                        </h1>
                        <p className="text-slate-400 text-sm font-medium mt-2 flex items-center gap-2">
                            <Globe size={14}/> Enterprise Command Center • <span className="text-emerald-400 font-mono">{new Date().toLocaleTimeString()}</span>
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={() => setSimulating(!simulating)}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg ${simulating ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                        >
                            {simulating ? <Pause size={14}/> : <Play size={14}/>}
                            {simulating ? 'STOP SIMULATION' : 'DEMO: SIMULATE TRAFFIC'}
                        </button>
                        <div className="flex items-center gap-3 px-5 py-2.5 bg-indigo-500/10 border border-indigo-500/30 rounded-xl text-indigo-300 text-xs font-bold shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                            <Activity size={16} className={simulating ? "animate-spin" : ""}/> LIVE DATA STREAM
                        </div>
                    </div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <DarkStatCard 
                        title="Real-time Net Worth" 
                        value={`Rp ${(netWorth / 1000000000).toFixed(2)} M`} 
                        trend="+5.2%" trendUp={true} icon={<Target size={24}/>} 
                    />
                    <DarkStatCard 
                        title="Cash Position" 
                        value={`Rp ${(MOCK_VALUATION.cashPosition / 1000000000).toFixed(2)} M`} 
                        trend="+12%" trendUp={true} icon={<DollarSign size={24}/>} 
                    />
                    <DarkStatCard 
                        title="Today's Revenue" 
                        value={`Rp ${(totalDailyRevenue / 1000000).toFixed(1)} M`} 
                        trend="Live" trendUp={true} icon={<Zap size={24}/>} 
                    />
                    <DarkStatCard 
                        title="Active Outlets" 
                        value={`${MOCK_STORE_PERFORMANCE.length} / ${MOCK_STORE_PERFORMANCE.length}`} 
                        trend="100% Uptime" trendUp={true} icon={<Map size={24}/>} 
                    />
                </div>

                {/* Main Dashboard Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
                    {/* LEFT: WAR ROOM MAP (8 Cols) */}
                    <div className="lg:col-span-8 flex flex-col gap-6">
                        <div className="flex justify-between items-center">
                            <h3 className="font-bold text-xl text-white flex items-center gap-2">
                                <Map size={20} className="text-slate-400"/> Strategic Territory Map
                            </h3>
                            <div className="flex gap-2">
                                <button onClick={() => setCctvOpen(!cctvOpen)} className="text-xs text-indigo-300 font-bold hover:text-white hover:bg-indigo-600 flex items-center gap-2 border border-indigo-500/30 px-4 py-2 rounded-lg bg-indigo-500/10 transition-all">
                                    <Video size={14}/> {cctvOpen ? 'Hide CCTV Matrix' : 'Open CCTV Matrix'}
                                </button>
                            </div>
                        </div>
                        <div className="flex-1 rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl relative overflow-hidden">
                            <WarRoomMap onSelectStore={setSelectedStore} />
                        </div>
                    </div>

                    {/* RIGHT: LIVE FEED & ALERTS (4 Cols) */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <div className="h-[300px]">
                            <LiveTransactionFeed sales={sortedSales} />
                        </div>
                        <div className="h-[250px]">
                            <SupplyChainRiskWidget />
                        </div>
                    </div>
                </div>

                {/* BOTTOM SECTION: SENTIMENT & COMPETITORS */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    {/* Brand Sentiment Analysis */}
                    <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-lg text-white flex items-center gap-3">
                                <MessageCircle size={20} className="text-pink-500"/> Social Sentiment Analysis
                            </h3>
                            <span className="text-[10px] text-slate-500 font-bold uppercase">AI Powered • Real-time</span>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            {MOCK_SENTIMENT.map((s, i) => (
                                <div key={i} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                                    <div className="flex justify-between items-start mb-2">
                                        <p className="font-bold text-slate-300 text-sm">{s.platform}</p>
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${s.sentiment === 'Positive' ? 'bg-emerald-500/20 text-emerald-400' : s.sentiment === 'Negative' ? 'bg-red-500/20 text-red-400' : 'bg-slate-600 text-slate-300'}`}>
                                            {s.sentiment}
                                        </span>
                                    </div>
                                    <p className="text-2xl font-bold text-white mb-1">{s.mentionCount}</p>
                                    <p className="text-[10px] text-slate-500">Mentions today</p>
                                    <div className="mt-3 pt-3 border-t border-slate-700/50">
                                        <p className="text-[10px] text-slate-400">Keyword: <span className="text-white font-bold">"{s.topKeyword}"</span></p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Competitor Watch */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-lg text-white flex items-center gap-3">
                                <BarChart2 size={20} className="text-orange-500"/> Competitor Watch
                            </h3>
                        </div>
                        <div className="space-y-4">
                            {MOCK_COMPETITORS.map((c, i) => (
                                <div key={i} className="flex justify-between items-center border-b border-slate-800 pb-3 last:border-0 last:pb-0">
                                    <div>
                                        <p className="font-bold text-slate-200 text-sm">{c.name}</p>
                                        <p className="text-[10px] text-slate-500">Checked: {c.lastChecked}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className={`text-[10px] font-bold block ${c.priceComparison === 'Higher' ? 'text-emerald-400' : c.priceComparison === 'Lower' ? 'text-red-400' : 'text-slate-400'}`}>
                                            {c.priceComparison} Price
                                        </span>
                                        {c.promoActivity && <span className="text-[9px] text-orange-400 font-bold bg-orange-900/20 px-1 rounded mt-1 inline-block">PROMO DETECTED</span>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ALERTS */}
                <div className="bg-red-950/10 border border-red-900/30 rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 opacity-20"><Shield size={100} className="text-red-600"/></div>
                    <div className="flex justify-between items-center mb-6 relative z-10">
                        <h3 className="font-bold text-lg text-white flex items-center gap-3">
                            <AlertTriangle size={20} className="text-red-500"/> Security & Fraud Intelligence
                        </h3>
                        <span className="text-[10px] font-bold bg-red-500 text-white px-3 py-1 rounded-full animate-pulse shadow-[0_0_10px_#ef4444]">
                            {MOCK_FRAUD_ALERTS.length} Active Threats
                        </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                        {MOCK_FRAUD_ALERTS.map(alert => (
                            <div key={alert.id} className="bg-slate-900/80 border-l-4 border-red-500 p-4 rounded-r-xl flex flex-col justify-between hover:bg-black/50 transition-colors backdrop-blur-sm">
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-[10px] font-bold text-red-400 bg-red-950/50 px-2 py-0.5 rounded border border-red-900/50 uppercase tracking-wide">{alert.type} FRAUD</span>
                                        <span className="text-slate-500 text-[10px]">{alert.time}</span>
                                    </div>
                                    <p className="font-bold text-sm text-slate-200 leading-snug">{alert.message}</p>
                                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1"><Map size={10}/> {alert.location}</p>
                                </div>
                                <div className="mt-4 flex gap-2">
                                    <button onClick={() => window.alert('Register Locked remotely.')} className="flex-1 bg-red-600/20 text-red-400 border border-red-600/30 py-1.5 rounded-lg text-xs font-bold hover:bg-red-600 hover:text-white transition-all">Lock Register</button>
                                    <button onClick={() => window.alert('Opening Security Camera Feed...')} className="flex-1 bg-slate-700/50 text-slate-300 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-700 transition-all">Review Cam</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Store Detail Modal Overlay */}
            {selectedStore && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4 animate-fade-in" onClick={() => setSelectedStore(null)}>
                    <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
                        <div className="h-32 bg-slate-800 relative">
                            <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-50"/>
                            <div className="absolute bottom-4 left-4">
                                <h3 className="text-2xl font-black text-white shadow-black drop-shadow-md">{selectedStore.name}</h3>
                                <p className="text-xs text-white/80 font-bold uppercase tracking-widest flex items-center gap-1"><Map size={12}/> {selectedStore.city}</p>
                            </div>
                            <button onClick={() => setSelectedStore(null)} className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black"><X size={16}/></button>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                                    <p className="text-[10px] text-slate-400 uppercase font-bold">Daily Sales</p>
                                    <p className="text-lg font-bold text-white">Rp {(selectedStore.dailyAchievement/1000000).toFixed(1)} M</p>
                                </div>
                                <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                                    <p className="text-[10px] text-slate-400 uppercase font-bold">Target</p>
                                    <p className="text-lg font-bold text-indigo-400">{(selectedStore.dailyAchievement/selectedStore.dailyTarget*100).toFixed(0)}%</p>
                                </div>
                            </div>
                            
                            <div>
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Staff On Duty</h4>
                                <div className="flex gap-2">
                                    {[1,2,3].map(i => (
                                        <div key={i} className="flex items-center gap-2 bg-slate-800 px-3 py-2 rounded-lg border border-slate-700">
                                            <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-[10px] font-bold text-white">S{i}</div>
                                            <span className="text-xs text-slate-300 font-bold">Staff {i}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button onClick={() => alert('Opening Detailed Store Report...')} className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-colors shadow-lg shadow-indigo-500/20">
                                View Full Store Report
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* CCTV Matrix Modal */}
            {cctvOpen && (
                <div className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4 animate-fade-in">
                    <div className="bg-slate-900 w-full max-w-7xl h-[90vh] rounded-3xl border border-slate-800 overflow-hidden flex flex-col shadow-2xl relative">
                        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/90 backdrop-blur z-10">
                            <h3 className="text-xl font-bold flex items-center gap-3 text-white">
                                <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_#ef4444]"></span>
                                Live Surveillance Matrix
                            </h3>
                            <button onClick={() => setCctvOpen(false)} className="bg-slate-800 p-2 rounded-lg hover:bg-slate-700 text-white transition-colors"><X size={20}/></button>
                        </div>
                        <div className="flex-1 p-6 overflow-y-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 bg-black">
                            {MOCK_STORE_PERFORMANCE.map((store, i) => (
                                <div key={store.id} className="aspect-video bg-gray-900 rounded-xl relative overflow-hidden border border-slate-800 group cursor-pointer hover:border-indigo-500 transition-colors">
                                    <img src={`https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=800&sig=${i}`} alt="CCTV" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0"/>
                                    <div className="absolute top-3 left-3 bg-red-600/80 backdrop-blur text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-lg flex items-center gap-1">
                                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div> LIVE
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-3 pt-8">
                                        <p className="text-white text-xs font-bold">{store.name}</p>
                                        <p className="text-[10px] text-slate-400 font-mono">CAM-0{i+1} • {store.city}</p>
                                    </div>
                                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-indigo-500/30 rounded-xl transition-all pointer-events-none"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
