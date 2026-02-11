
import React, { useState } from 'react';
import { User, Heart, MessageCircle, ShoppingBag, Plus, Send, Clock, CheckCircle, LayoutTemplate, Star, Smartphone, Shirt } from 'lucide-react';
import { MOCK_CUSTOMERS, MOCK_PRODUCTS, MOCK_CLIENTELING_TASKS, MOCK_LOOKBOOKS } from '../constants';
import { Lookbook } from '../types';

export const ClientelingModule = () => {
    const [activeTab, setActiveTab] = useState<'tasks' | 'lookbooks'>('tasks');
    const [tasks, setTasks] = useState(MOCK_CLIENTELING_TASKS);
    const [lookbooks, setLookbooks] = useState<Lookbook[]>(MOCK_LOOKBOOKS);
    const [showLookbookBuilder, setShowLookbookBuilder] = useState(false);
    
    // Lookbook Builder State
    const [newLookbookTitle, setNewLookbookTitle] = useState('');
    const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

    const completeTask = (id: string) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'Done' } : t));
    };

    const handleCreateLookbook = () => {
        if (!newLookbookTitle || selectedProducts.length === 0) return;
        
        const newLookbook: Lookbook = {
            id: `lb${Date.now()}`,
            title: newLookbookTitle,
            curatorId: 'me',
            products: selectedProducts,
            createdAt: new Date().toLocaleDateString(),
            sharedCount: 0,
            conversionRate: 0
        };
        setLookbooks([newLookbook, ...lookbooks]);
        setShowLookbookBuilder(false);
        setNewLookbookTitle('');
        setSelectedProducts([]);
        alert('Digital Lookbook Created!');
    };

    const toggleProductSelection = (productId: string) => {
        if (selectedProducts.includes(productId)) {
            setSelectedProducts(prev => prev.filter(id => id !== productId));
        } else {
            setSelectedProducts(prev => [...prev, productId]);
        }
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
                        <Smartphone size={24} className="text-pink-500" /> Smart Clienteling
                    </h2>
                    <p className="text-sm text-gray-500">Personal Shopper Assistant & Digital Styling.</p>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={() => setActiveTab('tasks')}
                        className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'tasks' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                        My Daily Tasks
                    </button>
                    <button 
                        onClick={() => setActiveTab('lookbooks')}
                        className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'lookbooks' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                        Lookbooks
                    </button>
                </div>
            </div>

            {/* TASKS VIEW */}
            {activeTab === 'tasks' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                            <Clock size={18} className="text-blue-500"/> Actionable Insights (Today)
                        </h3>
                        {tasks.map(task => (
                            <div key={task.id} className={`p-5 rounded-2xl border transition-all ${task.status === 'Done' ? 'bg-gray-50 border-gray-100 opacity-60' : 'bg-white border-gray-100 shadow-sm hover:border-blue-200'}`}>
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                                            {task.customerName.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 text-sm">{task.customerName}</h4>
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${task.priority === 'High' ? 'bg-red-100 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                                                {task.type}
                                            </span>
                                        </div>
                                    </div>
                                    {task.status === 'Done' ? (
                                        <CheckCircle className="text-green-500" size={20}/>
                                    ) : (
                                        <span className="text-xs text-gray-400 font-medium">Due: {task.dueDate}</span>
                                    )}
                                </div>
                                <p className="text-xs text-gray-600 mb-4 bg-gray-50 p-3 rounded-xl">
                                    💡 {task.suggestedAction}
                                </p>
                                {task.status !== 'Done' && (
                                    <div className="flex gap-2">
                                        <button className="flex-1 py-2 bg-green-50 text-green-700 rounded-lg text-xs font-bold hover:bg-green-100 flex items-center justify-center gap-2" onClick={() => window.open('https://wa.me/')}>
                                            <MessageCircle size={14}/> WhatsApp
                                        </button>
                                        <button onClick={() => completeTask(task.id)} className="flex-1 py-2 bg-gray-900 text-white rounded-lg text-xs font-bold hover:bg-black">
                                            Mark Done
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10"><Star size={120}/></div>
                        <div className="relative z-10">
                            <h3 className="text-2xl font-black mb-2">Stylist of the Month</h3>
                            <p className="text-indigo-200 text-sm mb-6">Keep engaging with VIPs to increase your conversion rate!</p>
                            
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10 text-center">
                                    <p className="text-xs font-bold text-indigo-200 uppercase">Outreach</p>
                                    <p className="text-2xl font-black">45</p>
                                </div>
                                <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10 text-center">
                                    <p className="text-xs font-bold text-indigo-200 uppercase">Conversion</p>
                                    <p className="text-2xl font-black text-green-400">12%</p>
                                </div>
                            </div>

                            <button className="w-full bg-white text-indigo-900 py-3 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors shadow-lg">
                                View Leaderboard
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* LOOKBOOKS VIEW */}
            {activeTab === 'lookbooks' && (
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                            <LayoutTemplate size={18} className="text-purple-500"/> Digital Lookbooks
                        </h3>
                        <button onClick={() => setShowLookbookBuilder(true)} className="bg-black text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-gray-800">
                            <Plus size={14}/> Create New
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {lookbooks.map(lb => (
                            <div key={lb.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all group">
                                <div className="h-48 bg-gray-100 relative grid grid-cols-2 gap-0.5">
                                    {lb.products.slice(0, 4).map((pid, idx) => {
                                        const prod = MOCK_PRODUCTS.find(p => p.id === pid);
                                        return prod ? (
                                            <img key={idx} src={prod.image} className="w-full h-full object-cover" />
                                        ) : <div key={idx} className="bg-gray-200"></div>;
                                    })}
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                                </div>
                                <div className="p-4">
                                    <h4 className="font-bold text-gray-900 text-sm mb-1">{lb.title}</h4>
                                    <p className="text-xs text-gray-500 mb-4">{lb.products.length} Items • Created {lb.createdAt}</p>
                                    <div className="flex gap-2 text-[10px] font-bold text-gray-600 mb-4">
                                        <span className="bg-gray-50 px-2 py-1 rounded">Shared: {lb.sharedCount}</span>
                                        <span className="bg-green-50 text-green-700 px-2 py-1 rounded">Conv: {lb.conversionRate}%</span>
                                    </div>
                                    <button className="w-full border border-gray-200 text-gray-700 py-2 rounded-lg text-xs font-bold hover:bg-gray-50 flex items-center justify-center gap-2">
                                        <Send size={12}/> Share to Client
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* LOOKBOOK BUILDER MODAL */}
            {showLookbookBuilder && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4 animate-fade-in">
                    <div className="bg-white rounded-3xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden shadow-2xl">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <div>
                                <h3 className="font-bold text-lg text-gray-900">Lookbook Creator</h3>
                                <p className="text-xs text-gray-500">Select items to curate a style.</p>
                            </div>
                            <div className="flex gap-3">
                                <button onClick={() => setShowLookbookBuilder(false)} className="px-4 py-2 text-xs font-bold text-gray-500 hover:bg-gray-200 rounded-lg">Cancel</button>
                                <button onClick={handleCreateLookbook} className="px-6 py-2 bg-black text-white text-xs font-bold rounded-lg hover:bg-gray-800 shadow-lg">Save Lookbook</button>
                            </div>
                        </div>
                        
                        <div className="flex flex-1 overflow-hidden">
                            {/* Product Selector */}
                            <div className="w-2/3 p-6 overflow-y-auto bg-white border-r border-gray-100">
                                <div className="mb-6">
                                    <input 
                                        type="text" 
                                        placeholder="Lookbook Title (e.g. Summer Vacation Edit)" 
                                        className="w-full text-xl font-bold border-b border-gray-200 pb-2 focus:outline-none focus:border-black"
                                        value={newLookbookTitle}
                                        onChange={(e) => setNewLookbookTitle(e.target.value)}
                                        autoFocus
                                    />
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                    {MOCK_PRODUCTS.map(product => (
                                        <div 
                                            key={product.id} 
                                            onClick={() => toggleProductSelection(product.id)}
                                            className={`rounded-xl border p-2 cursor-pointer transition-all ${selectedProducts.includes(product.id) ? 'border-blue-500 ring-2 ring-blue-100 bg-blue-50' : 'border-gray-100 hover:border-gray-300'}`}
                                        >
                                            <div className="relative">
                                                <img src={product.image} className="w-full h-32 object-cover rounded-lg bg-gray-100 mb-2"/>
                                                {selectedProducts.includes(product.id) && (
                                                    <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1"><CheckCircle size={12}/></div>
                                                )}
                                            </div>
                                            <p className="text-xs font-bold text-gray-900 line-clamp-1">{product.name}</p>
                                            <p className="text-[10px] text-gray-500">Rp {product.price.toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Preview Canvas */}
                            <div className="w-1/3 bg-gray-50 p-6 overflow-y-auto flex flex-col items-center">
                                <div className="w-[280px] bg-white rounded-[40px] border-8 border-gray-900 shadow-2xl overflow-hidden min-h-[500px] flex flex-col">
                                    <div className="bg-gray-100 h-8 w-full border-b border-gray-200 mb-2"></div>
                                    <div className="flex-1 p-4 space-y-4">
                                        <div className="text-center mb-6">
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Mandjha Personal Styling</p>
                                            <h4 className="font-serif text-xl mt-1">{newLookbookTitle || 'Untitled Lookbook'}</h4>
                                        </div>
                                        
                                        <div className="grid grid-cols-2 gap-2">
                                            {selectedProducts.map(pid => {
                                                const p = MOCK_PRODUCTS.find(pr => pr.id === pid);
                                                return p ? (
                                                    <img key={pid} src={p.image} className="w-full aspect-square object-cover rounded-lg"/>
                                                ) : null;
                                            })}
                                        </div>

                                        {selectedProducts.length > 0 && (
                                            <div className="mt-8 text-center">
                                                <p className="text-xs text-gray-500 mb-2">Curated for you by Sari</p>
                                                <button className="bg-black text-white px-6 py-2 rounded-full text-xs font-bold w-full">Shop This Look</button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <p className="text-xs text-gray-400 font-bold mt-4 uppercase tracking-widest">Mobile Preview</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
