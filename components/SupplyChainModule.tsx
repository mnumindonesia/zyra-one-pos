
import React from 'react';
import { Scissors, ShoppingBag, AlertTriangle, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { MOCK_OTB, MOCK_PRODUCTION_TIMELINE } from '../constants';

export const SupplyChainModule = () => {
    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Merchandise & Supply Chain</h2>
                    <p className="text-sm text-gray-500">Manage Open-to-Buy (OTB) and Critical Path.</p>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => alert('Opening PO Creation Wizard...')} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50">Create PO</button>
                    <button onClick={() => alert('New Collection Form Initiated')} className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-lg hover:bg-blue-700">New Collection</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* 1. OTB System */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2"><ShoppingBag size={20} className="text-blue-500"/> Open-to-Buy (OTB) Planning</h3>
                    
                    <div className="space-y-6">
                        {MOCK_OTB.map((budget, idx) => {
                            const percent = Math.min((budget.usedBudget / budget.totalBudget) * 100, 100);
                            const isOver = budget.status === 'Overbudget';
                            
                            return (
                                <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="font-bold text-gray-700 text-sm">{budget.category}</span>
                                        <span className={`text-xs font-bold px-2 py-1 rounded ${isOver ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                            {budget.status}
                                        </span>
                                    </div>
                                    <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden mb-2">
                                        <div 
                                            className={`h-full rounded-full transition-all duration-1000 ${isOver ? 'bg-red-500' : 'bg-blue-500'}`} 
                                            style={{ width: `${percent}%` }}
                                        ></div>
                                    </div>
                                    <div className="flex justify-between text-xs text-gray-500">
                                        <span>Used: Rp {budget.usedBudget.toLocaleString()}</span>
                                        <span className="font-bold">Total: Rp {budget.totalBudget.toLocaleString()}</span>
                                    </div>
                                    {isOver && <p className="text-[10px] text-red-500 mt-2 font-bold flex items-center gap-1"><AlertTriangle size={10}/> Purchasing Blocked</p>}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* 2. Critical Path Management */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2"><Scissors size={20} className="text-purple-500"/> Critical Path (CPM)</h3>
                    
                    {MOCK_PRODUCTION_TIMELINE.map((timeline) => (
                        <div key={timeline.id} className="space-y-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="font-bold text-gray-900">{timeline.collectionName}</h4>
                                    <p className="text-xs text-gray-500">Launch: {timeline.launchDate}</p>
                                </div>
                                <span className={`text-xs font-bold px-2 py-1 rounded bg-yellow-50 text-yellow-600 border border-yellow-200`}>Risk: {timeline.riskLevel}</span>
                            </div>

                            <div className="relative border-l-2 border-gray-100 ml-3 space-y-6 py-2">
                                {timeline.stages.map((stage, idx) => (
                                    <div key={idx} className="relative pl-6">
                                        <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-white shadow-sm ${
                                            stage.status === 'Completed' ? 'bg-green-500' : 
                                            stage.status === 'In Progress' ? 'bg-blue-500' : 
                                            stage.status === 'Delayed' ? 'bg-red-500' : 'bg-gray-300'
                                        }`}></div>
                                        
                                        <div className="flex justify-between items-center">
                                            <p className={`text-xs font-bold ${stage.status === 'Completed' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{stage.stageName}</p>
                                            <span className="text-[10px] text-gray-400">{stage.deadline}</span>
                                        </div>
                                        
                                        {stage.status === 'In Progress' && (
                                            <div className="mt-1 w-full bg-gray-100 rounded-full h-1.5">
                                                <div className="bg-blue-500 h-1.5 rounded-full" style={{width: `${stage.progress}%`}}></div>
                                            </div>
                                        )}
                                        {stage.status === 'Delayed' && <p className="text-[10px] text-red-500 mt-1 font-bold">Delay Risk! +2 Days</p>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}
