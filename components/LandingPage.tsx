
import React from 'react';
import { 
  ArrowRight, CheckCircle, Store, Shield, Zap, 
  BarChart3, Globe, Smartphone, Play, Hexagon,
  Layout, ShoppingCart, TrendingUp
} from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../constants';

interface LandingPageProps {
  onLoginClick: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick }) => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-700 overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                <Hexagon size={24} fill="currentColor" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase">Zyra One</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-500">
            <a href="#features" className="hover:text-indigo-600 transition-colors">Fitur</a>
            <a href="#god-mode" className="hover:text-indigo-600 transition-colors">God Mode</a>
            <a href="#pricing" className="hover:text-indigo-600 transition-colors">Harga</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onLoginClick}
              className="text-sm font-bold text-gray-900 hover:text-indigo-600 px-4 py-2"
            >
              Masuk
            </button>
            <button 
              onClick={onLoginClick}
              className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 active:scale-95 flex items-center gap-2"
            >
              Coba Demo Gratis <ArrowRight size={16}/>
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-50 rounded-full blur-3xl -z-10 opacity-50"></div>
        
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-8 animate-fade-in">
            <Zap size={14} fill="currentColor"/> Sistem Operasi Ritel #1 di Indonesia
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 mb-8 leading-tight">
            Satu Platform. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
              Semua Kendali Bisnis.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Tinggalkan cara lama. Kelola POS, Inventaris, Keuangan, HR, hingga Omnichannel Marketplace dalam satu dashboard futuristik.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button 
              onClick={onLoginClick}
              className="w-full md:w-auto h-14 px-8 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg transition-all shadow-xl shadow-indigo-500/30 flex items-center justify-center gap-3"
            >
              Mulai Sekarang - Gratis
            </button>
            <button className="w-full md:w-auto h-14 px-8 bg-white border border-gray-200 hover:bg-gray-50 text-slate-700 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3">
              <Play size={20} fill="currentColor" className="text-slate-900"/> Tonton Video
            </button>
          </div>

          {/* Hero Image Mockup */}
          <div className="mt-20 relative mx-auto max-w-5xl">
            <div className="bg-slate-900 rounded-t-[32px] p-2 md:p-4 shadow-2xl border border-slate-800">
                <div className="bg-slate-800 rounded-t-[24px] overflow-hidden aspect-[16/9] relative group cursor-pointer" onClick={onLoginClick}>
                    <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1600" alt="Dashboard" className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"/>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex flex-col items-center gap-4 transition-transform group-hover:scale-105">
                            <span className="text-white font-bold text-2xl">Lihat Live Demo</span>
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-indigo-600 shadow-lg">
                                <ArrowRight size={24}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="absolute -inset-4 bg-gradient-to-b from-indigo-500/20 to-purple-500/20 blur-2xl -z-10 rounded-[40px]"></div>
          </div>
        </div>
      </section>

      {/* GOD MODE TEASER */}
      <section id="god-mode" className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-500/20 border border-indigo-500/50 text-indigo-300 text-xs font-bold uppercase tracking-widest mb-6">
                    Eksklusif Untuk Owner
                </div>
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                    God Mode: <br/>Pantau Bisnis Tanpa Batas.
                </h2>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                    Akses "War Room" digital Anda. Lihat penjualan real-time dari seluruh cabang, pantau CCTV, dan deteksi kecurangan kasir secara otomatis dengan AI.
                </p>
                <ul className="space-y-4 mb-10">
                    {[
                        'Real-time Revenue Stream detik-ke-detik',
                        'CCTV Matrix Integration',
                        'AI Fraud Detection & Alerts',
                        'Laporan Laba Rugi Otomatis (P&L)'
                    ].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-300 font-medium">
                            <CheckCircle className="text-indigo-500" size={20}/> {item}
                        </li>
                    ))}
                </ul>
                <button onClick={onLoginClick} className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-[0_0_30px_rgba(79,70,229,0.3)]">
                    Aktifkan God Mode
                </button>
            </div>
            <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-[32px] blur-2xl opacity-30"></div>
                <div className="bg-slate-900 border border-slate-800 rounded-[32px] p-6 relative shadow-2xl">
                    <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
                        <div className="flex items-center gap-3">
                            <Shield className="text-indigo-500" size={24}/>
                            <span className="font-bold text-lg">Executive Command Center</span>
                        </div>
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                            <span className="text-xs font-bold text-red-500 uppercase">Live Data</span>
                        </div>
                    </div>
                    {/* Mock Graph */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-end">
                            <div className="w-16 h-32 bg-slate-800 rounded-t-lg"></div>
                            <div className="w-16 h-48 bg-indigo-900/50 rounded-t-lg"></div>
                            <div className="w-16 h-64 bg-indigo-700 rounded-t-lg"></div>
                            <div className="w-16 h-40 bg-slate-800 rounded-t-lg"></div>
                            <div className="w-16 h-80 bg-indigo-500 rounded-t-lg shadow-[0_0_20px_rgba(99,102,241,0.5)]"></div>
                        </div>
                        <div className="flex justify-between text-xs text-slate-500 font-mono pt-2 border-t border-slate-800">
                            <span>08:00</span>
                            <span>12:00</span>
                            <span>16:00</span>
                            <span>18:00</span>
                            <span>NOW</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
                <h2 className="text-4xl font-black text-slate-900 mb-6">Ekosistem Lengkap.</h2>
                <p className="text-lg text-slate-500">
                    Tidak perlu lagi langganan 5 aplikasi berbeda. Zyra One menyatukan semuanya.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:border-indigo-100 hover:shadow-xl transition-all group">
                    <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                        <ShoppingCart size={28}/>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Cloud POS</h3>
                    <p className="text-slate-500 leading-relaxed">
                        Kasir online & offline. Support split payment, QRIS otomatis, dan manajemen shift kasir yang aman.
                    </p>
                </div>
                <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:border-indigo-100 hover:shadow-xl transition-all group">
                    <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-6 group-hover:scale-110 transition-transform">
                        <Globe size={28}/>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Omnichannel Sync</h3>
                    <p className="text-slate-500 leading-relaxed">
                        Stok terhubung real-time ke Shopee, Tokopedia, dan TikTok Shop. Satu stok untuk semua channel.
                    </p>
                </div>
                <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:border-indigo-100 hover:shadow-xl transition-all group">
                    <div className="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center text-pink-600 mb-6 group-hover:scale-110 transition-transform">
                        <Smartphone size={28}/>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Clienteling App</h3>
                    <p className="text-slate-500 leading-relaxed">
                        Aplikasi khusus SPG untuk personal styling pelanggan VIP dan broadcast promo via WhatsApp.
                    </p>
                </div>
                <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:border-indigo-100 hover:shadow-xl transition-all group">
                    <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:scale-110 transition-transform">
                        <BarChart3 size={28}/>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Accounting Built-in</h3>
                    <p className="text-slate-500 leading-relaxed">
                        Jurnal otomatis, Neraca, dan Laporan Laba Rugi langsung jadi tanpa perlu software akuntansi tambahan.
                    </p>
                </div>
                <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:border-indigo-100 hover:shadow-xl transition-all group">
                    <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform">
                        <TrendingUp size={28}/>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">AI Forecasting</h3>
                    <p className="text-slate-500 leading-relaxed">
                        Prediksi tren penjualan untuk Lebaran/Natal. Tahu kapan harus restock sebelum barang habis.
                    </p>
                </div>
                <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:border-indigo-100 hover:shadow-xl transition-all group">
                    <div className="w-14 h-14 bg-cyan-100 rounded-2xl flex items-center justify-center text-cyan-600 mb-6 group-hover:scale-110 transition-transform">
                        <Store size={28}/>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Multi-Outlet</h3>
                    <p className="text-slate-500 leading-relaxed">
                        Kelola 100+ cabang, transfer stok antar gudang, dan pantau performa tiap toko dari HP.
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
                <h2 className="text-4xl font-black text-slate-900 mb-6">Investasi Cerdas.</h2>
                <p className="text-lg text-slate-500">
                    Pilih paket yang sesuai dengan skala bisnis Anda saat ini. Upgrade kapan saja.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {SUBSCRIPTION_PLANS.map((plan) => (
                    <div key={plan.id} className={`p-8 rounded-3xl border-2 transition-all hover:scale-105 cursor-pointer bg-white flex flex-col ${plan.id === 'Enterprise' ? 'border-indigo-600 shadow-2xl relative' : 'border-gray-100 shadow-sm'}`} onClick={onLoginClick}>
                        {plan.id === 'Enterprise' && (
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                                Paling Laris
                            </div>
                        )}
                        <h3 className="text-2xl font-black text-slate-900 mb-2">{plan.id}</h3>
                        <div className="flex items-baseline gap-1 mb-6">
                            <span className="text-4xl font-black text-slate-900">Rp {plan.price.toLocaleString()}</span>
                            <span className="text-slate-500 font-medium">/bulan</span>
                        </div>
                        <ul className="space-y-4 mb-8 flex-1">
                            {plan.features.map((feat, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                                    <CheckCircle size={18} className="text-green-500 shrink-0"/> {feat}
                                </li>
                            ))}
                        </ul>
                        <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.id === 'Enterprise' ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>
                            Pilih Paket
                        </button>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
                <Hexagon size={24} className="text-slate-900" fill="currentColor"/>
                <span className="text-xl font-black text-slate-900 uppercase">Zyra One</span>
            </div>
            <p className="text-slate-500 text-sm mb-8">
                &copy; 2024 Zyra One Enterprise. Dibuat dengan bangga di Indonesia 🇮🇩
            </p>
            <div className="flex justify-center gap-6 text-sm font-bold text-slate-400">
                <a href="#" className="hover:text-slate-900">Kebijakan Privasi</a>
                <a href="#" className="hover:text-slate-900">Syarat & Ketentuan</a>
                <a href="#" className="hover:text-slate-900">Hubungi Kami</a>
            </div>
        </div>
      </footer>

    </div>
  );
};
