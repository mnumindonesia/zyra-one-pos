
import React, { useState } from 'react';
import { Sparkles, TrendingUp, Calendar, AlertTriangle, ArrowUpRight, Shirt, PieChart, Users, ShoppingBag, Map } from 'lucide-react';
import { MOCK_SEASONAL_FORECASTS } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, Pie } from 'recharts';

// Mock trend data for chart
const TREND_DATA = [
    { month: 'Jan', sales: 120, forecast: 130 },
    { month: 'Feb', sales: 150, forecast: 160 },
    { month: 'Mar (Ramadan)', sales: 450, forecast: 480 }, // Spike
    { month: 'Apr (Lebaran)', sales: 500, forecast: 520 }, // Peak
    { month: 'May', sales: 200, forecast: 180 },
    { month: 'Jun', sales: 180, forecast: 170 },
];

export const AIAnalyticsModule = () => {
    const [activeTab, setActiveTab] = useState<'forecasting' | 'consumer_insights'>('forecasting');
    const [reorderList, setReorderList] = useState([
        { name: 'Scarf Voal - Dusty Pink', reason: 'High demand in store GI', qty: 50 },
        { name: 'Gamis Raya - Navy', reason: 'Low stock for Ramadan', qty: 100 },
        { name: 'Brooch Gold', reason: 'Accessory attach rate high', qty: 200 },
    ]);

    const handleReorder = (idx: number) => {
        const newList = [...reorderList];
        newList.splice(idx, 1);
        setReorderList(newList);
        alert('Stock Transfer Request generated automatically.');
    };

    const handleApproveAll = () => {
        setReorderList([]);
        alert('All recommended stock transfers approved and sent to logistics.');
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
                        <Sparkles size={24} className="text-purple-500" /> AI Business Intelligence
                    </h2>
                    <p className="text-sm text-gray-500">Deep learning predictions and consumer behavior analysis.</p>
                </div>
                <div className="bg-gray-100 p-1 rounded-xl flex gap-1">
                    <button 
                        onClick={() => setActiveTab('forecasting')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'forecasting' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Trend Forecasting
                    </button>
                    <button 
                        onClick={() => setActiveTab('consumer_insights')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'consumer_insights' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Consumer Insights
                    </button>
                </div>
            </div>

            {activeTab === 'forecasting' && (
                <>
                    {/* Forecast Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {MOCK_SEASONAL_FORECASTS.map((forecast, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Calendar size={64} className="text-indigo-500" />
                                </div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Upcoming Event</p>
                                <h3 className="text-xl font-black text-gray-900 mb-4">{forecast.period}</h3>
                                
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">Predicted Revenue</span>
                                        <span className="font-bold text-green-600">Rp {(forecast.predictedRevenue / 1000000000).toFixed(1)} M</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">Top Category</span>
                                        <span className="font-bold text-indigo-600">{forecast.topCategory}</span>
                                    </div>
                                    <div className="pt-3 border-t border-gray-100 mt-2">
                                        <div className="flex items-center gap-2 text-xs font-bold text-orange-600 bg-orange-50 px-3 py-2 rounded-lg">
                                            <AlertTriangle size={14} /> 
                                            Recommendation: Increase Stock by {forecast.recommendedStockIncrease}%
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Trend Chart */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <TrendingUp size={18} className="text-blue-500" /> Sales Forecast vs Actual
                            </h3>
                            <div className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={TREND_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                                                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                                            </linearGradient>
                                            <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                                                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                        <Tooltip 
                                            contentStyle={{backgroundColor: '#FFF', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}}
                                        />
                                        <Area type="monotone" dataKey="sales" stroke="#3B82F6" fillOpacity={1} fill="url(#colorSales)" name="Actual Sales" />
                                        <Area type="monotone" dataKey="forecast" stroke="#8B5CF6" strokeDasharray="5 5" fillOpacity={1} fill="url(#colorForecast)" name="AI Prediction" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Smart Reorder Suggestions */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
                            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <Shirt size={18} className="text-pink-500" /> Smart Reorder
                            </h3>
                            <div className="space-y-4">
                                {reorderList.length > 0 ? reorderList.map((item, i) => (
                                    <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-200">
                                        <div>
                                            <p className="text-sm font-bold text-gray-900">{item.name}</p>
                                            <p className="text-[10px] text-gray-500">{item.reason}</p>
                                        </div>
                                        <button onClick={() => handleReorder(i)} className="flex items-center gap-1 bg-white border border-gray-300 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-gray-100 transition-colors">
                                            <ArrowUpRight size={12} /> +{item.qty}
                                        </button>
                                    </div>
                                )) : (
                                    <div className="text-center py-8 text-gray-400 text-sm">No new recommendations.</div>
                                )}
                            </div>
                            {reorderList.length > 0 && (
                                <button onClick={handleApproveAll} className="w-full mt-6 py-3 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-black transition-colors">
                                    Approve All Reorders
                                </button>
                            )}
                        </div>
                    </div>
                </>
            )}

            {activeTab === 'consumer_insights' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Demographics */}
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <Users size={18} className="text-blue-500" /> Customer Demographics
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="h-48 relative">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={[
                                                    { name: 'Female', value: 85 },
                                                    { name: 'Male', value: 15 },
                                                ]}
                                                innerRadius={40}
                                                outerRadius={60}
                                                paddingAngle={5}
                                                dataKey="value"
                                            >
                                                <Cell fill="#ec4899" />
                                                <Cell fill="#3b82f6" />
                                            </Pie>
                                            <Tooltip />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <div className="text-center text-xs font-bold text-gray-500">Gender</div>
                                    </div>
                                </div>
                                <div className="h-48">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={[
                                            { name: '18-24', val: 20 },
                                            { name: '25-34', val: 45 },
                                            { name: '35-44', val: 25 },
                                            { name: '45+', val: 10 },
                                        ]}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB"/>
                                            <XAxis dataKey="name" tick={{fontSize: 10}} axisLine={false} tickLine={false}/>
                                            <Tooltip />
                                            <Bar dataKey="val" fill="#8b5cf6" radius={[4,4,0,0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                            <div className="mt-4 flex gap-4 text-xs font-bold text-gray-500 justify-center">
                                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-pink-500"></div> Female (85%)</span>
                                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Male (15%)</span>
                            </div>
                        </div>

                        {/* Location Heatmap Placeholder */}
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <Map size={18} className="text-orange-500" /> Geographic Heatmap
                            </h3>
                            <div className="h-48 bg-slate-900 rounded-xl relative overflow-hidden flex items-center justify-center">
                                {/* Abstract Map Representation */}
                                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500 via-slate-900 to-slate-900"></div>
                                <div className="relative z-10 text-center">
                                    <p className="text-white font-bold text-2xl">Jakarta Selatan</p>
                                    <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mt-1">Top Region (45% Sales)</p>
                                </div>
                                {/* Mock Dots */}
                                <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                                <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-orange-500 rounded-full animate-ping delay-75"></div>
                            </div>
                            <div className="mt-4 grid grid-cols-3 gap-2">
                                {['Jakarta', 'Bandung', 'Surabaya'].map(city => (
                                    <div key={city} className="bg-gray-50 p-2 rounded-lg text-center">
                                        <p className="text-[10px] font-bold text-gray-500 uppercase">{city}</p>
                                        <p className="text-sm font-black text-gray-900">{Math.floor(Math.random() * 50) + 10}%</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Purchase Patterns / Market Basket Analysis */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <ShoppingBag size={18} className="text-green-500" /> Market Basket Analysis (Pola Pembelian)
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <p className="text-xs font-bold text-gray-500 uppercase">Frequently Bought Together</p>
                                {[
                                    { items: ['Gamis Raya', 'Scarf Voal'], probability: 85 },
                                    { items: ['Tunic Satin', 'Brooch Gold'], probability: 62 },
                                    { items: ['Scarf Voal', 'Inner Hijab'], probability: 45 },
                                ].map((combo, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="flex -space-x-2">
                                                <div className="w-8 h-8 rounded-lg bg-gray-200 border-2 border-white"></div>
                                                <div className="w-8 h-8 rounded-lg bg-gray-300 border-2 border-white"></div>
                                            </div>
                                            <span className="text-sm font-bold text-gray-700">{combo.items.join(' + ')}</span>
                                        </div>
                                        <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">{combo.probability}% Match</span>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
                                <h4 className="font-bold text-indigo-900 mb-2">AI Insight</h4>
                                <p className="text-sm text-indigo-700 leading-relaxed mb-4">
                                    Pelanggan yang membeli <strong>Gamis Raya</strong> memiliki kecenderungan 85% untuk membeli <strong>Scarf Voal</strong> dalam transaksi yang sama.
                                </p>
                                <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-lg hover:bg-indigo-700">
                                    Create Bundle Promo
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
