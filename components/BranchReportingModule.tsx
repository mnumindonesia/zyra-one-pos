
import React, { useState } from 'react';
import { TrendingUp, DollarSign, AlertCircle, CheckCircle, Store, Download, Users, Video, ShoppingBag } from 'lucide-react';
import { MOCK_STORE_PERFORMANCE, MOCK_CASH_DEPOSITS, MOCK_SALES_PEOPLE, MOCK_SALES } from '../constants';
import { ExportService } from '../services/exportService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const BranchReportingModule = () => {
    const [activeTab, setActiveTab] = useState<'branch' | 'sales_team'>('branch');

    // Logic to calculate accumulated sales
    const getSalesPerformance = () => {
        return MOCK_SALES_PEOPLE.map(person => {
            const offlineSales = MOCK_SALES.filter(s => s.salesPerson === person.name && !s.isLiveSale && s.channel === 'Offline Store').reduce((acc, s) => acc + s.total, 0);
            const liveSales = MOCK_SALES.filter(s => s.salesPerson === person.name && s.isLiveSale).reduce((acc, s) => acc + s.total, 0);
            const total = offlineSales + liveSales;
            
            return {
                ...person,
                offlineRevenue: offlineSales,
                liveRevenue: liveSales,
                totalRevenue: total,
                percent: (total / person.targetMonthly) * 100
            };
        });
    };

    const salesPerformanceData = getSalesPerformance();

    const handleExportPayroll = () => {
        const data = salesPerformanceData.map(p => ({
            Name: p.name,
            Role: p.role,
            OfflineSales: p.offlineRevenue,
            LiveSales: p.liveRevenue,
            TotalRevenue: p.totalRevenue,
            Achievement: `${p.percent.toFixed(1)}%`
        }));
        ExportService.exportToExcel(data, 'Sales_Performance_Report');
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Helicopter View & Reporting</h2>
                    <p className="text-sm text-gray-500">Consolidated performance across all channels.</p>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={() => setActiveTab('branch')}
                        className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'branch' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                        Store Performance
                    </button>
                    <button 
                        onClick={() => setActiveTab('sales_team')}
                        className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'sales_team' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                        Sales Team
                    </button>
                </div>
            </div>

            {activeTab === 'branch' ? (
                <>
                    {/* Branch Comparison Chart */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <TrendingUp size={18} className="text-blue-500"/> Branch Performance Comparison
                        </h3>
                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={MOCK_STORE_PERFORMANCE}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB"/>
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 10}} dy={10}/>
                                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 10}} tickFormatter={(value) => `${value/1000000}M`}/>
                                    <Tooltip 
                                        cursor={{fill: '#F3F4F6'}}
                                        contentStyle={{backgroundColor: '#FFF', borderRadius: '12px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                                    />
                                    <Bar dataKey="dailyAchievement" radius={[4, 4, 0, 0]} barSize={40}>
                                        {MOCK_STORE_PERFORMANCE.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={
                                                entry.status === 'Excellent' ? '#10B981' : 
                                                entry.status === 'Good' ? '#3B82F6' : 
                                                entry.status === 'Warning' ? '#F59E0B' : '#EF4444'
                                            } />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Cash Deposit Validation */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <DollarSign size={18} className="text-green-500"/> Cash Deposit Verification
                            </h3>
                            <div className="space-y-4">
                                {MOCK_CASH_DEPOSITS.map(deposit => (
                                    <div key={deposit.id} className="p-4 border rounded-xl flex justify-between items-center bg-gray-50 hover:bg-white transition-colors">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <Store size={14} className="text-gray-400"/>
                                                <span className="text-xs font-bold text-gray-700 uppercase">{deposit.warehouseId.replace('w_', '')} Branch</span>
                                            </div>
                                            <p className="text-sm font-bold text-gray-900">System: Rp {deposit.systemTotal.toLocaleString()}</p>
                                            <p className="text-xs text-gray-500">Deposited: Rp {deposit.depositedAmount.toLocaleString()}</p>
                                        </div>
                                        <div className="text-right">
                                            {deposit.status === 'Matched' ? (
                                                <span className="inline-flex items-center gap-1 text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-lg">
                                                    <CheckCircle size={12}/> Matched
                                                </span>
                                            ) : (
                                                <div>
                                                    <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600 bg-red-100 px-2 py-1 rounded-lg animate-pulse">
                                                        <AlertCircle size={12}/> Variance: {deposit.variance.toLocaleString()}
                                                    </span>
                                                    <button className="block text-[10px] text-blue-600 font-bold mt-1 hover:underline">Investigate</button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                // SALES TEAM PERFORMANCE REPORT
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                        <h3 className="font-bold text-gray-900 flex items-center gap-2">
                            <Users size={18} className="text-indigo-500"/> Sales Force Performance (Omnichannel)
                        </h3>
                        <button 
                            onClick={handleExportPayroll}
                            className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-gray-100 transition-colors"
                        >
                            <Download size={14}/> Export Payroll Data
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-white text-gray-500 font-bold uppercase text-[10px] tracking-widest border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4">Sales Person</th>
                                    <th className="px-6 py-4 text-right">Offline (POS)</th>
                                    <th className="px-6 py-4 text-right">Live Stream</th>
                                    <th className="px-6 py-4 text-right">Total Revenue</th>
                                    <th className="px-6 py-4 text-center">Target Achieved</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {salesPerformanceData.map((person, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                                                    {person.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900">{person.name}</p>
                                                    <p className="text-xs text-gray-500">{person.role}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <span className="font-mono text-gray-600">Rp {person.offlineRevenue.toLocaleString()}</span>
                                                <Store size={14} className="text-gray-400"/>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <span className="font-mono text-gray-600">Rp {person.liveRevenue.toLocaleString()}</span>
                                                <Video size={14} className="text-red-400"/>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <span className="font-black text-gray-900 text-base">Rp {person.totalRevenue.toLocaleString()}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col items-center">
                                                <span className={`text-xs font-bold ${person.percent >= 100 ? 'text-green-600' : 'text-orange-500'}`}>
                                                    {person.percent.toFixed(1)}%
                                                </span>
                                                <div className="w-24 h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
                                                    <div 
                                                        className={`h-full rounded-full ${person.percent >= 100 ? 'bg-green-500' : 'bg-orange-400'}`} 
                                                        style={{width: `${Math.min(person.percent, 100)}%`}}
                                                    ></div>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};
