
import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, ShoppingCart, Package, Users, FileText, 
  Settings, LogOut, Hexagon, Bell, Search, Menu, X,
  ChevronDown, Store, Shield, Map, Activity, 
  Briefcase, TrendingUp, Scissors, Truck, RefreshCw, Lock,
  Globe, Megaphone, Puzzle, User as UserIcon, Wallet, 
  ClipboardList, ArrowRightLeft, Banknote, Clock, DollarSign,
  BarChart3, Sparkles, Heart, MessageCircle, Link as LinkIcon,
  Video, CheckCircle, Save, Plus, Camera, Image as ImageIcon,
  Trophy, Smartphone, Database, Upload, LineChart, Wifi
} from 'lucide-react';
import { Login } from './components/Login';
import { SaaSAdmin } from './components/SaaSAdmin';
import { Dashboard } from './components/Dashboard';
import { POS, ShiftManager } from './components/POS';
import { GenericTable } from './components/GenericTable';
import { FinanceModule } from './components/FinanceModule';
import { GodModeDashboard } from './components/GodModeDashboard'; 
import { SupplyChainModule } from './components/SupplyChainModule'; 
import { AccessControlModule } from './components/AccessControlModule'; 
import { InventoryTransferModule } from './components/InventoryTransferModule'; 
import { BranchReportingModule } from './components/BranchReportingModule'; 
import { AIAnalyticsModule } from './components/FashionAnalytics'; 
import { CRMModule } from './components/CRMModule';
import { IntegrationsModule } from './components/IntegrationsModule';
import { SupportModule } from './components/SupportModule';
import { LiveCommerce } from './components/LiveCommerce';
import { QualityControl } from './components/QualityControl';
import { StaffGamification } from './components/StaffGamification';
import { ClientelingModule } from './components/ClientelingModule';
import { HRModule } from './components/HRModule'; 
import { InventoryAnalytics } from './components/InventoryAnalytics';
import { MarketingModule } from './components/MarketingModule'; 
import { SmartStoreModule } from './components/SmartStoreModule'; 
import { LandingPage } from './components/LandingPage';
import { API } from './services/api'; 
import { MOCK_INTEGRATIONS, MOCK_PROMOTIONS, MOCK_EXPENSES, MOCK_ADDONS, MOCK_ATTENDANCE, MOCK_PAYROLL, MOCK_SHIFTS, MOCK_PETTY_CASH, DASHBOARD_DATA, MOCK_STOCK_MUTATIONS, MOCK_ROLES, MOCK_TRANSFER_REQUESTS, MOCK_SUPPLIERS, MOCK_PURCHASES, MOCK_CASH_DEPOSITS, MOCK_TENANTS } from './constants';
import { Tenant, User, SaleRecord, Ad, Product, Adjustment, Attendance, Integration, Promotion, Expense, Customer, Payroll, Warehouse, Shift, PettyCashTransaction, StockTransferRequest, Supplier } from './types';

// --- NAV STRUCTURE DEFINITION ---

type ModuleId = 'dashboard' | 'pos' | 'inventory' | 'finance' | 'marketing' | 'smart_store' | 'production' | 'hr_admin' | 'god_mode';

interface SubModule {
    id: string;
    label: string;
    icon?: React.ElementType;
    roles?: string[]; 
    requiredAddon?: string; 
}

interface Module {
    id: ModuleId;
    label: string;
    icon: React.ElementType;
    gradient: string; // Updated to gradient class
    subModules: SubModule[];
    roles?: string[]; 
    requiredAddon?: string; 
}

const NAV_STRUCTURE: Module[] = [
    {
        id: 'god_mode',
        label: 'Eksekutif',
        icon: Shield,
        gradient: 'from-violet-600 to-fuchsia-600',
        roles: ['Owner'],
        subModules: [
            { id: 'god_dashboard', label: 'War Room' },
            { id: 'branch_reporting', label: 'Performa Cabang' },
        ]
    },
    {
        id: 'dashboard',
        label: 'Dashboard',
        icon: LayoutDashboard,
        gradient: 'from-indigo-500 to-blue-500',
        roles: ['Owner', 'Store Manager', 'Finance Manager', 'Area Manager', 'Warehouse', 'General Manager', 'HRD', 'Digital Marketing', 'Head of Warehouse', 'Visual Merchandiser'],
        subModules: [
            { id: 'overview', label: 'Ringkasan' },
            { id: 'analytics_fashion', label: 'Prediksi AI', icon: Sparkles, requiredAddon: 'addon_ai' }, 
            { id: 'reports_analytics', label: 'Analitik' },
            { id: 'vm_display', label: 'Visual Merchandising', icon: Camera }, 
        ]
    },
    {
        id: 'pos',
        label: 'Kasir Retail',
        icon: ShoppingCart,
        gradient: 'from-rose-500 to-orange-500', 
        roles: ['Owner', 'Cashier', 'Store Manager', 'Sales Assistant'],
        subModules: [
            { id: 'terminal', label: 'Terminal Kasir', icon: ShoppingCart },
            { id: 'apps_clienteling', label: 'Clienteling', icon: Smartphone, requiredAddon: 'addon_loyalty' }, 
            { id: 'live_selling', label: 'Live Commerce', icon: Video, requiredAddon: 'addon_omni' }, 
            { id: 'shift', label: 'Shift / Register', icon: Lock },
            { id: 'sales_history', label: 'Riwayat Transaksi', icon: FileText },
            { id: 'customers', label: 'Pelanggan', icon: Users },
        ]
    },
    {
        id: 'inventory',
        label: 'Inventaris',
        icon: Package,
        gradient: 'from-emerald-500 to-teal-500',
        roles: ['Owner', 'Store Manager', 'Warehouse', 'Merchandiser', 'Area Manager', 'General Manager', 'Head of Warehouse', 'Visual Merchandiser'],
        subModules: [
            { id: 'analytics', label: 'Intelligence', icon: LineChart, requiredAddon: 'addon_inventory_intel' },
            { id: 'product_list', label: 'Daftar Produk' },
            { id: 'purchasing', label: 'Pembelian (PO)', icon: Truck }, 
            { id: 'apps_qc', label: 'Kontrol Kualitas', icon: CheckCircle }, 
            { id: 'stock_transfer', label: 'Transfer Stok' },
            { id: 'stock_opname', label: 'Stok Opname' },
            { id: 'suppliers', label: 'Pemasok', icon: Users }, 
            { id: 'warehouses', label: 'Gudang / Toko' },
        ]
    },
    {
        id: 'marketing',
        label: 'Marketing & CRM',
        icon: Megaphone,
        gradient: 'from-pink-500 to-rose-500',
        roles: ['Owner', 'Digital Marketing', 'General Manager', 'Store Manager'],
        requiredAddon: 'addon_marketing_suite',
        subModules: [
            { id: 'campaigns', label: 'Kampanye & Promo' },
            { id: 'loyalty', label: 'Loyalty & CRM', requiredAddon: 'addon_loyalty' },
        ]
    },
    {
        id: 'finance',
        label: 'Keuangan',
        icon: Wallet,
        gradient: 'from-amber-500 to-yellow-500', 
        roles: ['Owner', 'Finance Manager', 'General Manager', 'Store Manager'],
        subModules: [
            { id: 'overview', label: 'Arus Kas' },
            { id: 'reconciliation', label: 'Rekonsiliasi Bank', requiredAddon: 'addon_finance_plus' },
            { id: 'invoicing', label: 'Faktur' },
            { id: 'settlement', label: 'Penyelesaian Dana' },
            { id: 'cash_audit', label: 'Audit Kasir', icon: CheckCircle }, 
            { id: 'petty_cash', label: 'Kas Kecil' },
            { id: 'expenses', label: 'Pengeluaran' },
        ]
    },
    {
        id: 'production',
        label: 'Supply Chain',
        icon: Scissors,
        gradient: 'from-cyan-500 to-blue-500',
        roles: ['Owner', 'Merchandiser', 'Warehouse', 'General Manager', 'Head of Warehouse', 'Visual Merchandiser'],
        subModules: [
            { id: 'otb_cpm', label: 'Merchandising (OTB)' },
        ]
    },
    {
        id: 'smart_store',
        label: 'Smart Store',
        icon: Wifi,
        gradient: 'from-orange-500 to-red-500',
        roles: ['Owner', 'General Manager', 'Head of Warehouse', 'Area Manager'],
        requiredAddon: 'addon_smart_store',
        subModules: [
            { id: 'iot_dashboard', label: 'Sensor & IoT' },
        ]
    },
    {
        id: 'hr_admin',
        label: 'HR & Admin',
        icon: Settings,
        gradient: 'from-slate-600 to-gray-700',
        roles: ['Owner', 'HRD', 'General Manager', 'Digital Marketing', 'Store Manager', 'Cashier', 'Sales Assistant'],
        subModules: [
            { id: 'apps_gamification', label: 'Performa Saya', icon: Trophy, roles: ['Owner', 'HRD', 'General Manager', 'Store Manager', 'Cashier', 'Sales Assistant', 'Digital Marketing'] }, 
            
            // HEAD OFFICE ONLY
            { id: 'staff', label: 'Karyawan & Kontrak', roles: ['Owner', 'HRD', 'General Manager'], requiredAddon: 'addon_payroll' },
            { id: 'payroll', label: 'Payroll Otomatis', roles: ['Owner', 'HRD', 'General Manager'], requiredAddon: 'addon_payroll' },
            
            // STORE MANAGER & HQ
            { id: 'commissions', label: 'Komisi Sales/SPG', roles: ['Owner', 'HRD', 'General Manager', 'Store Manager'], icon: Banknote },
            { id: 'sales_performance', label: 'Laporan Penjualan Sales', roles: ['Owner', 'HRD', 'General Manager', 'Store Manager'], icon: BarChart3 },
            { id: 'attendance', label: 'Absensi Tim', roles: ['Owner', 'HRD', 'General Manager', 'Store Manager'] },

            { id: 'access_control', label: 'Hak Akses', roles: ['Owner', 'HRD', 'General Manager'] },
            { id: 'integrations', label: 'Integrasi', icon: LinkIcon, roles: ['Owner', 'General Manager'] },
            { id: 'support_helpdesk', label: 'Pusat Bantuan', icon: MessageCircle, roles: ['Owner', 'General Manager', 'HRD', 'Store Manager', 'Cashier', 'Sales Assistant'] },
            { id: 'settings', label: 'Pengaturan', roles: ['Owner', 'General Manager'] },
        ]
    }
];

const App = () => {
  // --- SESSION PERSISTENCE ---
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
      const saved = localStorage.getItem('zyra_user');
      return saved ? JSON.parse(saved) : null;
  });
  const [tenant, setTenant] = useState<Tenant | null>(() => {
      const saved = localStorage.getItem('zyra_tenant');
      return saved ? JSON.parse(saved) : null;
  });
  const [userRole, setUserRole] = useState<'saas_owner' | 'tenant_admin' | 'staff' | null>(() => {
      const saved = localStorage.getItem('zyra_role');
      return saved ? JSON.parse(saved) : null;
  });

  // State for Landing vs Login
  const [showLogin, setShowLogin] = useState(false);

  // Navigation State
  const [activeModule, setActiveModule] = useState<ModuleId>('dashboard');
  const [activeSubModule, setActiveSubModule] = useState<string>('overview');

  // Data States (REAL TIME)
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<SaleRecord[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  
  // Static Mock Data (for now)
  const [transferRequests, setTransferRequests] = useState<StockTransferRequest[]>(MOCK_TRANSFER_REQUESTS);
  const [adjustments, setAdjustments] = useState<Adjustment[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>(MOCK_EXPENSES);
  const [promotions, setPromotions] = useState<Promotion[]>(MOCK_PROMOTIONS);
  const [purchases, setPurchases] = useState<any[]>(MOCK_PURCHASES);
  const [ads, setAds] = useState<Ad[]>([]); 

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<string>('');

  // --- INITIALIZE & SYNC DATA ---
  useEffect(() => {
    // 1. Seed Database if empty (Run once)
    API.seedDatabase();

    // 2. Real-time Listeners
    const unsubscribeProducts = API.subscribeProducts((data) => setProducts(data));
    const unsubscribeSales = API.subscribeSales((data) => setSales(data));

    // 3. Static fetch for other data
    const loadStatic = async () => {
        const c = await API.getCustomers();
        const w = await API.getWarehouses();
        const sup = MOCK_SUPPLIERS; 
        setCustomers(c);
        setWarehouses(w);
        setSuppliers(sup);
    };
    loadStatic();

    // Cleanup
    return () => {
        unsubscribeProducts();
        unsubscribeSales();
    };
  }, []);

  const handleLogin = (role: 'saas_owner' | 'tenant_admin' | 'staff', tenantData?: Tenant, userData?: User) => {
      setUserRole(role);
      localStorage.setItem('zyra_role', JSON.stringify(role));
      
      if (tenantData) {
          setTenant(tenantData);
          localStorage.setItem('zyra_tenant', JSON.stringify(tenantData));
      }
      if (userData) {
          setCurrentUser(userData);
          localStorage.setItem('zyra_user', JSON.stringify(userData));
          if (role === 'saas_owner') {
              // No module
          } else {
              setActiveModule('dashboard');
              setActiveSubModule('overview');
          }
      } 
  };

  const handleLogout = () => {
      setCurrentUser(null);
      setTenant(null);
      setUserRole(null);
      localStorage.removeItem('zyra_user');
      localStorage.removeItem('zyra_tenant');
      localStorage.removeItem('zyra_role');
      setShowLogin(false); // Go back to Landing Page
  };

  const handleNewSale = async (newSale: SaleRecord) => {
      await API.createSale(newSale);
      // setSales handled by onSnapshot listener automatically
  };

  const openModal = (type: string) => {
      setModalType(type);
      setIsModalOpen(true);
  };

  const closeModal = () => {
      setIsModalOpen(false);
      setModalType('');
  };

  const handleTenantLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file && tenant) {
          const reader = new FileReader();
          reader.onloadend = () => {
              const updatedTenant = { ...tenant, logo: reader.result as string };
              setTenant(updatedTenant);
              localStorage.setItem('zyra_tenant', JSON.stringify(updatedTenant));
          };
          reader.readAsDataURL(file);
      }
  };

  const scopedData = useMemo(() => {
      return {
          sales: sales, 
          customers: customers,
          pettyCash: MOCK_PETTY_CASH
      };
  }, [sales, customers, currentUser]);

  const renderContent = () => {
      // EXECUTIVE
      if (activeModule === 'god_mode') {
          if (activeSubModule === 'god_dashboard') return <GodModeDashboard sales={scopedData.sales} />;
          if (activeSubModule === 'branch_reporting') return <BranchReportingModule />;
      }
      
      if (activeModule === 'dashboard') {
          if (activeSubModule === 'analytics_fashion') return <AIAnalyticsModule />; 
          if (activeSubModule === 'vm_display') return <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in">{['Display GI', 'Display Sency', 'Display PVJ'].map((d,i)=><div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm cursor-pointer hover:shadow-md"><div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center mb-3 text-gray-400"><ImageIcon size={32}/></div><p className="font-bold text-gray-900">{d}</p></div>)}</div>; 
          return <Dashboard 
            view={activeSubModule === 'reports_analytics' ? 'analytics' : 'overview'}
            onNavigate={(view: any) => {
              if (view === 'finance_settlement') { setActiveModule('finance'); setActiveSubModule('settlement'); }
              if (view === 'sales_list') { setActiveModule('pos'); setActiveSubModule('sales_history'); }
              if (view === 'reports_financial') { setActiveModule('dashboard'); setActiveSubModule('reports_analytics'); }
              if (view === 'product_list') { setActiveModule('inventory'); setActiveSubModule('product_list'); }
              if (view === 'stock_transfer') { setActiveModule('inventory'); setActiveSubModule('stock_transfer'); }
          }} ads={ads} sales={scopedData.sales} />;
      }
      
      if (activeModule === 'pos') {
          if (activeSubModule === 'terminal') return <POS onAddSale={handleNewSale} currentWarehouseId={currentUser?.assignedWarehouseId} currentUser={currentUser} />;
          if (activeSubModule === 'apps_clienteling') return <ClientelingModule />; 
          if (activeSubModule === 'live_selling') return <LiveCommerce />; 
          if (activeSubModule === 'sales_history') return <GenericTable title="Riwayat Transaksi" data={scopedData.sales} columns={[ { header: 'ID', accessor: 'id', render: (row) => <span className="font-mono text-xs text-gray-500">{row.id}</span> }, { header: 'Tanggal', accessor: 'date' }, { header: 'Pelanggan', accessor: 'customer', render: (row) => <span className="font-bold text-gray-900">{row.customer}</span> }, { header: 'Total', accessor: 'total', render: (row) => <span className="font-mono font-bold text-gray-900">Rp {row.total.toLocaleString()}</span> }, { header: 'Status', accessor: 'status', render: (row) => <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase border ${row.status === 'Selesai' ? 'bg-green-50 text-green-600 border-green-200' : 'bg-amber-50 text-amber-600 border-amber-200'}`}>{row.status}</span> } ]} />;
          if (activeSubModule === 'customers') return <GenericTable title="Database Pelanggan" data={customers} columns={[ { header: 'Nama', accessor: 'name', render: (row) => <div className="font-bold text-gray-900">{row.name}</div> }, { header: 'Telepon', accessor: 'phone' }, { header: 'Tipe', accessor: 'type', render: (r) => <span className="bg-purple-50 text-purple-600 px-2 py-0.5 rounded text-xs font-bold">{r.type}</span> }, { header: 'Kota', accessor: 'city' } ]} onAdd={() => openModal('add_customer')} />;
          if (activeSubModule === 'shift') return <ShiftManager />;
      }

      if (activeModule === 'inventory') {
          if (activeSubModule === 'analytics') return <InventoryAnalytics />; 
          if (activeSubModule === 'product_list') return <GenericTable title="Katalog Produk" data={products} columns={[ { header: 'Nama Produk', accessor: 'name', render: (row) => <div className="flex items-center gap-3"><img src={row.image} className="w-10 h-10 rounded-lg bg-gray-100 object-cover" alt=""/> <div><div className="font-bold text-gray-900">{row.name}</div><div className="text-[10px] text-gray-500">{row.sku}</div></div></div> }, { header: 'Atribut', accessor: 'category', render: (row) => <div className="flex flex-col gap-1"><span className="text-[10px] font-bold bg-gray-100 px-2 py-0.5 rounded w-fit text-gray-600">{row.category}</span><span className="text-[10px] text-gray-500">{row.collection || '-'} • {row.fabric || '-'}</span></div> }, { header: 'Harga', accessor: 'price', render: (row) => <span className="font-mono text-blue-600 font-bold text-xs">Rp {row.price.toLocaleString()}</span> }, { header: 'Stok', accessor: 'stock', render: (row) => <span className={`font-bold ${row.stock < 10 ? 'text-red-500' : 'text-green-600'}`}>{row.stock} {row.unit}</span> } ]} onAdd={() => openModal('add_product')} />;
          if (activeSubModule === 'stock_transfer') return <InventoryTransferModule currentWarehouseId={currentUser?.assignedWarehouseId} requests={transferRequests} onRequestUpdate={setTransferRequests} />;
          if (activeSubModule === 'apps_qc') return <QualityControl />; 
          if (activeSubModule === 'stock_opname') return <GenericTable title="Log Stok Opname" data={adjustments} columns={[ { header: 'Tanggal', accessor: 'date' }, { header: 'Produk', accessor: 'product' }, { header: 'Tipe', accessor: 'type', render: (row) => <span className={`px-2 py-1 rounded text-[10px] font-bold ${row.type === 'Penambahan' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{row.type}</span> }, { header: 'Jumlah', accessor: 'qty', render: (row) => <span className="font-bold">{row.qty}</span> }, { header: 'Alasan', accessor: 'reason' } ]} onAdd={() => openModal('add_adjustment')} />;
          if (activeSubModule === 'warehouses') return <GenericTable title="Gudang & Toko" data={warehouses} columns={[ { header: 'Nama', accessor: 'name', render: (row) => <div className="font-bold text-gray-900">{row.name}</div> }, { header: 'Kota', accessor: 'city' }, { header: 'Telepon', accessor: 'phone' } ]} onAdd={() => openModal('add_warehouse')} />;
          if (activeSubModule === 'suppliers') return <GenericTable title="Database Supplier" data={suppliers} columns={[ { header: 'Nama', accessor: 'name', render: (row) => <span className="font-bold text-gray-900">{row.name}</span> }, { header: 'Kode', accessor: 'code' }, { header: 'Kontak', accessor: 'phone' } ]} onAdd={() => openModal('add_supplier')} />; 
          if (activeSubModule === 'purchasing') return <GenericTable title="Pesanan Pembelian (PO)" data={purchases} columns={[ { header: 'No PO', accessor: 'id', render: (row) => <span className="font-mono font-bold">{row.id}</span>}, { header: 'Supplier', accessor: 'supplier' }, { header: 'Tanggal', accessor: 'date' }, { header: 'Status', accessor: 'status', render: (row) => <span className={`px-2 py-1 rounded text-xs font-bold ${row.status === 'Received' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>{row.status}</span> }, { header: 'Total', accessor: 'total', render: (row) => <span className="font-mono">Rp {row.total.toLocaleString()}</span> } ]} onAdd={() => openModal('add_purchase')} />; 
      }

      if (activeModule === 'finance') {
          if (activeSubModule === 'overview') return <FinanceModule sales={scopedData.sales} onSettle={() => {}} currentWarehouseId={currentUser?.assignedWarehouseId} currentUserName={currentUser?.name} currentUserRole={currentUser?.role} />;
          if (activeSubModule === 'reconciliation') return <FinanceModule sales={scopedData.sales} onSettle={() => {}} />;
          if (activeSubModule === 'settlement') return <FinanceModule sales={scopedData.sales} onSettle={() => {}} currentWarehouseId={currentUser?.assignedWarehouseId} currentUserName={currentUser?.name} currentUserRole={currentUser?.role} />;
          if (activeSubModule === 'cash_audit') return <GenericTable title="Audit Penutupan Kasir" data={MOCK_CASH_DEPOSITS} columns={[ { header: 'Tanggal', accessor: 'date' }, { header: 'Toko', accessor: 'warehouseId' }, { header: 'Kasir', accessor: 'cashierName' }, { header: 'Total Sistem', accessor: 'systemTotal', render: (r) => <span className="font-mono">Rp {r.systemTotal.toLocaleString()}</span> }, { header: 'Aktual', accessor: 'depositedAmount', render: (r) => <span className="font-mono">Rp {r.depositedAmount.toLocaleString()}</span> }, { header: 'Status', accessor: 'status', render: (r) => <span className={`px-2 py-1 rounded text-xs font-bold ${r.status === 'Matched' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{r.status}</span> } ]} />; 
          if (activeSubModule === 'petty_cash') return <GenericTable title="Log Kas Kecil" data={scopedData.pettyCash} columns={[ { header: 'Tanggal', accessor: 'date' }, { header: 'Keterangan', accessor: 'description' }, { header: 'Tipe', accessor: 'type', render: (row) => <span className={`font-bold ${row.type === 'Masuk' ? 'text-green-600' : 'text-red-600'}`}>{row.type}</span> }, { header: 'Jumlah', accessor: 'amount', render: (row) => <span className="font-mono">Rp {row.amount.toLocaleString()}</span> }, { header: 'PIC', accessor: 'performedBy' } ]} onAdd={() => openModal('add_petty_cash')} />;
          if (activeSubModule === 'expenses') return <GenericTable title="Biaya Operasional" data={expenses} columns={[ { header: 'Keterangan', accessor: 'name', render: (row) => <span className="font-bold text-gray-900">{row.name}</span> }, { header: 'Kategori', accessor: 'category' }, { header: 'Tanggal', accessor: 'date' }, { header: 'Jumlah', accessor: 'amount', render: (row) => <span className="font-mono font-bold text-red-500">- Rp {row.amount.toLocaleString()}</span> } ]} onAdd={() => openModal('add_expense')} />;
          if (activeSubModule === 'invoicing') return <FinanceModule sales={scopedData.sales} onSettle={() => {}} />;
      }

      if (activeModule === 'marketing') {
          if (activeSubModule === 'campaigns') return <MarketingModule />;
          if (activeSubModule === 'loyalty') return <CRMModule customers={scopedData.customers} salesHistory={scopedData.sales} />;
      }

      if (activeModule === 'production') {
          return <SupplyChainModule />;
      }

      if (activeModule === 'smart_store') {
          if (activeSubModule === 'iot_dashboard') return <SmartStoreModule />;
      }

      if (activeModule === 'hr_admin') {
          if (activeSubModule === 'apps_gamification') return <StaffGamification currentUser={currentUser} currentWarehouseId={currentUser?.assignedWarehouseId} />;
          if (activeSubModule === 'integrations') return <IntegrationsModule onSimulateIncomingOrder={handleNewSale} />;
          if (activeSubModule === 'support_helpdesk') return <SupportModule />;
          // Head Office Only
          if (activeSubModule === 'staff') return <HRModule defaultTab="employees" userRole={currentUser?.role} />;
          if (activeSubModule === 'payroll') return <HRModule defaultTab="payroll" userRole={currentUser?.role} />;
          
          // Store Manager & HO
          if (activeSubModule === 'commissions') return <HRModule defaultTab="commissions" userRole={currentUser?.role} />;
          if (activeSubModule === 'sales_performance') return <HRModule defaultTab="sales_performance" userRole={currentUser?.role} />;
          if (activeSubModule === 'attendance') return <HRModule defaultTab="attendance" userRole={currentUser?.role} />;
          
          if (activeSubModule === 'access_control') return <AccessControlModule />;
          if (activeSubModule === 'settings') return (
              <div className="bg-white p-8 rounded-2xl border border-gray-100 space-y-8 animate-fade-in">
                  <div>
                      <h2 className="text-xl font-bold mb-4">Pengaturan Toko</h2>
                      <div className="flex items-center gap-6 p-4 border border-gray-200 border-dashed rounded-xl bg-gray-50">
                          {tenant?.logo ? (
                              <div className="relative group/logo">
                                  <img src={tenant.logo} alt="Store Logo" className="h-20 w-20 object-contain rounded-lg bg-white border border-gray-200 p-2" />
                              </div>
                          ) : (
                              <div className="h-20 w-20 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                                  <ImageIcon size={24}/>
                              </div>
                          )}
                          <div className="flex-1">
                              <label className="cursor-pointer bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-xs font-bold hover:bg-gray-50 transition-colors inline-flex items-center gap-2">
                                  <Upload size={14}/> Upload Store Logo
                                  <input type="file" accept="image/*" className="hidden" onChange={handleTenantLogoUpload} />
                              </label>
                              <p className="text-[10px] text-gray-400 mt-2">Logo ini akan muncul di Header aplikasi dan Struk.</p>
                          </div>
                      </div>
                  </div>
                  <div className="pt-6 border-t border-gray-100">
                      <button onClick={API.resetDatabase} className="px-4 py-2 bg-red-100 text-red-700 rounded-lg font-bold text-sm hover:bg-red-200">Reset Semua Data</button>
                  </div>
              </div>
          );
      }

      return <div className="flex items-center justify-center h-full text-gray-400 font-medium animate-pulse">Modul Sedang Dalam Pengembangan</div>
  };

  // --- ROUTING LOGIC ---
  if (!userRole) {
      if (showLogin) {
          return <Login onLogin={handleLogin} onBack={() => setShowLogin(false)} />;
      }
      return <LandingPage onLoginClick={() => setShowLogin(true)} />;
  }

  if (userRole === 'saas_owner') {
      return <SaaSAdmin onLogout={handleLogout} ads={ads} setAds={setAds} />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 selection:bg-indigo-500 selection:text-white">
      {/* PREMIUM DOUBLE HEADER */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/60 shadow-sm transition-all duration-300">
        {/* ROW 1: Branding & Global Actions */}
        <div className="max-w-[1920px] mx-auto px-6 h-20 flex items-center justify-between">
            {/* BRANDING */}
            <div className="flex items-center gap-4">
                {/* Logo Container - Enhanced Visibility & Isolation */}
                <div className="h-10 w-10 md:h-12 md:w-12 bg-white rounded-xl border border-gray-100 shadow-sm flex items-center justify-center overflow-hidden shrink-0">
                    {tenant?.logo ? (
                        <img src={tenant.logo} className="w-full h-full object-contain p-1" alt="Store Logo" />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white">
                            <span className="font-bold text-lg">{tenant?.businessName?.charAt(0) || 'Z'}</span>
                        </div>
                    )}
                </div>
                
                {/* Text Branding */}
                <div className="flex flex-col justify-center">
                    <h1 className="font-black text-lg md:text-xl tracking-tight leading-tight text-gray-900 uppercase">
                        {tenant?.businessName || 'Zyra One'}
                    </h1>
                    <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[9px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full uppercase tracking-wider border border-gray-200">
                            {currentUser?.assignedWarehouseId ? currentUser.assignedWarehouseId.replace('w_', '').toUpperCase() : 'HEAD OFFICE'}
                        </span>
                        {/* Optional subtle app branding pushed to subtext */}
                        {!tenant?.businessName && <span className="text-[9px] text-gray-400 font-medium">Powered by Zyra One</span>}
                    </div>
                </div>
            </div>

            {/* CENTER: SEARCH */}
            <div className="hidden lg:flex relative group max-w-md w-full mx-8">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-11 pr-4 py-2.5 border-none rounded-2xl leading-5 bg-gray-100/50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-100 sm:text-sm font-bold transition-all shadow-inner"
                    placeholder="Search orders, products..."
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <span className="text-gray-400 text-[10px] bg-white px-1.5 py-0.5 rounded border border-gray-200 shadow-sm font-mono">/</span>
                </div>
            </div>

            {/* RIGHT: User Profile & Actions */}
            <div className="flex items-center gap-4">
                <button className="p-2.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl relative transition-colors group">
                    <Bell size={20} className="group-hover:animate-swing"/>
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                
                <div className="h-8 w-px bg-gray-200 mx-2"></div>

                <div className="flex items-center gap-3 pl-2 py-1 pr-1 rounded-full hover:bg-gray-50 transition-colors cursor-pointer group">
                    <div className="text-right hidden sm:block">
                        <p className="text-xs font-black text-gray-900">{currentUser?.name}</p>
                        <p className="text-[9px] text-gray-500 font-bold uppercase tracking-wide">{currentUser?.role}</p>
                    </div>
                    <div className="relative">
                        <img 
                            src={currentUser?.photoUrl || `https://ui-avatars.com/api/?name=${currentUser?.name}`} 
                            className="w-9 h-9 rounded-full bg-gray-100 border-2 border-white shadow-md group-hover:scale-105 transition-transform" 
                            alt="User" 
                        />
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <button 
                        onClick={handleLogout} 
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors ml-1" 
                        title="Logout"
                    >
                        <LogOut size={16} />
                    </button>
                </div>
            </div>
        </div>

        {/* ROW 2: Main Module Navigation */}
        <div className="max-w-[1920px] mx-auto px-6 pb-4">
            <nav className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                {NAV_STRUCTURE.map((module) => {
                    // Permissions Check
                    if (module.roles && currentUser && !module.roles.includes(currentUser.role)) return null;
                    if (module.requiredAddon && tenant && !tenant.activeAddons?.includes(module.requiredAddon)) return null;

                    const isActive = activeModule === module.id;
                    
                    // Dynamic Label Logic
                    let displayLabel = module.label;
                    if (module.id === 'hr_admin' && currentUser) {
                        const hoRoles = ['Owner', 'HRD', 'General Manager', 'Finance Manager'];
                        if (!hoRoles.includes(currentUser.role)) {
                            // Store Ops specific labels
                            if (['Store Manager'].includes(currentUser.role)) {
                                displayLabel = 'Admin Toko';
                            } else {
                                displayLabel = 'Profil Saya';
                            }
                        }
                    }

                    return (
                        <button
                            key={module.id}
                            onClick={() => {
                                setActiveModule(module.id);
                                if (module.subModules.length > 0) setActiveSubModule(module.subModules[0].id);
                            }}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 border ${
                                isActive 
                                ? `bg-gradient-to-r ${module.gradient} text-white shadow-lg shadow-indigo-200 border-transparent transform scale-105` 
                                : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                        >
                            <module.icon size={16} className={isActive ? 'opacity-100' : 'opacity-70'} />
                            {displayLabel}
                        </button>
                    );
                })}
            </nav>
        </div>
      </header>

      {/* SECONDARY NAVIGATION (SUB-MODULES) - Contextual */}
      <div className="bg-white/50 backdrop-blur-sm border-b border-gray-200">
          <div className="max-w-[1920px] mx-auto px-6 py-3">
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                  {NAV_STRUCTURE.find(m => m.id === activeModule)?.subModules.map(sub => {
                      if (sub.roles && currentUser && !sub.roles.includes(currentUser.role)) return null;
                      if (sub.requiredAddon && tenant && !tenant.activeAddons?.includes(sub.requiredAddon)) return null;
                      
                      const isActive = activeSubModule === sub.id;
                      return (
                          <button
                              key={sub.id}
                              onClick={() => setActiveSubModule(sub.id)}
                              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                                  isActive 
                                  ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-200' 
                                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100/50'
                              }`}
                          >
                              {sub.icon && <sub.icon size={12} className={isActive ? 'text-indigo-600' : 'text-gray-400'}/>}
                              {sub.label}
                          </button>
                      );
                  })}
              </div>
          </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="max-w-[1920px] mx-auto p-6 lg:p-8 animate-fade-in min-h-[calc(100vh-180px)]">
          {renderContent()}
      </main>

      {/* GENERIC MODAL WRAPPER */}
      {isModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in">
              <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl p-0 overflow-hidden">
                  <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                      <h3 className="font-black text-lg text-gray-900 flex items-center gap-2">
                          <Plus className="bg-indigo-600 text-white rounded-full p-0.5" size={20}/>
                          New {modalType.replace('add_', '').replace('_', ' ')}
                      </h3>
                      <button onClick={closeModal} className="p-2 hover:bg-gray-200 rounded-full transition-colors"><X size={18} className="text-gray-500"/></button>
                  </div>
                  <div className="p-8 text-center text-gray-400 text-sm bg-white">
                      <Briefcase size={64} className="mx-auto mb-4 opacity-10"/>
                      <p className="font-bold text-gray-900">Feature Coming Soon</p>
                      <p>The form builder for <strong>{modalType}</strong> is under construction.</p>
                  </div>
                  <div className="p-6 bg-gray-50 flex justify-end gap-3">
                      <button onClick={closeModal} className="px-5 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-200 rounded-xl transition-colors">Cancel</button>
                      <button onClick={closeModal} className="px-5 py-2.5 bg-gray-900 text-white text-xs font-bold rounded-xl hover:bg-black transition-colors shadow-lg">Save Mock Data</button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default App;
