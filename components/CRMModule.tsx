
import React, { useState } from 'react';
import { Users, Crown, Gift, Mail, MessageCircle, Star, Search, ShoppingBag, ArrowRight, X, Phone, MapPin, ExternalLink, Send } from 'lucide-react';
import { Customer, SaleRecord } from '../types';

interface CRMModuleProps {
    customers?: Customer[];
    salesHistory?: SaleRecord[];
}

export const CRMModule: React.FC<CRMModuleProps> = ({ customers = [], salesHistory = [] }) => {
    const [selectedTier, setSelectedTier] = useState('All');
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [showPromoModal, setShowPromoModal] = useState(false);

    const filteredCustomers = customers.filter(c => selectedTier === 'All' || c.tier === selectedTier);

    // Get Purchase History for selected customer
    const customerHistory = selectedCustomer ? salesHistory.filter(s => s.customer === selectedCustomer.name) : [];

    const handleWhatsApp = (phone: string) => {
        window.open(`https://wa.me/${phone.replace(/^0/, '62')}`, '_blank');
    };

    const handleEmail = (email: string) => {
        window.open(`mailto:${email}`, '_blank');
    };

    return (
        <div className="space-y-8 animate-fade-in relative">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Loyalty & CRM</h2>
                    <p className="text-sm text-gray-500">Manage VIPs, Mandjha Members, and Broadcasts.</p>
                </div>
                <button 
                    onClick={() => setShowPromoModal(true)}
                    className="flex items-center gap-2 bg-pink-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg hover:bg-pink-700 transition-colors"
                >
                    <Gift size={16} /> Send Promo Blast
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Stats */}
                <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg lg:col-span-1">
                    <Crown size={32} className="mb-4 text-yellow-400" />
                    <p className="text-sm font-medium text-indigo-100">Total Platinum Members</p>
                    <h3 className="text-4xl font-black mt-1">{customers.filter(c => c.tier === 'Platinum').length}</h3>
                    <div className="mt-6 pt-6 border-t border-white/10">
                        <p className="text-xs text-indigo-200 mb-2">Spending Power</p>
                        <p className="text-xl font-bold">Rp {(customers.reduce((acc, c) => acc + (c.totalSpent || 0), 0)/1000000).toFixed(1)} M</p>
                    </div>
                </div>

                {/* List */}
                <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                        <div className="flex gap-2">
                            {['All', 'Platinum', 'Gold', 'Silver'].map(tier => (
                                <button 
                                    key={tier}
                                    onClick={() => setSelectedTier(tier)}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${selectedTier === tier ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
                                >
                                    {tier}
                                </button>
                            ))}
                        </div>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                            <input type="text" placeholder="Search Member..." className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold focus:outline-none focus:border-indigo-500" />
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] tracking-widest">
                                <tr>
                                    <th className="px-6 py-4">Customer</th>
                                    <th className="px-6 py-4">Tier</th>
                                    <th className="px-6 py-4">Points</th>
                                    <th className="px-6 py-4">Total Spent</th>
                                    <th className="px-6 py-4">Last Visit</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredCustomers.map(c => (
                                    <tr key={c.id} className="hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => setSelectedCustomer(c)}>
                                        <td className="px-6 py-4">
                                            <p className="font-bold text-gray-900">{c.name}</p>
                                            <p className="text-xs text-gray-500">{c.phone}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase border ${
                                                c.tier === 'Platinum' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' :
                                                c.tier === 'Gold' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                                                'bg-gray-100 text-gray-600 border-gray-200'
                                            }`}>
                                                {c.tier || 'Silver'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-mono font-bold text-gray-700">{c.points?.toLocaleString()} pts</td>
                                        <td className="px-6 py-4 font-bold text-gray-900">Rp {c.totalSpent?.toLocaleString()}</td>
                                        <td className="px-6 py-4 text-gray-500 text-xs">{c.lastPurchaseDate}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button onClick={(e) => { e.stopPropagation(); handleWhatsApp(c.phone); }} className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100" title="WhatsApp"><MessageCircle size={14}/></button>
                                                <button onClick={(e) => { e.stopPropagation(); handleEmail(c.email); }} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100" title="Email"><Mail size={14}/></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* PROMO BLAST MODAL */}
            {showPromoModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2"><Gift className="text-pink-500"/> Broadcast Promo</h3>
                            <button onClick={() => setShowPromoModal(false)}><X size={20} className="text-gray-400 hover:text-gray-600"/></button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Target Audience</label>
                                <select className="w-full p-2 border border-gray-200 rounded-lg text-sm font-bold bg-gray-50">
                                    <option>All Platinum Members ({customers.filter(c => c.tier === 'Platinum').length})</option>
                                    <option>Customers w/ Birthday this month (12)</option>
                                    <option>Inactive > 3 Months (45)</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Message</label>
                                <textarea className="w-full p-3 border border-gray-200 rounded-lg text-sm bg-gray-50 h-32" defaultValue="Halo [Name], Dapatkan diskon spesial 20% untuk koleksi terbaru Mandjha! Tunjukkan pesan ini di kasir. Valid s/d 30 Mar."></textarea>
                            </div>
                            <button onClick={() => { alert('Blast Sent to contacts!'); setShowPromoModal(false); }} className="w-full bg-pink-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-pink-700">
                                <Send size={16}/> Send Broadcast
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* CUSTOMER 360 MODAL */}
            {selectedCustomer && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
                        <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-8 text-white flex justify-between items-start shrink-0">
                            <div className="flex gap-6 items-center">
                                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center text-3xl font-bold border-4 border-white/20">
                                    {selectedCustomer.name.charAt(0)}
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold">{selectedCustomer.name}</h2>
                                    <div className="flex items-center gap-3 mt-1 text-gray-300 text-sm">
                                        <span className="flex items-center gap-1"><Phone size={14}/> {selectedCustomer.phone}</span>
                                        <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                                        <span className="flex items-center gap-1"><MapPin size={14}/> {selectedCustomer.city}</span>
                                    </div>
                                    <div className="flex gap-2 mt-4">
                                        <button onClick={() => handleWhatsApp(selectedCustomer.phone)} className="px-4 py-1.5 bg-green-500 hover:bg-green-600 text-white rounded-full text-xs font-bold flex items-center gap-2 transition-colors">
                                            <MessageCircle size={14}/> WhatsApp
                                        </button>
                                        <div className="px-3 py-1.5 bg-white/10 rounded-full text-xs font-bold border border-white/20">
                                            Tier: {selectedCustomer.tier}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => setSelectedCustomer(null)} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><X size={20}/></button>
                        </div>

                        <div className="flex flex-1 overflow-hidden">
                            {/* Left: Preferences & Stats */}
                            <div className="w-1/3 bg-gray-50 p-6 border-r border-gray-200 overflow-y-auto">
                                <div className="space-y-6">
                                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                        <h4 className="font-bold text-gray-900 text-sm mb-3">Shopping Preferences</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedCustomer.preferences?.map(pref => (
                                                <span key={pref} className="px-2 py-1 bg-pink-50 text-pink-700 rounded-lg text-[10px] font-bold border border-pink-100">{pref}</span>
                                            ))}
                                            {selectedCustomer.sizeProfile && (
                                                <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-lg text-[10px] font-bold border border-blue-100">Size: {selectedCustomer.sizeProfile}</span>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-gray-900 text-sm mb-3">Lifetime Value</h4>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="p-3 bg-white border border-gray-200 rounded-xl">
                                                <p className="text-[10px] text-gray-500 uppercase font-bold">Total Spent</p>
                                                <p className="font-bold text-gray-900">Rp {(selectedCustomer.totalSpent || 0 / 1000000).toFixed(1)}M</p>
                                            </div>
                                            <div className="p-3 bg-white border border-gray-200 rounded-xl">
                                                <p className="text-[10px] text-gray-500 uppercase font-bold">Points</p>
                                                <p className="font-bold text-indigo-600">{selectedCustomer.points?.toLocaleString()}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right: Omnichannel History */}
                            <div className="w-2/3 p-6 overflow-y-auto bg-white">
                                <h4 className="font-bold text-gray-900 text-sm mb-4 flex items-center gap-2">
                                    <ShoppingBag size={16} className="text-gray-400"/> Omnichannel Purchase History
                                </h4>
                                <div className="space-y-4">
                                    {customerHistory.length > 0 ? (
                                        customerHistory.map(sale => (
                                            <div key={sale.id} className="flex items-start gap-4 p-4 border border-gray-100 rounded-xl hover:border-gray-300 transition-colors group">
                                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold text-white shrink-0 ${
                                                    sale.channel.includes('TikTok') ? 'bg-gray-900' :
                                                    sale.channel.includes('Shopee') ? 'bg-orange-500' :
                                                    'bg-blue-600'
                                                }`}>
                                                    {sale.channel.charAt(0)}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <p className="font-bold text-gray-900 text-sm">{sale.channel}</p>
                                                            <p className="text-xs text-gray-500">{sale.date} • {sale.id}</p>
                                                        </div>
                                                        <span className="font-bold text-gray-900 text-sm">Rp {sale.total.toLocaleString()}</span>
                                                    </div>
                                                    <div className="mt-2 space-y-1">
                                                        {sale.products.map((p, i) => (
                                                            <p key={i} className="text-xs text-gray-600 flex items-center gap-2">
                                                                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                                                {p.qty}x {p.name} <span className="text-gray-400">({p.variant})</span>
                                                            </p>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-center py-10 text-gray-400 text-sm">No recent history found.</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
