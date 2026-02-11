
import React, { useState } from 'react';
import { ArrowRightLeft, Search, MapPin, Truck, CheckCircle, Plus, PackageCheck } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_WAREHOUSES } from '../constants';
import { StockTransferRequest } from '../types';

interface InventoryTransferModuleProps {
    currentWarehouseId?: string;
    requests: StockTransferRequest[];
    onRequestUpdate: (updatedRequests: StockTransferRequest[]) => void;
}

export const InventoryTransferModule: React.FC<InventoryTransferModuleProps> = ({ currentWarehouseId, requests, onRequestUpdate }) => {
    const [activeTab, setActiveTab] = useState<'visibility' | 'requests'>('visibility');
    const [isCreatingRequest, setIsCreatingRequest] = useState(false);
    const [requestForm, setRequestForm] = useState({
        sourceWarehouse: '',
        product: '',
        qty: 1
    });

    const handleCreateRequest = () => {
        const newRequest: StockTransferRequest = {
            id: `REQ-${Date.now().toString().slice(-4)}`,
            date: new Date().toLocaleDateString('id-ID'),
            requester: 'Current User',
            fromWarehouseId: requestForm.sourceWarehouse,
            toWarehouseId: currentWarehouseId || 'w_gi',
            status: 'Pending Approval',
            items: [{ productName: requestForm.product, sku: 'MOCK-SKU', qty: requestForm.qty }]
        };
        
        onRequestUpdate([newRequest, ...requests]);
        setIsCreatingRequest(false);
        alert('Request created successfully!');
    };

    const handleApprove = (id: string) => {
        if(confirm('Approve this stock transfer? Stock will be deducted from source.')) {
            const updated = requests.map(r => r.id === id ? { ...r, status: 'In Transit' as const, approvedBy: 'You' } : r);
            onRequestUpdate(updated);
        }
    };

    const handleReceive = (id: string) => {
        if(confirm('Confirm receipt of goods? Stock will be added to your inventory.')) {
            const updated = requests.map(r => r.id === id ? { ...r, status: 'Received' as const } : r);
            onRequestUpdate(updated);
        }
    };
    
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex gap-1 w-fit mb-6">
                <button 
                    onClick={() => setActiveTab('visibility')}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'visibility' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                    Stock Visibility
                </button>
                <button 
                    onClick={() => setActiveTab('requests')}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'requests' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                    Transfer Requests
                    {requests.filter(r => r.status === 'Pending Approval').length > 0 && 
                        <span className="ml-2 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{requests.filter(r => r.status === 'Pending Approval').length}</span>
                    }
                </button>
            </div>

            {activeTab === 'visibility' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-4 bg-gray-50 p-2 rounded-xl border border-gray-200">
                            <Search className="text-gray-400" size={18}/>
                            <input type="text" placeholder="Search Product SKU..." className="bg-transparent outline-none w-full text-sm font-bold text-gray-900" defaultValue="Scarf Voal" />
                        </div>
                        
                        <div className="space-y-4">
                            {MOCK_PRODUCTS.slice(0, 2).map(product => (
                                <div key={product.id} className="p-4 border border-gray-200 rounded-xl hover:border-blue-300 transition-colors cursor-pointer group">
                                    <div className="flex gap-4">
                                        <img src={product.image} className="w-12 h-12 rounded-lg object-cover bg-gray-100" />
                                        <div>
                                            <h4 className="font-bold text-gray-900">{product.name}</h4>
                                            <p className="text-xs text-gray-500">{product.sku}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <MapPin size={18} className="text-blue-500"/> Stock Availability
                        </h3>
                        <p className="text-sm text-gray-500 mb-6">Showing stock for: <strong>Scarf Voal Premium</strong></p>
                        
                        <div className="space-y-3">
                            {MOCK_WAREHOUSES.map((wh, idx) => (
                                <div key={wh.id} className={`flex justify-between items-center p-3 rounded-xl border border-transparent ${wh.id === currentWarehouseId ? 'bg-blue-50 border-blue-200' : 'bg-gray-50'}`}>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-xs border border-gray-200">
                                            {wh.name.substring(7, 9) || 'HQ'}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-900">{wh.name} {wh.id === currentWarehouseId && '(You)'}</p>
                                            <p className="text-[10px] text-gray-500">{(idx + 1) * 2.5} km away</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className={`text-lg font-bold ${idx === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                                            {idx === 0 ? '45' : idx === 1 ? '12' : '0'}
                                        </span>
                                        <p className="text-[10px] text-gray-400 uppercase font-bold">Pcs</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'requests' && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <Truck size={18} className="text-orange-500"/> Goods In Transit / Requests
                        </h3>
                        <button 
                            onClick={() => setIsCreatingRequest(true)}
                            className="bg-blue-600 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
                        >
                            <Plus size={14}/> Request Stock
                        </button>
                    </div>

                    {isCreatingRequest && (
                        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 mb-6 animate-fade-in">
                            <h4 className="font-bold text-blue-900 mb-4 text-sm">Create New Stock Request</h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="text-[10px] font-bold uppercase text-blue-500 mb-1 block">Source Warehouse</label>
                                    <select 
                                        className="w-full p-2 rounded-lg border border-blue-200 text-sm font-bold text-gray-700"
                                        onChange={(e) => setRequestForm({...requestForm, sourceWarehouse: e.target.value})}
                                    >
                                        <option value="">Select Source...</option>
                                        {MOCK_WAREHOUSES.filter(w => w.id !== currentWarehouseId).map(w => (
                                            <option key={w.id} value={w.id}>{w.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold uppercase text-blue-500 mb-1 block">Product</label>
                                    <select 
                                        className="w-full p-2 rounded-lg border border-blue-200 text-sm font-bold text-gray-700"
                                        onChange={(e) => setRequestForm({...requestForm, product: e.target.value})}
                                    >
                                        <option value="">Select Item...</option>
                                        {MOCK_PRODUCTS.map(p => (
                                            <option key={p.id} value={p.name}>{p.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold uppercase text-blue-500 mb-1 block">Quantity</label>
                                    <input 
                                        type="number" 
                                        className="w-full p-2 rounded-lg border border-blue-200 text-sm font-bold text-gray-700"
                                        value={requestForm.qty}
                                        onChange={(e) => setRequestForm({...requestForm, qty: Number(e.target.value)})}
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 mt-4">
                                <button onClick={() => setIsCreatingRequest(false)} className="text-xs font-bold text-gray-500 px-4 py-2 hover:bg-white rounded-lg">Cancel</button>
                                <button onClick={handleCreateRequest} className="text-xs font-bold bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Submit Request</button>
                            </div>
                        </div>
                    )}

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] tracking-widest">
                                <tr>
                                    <th className="px-4 py-3 rounded-l-lg">Req ID</th>
                                    <th className="px-4 py-3">Route</th>
                                    <th className="px-4 py-3">Items</th>
                                    <th className="px-4 py-3">Requester</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3 rounded-r-lg text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {requests.map(req => (
                                    <tr key={req.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-4 py-3 font-mono font-bold">{req.id}</td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2 text-xs">
                                                <span className="bg-gray-200 px-2 py-1 rounded">{req.fromWarehouseId}</span>
                                                <ArrowRightLeft size={12} className="text-gray-400"/>
                                                <span className={`px-2 py-1 rounded ${req.toWarehouseId === currentWarehouseId ? 'bg-blue-100 text-blue-700 font-bold' : 'bg-gray-100'}`}>
                                                    {req.toWarehouseId}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            {req.items.map((item, i) => (
                                                <div key={i} className="text-xs">
                                                    <span className="font-bold">{item.qty}x</span> {item.productName}
                                                </div>
                                            ))}
                                        </td>
                                        <td className="px-4 py-3 text-xs text-gray-500">{req.requester}</td>
                                        <td className="px-4 py-3">
                                            <span className={`text-[10px] font-bold px-2 py-1 rounded border ${
                                                req.status === 'Approved' ? 'bg-green-50 text-green-600 border-green-200' :
                                                req.status === 'Received' ? 'bg-gray-100 text-gray-500 border-gray-200' :
                                                req.status === 'Pending Approval' ? 'bg-orange-50 text-orange-600 border-orange-200' :
                                                'bg-blue-50 text-blue-600 border-blue-200'
                                            }`}>
                                                {req.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            {req.status === 'Pending Approval' && req.fromWarehouseId === (currentWarehouseId || 'w_ho') && (
                                                <button onClick={() => handleApprove(req.id)} className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 font-bold shadow-sm">
                                                    Approve
                                                </button>
                                            )}
                                            {req.status === 'In Transit' && req.toWarehouseId === (currentWarehouseId || 'w_gi') && (
                                                <button onClick={() => handleReceive(req.id)} className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 font-bold shadow-sm flex items-center gap-1 ml-auto">
                                                    <PackageCheck size={12}/> Receive
                                                </button>
                                            )}
                                            {req.status === 'Received' && <span className="text-xs font-bold text-gray-400 flex items-center justify-end gap-1"><CheckCircle size={12}/> Completed</span>}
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
