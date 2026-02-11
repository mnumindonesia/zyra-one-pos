
import React from 'react';
import { Shield, Check, X, AlertTriangle } from 'lucide-react';
import { MOCK_ROLE_PERMISSIONS } from '../constants';

export const AccessControlModule = () => {
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Access Control Matrix</h2>
                    <p className="text-sm text-gray-500">Define "who can see what" to prevent data leaks and fraud.</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-900 font-bold uppercase text-[10px] tracking-widest border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4 text-center">View COGS (HPP)</th>
                                <th className="px-6 py-4 text-center">Manual Discount</th>
                                <th className="px-6 py-4 text-center">Void/Refund</th>
                                <th className="px-6 py-4 text-center">Global Report</th>
                                <th className="px-6 py-4 text-center">Request Stock</th>
                                <th className="px-6 py-4 text-center">Approve Stock</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {MOCK_ROLE_PERMISSIONS.map((role, idx) => (
                                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-bold text-gray-900">{role.roleName}</td>
                                    
                                    <td className="px-6 py-4 text-center">
                                        {role.canViewHPP 
                                            ? <span className="inline-flex items-center justify-center w-6 h-6 bg-red-100 text-red-600 rounded-full"><Check size={14}/></span>
                                            : <span className="inline-flex items-center justify-center w-6 h-6 bg-gray-100 text-gray-400 rounded-full"><X size={14}/></span>
                                        }
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {role.canManualDiscount 
                                            ? <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-600 rounded-full"><Check size={14}/></span>
                                            : <span className="inline-flex items-center justify-center w-6 h-6 bg-gray-100 text-gray-400 rounded-full"><X size={14}/></span>
                                        }
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {role.canVoidTransaction 
                                            ? <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-600 rounded-full"><Check size={14}/></span>
                                            : <span className="inline-flex items-center justify-center w-6 h-6 bg-gray-100 text-gray-400 rounded-full"><X size={14}/></span>
                                        }
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {role.canViewGlobalReport 
                                            ? <span className="inline-flex items-center justify-center w-6 h-6 bg-purple-100 text-purple-600 rounded-full"><Check size={14}/></span>
                                            : <span className="inline-flex items-center justify-center w-6 h-6 bg-gray-100 text-gray-400 rounded-full"><X size={14}/></span>
                                        }
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {role.canRequestStock 
                                            ? <span className="inline-flex items-center justify-center w-6 h-6 bg-green-100 text-green-600 rounded-full"><Check size={14}/></span>
                                            : <span className="inline-flex items-center justify-center w-6 h-6 bg-gray-100 text-gray-400 rounded-full"><X size={14}/></span>
                                        }
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {role.canApproveStock 
                                            ? <span className="inline-flex items-center justify-center w-6 h-6 bg-amber-100 text-amber-600 rounded-full"><Check size={14}/></span>
                                            : <span className="inline-flex items-center justify-center w-6 h-6 bg-gray-100 text-gray-400 rounded-full"><X size={14}/></span>
                                        }
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 bg-yellow-50 border-t border-yellow-100 flex items-start gap-3">
                    <AlertTriangle className="text-yellow-600 mt-0.5" size={18} />
                    <p className="text-xs text-yellow-800">
                        <strong>Security Note:</strong> Cashiers cannot view HPP (Profit Margin) or give discounts without a Store Leader's override code. 
                        Salespeople can view stock across branches but cannot authorize void transactions.
                    </p>
                </div>
            </div>
        </div>
    );
};
