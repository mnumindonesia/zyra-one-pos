
import React, { useState, useEffect } from 'react';
import { 
  Users, DollarSign, Activity, CheckCircle, Search, LogOut, Store, 
  Settings, Key, Edit, Megaphone, Tag, CreditCard, Headphones, Server, 
  Send, Crown, Globe, Monitor, Smartphone, Book, Shield, Sparkles, Code, 
  MessageCircle, Share2, Hexagon, Bell, Zap, LayoutGrid, ArrowUpRight, Puzzle
} from 'lucide-react';
import { MOCK_ADDONS, SUBSCRIPTION_PLANS } from '../constants';
import { Tenant, Ad, SubscriptionPlan, AddOn } from '../types';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Bar } from 'recharts';
import { API } from '../services/api';

interface SaaSAdminProps {
  onLogout: () => void;
  ads: Ad[];
  setAds: React.Dispatch<React.SetStateAction<Ad[]>>;
  onImpersonate?: (tenantId: string) => void;
}

const MOCK_REVENUE_DATA = [
    { name: 'Jan', value: 120000000, new: 5 },
    { name: 'Feb', value: 145000000, new: 8 },
    { name: 'Mar', value: 138000000, new: 4 },
    { name: 'Apr', value: 185000000, new: 12 },
    { name: 'May', value: 210000000, new: 15 },
    { name: 'Jun', value: 250000000, new: 20 },
];

export const SaaSAdmin: React.FC<SaaSAdminProps> = ({ onLogout, ads, setAds, onImpersonate }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'tenants' | 'plans' | 'addons' | 'ads' | 'billing' | 'support' | 'system' | 'settings'>('overview');
  const [addonFilter, setAddonFilter] = useState('All');
  
  // Data States
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [plans] = useState<SubscriptionPlan[]>(SUBSCRIPTION_PLANS);
  const [addons] = useState<AddOn[]>(MOCK_ADDONS);
  
  // Global Settings State
  const [globalAppName, setGlobalAppName] = useState('Zyra One SaaS');
  const [providerLogo, setProviderLogo] = useState<string | null>(null);
  
  // Modal & Selection States
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  const [configModalTab, setConfigModalTab] = useState<'modules' | 'addons' | 'actions'>('modules');
  const [broadcastMsg, setBroadcastMsg] = useState('');

  // Load provider settings and tenants
  useEffect(() => {
      const savedName = localStorage.getItem('saas_app_name');
      const savedLogo = localStorage.getItem('saas_provider_logo');
      if(savedName) setGlobalAppName(savedName);
      if(savedLogo) setProviderLogo(savedLogo);

      // API Call to get Tenants
      API.getTenants().then(setTenants);
  }, []);

  const NAV_ITEMS = [
      { id: 'overview', label: 'Command', icon: Activity, color: 'from-violet-500 to-indigo-500' },
      { id: 'tenants', label: 'Tenants', icon: Store, color: 'from-pink-500 to-rose-500' },
      { id: 'plans', label: 'Pricing', icon: Tag, color: 'from-emerald-500 to-teal-500' },
      { id: 'addons', label: 'Marketplace', icon: Puzzle, color: 'from-amber-500 to-orange-500' },
      { id: 'ads', label: 'Ads', icon: Megaphone, color: 'from-red-500 to-orange-600' },
      { id: 'billing', label: 'Billing', icon: CreditCard, color: 'from-cyan-500 to-blue-500' },
      { id: 'support', label: 'Support', icon: Headphones, color: 'from-slate-500 to-gray-600' },
      { id: 'system', label: 'System', icon: Server, color: 'from-indigo-600 to-purple-600' },
      { id: 'settings', label: 'Settings', icon: Settings, color: 'from-gray-700 to-black' },
  ];

  const getAddonIcon = (iconName: string) => {
      switch(iconName) {
          case 'Crown': return <Crown size={20}/>;
          case 'MessageCircle': return <MessageCircle size={20}/>;
          case 'Share2': return <Share2 size={20}/>;
          case 'Globe': return <Globe size={20}/>;
          case 'Monitor': return <Monitor size={20}/>;
          case 'Smartphone': return <Smartphone size={20}/>;
          case 'Users': return <Users size={20}/>;
          case 'Book': return <Book size={20}/>;
          case 'Shield': return <Shield size={20}/>;
          case 'Sparkles': return <Sparkles size={20}/>;
          case 'Code': return <Code size={20}/>;
          default: return <Puzzle size={20}/>;
      }
  };

  const renderOverview = () => (
      <div className="space-y-8 animate-fade-in">
          {/* Hero Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="col-span-1 lg:col-span-2 bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-800 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-200 group">
                  <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 transition-transform duration-700"><DollarSign size={140}/></div>
                  <div className="relative z-10">
                      <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><Zap size={14}/> Monthly Recurring Revenue</p>
                      <h3 className="text-5xl font-black mb-4 tracking-tight">Rp 250.0M</h3>
                      <div className="flex items-center gap-3">
                          <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1"><ArrowUpRight size={14}/> +18%</span>
                          <span className="text-indigo-200 text-sm font-medium">vs last month</span>
                      </div>
                  </div>
              </div>
              
              <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col justify-between group hover:border-pink-200 transition-all">
                  <div className="flex justify-between items-start">
                      <div className="p-3 bg-pink-50 text-pink-600 rounded-2xl group-hover:scale-110 transition-transform"><Store size={24}/></div>
                      <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded-full">Active</span>
                  </div>
                  <div>
                      <h3 className="text-3xl font-black text-gray-900">{tenants.length}</h3>
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mt-1">Total Merchants</p>
                  </div>
              </div>

              <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col justify-between group hover:border-cyan-200 transition-all">
                  <div className="flex justify-between items-start">
                      <div className="p-3 bg-cyan-50 text-cyan-600 rounded-2xl group-hover:scale-110 transition-transform"><Users size={24}/></div>
                      <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2 py-1 rounded-full">+45 New</span>
                  </div>
                  <div>
                      <h3 className="text-3xl font-black text-gray-900">1,240</h3>
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mt-1">Total Users</p>
                  </div>
              </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                  <div className="flex justify-between items-center mb-8">
                      <h3 className="font-bold text-gray-900 text-xl">Growth Analytics</h3>
                      <select className="bg-gray-50 border-none rounded-xl px-4 py-2 text-xs font-bold text-gray-600 outline-none"><option>Last 6 Months</option></select>
                  </div>
                  <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={MOCK_REVENUE_DATA}>
                              <defs>
                                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                  </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6"/>
                              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12, fontWeight: 700}} dy={10}/>
                              <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12, fontWeight: 700}} tickFormatter={(val) => `${val/1000000}M`}/>
                              <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)', fontWeight: 'bold'}}/>
                              <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)"/>
                          </AreaChart>
                      </ResponsiveContainer>
                  </div>
              </div>

              <div className="bg-gray-900 p-8 rounded-[2rem] shadow-xl flex flex-col relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
                  <h3 className="font-bold text-white text-xl mb-2 flex items-center gap-2 relative z-10">
                      <Megaphone size={20} className="text-yellow-400"/> Global Broadcast
                  </h3>
                  <p className="text-xs text-gray-400 mb-6 relative z-10">Announce maintenance or new features to all tenants.</p>
                  
                  <textarea 
                    className="flex-1 bg-gray-800/50 border border-gray-700 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-indigo-500 mb-4 resize-none relative z-10 placeholder-gray-600"
                    placeholder="Type your message..."
                    value={broadcastMsg}
                    onChange={(e) => setBroadcastMsg(e.target.value)}
                  ></textarea>
                  
                  <button onClick={() => {alert(`Broadcast Sent: ${broadcastMsg}`); setBroadcastMsg('')}} className="bg-indigo-500 text-white py-4 rounded-xl font-bold text-sm hover:bg-indigo-600 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/30 transition-all active:scale-95 relative z-10">
                      <Send size={16}/> Send Broadcast
                  </button>
              </div>
          </div>
      </div>
  );

  // Helper to render simple placeholder for other tabs
  const renderPlaceholder = (title: string) => (
      <div className="bg-white rounded-[2rem] p-12 text-center border border-gray-100 shadow-sm animate-fade-in">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <LayoutGrid size={32} className="text-gray-300"/>
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">{title}</h2>
          <p className="text-gray-500 font-medium">This module is under construction in the new Gen Z layout.</p>
      </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-gray-900 selection:bg-indigo-500 selection:text-white">
      {/* PREMIUM DOUBLE HEADER */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/60 shadow-sm transition-all duration-300">
        
        {/* Row 1: Brand & Search */}
        <div className="max-w-[1920px] mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-4">
                {/* Logo Container - Refined */}
                <div className="h-10 w-10 md:h-12 md:w-12 bg-gradient-to-tr from-gray-900 to-gray-800 rounded-xl flex items-center justify-center text-white shadow-lg overflow-hidden border border-gray-200">
                    {providerLogo ? (
                        <img src={providerLogo} className="w-full h-full object-contain p-1" alt="Provider Logo" />
                    ) : (
                        <Hexagon size={24} fill="currentColor" />
                    )}
                </div>
                
                {/* Text Branding - Clean & Separated */}
                <div className="flex flex-col">
                    <h1 className="font-black text-lg md:text-xl tracking-tight text-gray-900 uppercase leading-none">
                        {globalAppName}
                    </h1>
                    <span className="text-[9px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500 uppercase tracking-[0.2em] mt-1">
                        Master Control
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="hidden md:flex relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={18}/>
                    <input 
                        type="text" 
                        placeholder="Search anything..." 
                        className="pl-12 pr-4 py-3 bg-gray-100/50 border-none rounded-2xl text-sm font-bold w-72 focus:bg-white focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-white rounded-md text-[10px] font-bold text-gray-400 shadow-sm border border-gray-100">⌘K</div>
                </div>
                
                <div className="h-8 w-px bg-gray-200"></div>
                
                <div className="flex items-center gap-3">
                    <button className="p-2.5 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors relative">
                        <Bell size={20}/>
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                    <button onClick={onLogout} className="flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full hover:bg-gray-100 transition-colors border border-transparent hover:border-gray-200">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 p-[2px]">
                            <img src="https://ui-avatars.com/api/?name=Admin&background=fff" className="rounded-full w-full h-full"/>
                        </div>
                        <div className="text-left hidden lg:block">
                            <p className="text-xs font-black text-gray-900">Super Admin</p>
                            <p className="text-[9px] font-bold text-gray-400 uppercase">System Owner</p>
                        </div>
                    </button>
                </div>
            </div>
        </div>

        {/* Row 2: Navigation Pills */}
        <div className="max-w-[1920px] mx-auto px-6 pb-4">
            <nav className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                {NAV_ITEMS.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id as any)}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 border ${
                                isActive 
                                ? `bg-gradient-to-r ${item.color} text-white shadow-lg border-transparent transform scale-105` 
                                : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                            }`}
                        >
                            <item.icon size={16} className={isActive ? 'opacity-100' : 'opacity-70'}/>
                            {item.label}
                        </button>
                    )
                })}
            </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1920px] mx-auto p-6 lg:p-8">
          {activeTab === 'overview' && renderOverview()}
          {activeTab !== 'overview' && renderPlaceholder(NAV_ITEMS.find(i => i.id === activeTab)?.label || 'Module')}
      </main>
    </div>
  );
};
