
import React, { useState, useEffect, useMemo } from 'react';
import { Store, User, Lock, Mail, ArrowRight, Hexagon, Sparkles, Command, Shield, Wallet, Scissors, ShoppingBag, Map, Package, Briefcase, Megaphone, Users, ChevronDown, CheckCircle, BarChart, Globe, Zap, ArrowLeft } from 'lucide-react';
import { MOCK_USERS } from '../constants';
import { Tenant, User as UserType } from '../types';
import { API } from '../services/api';

interface LoginProps {
  onLogin: (role: 'saas_owner' | 'tenant_admin' | 'staff', tenantData?: Tenant, userData?: UserType) => void;
  onBack?: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [appName, setAppName] = useState('Zyra One');
  const [providerLogo, setProviderLogo] = useState<string | null>(null);
  const [selectedDemoUser, setSelectedDemoUser] = useState<string>('');

  useEffect(() => {
      const savedName = localStorage.getItem('saas_app_name');
      const savedLogo = localStorage.getItem('saas_provider_logo');
      if (savedName) setAppName(savedName);
      if (savedLogo) setProviderLogo(savedLogo);
  }, []);

  // --- GROUP USERS FOR DROPDOWN ---
  const { headOfficeUsers, storeUsers } = useMemo(() => {
      const hoRoles = ['Owner', 'General Manager', 'Finance Manager', 'HRD', 'Merchandiser', 'Digital Marketing', 'Area Manager', 'Visual Merchandiser', 'Head of Warehouse'];
      
      return {
          headOfficeUsers: MOCK_USERS.filter(u => hoRoles.includes(u.role)),
          storeUsers: MOCK_USERS.filter(u => !hoRoles.includes(u.role))
      };
  }, []);
  
  const handleLogin = async (e?: React.FormEvent) => {
    if(e) e.preventDefault();
    setIsLoading(true);
    
    try {
        const result = await API.login(email, password);
        onLogin(result.role, result.tenant, result.user);
    } catch (error: any) {
        alert(error.message || 'Login failed');
    } finally {
        setIsLoading(false);
    }
  };

  const handleDemoSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const userEmail = e.target.value;
      setSelectedDemoUser(userEmail);
      if(userEmail) {
          setEmail(userEmail);
          setPassword('admin'); // Default mock password
      }
  };

  const triggerQuickLogin = () => {
      if(!selectedDemoUser) return;
      const btn = document.getElementById('login-btn');
      if(btn) btn.click();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex relative overflow-hidden font-sans selection:bg-indigo-100 selection:text-indigo-700">
      
      {/* --- BACKGROUND DECORATIONS --- */}
      {/* Orange/Yellow Orb (Top Left) */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-orange-400/20 rounded-full blur-[100px] animate-pulse"></div>
      {/* Cyan/Blue Orb (Bottom Right) */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-cyan-500/10 rounded-full blur-[100px]"></div>
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '32px 32px'}}></div>

      {onBack && (
          <button 
            onClick={onBack}
            className="absolute top-6 left-6 z-50 flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 bg-white/50 px-4 py-2 rounded-full border border-white/50 backdrop-blur-sm transition-all hover:bg-white"
          >
              <ArrowLeft size={16}/> Kembali ke Beranda
          </button>
      )}

      <div className="w-full max-w-7xl mx-auto flex z-10 p-4 md:p-8 lg:p-12 items-center justify-center min-h-screen">
        
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-16 items-center">
            
            {/* --- LEFT SIDE: BRANDING & MARKETING --- */}
            <div className="hidden lg:flex flex-col justify-between h-full lg:col-span-7 animate-fade-in relative">
                <div>
                    {/* Logo & Brand Name */}
                    <div className="flex items-center gap-5 mb-10">
                        {providerLogo ? (
                            <img src={providerLogo} alt={appName} className="h-20 w-auto object-contain drop-shadow-lg" />
                        ) : (
                            /* CUSTOM LOGO RECREATION (SVG) - Default Fallback */
                            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-2xl shadow-indigo-500/20 border border-white/50 backdrop-blur-md relative overflow-hidden group">
                                 <svg viewBox="0 0 200 200" className="w-full h-full p-2 drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <defs>
                                        <linearGradient id="logoGrad" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                                            <stop offset="0%" stopColor="#F97316"/> {/* Orange */}
                                            <stop offset="50%" stopColor="#3B82F6"/> {/* Blue */}
                                            <stop offset="100%" stopColor="#06B6D4"/> {/* Cyan */}
                                        </linearGradient>
                                    </defs>
                                    {/* Shield Border */}
                                    <path d="M100 185C100 185 170 155 170 50L100 15L30 50C30 155 100 185 100 185Z" stroke="url(#logoGrad)" strokeWidth="12" fill="white" strokeLinejoin="round"/>
                                    
                                    {/* Circuit Elements (Left Top) */}
                                    <circle cx="60" cy="60" r="6" fill="#F97316" />
                                    <path d="M60 60 L80 60 L80 80" stroke="#F97316" strokeWidth="6" strokeLinecap="round"/>
                                    
                                    {/* Circuit Elements (Right Top) */}
                                    <circle cx="140" cy="60" r="6" fill="#06B6D4" />
                                    <path d="M140 60 L120 60 L120 40" stroke="#06B6D4" strokeWidth="6" strokeLinecap="round"/>

                                    {/* The Letter Z */}
                                    <path d="M70 80 H130 L70 140 H130" stroke="url(#logoGrad)" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
                                 </svg>
                            </div>
                        )}
                        <div>
                            <span className="text-4xl font-black tracking-tighter text-slate-900 block leading-none uppercase">{appName}</span>
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.4em] ml-1">Enterprise OS</span>
                        </div>
                    </div>
                    
                    {/* Hero Text */}
                    <h1 className="text-5xl xl:text-6xl font-black leading-[1.1] tracking-tight mb-8 text-slate-900">
                        Sistem Operasi <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-indigo-500 to-cyan-500">Perdagangan Terpadu.</span>
                    </h1>
                    <p className="text-lg text-slate-600 max-w-lg leading-relaxed mb-10 border-l-4 border-orange-500 pl-6">
                        Kelola seluruh ekosistem bisnis Anda—mulai dari Point of Sale, Inventaris, hingga Omnichannel Marketplace dalam satu dashboard futuristik.
                    </p>

                    {/* Feature Cards Grid */}
                    <div className="grid grid-cols-2 gap-4 max-w-lg">
                        <div className="bg-white/60 backdrop-blur-md p-5 rounded-2xl border border-white/50 shadow-sm hover:shadow-md transition-all group cursor-default">
                            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-3 group-hover:scale-110 transition-transform">
                                <Globe size={20}/>
                            </div>
                            <div className="text-sm font-bold text-slate-900">Omnichannel Sync</div>
                            <div className="text-xs text-slate-500 mt-1">Shopee, TikTok & Tokopedia</div>
                        </div>
                        <div className="bg-white/60 backdrop-blur-md p-5 rounded-2xl border border-white/50 shadow-sm hover:shadow-md transition-all group cursor-default">
                            <div className="w-10 h-10 bg-cyan-50 rounded-xl flex items-center justify-center text-cyan-600 mb-3 group-hover:scale-110 transition-transform">
                                <Zap size={20}/>
                            </div>
                            <div className="text-sm font-bold text-slate-900">Real-time Analytics</div>
                            <div className="text-xs text-slate-500 mt-1">Data penjualan detik-ke-detik</div>
                        </div>
                        <div className="bg-white/60 backdrop-blur-md p-5 rounded-2xl border border-white/50 shadow-sm hover:shadow-md transition-all group cursor-default">
                            <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-3 group-hover:scale-110 transition-transform">
                                <Shield size={20}/>
                            </div>
                            <div className="text-sm font-bold text-slate-900">Fraud Protection</div>
                            <div className="text-xs text-slate-500 mt-1">AI deteksi kecurangan kasir</div>
                        </div>
                        <div className="bg-white/60 backdrop-blur-md p-5 rounded-2xl border border-white/50 shadow-sm hover:shadow-md transition-all group cursor-default">
                            <div className="w-10 h-10 bg-pink-50 rounded-xl flex items-center justify-center text-pink-600 mb-3 group-hover:scale-110 transition-transform">
                                <Users size={20}/>
                            </div>
                            <div className="text-sm font-bold text-slate-900">Smart CRM</div>
                            <div className="text-xs text-slate-500 mt-1">Loyalty & Clienteling App</div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 flex items-center gap-3 text-sm text-slate-500 font-medium">
                    <div className="flex -space-x-2">
                        {[1,2,3,4].map(i => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                                <img src={`https://ui-avatars.com/api/?name=User+${i}&background=random`} alt="" />
                            </div>
                        ))}
                    </div>
                    <span>Bergabung dengan 1,400+ pengguna Enterprise.</span>
                </div>
            </div>

            {/* --- RIGHT SIDE: LOGIN FORM --- */}
            <div className="w-full lg:col-span-5 relative group">
                {/* Card Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-orange-500/20 rounded-[40px] blur-xl group-hover:blur-2xl transition-all duration-700 opacity-70"></div>
                
                <div className="relative bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-[32px] border border-white shadow-2xl shadow-slate-200/50">
                    <div className="mb-10">
                        <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">Selamat Datang.</h2>
                        <p className="text-slate-500 font-medium">Masuk ke akun {appName} Anda.</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400 ml-1">ID Bisnis / Email</label>
                            <div className="relative group/input">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within/input:text-indigo-600 transition-colors">
                                    <Mail size={20} />
                                </div>
                                <input 
                                    type="email" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold"
                                    placeholder="nama@perusahaan.co.id"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between ml-1">
                                <label className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">Kata Sandi</label>
                                <button type="button" className="text-[11px] font-bold text-indigo-600 hover:text-indigo-700 hover:underline">Lupa Password?</button>
                            </div>
                            <div className="relative group/input">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within/input:text-indigo-600 transition-colors">
                                    <Lock size={20} />
                                </div>
                                <input 
                                    type="password" 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-bold"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button 
                            id="login-btn"
                            type="submit" 
                            disabled={isLoading}
                            className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3 mt-4 group/btn shadow-xl shadow-slate-900/20 active:scale-[0.98]"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <span>Akses Dashboard</span>
                                    <div className="bg-white/20 p-1 rounded-full group-hover/btn:translate-x-1 transition-transform">
                                        <ArrowRight size={16} />
                                    </div>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-slate-100">
                        <div className="bg-indigo-50/50 rounded-xl p-4 border border-indigo-100">
                            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Sparkles size={12}/> Akses Cepat (Semua User Demo)
                            </p>
                            
                            <div className="space-y-3">
                                <div className="relative">
                                    <select 
                                        className="w-full pl-3 pr-10 py-3 bg-white border border-indigo-200 rounded-lg text-xs font-bold text-slate-700 appearance-none cursor-pointer hover:border-indigo-400 transition-colors outline-none custom-scrollbar"
                                        onChange={handleDemoSelect}
                                        value={selectedDemoUser}
                                    >
                                        <option value="">Pilih Role Simulasi...</option>
                                        
                                        <optgroup label="HEAD OFFICE & EXECUTIVE">
                                            {headOfficeUsers.map(u => (
                                                <option key={u.id} value={u.email}>
                                                    {u.role} ({u.name})
                                                </option>
                                            ))}
                                        </optgroup>

                                        <optgroup label="STORE OPERATIONS">
                                            {storeUsers.map(u => (
                                                <option key={u.id} value={u.email}>
                                                    {u.role} ({u.name}) - {u.assignedWarehouseId?.replace('w_', '').toUpperCase()}
                                                </option>
                                            ))}
                                        </optgroup>
                                    </select>
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-indigo-500">
                                        <ChevronDown size={14}/>
                                    </div>
                                </div>

                                {selectedDemoUser && (
                                    <button 
                                        onClick={triggerQuickLogin}
                                        className="w-full py-2.5 bg-indigo-600 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all animate-fade-in shadow-lg shadow-indigo-200"
                                    >
                                        Login Otomatis
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Footer on Card */}
                <div className="text-center mt-6">
                    <p className="text-[10px] text-slate-400 font-medium">
                        &copy; 2024 {appName}. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
