
import React, { useState } from 'react';
import { User, Gift, Trophy, Crown, Search, ChevronRight, Mail, Phone, MapPin, ShoppingBag } from 'lucide-react';
import { Customer, SaleRecord } from '../types';

interface CRMModuleProps {
    customers: Customer[];
    salesHistory: SaleRecord[];
}

export const CRMModule: React.FC<CRMModuleProps> = ({ customers, salesHistory }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

    const filteredCustomers = customers.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        c.phone.includes(searchTerm)
    );

    const getCustomerSales = (customerId: string) => {
        const customer = customers.find(c => c.id === customerId);
        if (!customer) return [];
        return salesHistory.filter(s => s.customer === customer.name);
    };

    return (
        <div className="space-y-6 animate-fade-in">
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
                        <Crown size={24} className="text-yellow-500" /> Loyalty & CRM
                    </h2>
                    <p className="text-sm text-gray-500">Manage customer relationships and loyalty rewards.</p>
                </div>
                <div className="flex gap-2">
                    <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl text-xs font-bold">
                        Total Customers: {customers.length}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Customer List */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-[600px] flex flex-col">
                    <div className="relative mb-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
                        <input 
                            type="text" 
                            placeholder="Search customers..." 
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-bold outline-none focus:border-indigo-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    
                    <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                        {filteredCustomers.map(customer => (
                            <div 
                                key={customer.id} 
                                onClick={() => setSelectedCustomer(customer)}
                                className={`p-3 rounded-xl border cursor-pointer transition-all ${selectedCustomer?.id === customer.id ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-gray-100 hover:bg-gray-50'}`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                                        customer.tier === 'Platinum' ? 'bg-slate-800' :
                                        customer.tier === 'Gold' ? 'bg-yellow-500' : 'bg-gray-400'
                                    }`}>
                                        {customer.name.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-gray-900 text-sm">{customer.name}</h4>
                                        <p className="text-xs text-gray-500">{customer.phone}</p>
                                    </div>
                                    {customer.tier && (
                                        <span className="text-[10px] font-bold px-2 py-1 bg-white border border-gray-200 rounded-lg">{customer.tier}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Customer Detail */}
                <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    {selectedCustomer ? (
                        <div className="space-y-8">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-black">
                                        {selectedCustomer.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-gray-900">{selectedCustomer.name}</h3>
                                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                                            <span className="flex items-center gap-1"><Mail size={14}/> {selectedCustomer.email}</span>
                                            <span className="flex items-center gap-1"><MapPin size={14}/> {selectedCustomer.city}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Points Balance</p>
                                    <p className="text-3xl font-black text-indigo-600">{selectedCustomer.points?.toLocaleString() || 0}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                                    <p className="text-xs font-bold text-gray-500 uppercase">Tier Status</p>
                                    <p className="text-lg font-black text-gray-900 mt-1 flex items-center gap-2">
                                        {selectedCustomer.tier || 'Member'}
                                        {selectedCustomer.tier === 'Platinum' && <Crown size={16} className="text-slate-800"/>}
                                    </p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                                    <p className="text-xs font-bold text-gray-500 uppercase">Total Spend</p>
                                    <p className="text-lg font-black text-gray-900 mt-1">Rp {selectedCustomer.totalSpent?.toLocaleString() || 0}</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                                    <p className="text-xs font-bold text-gray-500 uppercase">Last Visit</p>
                                    <p className="text-lg font-black text-gray-900 mt-1">{selectedCustomer.lastPurchaseDate || 'Never'}</p>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><ShoppingBag size={18}/> Purchase History</h4>
                                <div className="border rounded-xl overflow-hidden">
                                    <table className="w-full text-sm text-left">
                                        <thead className="bg-gray-50 text-gray-500 font-bold">
                                            <tr>
                                                <th className="px-4 py-3">Date</th>
                                                <th className="px-4 py-3">Transaction ID</th>
                                                <th className="px-4 py-3">Items</th>
                                                <th className="px-4 py-3 text-right">Total</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {getCustomerSales(selectedCustomer.id).map(sale => (
                                                <tr key={sale.id}>
                                                    <td className="px-4 py-3 text-gray-600">{sale.date}</td>
                                                    <td className="px-4 py-3 font-bold text-gray-900">{sale.id}</td>
                                                    <td className="px-4 py-3 text-gray-600">{sale.items} items</td>
                                                    <td className="px-4 py-3 text-right font-bold text-indigo-600">Rp {sale.total.toLocaleString()}</td>
                                                </tr>
                                            ))}
                                            {getCustomerSales(selectedCustomer.id).length === 0 && (
                                                <tr>
                                                    <td colSpan={4} className="px-4 py-8 text-center text-gray-400">No recent transactions found.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400">
                            <User size={64} className="mb-4 opacity-20"/>
                            <p>Select a customer to view details.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
