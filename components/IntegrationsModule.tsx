
import React, { useState } from 'react';
import { CreditCard, Book, Truck, Printer, Globe, ToggleLeft, ToggleRight, Settings, CheckCircle, AlertTriangle, Building2, Key, Save, PlayCircle, Zap } from 'lucide-react';
import { MOCK_INTEGRATIONS_CONFIG, MOCK_WAREHOUSES, MOCK_PRODUCTS } from '../constants';
import { IntegrationConfig, SaleRecord } from '../types';

interface IntegrationsModuleProps {
    onSimulateIncomingOrder?: (sale: SaleRecord) => void;
}

export const IntegrationsModule: React.FC<IntegrationsModuleProps> = ({ onSimulateIncomingOrder }) => {
    const [integrations, setIntegrations] = useState(MOCK_INTEGRATIONS_CONFIG);
    const [selectedStore, setSelectedStore] = useState(MOCK_WAREHOUSES[0].id); // Defaults to HQ
    const [configuringId, setConfiguringId] = useState<string | null>(null);
    
    // API Key Form State
    const [apiForm, setApiForm] = useState({ shopId: '', appKey: '', appSecret: '' });

    // Webhook Simulator State
    const [simulating, setSimulating] = useState(false);

    const filteredIntegrations = integrations.filter(i => !i.storeId || i.storeId === selectedStore);

    const toggleIntegration = (id: string) => {
        setIntegrations(prev => prev.map(item => {
            if (item.id === id && item.storeId === selectedStore) {
                return { ...item, status: item.status === 'Connected' ? 'Disconnected' : 'Connected' };
            }
            return item;
        }));
    };

    const handleConfigure = (integration: IntegrationConfig) => {
        setApiForm({
            shopId: integration.credentials?.shopId || '',
            appKey: integration.credentials?.appKey || '',
            appSecret: integration.credentials?.appSecret || ''
        });
        setConfiguringId(integration.id);
    };

    const saveConfiguration = () => {
        setIntegrations(prev => prev.map(item => {
            if (item.id === configuringId && item.storeId === selectedStore) {
                return { 
                    ...item, 
                    credentials: { ...apiForm },
                    status: 'Connected' 
                };
            }
            return item;
        }));
        setConfiguringId(null);
        alert('API Credentials Saved Successfully!');
    };

    const simulateIncomingWebhook = (platform: string, storeId: string) => {
        if (!onSimulateIncomingOrder) return;
        setSimulating(true);

        // Find the Shop ID for this store
        const config = integrations.find(i => i.id === platform && i.storeId === storeId);
        const shopId = config?.credentials?.shopId || `MOCK-${storeId.toUpperCase()}`;
        const randomProduct = MOCK_PRODUCTS[Math.floor(Math.random() * MOCK_PRODUCTS.length)];
        const orderId = `${platform === 'tiktok' ? 'TT' : 'SHP'}-${Math.floor(Math.random() * 100000)}`;

        const newSale: SaleRecord = {
            id: orderId,
            customer: `Online User (${platform})`,
            customerType: 'New',
            salesPerson: 'System Auto-Order', // No specific host for non-live sales
            channel: platform === 'tiktok' ? 'TikTok Shop' : 'Shopee Mall',
            date: new Date().toLocaleDateString('id-ID'),
            time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            total: randomProduct.price,
            profit: randomProduct.price - randomProduct.costPrice,
            status: 'Diproses',
            paymentStatus: 'Paid', // Marketplace orders usually paid upfront
            paymentMethod: 'Marketplace Wallet',
            items: 1,
            warehouse: storeId, // <--- CRITICAL: ASSIGNED TO SPECIFIC STORE
            isLiveSale: false, // <--- CRITICAL: NOT LIVE
            products: [{
                name: randomProduct.name,
                sku: randomProduct.sku,
                variant: 'Standard',
                qty: 1,
                price: randomProduct.price
            }]
        };

        setTimeout(() => {
            onSimulateIncomingOrder(newSale);
            setSimulating(false);
            alert(`New Order ${orderId} received from ${platform.toUpperCase()}!\nAssigned to Store: ${storeId}\nShop ID: ${shopId}`);
        }, 1000);
    };

    const getIcon = (iconName: string) => {
        switch(iconName) {
            case 'CreditCard': return <CreditCard size={24}/>;
            case 'Book': return <Book size={24}/>;
            case 'Truck': return <Truck size={24}/>;
            case 'Printer': return <Printer size={24}/>;
            default: return <Globe size={24}/>;
        }
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Ecosystem Integrations</h2>
                    <p className="text-sm text-gray-500">Connect with Banks, Logistics, and Marketplaces per store.</p>
                </div>
                
                <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-xl border border-gray-200">
                    <Building2 className="text-gray-400 ml-2" size={18} />
                    <select 
                        value={selectedStore} 
                        onChange={(e) => setSelectedStore(e.target.value)}
                        className="bg-transparent text-sm font-bold text-gray-900 outline-none cursor-pointer pr-4"
                    >
                        {MOCK_WAREHOUSES.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                    </select>
                </div>
            </div>

            {/* WEBHOOK SIMULATOR PANEL */}
            <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl relative overflow-hidden">
                <div className="flex justify-between items-center relative z-10">
                    <div>
                        <h3 className="text-lg font-bold text-indigo-900 flex items-center gap-2"><Zap size={18}/> Webhook Simulator</h3>
                        <p className="text-xs text-indigo-600 mt-1">Test auto-assignment logic for non-live orders.</p>
                    </div>
                    <div className="flex gap-2">
                        <button 
                            onClick={() => simulateIncomingWebhook('tiktok', selectedStore)}
                            disabled={simulating}
                            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 flex items-center gap-2"
                        >
                            {simulating ? 'Processing...' : <><PlayCircle size={14}/> Test TikTok Order</>}
                        </button>
                        <button 
                            onClick={() => simulateIncomingWebhook('shopee', selectedStore)}
                            disabled={simulating}
                            className="bg-orange-500 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-200 flex items-center gap-2"
                        >
                            {simulating ? 'Processing...' : <><PlayCircle size={14}/> Test Shopee Order</>}
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Always show core integrations option for every store to simulate availability */}
                {['tiktok', 'shopee', 'tokopedia'].map(platform => {
                    // Check if already configured for this store
                    const existing = integrations.find(i => i.id === platform && i.storeId === selectedStore);
                    const displayItem = existing || {
                        id: platform,
                        name: platform === 'tiktok' ? 'TikTok Shop' : platform === 'shopee' ? 'Shopee' : 'Tokopedia',
                        category: 'Marketplace',
                        status: 'Disconnected',
                        description: `Sync products & live sales for ${platform}.`,
                        iconName: 'Globe',
                        storeId: selectedStore
                    } as IntegrationConfig;

                    return (
                        <div key={displayItem.id} className={`p-6 rounded-2xl border transition-all duration-300 ${displayItem.status === 'Connected' ? 'bg-white border-green-200 shadow-sm' : 'bg-gray-50 border-gray-200'}`}>
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-xl ${displayItem.status === 'Connected' ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-200 text-gray-500'}`}>
                                    {getIcon(displayItem.iconName)}
                                </div>
                                {displayItem.status === 'Connected' && (
                                    <button onClick={() => toggleIntegration(displayItem.id)} className="transition-colors text-gray-400 hover:text-gray-600">
                                        <ToggleRight size={32} className="text-green-500"/>
                                    </button>
                                )}
                            </div>
                            
                            <h3 className="text-lg font-bold text-gray-900 mb-1">{displayItem.name}</h3>
                            <p className="text-xs text-gray-500 min-h-[40px] mb-4 leading-relaxed">{displayItem.description}</p>
                            
                            {configuringId === displayItem.id ? (
                                <div className="space-y-3 bg-white p-4 rounded-xl border border-blue-100 shadow-inner animate-fade-in">
                                    <h4 className="text-xs font-bold text-blue-600 flex items-center gap-1"><Key size={12}/> API Credentials</h4>
                                    <input 
                                        type="text" placeholder="Shop ID (e.g. ID-TT-GI-001)" 
                                        className="w-full text-xs p-2 border border-gray-200 rounded-lg font-mono"
                                        value={apiForm.shopId} onChange={e => setApiForm({...apiForm, shopId: e.target.value})}
                                    />
                                    <input 
                                        type="text" placeholder="App Key / Client ID" 
                                        className="w-full text-xs p-2 border border-gray-200 rounded-lg"
                                        value={apiForm.appKey} onChange={e => setApiForm({...apiForm, appKey: e.target.value})}
                                    />
                                    <input 
                                        type="password" placeholder="App Secret" 
                                        className="w-full text-xs p-2 border border-gray-200 rounded-lg"
                                        value={apiForm.appSecret} onChange={e => setApiForm({...apiForm, appSecret: e.target.value})}
                                    />
                                    <div className="flex gap-2 mt-2">
                                        <button onClick={saveConfiguration} className="flex-1 bg-blue-600 text-white text-xs py-1.5 rounded-lg font-bold hover:bg-blue-700">Save</button>
                                        <button onClick={() => setConfiguringId(null)} className="flex-1 bg-gray-100 text-gray-600 text-xs py-1.5 rounded-lg font-bold hover:bg-gray-200">Cancel</button>
                                    </div>
                                </div>
                            ) : (
                                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                                    <div className="flex flex-col">
                                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded w-fit ${displayItem.status === 'Connected' ? 'bg-green-50 text-green-600' : 'bg-gray-200 text-gray-500'}`}>
                                            {displayItem.status}
                                        </span>
                                        {displayItem.credentials?.shopId && <span className="text-[9px] text-gray-400 mt-1 font-mono">{displayItem.credentials.shopId}</span>}
                                    </div>
                                    <button 
                                        onClick={() => handleConfigure(displayItem)} 
                                        className="text-gray-400 hover:text-blue-600 transition-colors flex items-center gap-1 text-xs font-bold"
                                    >
                                        <Settings size={14}/> {displayItem.status === 'Connected' ? 'Edit' : 'Connect'}
                                    </button>
                                </div>
                            )}
                        </div>
                    );
                })}

                {/* Other Integrations (Hardware, etc) */}
                {filteredIntegrations.filter(i => i.category !== 'Marketplace').map((item) => (
                    <div key={item.id} className={`p-6 rounded-2xl border transition-all duration-300 ${item.status === 'Connected' ? 'bg-white border-green-200 shadow-sm' : 'bg-gray-50 border-gray-200 opacity-80'}`}>
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-xl ${item.status === 'Connected' ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-200 text-gray-500'}`}>
                                {getIcon(item.iconName)}
                            </div>
                            <button onClick={() => toggleIntegration(item.id)} className="transition-colors text-gray-400 hover:text-gray-600">
                                {item.status === 'Connected' ? <ToggleRight size={32} className="text-green-500"/> : <ToggleLeft size={32}/>}
                            </button>
                        </div>
                        
                        <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                        <p className="text-xs text-gray-500 min-h-[40px] mb-4 leading-relaxed">{item.description}</p>
                        
                        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${item.status === 'Connected' ? 'bg-green-50 text-green-600' : 'bg-gray-200 text-gray-500'}`}>
                                {item.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
