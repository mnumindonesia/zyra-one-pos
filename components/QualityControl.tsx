
import React, { useState } from 'react';
import { Camera, CheckCircle, XCircle, Box, User, QrCode, AlertTriangle } from 'lucide-react';
import { MOCK_QC_INSPECTIONS, MOCK_PRODUCTS } from '../constants';
import { QCInspection } from '../types';

export const QualityControl = () => {
    const [view, setView] = useState<'list' | 'scan' | 'inspect'>('list');
    const [selectedInspection, setSelectedInspection] = useState<QCInspection | null>(null);
    const [newInspection, setNewInspection] = useState<Partial<QCInspection>>({});

    const startInspection = (productName: string) => {
        setNewInspection({
            productName,
            checks: { fabricQuality: false, stitching: false, cleanliness: false, packaging: false },
            status: 'Passed'
        });
        setView('inspect');
    };

    const toggleCheck = (check: keyof QCInspection['checks']) => {
        if (!newInspection.checks) return;
        setNewInspection({
            ...newInspection,
            checks: { ...newInspection.checks, [check]: !newInspection.checks[check] }
        });
    };

    return (
        <div className="space-y-6 animate-fade-in max-w-md mx-auto bg-gray-50 min-h-[80vh] border border-gray-200 rounded-3xl overflow-hidden shadow-xl">
            {/* Mobile Header */}
            <div className="bg-gray-900 text-white p-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-bold">Mandjha QC</h2>
                        <p className="text-xs text-gray-400">Inbound Quality Assurance</p>
                    </div>
                    <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                        <User size={18} />
                    </div>
                </div>
            </div>

            <div className="p-4">
                {view === 'list' && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <button onClick={() => setView('scan')} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center gap-2 hover:border-blue-500 transition-colors">
                                <div className="p-3 bg-blue-50 rounded-full text-blue-600"><QrCode size={24}/></div>
                                <span className="text-xs font-bold text-gray-700">Scan Inbound</span>
                            </button>
                            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center gap-2">
                                <div className="p-3 bg-green-50 rounded-full text-green-600"><CheckCircle size={24}/></div>
                                <span className="text-xs font-bold text-gray-700">98% Pass Rate</span>
                            </div>
                        </div>

                        <h3 className="font-bold text-gray-900 mb-3 text-sm">Recent Inspections</h3>
                        {MOCK_QC_INSPECTIONS.map(qc => (
                            <div key={qc.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center">
                                <div>
                                    <p className="text-xs text-gray-500 font-mono">{qc.id}</p>
                                    <p className="font-bold text-gray-900 text-sm">{qc.productName}</p>
                                    <p className="text-xs text-gray-400">{qc.batchNo}</p>
                                </div>
                                <span className={`text-[10px] font-bold px-2 py-1 rounded ${qc.status === 'Passed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {qc.status}
                                </span>
                            </div>
                        ))}
                    </div>
                )}

                {view === 'scan' && (
                    <div className="flex flex-col items-center justify-center h-[400px] text-center space-y-6">
                        <div className="w-64 h-64 border-2 border-dashed border-blue-300 rounded-3xl flex items-center justify-center bg-blue-50 relative">
                            <div className="absolute inset-0 border-t-2 border-blue-500 animate-scan"></div>
                            <QrCode size={64} className="text-blue-300"/>
                        </div>
                        <p className="text-sm font-bold text-gray-600">Align QR Code within frame</p>
                        <button onClick={() => startInspection(MOCK_PRODUCTS[0].name)} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-lg">Simulate Scan</button>
                        <button onClick={() => setView('list')} className="text-xs font-bold text-gray-400">Cancel</button>
                    </div>
                )}

                {view === 'inspect' && (
                    <div className="space-y-6 animate-scale-in">
                        <div className="bg-white p-4 rounded-xl border border-gray-200">
                            <p className="text-xs font-bold text-gray-400 uppercase">Inspecting Item</p>
                            <h3 className="text-lg font-black text-gray-900">{newInspection.productName}</h3>
                            <div className="flex gap-2 mt-2">
                                <span className="text-[10px] bg-gray-100 px-2 py-1 rounded font-mono">BATCH-NEW-001</span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {['fabricQuality', 'stitching', 'cleanliness', 'packaging'].map((check) => (
                                <button 
                                    key={check}
                                    onClick={() => toggleCheck(check as any)}
                                    className={`w-full p-4 rounded-xl border flex justify-between items-center transition-all ${newInspection.checks?.[check as keyof typeof newInspection.checks] ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'}`}
                                >
                                    <span className="text-sm font-bold capitalize text-gray-700">{check.replace(/([A-Z])/g, ' $1').trim()}</span>
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${newInspection.checks?.[check as keyof typeof newInspection.checks] ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300'}`}>
                                        <CheckCircle size={14} className={newInspection.checks?.[check as keyof typeof newInspection.checks] ? 'opacity-100' : 'opacity-0'}/>
                                    </div>
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <button className="p-4 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:bg-gray-50">
                                <Camera size={24}/>
                                <span className="text-[10px] font-bold">Add Photo</span>
                            </button>
                            <div className="bg-gray-100 rounded-xl"></div>
                        </div>

                        <div className="flex gap-3 pt-4">
                            <button 
                                onClick={() => { alert('Marked as Rejected!'); setView('list'); }}
                                className="flex-1 py-4 bg-red-100 text-red-600 font-bold rounded-xl hover:bg-red-200 transition-colors"
                            >
                                Reject
                            </button>
                            <button 
                                onClick={() => { alert('Marked as Passed!'); setView('list'); }}
                                className="flex-1 py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 shadow-lg shadow-green-200 transition-colors"
                            >
                                Pass QC
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
