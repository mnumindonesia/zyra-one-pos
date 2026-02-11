
import React, { useState, useMemo, useEffect } from 'react';
import { 
    DollarSign, Calendar, Filter, CheckCircle, AlertCircle, 
    ArrowRight, Wallet, Banknote, RefreshCw, BarChart2,
    PieChart, User, Tag, Download, Printer, Search, X,
    FileSpreadsheet, Share2, FileText, Database, ShieldCheck, ArrowUpRight,
    Store, Plus, Save, TrendingDown, ArrowDownRight, CreditCard, Link as LinkIcon
} from 'lucide-react';
import { SaleRecord, PaymentDetail, StoreSettlement, Invoice } from '../types';
import { PAYMENT_METHODS_DETAILED, SALES_CHANNELS, MOCK_WAREHOUSES, MOCK_INVOICES } from '../constants';
import { API } from '../services/api';
import { ExportService } from '../services/exportService';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

interface FinanceModuleProps {
    sales: SaleRecord[];
    onSettle: (id: string, amount: number, fee: number, ref: string) => void;
    currentWarehouseId?: string;
    currentUserRole?: string;
    currentUserName?: string;
}

export const FinanceModule: React.FC<FinanceModuleProps> = ({ sales, onSettle, currentWarehouseId, currentUserRole, currentUserName }) => {
    const [activeTab, setActiveTab] = useState<'overview' | 'reconciliation' | 'store_settlement' | 'invoicing' | 'accounting' | 'settlement'>('overview');
    
    const availableTabs = [
        { id: 'overview', label: 'Ringkasan & Arus Kas', icon: BarChart2 },
        { id: 'reconciliation', label: 'Rekonsiliasi Bank', icon: LinkIcon },
        { id: 'store_settlement', label: 'Tutup Toko (EOD)', icon: Store },
        { id: 'invoicing', label: 'Faktur & Penagihan', icon: FileText },
        { id: 'settlement', label: 'Pencairan Marketplace', icon: RefreshCw },
        { id: 'accounting', label: 'Laporan Laba Rugi', icon: ShieldCheck } 
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header Tabs */}
            <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex gap-1 overflow-x-auto w-fit">
                {availableTabs.map(tab => (
                    <button 
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
                    >
                        <tab.icon size={16} /> {tab.label}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            {activeTab === 'overview' && <FinanceOverview sales={sales} />}
            {activeTab === 'reconciliation' && <BankReconciliationView />}
            {activeTab === 'store_settlement' && <StoreSettlementView sales={sales} currentWarehouseId={currentWarehouseId} currentUserName={currentUserName} />}
            {activeTab === 'invoicing' && <InvoicingView />}
            {activeTab === 'settlement' && <SettlementView sales={sales} onSettle={onSettle} />}
            {activeTab === 'accounting' && <PandLReport sales={sales} />}
        </div>
    );
};

// ... FinanceOverview, BankReconciliationView, InvoicingView unchanged ...
const FinanceOverview = ({ sales }: { sales: SaleRecord[] }) => {
    // Mock Cash Flow Data
    const cashFlowData = [
        { date: '1 Mar', in: 15000000, out: 5000000 },
        { date: '5 Mar', in: 25000000, out: 12000000 },
        { date: '10 Mar', in: 18000000, out: 8000000 },
        { date: '15 Mar', in: 32000000, out: 15000000 },
        { date: '20 Mar', in: 28000000, out: 10000000 },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Total Kas Masuk (MTD)</p>
                    <h3 className="text-3xl font-black text-green-600">Rp 118.000.000</h3>
                    <p className="text-[10px] text-green-500 font-bold mt-1 flex items-center gap-1"><ArrowUpRight size={12}/> +12% vs bulan lalu</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Total Kas Keluar (MTD)</p>
                    <h3 className="text-3xl font-black text-red-500">Rp 50.000.000</h3>
                    <p className="text-[10px] text-red-400 font-bold mt-1 flex items-center gap-1"><ArrowDownRight size={12}/> -5% (Efisiensi)</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Net Cash Flow</p>
                    <h3 className="text-3xl font-black text-blue-600">Rp 68.000.000</h3>
                    <p className="text-[10px] text-gray-400 font-bold mt-1">Posisi Kas Sehat</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2"><BarChart2 className="text-indigo-500"/> Pemantauan Arus Kas Real-Time</h3>
                    <select className="bg-gray-50 border border-gray-200 text-xs font-bold rounded-lg px-3 py-1.5"><option>Bulan Ini</option></select>
                </div>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={cashFlowData}>
                            <defs>
                                <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2}/>
                                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB"/>
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10}/>
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} tickFormatter={(val) => `${val/1000000}M`}/>
                            <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}}/>
                            <Area type="monotone" dataKey="in" stroke="#10B981" fillOpacity={1} fill="url(#colorIn)" name="Kas Masuk"/>
                            <Area type="monotone" dataKey="out" stroke="#EF4444" fillOpacity={1} fill="url(#colorOut)" name="Kas Keluar"/>
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

const BankReconciliationView = () => {
    // Mock Data for Reconciliation
    const [bankFeed] = useState([
        { id: 'BNK-001', date: '20 Mar', desc: 'TRF E-Banking DB', amount: 1500000, type: 'CR' },
        { id: 'BNK-002', date: '20 Mar', desc: 'QRIS SETTLEMENT', amount: 3250000, type: 'CR' },
        { id: 'BNK-003', date: '20 Mar', desc: 'BIAYA ADM', amount: 7500, type: 'DB' },
    ]);

    const [erpTransactions] = useState([
        { id: 'TRX-998', date: '20 Mar', desc: 'Penjualan #INV-001', amount: 1500000, status: 'Unmatched' },
        { id: 'TRX-999', date: '20 Mar', desc: 'Penjualan #INV-002', amount: 3250000, status: 'Unmatched' },
    ]);

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                <div>
                    <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <LinkIcon className="text-indigo-500" /> Rekonsiliasi Bank Otomatis
                    </h3>
                    <p className="text-sm text-gray-500">Mencocokkan mutasi rekening koran dengan pencatatan sistem.</p>
                </div>
                <div className="flex gap-3 mt-4 md:mt-0">
                    <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-50">Upload Rekening Koran</button>
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-indigo-700 shadow-lg" onClick={() => alert('Auto-match completed! 2 transactions reconciled.')}>Jalankan Auto-Match</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-8 relative">
                {/* Connector Line (Visual) */}
                <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-px bg-gray-200 -translate-x-1/2"></div>
                
                {/* Bank Side */}
                <div className="space-y-4">
                    <h4 className="font-bold text-gray-900 text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Building2Icon size={16} /> Mutasi Bank (BCA)
                    </h4>
                    {bankFeed.map((item) => (
                        <div key={item.id} className="p-4 bg-gray-50 border border-gray-200 rounded-xl flex justify-between items-center group hover:border-indigo-300 transition-colors">
                            <div>
                                <p className="text-xs font-bold text-gray-900">{item.desc}</p>
                                <p className="text-[10px] text-gray-500">{item.date} • Ref: {item.id}</p>
                            </div>
                            <span className={`font-mono font-bold text-sm ${item.type === 'CR' ? 'text-green-600' : 'text-red-500'}`}>
                                {item.type === 'CR' ? '+' : '-'} {item.amount.toLocaleString()}
                            </span>
                        </div>
                    ))}
                </div>

                {/* ERP Side */}
                <div className="space-y-4">
                    <h4 className="font-bold text-gray-900 text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Database size={16} /> Pencatatan Sistem
                    </h4>
                    {erpTransactions.map((item) => (
                        <div key={item.id} className="p-4 bg-white border border-gray-200 rounded-xl flex justify-between items-center group hover:border-indigo-300 transition-colors shadow-sm">
                            <div>
                                <p className="text-xs font-bold text-gray-900">{item.desc}</p>
                                <p className="text-[10px] text-gray-500">{item.date} • Ref: {item.id}</p>
                            </div>
                            <div className="text-right">
                                <span className="font-mono font-bold text-sm text-gray-900 block">
                                    {item.amount.toLocaleString()}
                                </span>
                                <span className="text-[10px] text-orange-500 font-bold bg-orange-50 px-2 py-0.5 rounded-full">Match Found?</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Helper icon for Bank
const Building2Icon = ({ size }: { size: number }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>
);

const InvoicingView = () => {
    const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-900">Manajemen Faktur & Penagihan</h3>
                    <p className="text-sm text-gray-500">Kelola invoice B2B dan piutang pelanggan.</p>
                </div>
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-indigo-700">
                    <Plus size={14}/> Buat Faktur Baru
                </button>
            </div>

            <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] tracking-widest">
                    <tr>
                        <th className="px-4 py-3">No. Faktur</th>
                        <th className="px-4 py-3">Pelanggan</th>
                        <th className="px-4 py-3">Jatuh Tempo</th>
                        <th className="px-4 py-3 text-right">Nilai Tagihan</th>
                        <th className="px-4 py-3 text-center">Status</th>
                        <th className="px-4 py-3 text-right">Aksi</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {invoices.map(inv => (
                        <tr key={inv.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-3 font-mono font-bold text-indigo-600">{inv.id}</td>
                            <td className="px-4 py-3 font-bold text-gray-900">{inv.customerName}</td>
                            <td className="px-4 py-3 text-gray-500 text-xs">{inv.dueDate}</td>
                            <td className="px-4 py-3 text-right font-bold text-gray-900">Rp {inv.amount.toLocaleString()}</td>
                            <td className="px-4 py-3 text-center">
                                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase border ${
                                    inv.status === 'Paid' ? 'bg-green-50 text-green-600 border-green-200' :
                                    inv.status === 'Overdue' ? 'bg-red-50 text-red-600 border-red-200' :
                                    'bg-orange-50 text-orange-600 border-orange-200'
                                }`}>
                                    {inv.status}
                                </span>
                            </td>
                            <td className="px-4 py-3 text-right">
                                {inv.status !== 'Paid' && (
                                    <button className="text-xs font-bold text-indigo-600 hover:underline">Kirim Pengingat</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const PandLReport = ({ sales }: { sales: SaleRecord[] }) => {
    const revenue = sales.reduce((acc, s) => acc + s.total, 0);
    const cogs = revenue * 0.45; // Simulated 45% COGS
    const grossProfit = revenue - cogs;
    const opex = 25000000; // Mock operational expense
    const netProfit = grossProfit - opex;

    const handlePrintPDF = () => {
        const data = [
            { item: 'Pendapatan Penjualan', amount: `Rp ${revenue.toLocaleString()}` },
            { item: 'Harga Pokok Penjualan (HPP)', amount: `(Rp ${cogs.toLocaleString()})` },
            { item: 'LABA KOTOR', amount: `Rp ${grossProfit.toLocaleString()}` },
            { item: 'Beban Operasional', amount: `(Rp ${opex.toLocaleString()})` },
            { item: 'LABA BERSIH (NET PROFIT)', amount: `Rp ${netProfit.toLocaleString()}` },
        ];
        
        ExportService.exportToPDF(
            [{ header: 'Keterangan', dataKey: 'item' }, { header: 'Nilai', dataKey: 'amount' }],
            data,
            'Laporan_Laba_Rugi',
            'Laporan Laba Rugi (P&L)'
        );
    };

    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 animate-fade-in max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-6">
                <div>
                    <h2 className="text-2xl font-black text-gray-900">Laporan Laba Rugi (P&L)</h2>
                    <p className="text-sm text-gray-500">Periode: Maret 2024</p>
                </div>
                <button 
                    onClick={handlePrintPDF}
                    className="flex items-center gap-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-200"
                >
                    <Printer size={16}/> Cetak Laporan
                </button>
            </div>

            <div className="space-y-2">
                <div className="flex justify-between items-center py-2">
                    <span className="font-bold text-gray-700">Pendapatan Penjualan</span>
                    <span className="font-bold text-gray-900">Rp {revenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-bold text-red-500">Harga Pokok Penjualan (HPP)</span>
                    <span className="font-bold text-red-500">(Rp {cogs.toLocaleString()})</span>
                </div>
                
                <div className="flex justify-between items-center py-4 bg-gray-50 px-4 rounded-xl">
                    <span className="font-black text-gray-900 uppercase">Laba Kotor</span>
                    <span className="font-black text-xl text-gray-900">Rp {grossProfit.toLocaleString()}</span>
                </div>

                <div className="py-4 space-y-2">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Beban Operasional</p>
                    <div className="flex justify-between items-center text-sm text-gray-600">
                        <span>Gaji Karyawan</span>
                        <span>(Rp 15.000.000)</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-600">
                        <span>Sewa & Utilitas</span>
                        <span>(Rp 5.000.000)</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-600">
                        <span>Pemasaran</span>
                        <span>(Rp 5.000.000)</span>
                    </div>
                </div>

                <div className="flex justify-between items-center py-6 bg-indigo-600 text-white px-6 rounded-2xl shadow-lg mt-4">
                    <div>
                        <span className="font-black uppercase tracking-widest text-sm text-indigo-200 block">Laba Bersih (Net Profit)</span>
                        <span className="text-[10px] text-indigo-200 font-bold">Margin: {((netProfit/revenue)*100).toFixed(1)}%</span>
                    </div>
                    <span className="font-black text-3xl">Rp {netProfit.toLocaleString()}</span>
                </div>
            </div>
        </div>
    );
};

// ... StoreSettlementView and SettlementView unchanged ...
const StoreSettlementView = ({ sales, currentWarehouseId, currentUserName }: { sales: SaleRecord[], currentWarehouseId?: string, currentUserName?: string }) => {
    // Determine which store is being viewed. If HQ, allow selection.
    const isHQ = !currentWarehouseId || currentWarehouseId === 'w_ho';
    const [selectedStoreId, setSelectedStoreId] = useState(currentWarehouseId && !isHQ ? currentWarehouseId : MOCK_WAREHOUSES[1].id);
    const [settlementDate, setSettlementDate] = useState(new Date().toISOString().slice(0, 10));
    
    // Settlement Form State
    const [actualCash, setActualCash] = useState<number>(0);
    const [notes, setNotes] = useState('');
    const [existingSettlement, setExistingSettlement] = useState<StoreSettlement | null>(null);

    // Load existing settlements
    useEffect(() => {
        API.getSettlements().then(settlements => {
            const found = settlements.find(s => s.warehouseId === selectedStoreId && s.date === settlementDate);
            setExistingSettlement(found || null);
            if (found) {
                setActualCash(found.cashRemitted);
                setNotes(found.notes || '');
            } else {
                setActualCash(0);
                setNotes('');
            }
        });
    }, [selectedStoreId, settlementDate]);

    // Filter Sales by Store & Date
    const dailySales = useMemo(() => {
        return sales.filter(s => {
            // Normalize dates to YYYY-MM-DD for comparison
            const saleDate = new Date(s.date.split('/').reverse().join('-')).toISOString().slice(0,10); 
            // Handle both DD/MM/YYYY format from mock and potential ISO from input
            const sDate = s.date.includes('/') ? s.date : new Date(s.date).toLocaleDateString('id-ID');
            const targetDate = new Date(settlementDate).toLocaleDateString('id-ID');
            
            return s.warehouse === selectedStoreId && sDate === targetDate;
        });
    }, [sales, selectedStoreId, settlementDate]);

    // Calculate System Totals
    const systemTotals = useMemo(() => {
        return dailySales.reduce((acc, sale) => {
            acc.total += sale.total;
            // Identify Cash Transactions
            const isCash = sale.paymentMethod === 'Tunai' || sale.paymentMethod === 'Cash';
            if (isCash) {
                acc.cash += sale.total;
            } else {
                acc.nonCash += sale.total;
            }
            return acc;
        }, { total: 0, cash: 0, nonCash: 0 });
    }, [dailySales]);

    const variance = actualCash - systemTotals.cash;

    const handleSubmit = async () => {
        if(confirm(`Kirim Settlement untuk ${selectedStoreId}? \nTotal Selisih: Rp ${variance.toLocaleString()}`)) {
            const newSettlement: StoreSettlement = {
                id: `SET-${Date.now()}`,
                date: settlementDate,
                warehouseId: selectedStoreId,
                warehouseName: MOCK_WAREHOUSES.find(w => w.id === selectedStoreId)?.name || 'Unknown',
                managerName: currentUserName || 'System',
                totalSales: systemTotals.total,
                cashSales: systemTotals.cash,
                nonCashSales: systemTotals.nonCash,
                transactionCount: dailySales.length,
                cashOnHand: actualCash, // Assuming full remittance for simplicity
                cashRemitted: actualCash,
                expenses: 0,
                variance: variance,
                notes: notes,
                status: 'Submitted',
                submittedAt: new Date().toISOString()
            };

            await API.createSettlement(newSettlement);
            setExistingSettlement(newSettlement);
            alert("Settlement Berhasil Dikirim ke Pusat.");
        }
    };

    const currentWarehouse = MOCK_WAREHOUSES.find(w => w.id === selectedStoreId);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
            {/* Left Panel: Configuration & Input */}
            <div className="lg:col-span-1 space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Store size={18} className="text-indigo-500"/> Detail Settlement
                    </h3>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Toko / Outlet</label>
                            <select 
                                value={selectedStoreId} 
                                onChange={(e) => { setSelectedStoreId(e.target.value); }}
                                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-gray-900 outline-none focus:border-indigo-500"
                                disabled={!isHQ} 
                            >
                                {MOCK_WAREHOUSES.filter(w => w.id !== 'w_ho').map(w => (
                                    <option key={w.id} value={w.id}>{w.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Tanggal Closing</label>
                            <input 
                                type="date" 
                                value={settlementDate}
                                onChange={(e) => { setSettlementDate(e.target.value); }}
                                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-gray-900 outline-none focus:border-indigo-500"
                            />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Wallet size={18} className="text-green-600"/> Setoran Tunai
                    </h3>
                    
                    <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl mb-4">
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-bold text-blue-600 uppercase">Kas Sistem</span>
                            <span className="text-lg font-black text-blue-900">Rp {systemTotals.cash.toLocaleString()}</span>
                        </div>
                        <p className="text-[10px] text-blue-500">Ekspektasi uang tunai dari penjualan.</p>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Uang Fisik (Setor Bank)</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">Rp</span>
                                <input 
                                    type="number" 
                                    value={actualCash || ''}
                                    onChange={(e) => setActualCash(Number(e.target.value))}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl font-bold text-gray-900 outline-none focus:border-green-500"
                                    placeholder="0"
                                    disabled={!!existingSettlement}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Catatan / Keterangan</label>
                            <textarea 
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                className="w-full p-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-500 h-24 resize-none"
                                placeholder="Jelaskan jika ada selisih..."
                                disabled={!!existingSettlement}
                            ></textarea>
                        </div>

                        {actualCash > 0 && (
                            <div className={`p-3 rounded-xl border flex justify-between items-center ${variance === 0 ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
                                <span className="text-xs font-bold uppercase">Selisih</span>
                                <span className="font-bold">Rp {variance.toLocaleString()}</span>
                            </div>
                        )}

                        {!existingSettlement ? (
                            <button 
                                onClick={handleSubmit}
                                className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold shadow-lg hover:bg-black transition-all flex items-center justify-center gap-2"
                            >
                                <Save size={16}/> Kirim Laporan
                            </button>
                        ) : (
                            <div className="space-y-2">
                                <button disabled className="w-full py-3 bg-green-100 text-green-700 border border-green-200 rounded-xl font-bold flex items-center justify-center gap-2">
                                    <CheckCircle size={16}/> Dikirim oleh {existingSettlement.managerName}
                                </button>
                                <p className="text-[10px] text-center text-gray-400">Waktu: {new Date(existingSettlement.submittedAt).toLocaleString()}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Right Panel: Summary & Transactions */}
            <div className="lg:col-span-2 space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">Ringkasan {currentWarehouse?.name}</h2>
                            <p className="text-sm text-gray-500">{new Date(settlementDate).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Total Pendapatan</p>
                            <p className="text-3xl font-black text-indigo-600">Rp {systemTotals.total.toLocaleString()}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Non-Tunai (QRIS/Kartu)</p>
                            <p className="text-lg font-bold text-gray-900">Rp {systemTotals.nonCash.toLocaleString()}</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Jumlah Transaksi</p>
                            <p className="text-lg font-bold text-gray-900">{dailySales.length}</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Rata-rata Keranjang</p>
                            <p className="text-lg font-bold text-gray-900">Rp {dailySales.length > 0 ? (systemTotals.total / dailySales.length).toLocaleString(undefined, {maximumFractionDigits:0}) : 0}</p>
                        </div>
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-gray-200">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-600 font-bold text-xs uppercase tracking-wider">
                                <tr>
                                    <th className="px-4 py-3">Waktu</th>
                                    <th className="px-4 py-3">ID Transaksi</th>
                                    <th className="px-4 py-3">Pelanggan</th>
                                    <th className="px-4 py-3">Metode</th>
                                    <th className="px-4 py-3 text-right">Jumlah</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {dailySales.length > 0 ? (
                                    dailySales.map(sale => (
                                        <tr key={sale.id} className="hover:bg-gray-50">
                                            <td className="px-4 py-3 text-gray-500 font-mono text-xs">{sale.time}</td>
                                            <td className="px-4 py-3 font-bold text-gray-900">{sale.id}</td>
                                            <td className="px-4 py-3 text-gray-700">{sale.customer}</td>
                                            <td className="px-4 py-3">
                                                <span className={`text-[10px] font-bold px-2 py-1 rounded border ${sale.paymentMethod === 'Tunai' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-blue-50 text-blue-700 border-blue-100'}`}>
                                                    {sale.paymentMethod}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-right font-bold text-gray-900">Rp {sale.total.toLocaleString()}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-4 py-8 text-center text-gray-400">Tidak ada transaksi ditemukan untuk tanggal ini.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SettlementView = ({ sales, onSettle }: { sales: SaleRecord[], onSettle: any }) => {
    const [selectedSale, setSelectedSale] = useState<SaleRecord | null>(null);
    const [adminFee, setAdminFee] = useState<string>('');
    const [refNumber, setRefNumber] = useState('');

    const unsettledSales = sales.filter(s => 
        (s.channel.includes('TikTok') || s.channel.includes('Shopee') || s.channel.includes('Tokopedia')) && 
        s.paymentStatus === 'Unsettled'
    );

    const totalUnsettled = unsettledSales.reduce((acc, s) => acc + s.total, 0);

    const handleSettle = () => {
        if (selectedSale && adminFee && refNumber) {
            onSettle(selectedSale.id, selectedSale.total, Number(adminFee), refNumber);
            setSelectedSale(null);
            setAdminFee('');
            setRefNumber('');
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">Piutang Marketplace</h3>
                        <p className="text-sm text-gray-500">Kelola Dana Tertahan (Pending H+3)</p>
                    </div>
                    <div className="bg-orange-50 text-orange-600 px-4 py-2 rounded-xl font-bold border border-orange-100 flex items-center gap-2">
                        <AlertCircle size={16}/> Total Pending: Rp {totalUnsettled.toLocaleString()}
                    </div>
                </div>

                <div className="space-y-3">
                    {unsettledSales.length === 0 ? (
                        <div className="text-center py-10 text-gray-400 font-medium">Tidak ada transaksi tertahan.</div>
                    ) : (
                        unsettledSales.map(sale => (
                            <div key={sale.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-300 transition-all group cursor-pointer" onClick={() => setSelectedSale(sale)}>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className={`text-xs font-bold bg-white px-2 py-0.5 rounded border border-gray-200 ${sale.channel.includes('TikTok') ? 'text-black' : 'text-orange-500'}`}>{sale.channel}</span>
                                        <span className="text-xs text-gray-500 font-mono">{sale.date}</span>
                                    </div>
                                    <p className="text-sm font-bold text-gray-900">{sale.id} - {sale.customer}</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="font-bold text-gray-900 text-sm">Rp {sale.total.toLocaleString()}</p>
                                        <p className="text-[10px] text-orange-500 font-bold">Tertahan</p>
                                    </div>
                                    <ArrowRight size={16} className="text-gray-400"/>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Settle Action Panel */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Proses Pencairan</h3>
                {selectedSale ? (
                    <div className="space-y-4 animate-fade-in">
                        <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                            <div className="flex justify-between mb-1">
                                <p className="text-xs text-blue-600 font-bold uppercase">Transaksi Terpilih</p>
                                <p className="text-xs text-blue-600 font-bold">{selectedSale.channel}</p>
                            </div>
                            <p className="font-bold text-gray-900 text-lg">{selectedSale.id}</p>
                            <p className="text-sm text-gray-600">Nilai Kotor: <span className="font-bold">Rp {selectedSale.total.toLocaleString()}</span></p>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Biaya Admin / Platform</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">Rp</span>
                                <input 
                                    type="number" 
                                    value={adminFee}
                                    onChange={(e) => setAdminFee(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-xl font-bold focus:border-blue-500 outline-none"
                                    placeholder="cth. 25000"
                                />
                            </div>
                            <p className="text-xs text-gray-400 mt-1">Potongan biaya dari marketplace.</p>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">No. Ref Pencairan</label>
                            <input 
                                type="text" 
                                value={refNumber}
                                onChange={(e) => setRefNumber(e.target.value)}
                                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl font-bold focus:border-blue-500 outline-none uppercase"
                                placeholder="TRF-XXXX-XXXX"
                            />
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-sm font-bold text-gray-600">Bersih Diterima</span>
                                <span className="text-xl font-black text-green-600">
                                    Rp {(selectedSale.total - Number(adminFee)).toLocaleString()}
                                </span>
                            </div>
                            <button 
                                onClick={handleSettle}
                                disabled={!adminFee || !refNumber}
                                className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all disabled:opacity-50"
                            >
                                Konfirmasi Pencairan
                            </button>
                            <button onClick={() => setSelectedSale(null)} className="w-full py-3 text-gray-500 font-bold text-xs mt-2 hover:text-red-500">Batal</button>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-10 text-gray-400">
                        <RefreshCw size={48} className="mx-auto mb-4 opacity-20"/>
                        <p className="text-sm">Pilih transaksi dari daftar untuk memproses pencairan.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
