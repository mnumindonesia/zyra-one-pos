
import React, { useState, useEffect } from 'react';
import { Video, Radio, StopCircle, ShoppingBag, User, BarChart2, MessageCircle, AlertCircle } from 'lucide-react';
import { MOCK_LIVE_SESSIONS, MOCK_SALES_PEOPLE, MOCK_WAREHOUSES, MOCK_PRODUCTS } from '../constants';
import { LiveSession } from '../types';

export const LiveCommerce = () => {
    const [activeSession, setActiveSession] = useState<LiveSession | null>(MOCK_LIVE_SESSIONS.find(s => s.status === 'Live') || null);
    const [selectedHost, setSelectedHost] = useState(MOCK_SALES_PEOPLE[0].name);
    const [selectedPlatform, setSelectedPlatform] = useState<'TikTok Shop' | 'Shopee Live'>('TikTok Shop');
    const [selectedWarehouse, setSelectedWarehouse] = useState(MOCK_WAREHOUSES[0].id);
    
    // Live Feed Simulation
    const [incomingOrders, setIncomingOrders] = useState<{id: string, product: string, time: string, host: string, platform: string}[]>([]);

    useEffect(() => {
        if (activeSession) {
            const interval = setInterval(() => {
                // Simulate random order coming in
                if (Math.random() > 0.7) {
                    const randomProduct = MOCK_PRODUCTS[Math.floor(Math.random() * MOCK_PRODUCTS.length)];
                    const newOrder = {
                        id: `LIVE-${Math.floor(Math.random() * 1000)}`,
                        product: randomProduct.name,
                        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                        host: activeSession.hostName,
                        platform: activeSession.platform
                    };
                    setIncomingOrders(prev => [newOrder, ...prev].slice(0, 10));
                }
            }, 3000);
            return () => clearInterval(interval);
        }
    }, [activeSession]);

    const startLive = () => {
        const newSession: LiveSession = {
            id: `LIVE-${Date.now()}`,
            platform: selectedPlatform,
            hostName: selectedHost,
            warehouseId: selectedWarehouse,
            startTime: new Date().toLocaleTimeString(),
            status: 'Live',
            revenue: 0,
            ordersCount: 0
        };
        setActiveSession(newSession);
        setIncomingOrders([]);
    };

    const endLive = () => {
        if (confirm('End current live session? Reports will be generated.')) {
            setActiveSession(null);
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-3">
                        <Radio size={24} className={activeSession ? "text-red-500 animate-pulse" : "text-gray-400"} />
                        Live Commerce Console
                    </h2>
                    <p className="text-sm text-gray-500">Manage real-time sales attribution for live streams.</p>
                </div>
                {activeSession ? (
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">On Air</p>
                            <p className="font-mono text-xl font-bold text-gray-900">{activeSession.startTime}</p>
                        </div>
                        <button onClick={endLive} className="bg-red-50 text-red-600 px-6 py-3 rounded-xl font-bold hover:bg-red-100 flex items-center gap-2 border border-red-100">
                            <StopCircle size={18}/> End Session
                        </button>
                    </div>
                ) : (
                    <div className="flex items-center gap-4">
                        <select 
                            value={selectedWarehouse}
                            onChange={(e) => setSelectedWarehouse(e.target.value)}
                            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold"
                        >
                            {MOCK_WAREHOUSES.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                        </select>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Control Panel / Setup */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    {!activeSession ? (
                        <div className="space-y-6">
                            <h3 className="font-bold text-lg text-gray-900">Setup Session</h3>
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Platform</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['TikTok Shop', 'Shopee Live'].map(p => (
                                        <button 
                                            key={p} 
                                            onClick={() => setSelectedPlatform(p as any)}
                                            className={`p-4 rounded-xl border font-bold text-sm flex flex-col items-center gap-2 transition-all ${selectedPlatform === p ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-gray-200 hover:bg-gray-50'}`}
                                        >
                                            <Video size={20}/> {p}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Host / Sales Person</label>
                                <select 
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-gray-900 outline-none focus:border-indigo-500"
                                    value={selectedHost}
                                    onChange={(e) => setSelectedHost(e.target.value)}
                                >
                                    {MOCK_SALES_PEOPLE.map(sp => <option key={sp.id} value={sp.name}>{sp.name}</option>)}
                                </select>
                                <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1">
                                    <AlertCircle size={10}/>
                                    Sales during this session will be attributed to this host.
                                </p>
                            </div>
                            <button 
                                onClick={startLive}
                                className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95"
                            >
                                Start Live Streaming
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-6 h-full flex flex-col justify-between">
                            <div className="text-center p-6 bg-gray-900 rounded-2xl text-white">
                                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse shadow-[0_0_20px_rgba(220,38,38,0.5)]">
                                    <Video size={32} />
                                </div>
                                <h3 className="text-xl font-bold">{activeSession.platform}</h3>
                                <p className="text-indigo-200 font-medium mt-1">Host: {activeSession.hostName}</p>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-center">
                                    <p className="text-xs text-gray-500 uppercase font-bold">Revenue</p>
                                    <p className="text-xl font-black text-gray-900">Rp {(incomingOrders.length * 150000).toLocaleString()}</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-center">
                                    <p className="text-xs text-gray-500 uppercase font-bold">Orders</p>
                                    <p className="text-xl font-black text-gray-900">{incomingOrders.length}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Live Order Feed */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                        <h3 className="font-bold text-gray-900 flex items-center gap-2">
                            <ShoppingBag size={18} className="text-indigo-500"/> Incoming Orders
                        </h3>
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Real-time Sync</span>
                    </div>
                    <div className="flex-1 p-6 overflow-y-auto space-y-3 bg-white min-h-[400px]">
                        {incomingOrders.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-50">
                                <MessageCircle size={48} className="mb-2"/>
                                <p className="text-sm font-bold">Waiting for orders...</p>
                            </div>
                        ) : (
                            incomingOrders.map((order, idx) => (
                                <div key={idx} className="flex justify-between items-center p-4 bg-white border border-gray-100 rounded-xl shadow-sm animate-fade-in hover:border-indigo-100 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                                            {order.platform === 'Shopee Live' ? 'S' : 'T'}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 text-sm">{order.product}</p>
                                            <p className="text-xs text-gray-500 font-mono">{order.id} • {order.time}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] font-bold bg-green-50 text-green-700 px-2 py-1 rounded border border-green-100">
                                            Attributed to: {order.host}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
