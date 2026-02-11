
import { Product, SaleRecord, User, Warehouse, Supplier, Customer, Expense, Tenant, Category, Brand, Unit, AddOn, SalesPerson, TransferRecord, Integration, KitchenTicket, Promotion, Attendance, Payroll, Quotation, Shift, PettyCashTransaction, FinancialTransfer, BusinessTypeConfig, StockMutation, BusinessValuation, ProductionTimeline, OTBBudget, StorePerformance, RolePermission, StockTransferRequest, CashDeposit, SeasonalForecast, IntegrationConfig, SupportTicket, LiveSession, FraudAlert, QCInspection, SaaSInvoice, SentimentData, CompetitorData, StaffMission, ClientelingTask, Lookbook, StockMovement, InventoryHealth, Invoice, MarketingCampaign, IoTDevice } from './types';

export const APP_NAME = "Zyra One";

// ... existing constants ...
export const SALES_CHANNELS = ['Toko Offline', 'Website Resmi', 'Shopee Mall', 'TikTok Shop', 'WhatsApp Business', 'Zalora', 'Bazaar Event'];

export const PAYMENT_METHODS_DETAILED = [
  'Tunai', 
  'EDC BCA - Debit', 
  'EDC BCA - Kredit', 
  'EDC Mandiri',
  'QRIS (GoPay/OVO)', 
  'Transfer Bank',
  'Dompet Marketplace' 
];

export const SUBSCRIPTION_PLANS = [
  { id: 'Basic', price: 150000, features: ['1 Toko', '3 Pengguna', 'Laporan Standar', 'POS Dasar'], color: 'bg-slate-100 text-slate-700' },
  { id: 'Pro', price: 350000, features: ['Multi Cabang (Maks 5)', '10 Pengguna', 'Laporan Lengkap', 'Manajemen Stok', 'Akses API'], color: 'bg-indigo-100 text-indigo-700' },
  { id: 'Enterprise', price: 900000, features: ['Semua Fitur Pro', 'Toko Tanpa Batas (Maks 20)', 'Pengguna Tanpa Batas', 'Prioritas Support', 'White Label', 'Custom Domain'], color: 'bg-purple-100 text-purple-700' }
];

export const MOCK_SAAS_INVOICES: SaaSInvoice[] = [
    { id: 'INV-SAAS-001', tenantId: 'demo', tenantName: 'Mandjha Fashion', plan: 'Enterprise', amount: 900000, date: '2024-03-01', dueDate: '2024-03-10', status: 'Paid', paymentMethod: 'Transfer Bank' },
    { id: 'INV-SAAS-002', tenantId: 'tenant_2', tenantName: 'Kopi Kenangan Senja', plan: 'Pro', amount: 350000, date: '2024-03-05', dueDate: '2024-03-15', status: 'Unpaid', paymentMethod: '-' },
    { id: 'INV-SAAS-003', tenantId: 'tenant_3', tenantName: 'Bengkel Maju Jaya', plan: 'Basic', amount: 150000, date: '2024-02-01', dueDate: '2024-02-10', status: 'Overdue', paymentMethod: '-' },
];

export const MOCK_GLOBAL_TICKETS: SupportTicket[] = [
    { 
        id: 'TKT-G-001', subject: 'Gagal Sync Shopee API', status: 'Open', priority: 'High', lastUpdate: '10m lalu',
        messages: [{ sender: 'User', text: 'Stok tidak update otomatis.', time: '10:00' }]
    },
    { 
        id: 'TKT-G-002', subject: 'Permintaan Tambah Limit User', status: 'In Progress', priority: 'Medium', lastUpdate: '1j lalu',
        messages: [{ sender: 'User', text: 'Kami butuh tambah 5 kasir lagi.', time: '09:00' }]
    }
];

export const SYSTEM_MODULES = [
    { id: 'dashboard', label: 'Dashboard Utama', description: 'Melihat ringkasan penjualan & grafik.' },
    { id: 'pos', label: 'Point of Sale (Kasir)', description: 'Fitur utama untuk transaksi penjualan.' },
    { id: 'products', label: 'Manajemen Produk & Stok', description: 'Tambah produk, kategori, dan kartu stok.' },
    { id: 'sales', label: 'Riwayat Penjualan', description: 'Melihat histori transaksi yang sudah terjadi.' },
    { id: 'reports', label: 'Laporan & Analitik', description: 'Akses ke grafik penjualan dan laporan keuangan.' },
    { id: 'people', label: 'Manajemen SDM & Pelanggan', description: 'Database pelanggan, supplier, dan karyawan.' },
    { id: 'inventory', label: 'Kontrol Inventaris', description: 'Stok Opname, Transfer Gudang, dan Penyesuaian.' },
    { id: 'finance', label: 'Keuangan & Akuntansi', description: 'Petty Cash, Transfer ke Pusat, dan Biaya.' },
    { id: 'kitchen', label: 'Tampilan Dapur (KDS)', description: 'Layar pesanan untuk area dapur/produksi.' },
    { id: 'marketing', label: 'Marketing & Promo', description: 'Atur diskon, voucher, dan loyalty member.' },
    { id: 'integration', label: 'Integrasi Omnichannel', description: 'Hubungkan dengan Marketplace online.' },
    { id: 'settings', label: 'Pengaturan Sistem', description: 'Akses ke konfigurasi toko dan langganan.' },
];

export const BUSINESS_TYPES: BusinessTypeConfig[] = [
    { 
        id: 'Retail', 
        label: 'Fashion Retail / Butik', 
        defaultModules: ['dashboard', 'pos', 'products', 'inventory', 'sales', 'reports', 'finance', 'people', 'marketing', 'settings'] 
    },
    { 
        id: 'F&B', 
        label: 'Restoran / Cafe / F&B', 
        defaultModules: ['dashboard', 'pos', 'kitchen', 'products', 'inventory', 'sales', 'reports', 'finance', 'people', 'marketing', 'settings'] 
    },
    { 
        id: 'Service', 
        label: 'Jasa / Salon / Bengkel / Laundry', 
        defaultModules: ['dashboard', 'pos', 'sales', 'reports', 'people', 'finance', 'marketing', 'settings'] 
    },
    { 
        id: 'General', 
        label: 'Usaha Umum / Lainnya', 
        defaultModules: ['dashboard', 'pos', 'products', 'sales', 'reports', 'people', 'settings'] 
    }
];

export const COMPREHENSIVE_ROLES = [
    { category: 'Head Office', roles: ['Owner', 'General Manager', 'Finance Manager', 'Digital Marketing', 'HRD', 'Merchandiser', 'Head of Warehouse'] },
    { category: 'Area Management', roles: ['Area Manager', 'Visual Merchandiser'] },
    { category: 'Store Operations', roles: ['Store Manager', 'Cashier', 'Sales Assistant'] },
];

export const MOCK_ROLE_PERMISSIONS: RolePermission[] = [
    { roleName: 'Owner / Super Admin', canViewHPP: true, canManualDiscount: true, canVoidTransaction: true, canViewGlobalReport: true, canRequestStock: true, canApproveStock: true },
    { roleName: 'Area Manager', canViewHPP: false, canManualDiscount: true, canVoidTransaction: true, canViewGlobalReport: true, canRequestStock: true, canApproveStock: true },
    { roleName: 'Head of Warehouse', canViewHPP: true, canManualDiscount: false, canVoidTransaction: false, canViewGlobalReport: false, canRequestStock: true, canApproveStock: true },
    { roleName: 'Store Leader', canViewHPP: false, canManualDiscount: false, canVoidTransaction: true, canViewGlobalReport: false, canRequestStock: true, canApproveStock: false },
    { roleName: 'Cashier', canViewHPP: false, canManualDiscount: false, canVoidTransaction: false, canViewGlobalReport: false, canRequestStock: false, canApproveStock: false },
    { roleName: 'Sales / SPG', canViewHPP: false, canManualDiscount: false, canVoidTransaction: false, canViewGlobalReport: false, canRequestStock: false, canApproveStock: false },
];

export const MOCK_TRANSFER_REQUESTS: StockTransferRequest[] = [
    { 
        id: 'REQ-001', date: '2024-03-20', requester: 'Budi (SM GI)', fromWarehouseId: 'w_ho', toWarehouseId: 'w_gi', status: 'Approved', approvedBy: 'Siska (AM)',
        items: [{ productName: 'Dress Gamis - Navy', sku: 'APP-DRS-003', qty: 10 }]
    },
    { 
        id: 'REQ-002', date: '2024-03-21', requester: 'Rina (SM Sency)', fromWarehouseId: 'w_gi', toWarehouseId: 'w_sency', status: 'Pending Approval',
        items: [{ productName: 'Scarf Voal - Pink', sku: 'HJB-MNL-001', qty: 5 }, { productName: 'Brooch Gold', sku: 'ACC-BRC-004', qty: 2 }]
    },
    { 
        id: 'REQ-003', date: '2024-03-21', requester: 'Sari (SM Bandung)', fromWarehouseId: 'w_ho', toWarehouseId: 'w_bdg', status: 'Pending Approval', approvedBy: '-',
        items: [{ productName: 'Tunic Satin', sku: 'APP-TNC-002', qty: 20 }]
    },
];

export const MOCK_CASH_DEPOSITS: CashDeposit[] = [
    { id: 'DEP-001', date: '2024-03-20', warehouseId: 'w_gi', cashierName: 'Citi', systemTotal: 15000000, depositedAmount: 15000000, variance: 0, status: 'Matched' },
    { id: 'DEP-002', date: '2024-03-20', warehouseId: 'w_sency', cashierName: 'Dewi', systemTotal: 12500000, depositedAmount: 12400000, variance: -100000, status: 'Variance Alert' },
];

export const MOCK_SALES_PEOPLE: SalesPerson[] = [
    { id: 'sp1', name: 'Sari (Sales GI)', role: 'SPG', targetMonthly: 150000000, currentAchievement: 120000000, xp: 2450, level: 12, avatar: 'https://ui-avatars.com/api/?name=Sari+G', warehouseId: 'w_gi' },
    { id: 'sp2', name: 'Dewi (Sales GI)', role: 'SPG', targetMonthly: 150000000, currentAchievement: 145000000, xp: 3100, level: 15, avatar: 'https://ui-avatars.com/api/?name=Dewi+G', warehouseId: 'w_gi' },
    { id: 'sp3', name: 'Rina (Sales Sency)', role: 'SPG', targetMonthly: 150000000, currentAchievement: 80000000, xp: 1200, level: 5, avatar: 'https://ui-avatars.com/api/?name=Rina+S', warehouseId: 'w_sency' },
    { id: 'sp4', name: 'Admin TikTok Live', role: 'Live Host', targetMonthly: 300000000, currentAchievement: 450000000, xp: 8900, level: 40, avatar: 'https://ui-avatars.com/api/?name=Live+T', warehouseId: 'w_online' },
    { id: 'sp5', name: 'Nia (Sales PVJ)', role: 'SPG', targetMonthly: 100000000, currentAchievement: 45000000, xp: 900, level: 3, avatar: 'https://ui-avatars.com/api/?name=Nia+P', warehouseId: 'w_pvj' },
];

export const MOCK_STAFF_MISSIONS: StaffMission[] = [
    { id: 'm1', title: 'Pejuang Scarf', description: 'Jual 5 Scarf Premium hari ini', xpReward: 500, target: 5, progress: 3, completed: false, type: 'Sales' },
    { id: 'm2', title: 'Penyihir Data', description: 'Dapatkan 10 email pelanggan baru', xpReward: 300, target: 10, progress: 2, completed: false, type: 'Operational' },
    { id: 'm3', title: 'Burung Pagi', description: 'Absen masuk sebelum 08:50', xpReward: 100, target: 1, progress: 1, completed: true, type: 'Operational' }
];

export const MOCK_CLIENTELING_TASKS: ClientelingTask[] = [
    { id: 'ct1', customerId: 'c1', customerName: 'Ibu Rina (VIP)', type: 'Birthday', priority: 'High', dueDate: 'Hari Ini', status: 'Pending', suggestedAction: 'Kirim Ucapan & Voucher Ultah via WA' },
    { id: 'ct2', customerId: 'c2', customerName: 'Siti Aminah', type: 'New Arrival', priority: 'Medium', dueDate: 'Besok', status: 'Pending', suggestedAction: 'Dia beli Scarf Pink bulan lalu. Tawarkan Bros Pink baru.' },
];

export const MOCK_LOOKBOOKS: Lookbook[] = [
    { id: 'lb1', title: 'Koleksi Raya 2024: Edisi Navy', curatorId: 'sp1', products: ['p3', 'p1', 'p4'], createdAt: '2024-03-10', sharedCount: 15, conversionRate: 20 },
    { id: 'lb2', title: 'Elegan Hijau Zamrud', curatorId: 'sp1', products: ['p2', 'p4'], createdAt: '2024-03-15', sharedCount: 8, conversionRate: 12 },
];

// --- ENHANCED ADDONS LIST FOR MARKETPLACE ---
export interface AddOnCategory {
    id: string;
    name: string;
    description: string;
    items: AddOn[];
}

export const ADDON_CATEGORIES = ['Growth & Marketing', 'Operations & Hardware', 'Finance & Enterprise', 'Advanced Tech'];

export const MOCK_ADDONS: AddOn[] = [
  // Growth & Marketing
  { id: 'addon_loyalty', name: 'Advanced CRM & Loyalty', description: 'Sistem membership berjenjang (Silver/Gold/Platinum), poin reward, dan blast promo WA.', price: 150000, icon: 'Crown', category: 'Growth & Marketing' },
  { id: 'addon_marketing_suite', name: 'Marketing Suite 360', description: 'Manajemen kampanye, segmentasi pelanggan otomatis, dan analisis ROI iklan.', price: 300000, icon: 'Megaphone', category: 'Growth & Marketing' }, // NEW
  { id: 'addon_wa_bot', name: 'WhatsApp Bot Automation', description: 'Notifikasi resi otomatis, pengingat keranjang, dan broadcast promo massal.', price: 200000, icon: 'MessageCircle', category: 'Growth & Marketing' },
  { id: 'addon_affiliate', name: 'Affiliate & Reseller System', description: 'Portal khusus reseller dengan harga khusus dan komisi otomatis.', price: 250000, icon: 'Share2', category: 'Growth & Marketing' },

  // Operations
  { id: 'addon_omni', name: 'Omnichannel Sync (Marketplace)', description: 'Sinkronisasi stok & pesanan real-time ke Shopee, Tokopedia, TikTok Shop.', price: 200000, icon: 'Globe', category: 'Operations & Hardware' },
  { id: 'addon_inventory_intel', name: 'Inventory Intelligence AI', description: 'Analisis turnover, dead stock warning, dan prediksi restock otomatis.', price: 350000, icon: 'Sparkles', category: 'Operations & Hardware' }, // NEW
  { id: 'addon_smart_store', name: 'Smart Store & IoT Hub', description: 'Integrasi CCTV, People Counter, dan sensor suhu untuk monitoring toko.', price: 500000, icon: 'Wifi', category: 'Operations & Hardware' }, // NEW
  { id: 'addon_kds', name: 'Kitchen Display System (KDS)', description: 'Layar digital untuk dapur restoran, menggantikan printer struk.', price: 100000, icon: 'Monitor', category: 'Operations & Hardware' },
  { id: 'addon_kiosk', name: 'Self-Order Kiosk UI', description: 'Mode tablet untuk pelanggan memesan sendiri (Resto/Retail).', price: 150000, icon: 'Smartphone', category: 'Operations & Hardware' },
  
  // Finance & Enterprise
  { id: 'addon_finance_plus', name: 'Strategic Finance', description: 'Rekonsiliasi bank otomatis, laporan Laba Rugi (P&L), dan manajemen arus kas.', price: 400000, icon: 'Briefcase', category: 'Finance & Enterprise' }, // NEW
  { id: 'addon_payroll', name: 'HR & Automated Payroll', description: 'Hitung gaji, komisi sales, dan absensi wajah (GPS) otomatis.', price: 150000, icon: 'Users', category: 'Finance & Enterprise' },
  { id: 'addon_accounting', name: 'Accounting Bridge (Jurnal/Accurate)', description: 'Ekspor jurnal otomatis ke software akuntansi ternama.', price: 300000, icon: 'Book', category: 'Finance & Enterprise' },
  { id: 'addon_whitelabel', name: 'White Label & Custom Domain', description: 'Hapus branding Zyra One, gunakan logo & domain toko sendiri (toko.com).', price: 999000, icon: 'Shield', category: 'Finance & Enterprise' },

  // Advanced Tech
  { id: 'addon_ai', name: 'AI Trend Forecasting', description: 'Prediksi stok barang laku berdasarkan tren musiman (Lebaran/Natal).', price: 250000, icon: 'Sparkles', category: 'Advanced Tech' },
  { id: 'addon_api', name: 'Developer API Access', description: 'Akses API penuh untuk integrasi dengan sistem kustom perusahaan.', price: 500000, icon: 'Code', category: 'Advanced Tech' },
];

export const MOCK_TENANTS: Tenant[] = [
  { 
    id: 'demo', 
    businessName: 'Mandjha Fashion Enterprise',
    businessType: 'Retail',
    ownerName: 'Ivan Gunawan', 
    email: 'ivan@mandjha.co.id', 
    password: 'admin', 
    plan: 'Enterprise', 
    status: 'Aktif', 
    expiryDate: '2030-12-31', 
    phone: '021-555-8888', 
    paymentMethod: 'Online Banking', 
    apiKey: 'sk_live_mandjha_fashion',
    enabledModules: ['pos', 'products', 'sales', 'reports', 'people', 'inventory', 'finance', 'marketing', 'integration', 'settings', 'dashboard'],
    // Pre-activated addons for Demo
    activeAddons: ['addon_ai', 'addon_payroll', 'addon_loyalty', 'addon_omni', 'addon_wa_bot', 'addon_inventory_intel', 'addon_marketing_suite', 'addon_finance_plus', 'addon_smart_store'], 
    googleSheetUrl: '',
    googleScriptUrl: '',
    logo: 'https://ui-avatars.com/api/?name=M+F&background=000&color=fff&bold=true'
  },
];

export const MOCK_WAREHOUSES: Warehouse[] = [
  { id: 'w_ho', name: 'HQ - Cipete Raya', phone: '021-7200000', email: 'hq@mandjha.co.id', address: 'Jl. Cipete Raya No. 1, Jakarta Selatan', city: 'Jakarta', features: ['dashboard', 'reports', 'finance', 'inventory', 'people', 'settings'] },
  { id: 'w_gi', name: 'Store Grand Indonesia', phone: '021-2358000', email: 'store.gi@mandjha.co.id', address: 'Grand Indonesia West Mall Lt. 2', city: 'Jakarta', features: ['pos', 'sales', 'inventory', 'attendance'] },
  { id: 'w_sency', name: 'Store Senayan City', phone: '021-7278000', email: 'store.sency@mandjha.co.id', address: 'Senayan City Lt. 1', city: 'Jakarta', features: ['pos', 'sales', 'inventory', 'attendance'] },
  { id: 'w_pim', name: 'Store PIM 2', phone: '021-7506000', email: 'store.pim@mandjha.co.id', address: 'PIM 2 Lt. G', city: 'Jakarta', features: ['pos', 'sales', 'inventory', 'attendance'] },
  { id: 'w_bdg', name: 'Store TSM Bandung', phone: '022-7506000', email: 'store.bdg@mandjha.co.id', address: 'TSM Bandung Lt. 1', city: 'Bandung', features: ['pos', 'sales', 'inventory', 'attendance'] },
  { id: 'w_pvj', name: 'Store PVJ Bandung', phone: '022-82063554', email: 'store.pvj@mandjha.co.id', address: 'Paris Van Java Resort Lifestyle Place', city: 'Bandung', features: ['pos', 'sales', 'inventory', 'attendance'] },
  { id: 'w_online', name: 'Gudang E-Commerce (Halim)', phone: '021-5559999', email: 'online@mandjha.co.id', address: 'Pergudangan Halim', city: 'Jakarta', features: ['pos', 'sales', 'inventory', 'integration'] },
];

export const MOCK_PRODUCTS: Product[] = [
  { id: 'p1', name: 'Scarf Voal Premium - Mandalika Series', category: 'Hijab', collection: 'Mandalika', fabric: 'Voal Ultrafine', size: '110x110', color: 'Dusty Pink', price: 299000, costPrice: 95000, stock: 150, image: 'https://images.unsplash.com/photo-1585728748176-455ac6efac91?auto=format&fit=crop&q=80&w=200', sku: 'HJB-MNL-001', brand: 'Mandjha', unit: 'Pcs', relatedProducts: ['p4'] },
  { id: 'p2', name: 'Tunic Satin Silk - Emerald Green', category: 'Apparel', collection: 'Emerald', fabric: 'Satin Silk', size: 'M', color: 'Emerald Green', price: 1250000, costPrice: 450000, stock: 45, image: 'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?auto=format&fit=crop&q=80&w=200', sku: 'APP-TNC-002', brand: 'Mandjha', unit: 'Pcs', relatedProducts: ['p1', 'p4'] },
  { id: 'p3', name: 'Dress Gamis Eksklusif - Raya Collection', category: 'Apparel', collection: 'Raya 2024', fabric: 'Ceruty Baby Doll', size: 'L', color: 'Navy', price: 2500000, costPrice: 900000, stock: 20, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=200', sku: 'APP-DRS-003', brand: 'Ivan Gunawan Prive', unit: 'Pcs', relatedProducts: ['p1'] },
  { id: 'p4', name: 'Brooch Gold Logo Signature', category: 'Accessories', collection: 'Signature', fabric: 'Metal Gold Plated', size: 'Standard', color: 'Gold', price: 450000, costPrice: 120000, stock: 300, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=200', sku: 'ACC-BRC-004', brand: 'Mandjha', unit: 'Pcs' },
];

const today = new Date().toLocaleDateString('id-ID');
const yesterday = new Date(Date.now() - 86400000).toLocaleDateString('id-ID');

export const MOCK_SALES: SaleRecord[] = [
  { 
    id: 'INV-GI-001', customer: 'Ibu Rina', customerType: 'VIP', salesPerson: 'Sari (Sales GI)', 
    channel: 'Offline Store', date: today, time: '14:30',
    total: 3500000, profit: 1200000, 
    status: 'Selesai', paymentStatus: 'Paid', paymentMethod: 'EDC BCA - Kredit', 
    items: 3, warehouse: 'w_gi', platformFee: 0, netPayout: 3500000,
    products: [{ name: 'Dress Gamis Eksklusif', sku: 'APP-DRS-003', variant: 'Navy - L', qty: 1, price: 2500000 }, { name: 'Brooch Gold', sku: 'ACC-BRC-004', variant: 'Gold', qty: 2, price: 450000 }]
  },
  { 
    id: 'INV-PVJ-001', customer: 'Kak Dinda', customerType: 'New', salesPerson: 'Nia (Sales PVJ)', 
    channel: 'Offline Store', date: today, time: '13:15',
    total: 1250000, profit: 450000, 
    status: 'Selesai', paymentStatus: 'Paid', paymentMethod: 'QRIS (GoPay/OVO)', 
    items: 1, warehouse: 'w_pvj', platformFee: 8000, netPayout: 1242000,
    products: [{ name: 'Tunic Satin Silk', sku: 'APP-TNC-002', variant: 'Green - M', qty: 1, price: 1250000 }]
  },
  { 
    id: 'INV-TT-005', customer: 'User99 (TikTok)', customerType: 'New', salesPerson: 'Admin TikTok Live', 
    channel: 'TikTok Shop', date: yesterday, time: '20:15',
    total: 2500000, profit: 900000, 
    status: 'Dikirim', paymentStatus: 'Unsettled', paymentMethod: 'Dompet Marketplace', 
    items: 1, warehouse: 'w_online', isLiveSale: true, liveSessionId: 'LIVE-001',
    products: [{ name: 'Dress Gamis Eksklusif', sku: 'APP-DRS-003', variant: 'Navy - L', qty: 1, price: 2500000 }]
  },
  { 
    id: 'INV-SHP-009', customer: 'Siti (Shopee)', customerType: 'New', salesPerson: 'Admin Shopee', 
    channel: 'Shopee Mall', date: yesterday, time: '10:00',
    total: 450000, profit: 120000, 
    status: 'Diproses', paymentStatus: 'Unsettled', paymentMethod: 'Dompet Marketplace', 
    items: 1, warehouse: 'w_online',
    products: [{ name: 'Brooch Gold', sku: 'ACC-BRC-004', variant: 'Gold', qty: 1, price: 450000 }]
  },
  { 
    id: 'INV-SHP-008', customer: 'Budi Santoso', customerType: 'Returning', salesPerson: 'Admin Shopee', 
    channel: 'Shopee Mall', date: '18/03/2024', time: '09:00',
    total: 1000000, profit: 300000, 
    status: 'Selesai', paymentStatus: 'Settled', paymentMethod: 'Dompet Marketplace', 
    items: 2, warehouse: 'w_online', platformFee: 50000, netPayout: 950000, settlementDate: today, settlementReference: 'TRF-SHOPEE-992',
    products: [{ name: 'Scarf Voal', sku: 'HJB-MNL-001', variant: 'Pink', qty: 2, price: 500000 }]
  },
  { 
    id: 'INV-GI-002', customer: 'Pelanggan Umum', customerType: 'New', salesPerson: 'Sari (Sales GI)', 
    channel: 'Offline Store', date: today, time: '11:00',
    total: 299000, profit: 150000, 
    status: 'Selesai', paymentStatus: 'Paid', paymentMethod: 'QRIS (GoPay/OVO)', 
    items: 1, warehouse: 'w_gi', platformFee: 2000, netPayout: 297000,
    products: [{ name: 'Scarf Voal', sku: 'HJB-MNL-001', variant: 'Pink', qty: 1, price: 299000 }]
  }
];

export const MOCK_STOCK_MUTATIONS: StockMutation[] = [
    { id: 'MUT-001', date: today, fromWarehouseId: 'w_ho', toWarehouseId: 'w_gi', productName: 'Scarf Voal - Pink', sku: 'HJB-MNL-001', qty: 50, status: 'Approved', approvedBy: 'Andi BM' },
    { id: 'MUT-002', date: today, fromWarehouseId: 'w_ho', toWarehouseId: 'w_sency', productName: 'Tunic Satin - Green', sku: 'APP-TNC-002', qty: 20, status: 'Pending Approval' },
    { id: 'MUT-003', date: yesterday, fromWarehouseId: 'w_gi', toWarehouseId: 'w_pim', productName: 'Brooch Gold', sku: 'ACC-BRC-004', qty: 5, status: 'In Transit', notes: 'Urgent request for VIP client' },
];

export const MOCK_LIVE_SESSIONS: LiveSession[] = [
    { id: 'LIVE-001', platform: 'TikTok Shop', hostName: 'Admin TikTok Live', warehouseId: 'w_online', startTime: '2024-03-20 19:00', endTime: '2024-03-20 21:00', status: 'Ended', revenue: 2500000, ordersCount: 1 },
    { id: 'LIVE-002', platform: 'Shopee Live', hostName: 'Sari (Sales GI)', warehouseId: 'w_gi', startTime: '2024-03-21 14:00', status: 'Live', revenue: 0, ordersCount: 0 }
];

export const MOCK_USERS: User[] = [
  // ... existing users ...
  // --- HEAD OFFICE ---
  { 
    id: 'u_owner', 
    name: 'Ivan Gunawan', 
    role: 'Owner', 
    status: 'Aktif', 
    email: 'ivan@mandjha.co.id', 
    password: 'admin', 
    tenantId: 'demo',
    permissions: SYSTEM_MODULES.map(m => m.id), 
    photoUrl: 'https://ui-avatars.com/api/?name=Ivan+G&background=0D8ABC&color=fff',
    contractType: 'PKWTT',
    joinDate: '2020-01-01',
    baseSalary: 0
  },
  {
    id: 'u_gm',
    name: 'Pak Budi GM',
    role: 'General Manager',
    status: 'Aktif', 
    email: 'gm@mandjha.co.id',
    password: 'admin', 
    tenantId: 'demo',
    assignedWarehouseId: 'w_ho',
    permissions: SYSTEM_MODULES.map(m => m.id),
    photoUrl: 'https://ui-avatars.com/api/?name=Budi+GM&background=0f172a&color=fff',
    contractType: 'PKWTT',
    joinDate: '2021-03-15',
    baseSalary: 25000000
  },
  { 
    id: 'u_finance', 
    name: 'Ibu Rina (Finance)', 
    role: 'Finance Manager', 
    status: 'Aktif', 
    email: 'finance@mandjha.co.id', 
    password: 'admin', 
    tenantId: 'demo',
    assignedWarehouseId: 'w_ho',
    permissions: ['dashboard', 'reports', 'finance', 'sales', 'inventory', 'people'],
    photoUrl: 'https://ui-avatars.com/api/?name=Rina+F&background=10b981&color=fff',
    contractType: 'PKWTT',
    joinDate: '2021-05-01',
    baseSalary: 18000000
  },
  {
    id: 'u_hr',
    name: 'Rina HRD',
    role: 'HRD',
    status: 'Aktif', 
    email: 'hrd@mandjha.co.id', 
    password: 'admin', 
    tenantId: 'demo',
    assignedWarehouseId: 'w_ho',
    permissions: ['hr_admin', 'people', 'dashboard'],
    photoUrl: 'https://ui-avatars.com/api/?name=Rina+HR&background=f43f5e&color=fff',
    contractType: 'PKWTT',
    joinDate: '2021-06-01',
    baseSalary: 15000000
  },
  { 
    id: 'u_merch', 
    name: 'Siska (Merchandiser)', 
    role: 'Merchandiser', 
    status: 'Aktif', 
    email: 'merch@mandjha.co.id', 
    password: 'admin', 
    tenantId: 'demo',
    assignedWarehouseId: 'w_ho',
    permissions: ['products', 'inventory', 'supply_chain', 'reports'],
    photoUrl: 'https://ui-avatars.com/api/?name=Siska+P&background=8b5cf6&color=fff',
    contractType: 'PKWTT',
    joinDate: '2022-01-10',
    baseSalary: 12000000
  },
  {
    id: 'u_marketing',
    name: 'Siska Digital',
    role: 'Digital Marketing',
    status: 'Aktif',
    email: 'marketing@mandjha.co.id',
    password: 'admin',
    tenantId: 'demo',
    assignedWarehouseId: 'w_ho',
    permissions: ['dashboard', 'marketing', 'people', 'reports'],
    photoUrl: 'https://ui-avatars.com/api/?name=Siska+DM&background=8b5cf6&color=fff',
    contractType: 'PKWT',
    joinDate: '2023-01-01',
    baseSalary: 10000000
  },

  // --- AREA & LOGISTICS ---
  {
    id: 'u_am',
    name: 'Pak Andi (Area JKT)',
    role: 'Area Manager',
    status: 'Aktif', 
    email: 'area@mandjha.co.id', 
    password: 'admin', 
    tenantId: 'demo',
    assignedWarehouseId: 'w_ho',
    permissions: ['dashboard', 'reports', 'inventory', 'people'],
    photoUrl: 'https://ui-avatars.com/api/?name=Andi+AM&background=0ea5e9&color=fff',
    contractType: 'PKWTT',
    joinDate: '2021-08-15',
    baseSalary: 14000000
  },
  {
    id: 'u_vm',
    name: 'Vina (VM)',
    role: 'Visual Merchandiser',
    status: 'Aktif', 
    email: 'vm@mandjha.co.id',
    password: 'admin', 
    tenantId: 'demo',
    assignedWarehouseId: 'w_ho',
    permissions: ['products', 'marketing', 'inventory'],
    photoUrl: 'https://ui-avatars.com/api/?name=Vina+VM&background=d946ef&color=fff',
    contractType: 'PKWT',
    joinDate: '2023-05-01',
    baseSalary: 9000000
  },
  { 
    id: 'u_wh', 
    name: 'Pak Jono (Kepala Gudang)', 
    role: 'Head of Warehouse', 
    status: 'Aktif', 
    email: 'gudang@mandjha.co.id', 
    password: 'admin', 
    tenantId: 'demo',
    assignedWarehouseId: 'w_ho',
    permissions: ['dashboard', 'inventory', 'supply_chain'],
    photoUrl: 'https://ui-avatars.com/api/?name=Jono+G&background=475569&color=fff',
    contractType: 'PKWTT',
    joinDate: '2020-11-01',
    baseSalary: 11000000
  },

  // --- STORE OPERATIONS (GRAND INDONESIA) ---
  { 
    id: 'u_sm_gi', 
    name: 'Budi (SM GI)', 
    role: 'Store Manager', 
    status: 'Aktif', 
    email: 'sm.gi@mandjha.co.id', 
    password: 'admin', 
    tenantId: 'demo',
    assignedWarehouseId: 'w_gi',
    permissions: ['dashboard', 'pos', 'sales', 'inventory', 'people', 'reports'],
    photoUrl: 'https://ui-avatars.com/api/?name=Budi+SM&background=f59e0b&color=fff',
    contractType: 'PKWTT',
    joinDate: '2022-02-01',
    baseSalary: 8500000
  },
  { 
    id: 'u_cashier_gi', 
    name: 'Citi (Kasir GI)', 
    role: 'Cashier', 
    status: 'Aktif', 
    email: 'kasir.gi@mandjha.co.id', 
    password: 'admin', 
    tenantId: 'demo',
    assignedWarehouseId: 'w_gi',
    permissions: ['pos', 'sales', 'finance', 'people'],
    photoUrl: 'https://ui-avatars.com/api/?name=Citi+K&background=ec4899&color=fff',
    contractType: 'PKWT',
    joinDate: '2023-01-10',
    baseSalary: 4500000
  },
  {
    id: 'u_spg_gi',
    name: 'Dewi (SPG GI)',
    role: 'Sales Assistant',
    status: 'Aktif', 
    email: 'spg.gi@mandjha.co.id', 
    password: 'admin', 
    tenantId: 'demo',
    assignedWarehouseId: 'w_gi',
    permissions: ['pos', 'sales', 'products'],
    photoUrl: 'https://ui-avatars.com/api/?name=Dewi+SPG&background=ec4899&color=fff',
    contractType: 'PKWT',
    joinDate: '2023-03-01',
    baseSalary: 3800000
  },

  // --- STORE OPERATIONS (PVJ BANDUNG) ---
  { 
    id: 'u_sm_pvj', 
    name: 'Rudi (SM PVJ)', 
    role: 'Store Manager', 
    status: 'Aktif', 
    email: 'sm.pvj@mandjha.co.id', 
    password: 'admin', 
    tenantId: 'demo',
    assignedWarehouseId: 'w_pvj',
    permissions: ['dashboard', 'pos', 'sales', 'inventory', 'people', 'reports'],
    photoUrl: 'https://ui-avatars.com/api/?name=Rudi+SM&background=06b6d4&color=fff',
    contractType: 'PKWTT',
    joinDate: '2022-06-01',
    baseSalary: 8000000
  },
  { 
    id: 'u_cashier_pvj', 
    name: 'Lina (Kasir PVJ)', 
    role: 'Cashier', 
    status: 'Aktif', 
    email: 'kasir.pvj@mandjha.co.id', 
    password: 'admin', 
    tenantId: 'demo',
    assignedWarehouseId: 'w_pvj',
    permissions: ['pos', 'sales', 'finance', 'people'],
    photoUrl: 'https://ui-avatars.com/api/?name=Lina+K&background=06b6d4&color=fff',
    contractType: 'PKWT',
    joinDate: '2023-02-15',
    baseSalary: 4200000
  },
  {
    id: 'u_spg_pvj',
    name: 'Nia (SPG PVJ)',
    role: 'Sales Assistant',
    status: 'Aktif', 
    email: 'spg.pvj@mandjha.co.id',
    password: 'admin', 
    tenantId: 'demo',
    assignedWarehouseId: 'w_pvj',
    permissions: ['pos', 'sales', 'products'],
    photoUrl: 'https://ui-avatars.com/api/?name=Nia+SPG&background=06b6d4&color=fff',
    contractType: 'PKWT',
    joinDate: '2023-04-01',
    baseSalary: 3500000
  }
];

export const MOCK_ROLES = [
    { id: 'role_owner', name: 'Owner', users: 1, permissions: ['Full Access'] },
    { id: 'role_bm', name: 'Branch Manager', users: 3, permissions: ['Multi-Store Report', 'Approval'] },
    { id: 'role_sm', name: 'Store Manager', users: 21, permissions: ['Store Report', 'Shift', 'Inventory'] },
];

export const MOCK_SUPPLIERS: Supplier[] = [
    { id: 'sup_1', name: 'PT. Tekstil Utama', code: 'TEX-001', phone: '021-5551234', email: 'sales@tekstilutama.com' },
    { id: 'sup_2', name: 'CV. Konveksi Maju', code: 'KVX-099', phone: '022-7778888', email: 'admin@konveksimaju.com' },
];

export const MOCK_PURCHASES: any[] = [
    { id: 'PO-2024-001', supplier: 'PT. Tekstil Utama', total: 50000000, status: 'Received', date: '2024-02-15' },
    { id: 'PO-2024-002', supplier: 'CV. Konveksi Maju', total: 25000000, status: 'Pending', date: today },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'Ibu Rina', type: 'VIP', phone: '08123456789', email: 'rina@vip.com', city: 'Jakarta Selatan', warehouseId: 'w_gi', tier: 'Platinum', points: 25000, lastPurchaseDate: '2024-03-15', totalSpent: 15500000, preferences: ['Navy', 'Gamis', 'Satin'], sizeProfile: 'L' },
  { id: 'c2', name: 'Siti Aminah', type: 'Regular', phone: '081299998888', email: 'siti@mail.com', city: 'Bandung', warehouseId: 'w_bdg', tier: 'Silver', points: 1200, lastPurchaseDate: '2024-02-20', totalSpent: 1200000, preferences: ['Pink', 'Scarf'], sizeProfile: 'M' },
  { id: 'c3', name: 'Kak Dinda', type: 'New', phone: '081377775555', email: 'dinda@mail.com', city: 'Bandung', warehouseId: 'w_pvj', tier: 'Silver', points: 500, lastPurchaseDate: today, totalSpent: 1250000 },
];

// ... existing constants ...
export const MOCK_QC_INSPECTIONS: QCInspection[] = [
    { id: 'QC-001', date: today, productName: 'Dress Gamis - Navy', sku: 'APP-DRS-003', batchNo: 'BATCH-MAR-01', inspector: 'Staff Gudang A', checks: { fabricQuality: true, stitching: true, cleanliness: true, packaging: true }, status: 'Passed', notes: 'Kondisi Sempurna' },
    { id: 'QC-002', date: today, productName: 'Scarf Voal - Pink', sku: 'HJB-MNL-001', batchNo: 'BATCH-MAR-02', inspector: 'Staff Gudang B', checks: { fabricQuality: true, stitching: false, cleanliness: true, packaging: true }, status: 'Rejected', notes: 'Jahitan tepi tidak rapi' },
];

export const MOCK_FRAUD_ALERTS: FraudAlert[] = [
    { id: 'ALRT-001', severity: 'High', type: 'Void', message: 'Transaksi Void Berlebihan (5x dalam 1 jam)', location: 'Store Grand Indonesia', time: '10:30 AM', status: 'New' },
    { id: 'ALRT-002', severity: 'Critical', type: 'Cash', message: 'Selisih Kas > Rp 500.000 saat closing', location: 'Store PVJ Bandung', time: 'Kemarin', status: 'Investigating' },
];

export const MOCK_CATEGORIES: Category[] = [
  { id: 'cat1', name: 'Hijab & Scarf', slug: 'hijab', count: 120 },
  { id: 'cat2', name: 'Apparel (Gamis/Tunic)', slug: 'apparel', count: 85 },
];

export const MOCK_BRANDS: Brand[] = [
  { id: 'br1', name: 'Mandjha', count: 200 },
  { id: 'br2', name: 'Ivan Gunawan Prive', count: 50 },
];

export const MOCK_UNITS: Unit[] = [
  { id: 'u1', name: 'Pieces', shortName: 'Pcs', baseUnit: '-' },
];

export const MOCK_INTEGRATIONS: Integration[] = [
  { id: 'int_shopee', name: 'Shopee Mall', type: 'Marketplace', status: 'Connected', lastSync: '1 menit lalu', icon: 'ShoppingBag' },
  { id: 'int_tiktok', name: 'TikTok Shop', type: 'Marketplace', status: 'Connected', lastSync: 'Real-time', icon: 'Video' },
];

export const MOCK_KITCHEN_TICKETS: KitchenTicket[] = [];

// --- UPDATED MOCK DATA FOR NEW MODULES ---
export const MOCK_PROMOTIONS: Promotion[] = [
    { id: 'PROMO-001', name: 'Ramadan Sale', type: 'Discount', value: '20%', status: 'Active', startDate: '2024-03-10', endDate: '2024-04-10' },
    { id: 'PROMO-002', name: 'Beli 2 Gratis 1 Scarf', type: 'BOGO', value: 'Free Item', status: 'Active', startDate: '2024-01-01', endDate: '2024-12-31' },
];

export const MOCK_ATTENDANCE: Attendance[] = [
    { id: 'ATT-001', userId: 'u_cashier_gi', userName: 'Citi (Kasir GI)', date: today, clockIn: '08:55', status: 'On Time', location: 'Outlet GI' },
    { id: 'ATT-002', userId: 'u_sm_gi', userName: 'Budi (SM GI)', date: today, clockIn: '09:10', status: 'Late', location: 'Outlet GI' },
    { id: 'ATT-003', userId: 'u_spg_gi', userName: 'Dewi (SPG GI)', date: today, clockIn: '08:50', status: 'On Time', location: 'Outlet GI' },
];

export const MOCK_SHIFTS: Shift[] = [
    { id: 'SFT-001', userId: 'u_cashier_gi', userName: 'Citi (Kasir GI)', day: 'Senin', shiftName: 'Pagi', time: '09:00 - 17:00' },
    { id: 'SFT-002', userId: 'u_spg_gi', userName: 'Dewi (SPG GI)', day: 'Senin', shiftName: 'Siang', time: '13:00 - 21:00' },
    { id: 'SFT-003', userId: 'u_sm_gi', userName: 'Budi (SM GI)', day: 'Senin', shiftName: 'Pagi', time: '09:00 - 18:00' },
];

export const MOCK_PAYROLL: Payroll[] = [
    { id: 'PAY-001', employeeName: 'Sari (Sales GI)', period: 'Maret 2024', baseSalary: 4500000, bonus: 1500000, deductions: 200000, netSalary: 5800000, status: 'Processed' },
];

export const MOCK_PETTY_CASH: PettyCashTransaction[] = [
    { id: 'PC-001', date: today, type: 'Keluar', amount: 50000, category: 'Supplies', description: 'Beli ATK', performedBy: 'Citi', warehouseId: 'w_gi' },
    { id: 'PC-002', date: today, type: 'Masuk', amount: 1000000, category: 'Topup', description: 'Topup Kas Kecil dari Pusat', performedBy: 'Budi', warehouseId: 'w_gi' },
];

export const MOCK_QUOTATIONS: Quotation[] = [];
export const MOCK_EXPENSES: Expense[] = [];
export const MOCK_FINANCIAL_TRANSFERS: FinancialTransfer[] = [];
export const MOCK_TRANSFERS: TransferRecord[] = [];

export const CATEGORIES = ['Semua', 'Hijab', 'Apparel', 'Accessories'];
export const BRANDS = ['Semua', 'Mandjha', 'Ivan Gunawan Prive'];

export const DASHBOARD_DATA = [
  { name: 'Sen', sales: 12500000, purchases: 5000000 },
  { name: 'Sel', sales: 15000000, purchases: 2000000 },
  { name: 'Rab', sales: 11000000, purchases: 8000000 },
  { name: 'Kam', sales: 18000000, purchases: 4500000 },
  { name: 'Jum', sales: 25000000, purchases: 10000000 },
  { name: 'Sab', sales: 45000000, purchases: 5000000 },
  { name: 'Min', sales: 55000000, purchases: 0 },
];

export const PIE_DATA = [
  { name: 'Hijab', value: 450 },
  { name: 'Apparel', value: 300 },
];

export const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981'];

export const MOCK_VALUATION: BusinessValuation = {
    totalAssets: 45000000000, 
    cashPosition: 12500000000, 
    liabilities: 5000000000, 
    netWorth: 40000000000,
    projectedDividend: 3500000000, 
    ebitda: 8500000000
};

export const MOCK_STORE_PERFORMANCE: StorePerformance[] = [
    { id: 'w_gi', name: 'Grand Indonesia', city: 'Jakarta', coordinates: { x: 30, y: 40 }, status: 'Excellent', dailyTarget: 150000000, dailyAchievement: 185000000, cctvUrl: 'live' },
    { id: 'w_sency', name: 'Senayan City', city: 'Jakarta', coordinates: { x: 32, y: 42 }, status: 'Good', dailyTarget: 120000000, dailyAchievement: 110000000 },
    { id: 'w_bdg', name: 'TSM Bandung', city: 'Bandung', coordinates: { x: 35, y: 45 }, status: 'Warning', dailyTarget: 80000000, dailyAchievement: 45000000 },
    { id: 'w_sby', name: 'Tunjungan Plaza', city: 'Surabaya', coordinates: { x: 55, y: 50 }, status: 'Critical', dailyTarget: 90000000, dailyAchievement: 20000000 },
    { id: 'w_pvj', name: 'Store PVJ Bandung', city: 'Bandung', coordinates: { x: 36, y: 46 }, status: 'Good', dailyTarget: 100000000, dailyAchievement: 95000000 },
];

export const MOCK_OTB: OTBBudget[] = [
    { category: 'Bahan - Sutra', totalBudget: 500000000, usedBudget: 450000000, remainingBudget: 50000000, status: 'Open' },
    { category: 'Bahan - Katun', totalBudget: 200000000, usedBudget: 220000000, remainingBudget: -20000000, status: 'Overbudget' },
    { category: 'Aksesoris', totalBudget: 100000000, usedBudget: 20000000, remainingBudget: 80000000, status: 'Open' },
];

export const MOCK_PRODUCTION_TIMELINE: ProductionTimeline[] = [
    { 
        id: 'PRD-001', collectionName: 'Koleksi Raya 2024', skuSeries: 'RY-24-XXX', launchDate: '2024-03-10', currentStage: 'Sewing', riskLevel: 'Medium',
        stages: [
            { id: 's1', stageName: 'Design', status: 'Completed', progress: 100, deadline: '2024-01-01' },
            { id: 's2', stageName: 'Pattern', status: 'Completed', progress: 100, deadline: '2024-01-15' },
            { id: 's3', stageName: 'Cutting', status: 'Completed', progress: 100, deadline: '2024-02-01' },
            { id: 's4', stageName: 'Sewing', status: 'In Progress', progress: 65, deadline: '2024-02-20' }, 
            { id: 's5', stageName: 'QC', status: 'Pending', progress: 0, deadline: '2024-03-01' },
        ]
    }
];

export const MOCK_SEASONAL_FORECASTS: SeasonalForecast[] = [
    { period: 'Ramadan 2024', predictedRevenue: 8500000000, topCategory: 'Gamis Premium', recommendedStockIncrease: 300 },
    { period: 'Idul Adha', predictedRevenue: 4200000000, topCategory: 'Scarf & Hijab', recommendedStockIncrease: 150 },
    { period: 'Year End Sale', predictedRevenue: 6000000000, topCategory: 'Accessories', recommendedStockIncrease: 200 },
];

export const MOCK_INTEGRATIONS_CONFIG: IntegrationConfig[] = [
    // HEAD OFFICE (Global)
    { id: 'midtrans', name: 'Midtrans Payment', category: 'Payment', status: 'Connected', description: 'QRIS, VA, Credit Card processing.', iconName: 'CreditCard', connectedSince: '2023-01-10', storeId: 'w_ho' },
    { id: 'accurate', name: 'Accurate Online', category: 'Accounting', status: 'Connected', description: 'Auto-journaling sales & expenses.', iconName: 'Book', connectedSince: '2023-02-15', storeId: 'w_ho' },
    
    // GRAND INDONESIA (Specific)
    { id: 'tiktok', name: 'TikTok Shop', category: 'Marketplace', status: 'Connected', description: 'Linked to @Mandjha_GrandIndonesia', iconName: 'Globe', storeId: 'w_gi', credentials: { shopId: 'ID-TT-GI-001' } },
    { id: 'shopee', name: 'Shopee', category: 'Marketplace', status: 'Connected', description: 'Linked to Mandjha Official GI', iconName: 'Globe', storeId: 'w_gi', credentials: { shopId: 'ID-SHP-GI-999' } },
    
    // PVJ BANDUNG (Specific)
    { id: 'tiktok', name: 'TikTok Shop', category: 'Marketplace', status: 'Connected', description: 'Linked to @Mandjha_PVJ_Bandung', iconName: 'Globe', storeId: 'w_pvj', credentials: { shopId: 'ID-TT-PVJ-002' } },
];

export const MOCK_TICKETS: SupportTicket[] = [
    { 
        id: 'TKT-001', subject: 'Printer Thermal tidak terkoneksi', status: 'Open', priority: 'High', lastUpdate: '10m lalu',
        messages: [
            { sender: 'User', text: 'Kasir 2 tidak bisa print struk.', time: '10:00' },
            { sender: 'AI', text: 'Halo! Sudah coba cek kabel LAN dan restart printer?', time: '10:01' }
        ]
    },
    { 
        id: 'TKT-002', subject: 'Cara input retur barang?', status: 'Resolved', priority: 'Low', lastUpdate: '2h lalu',
        messages: []
    }
];

export const MOCK_SENTIMENT: SentimentData[] = [
    { platform: 'Instagram', sentiment: 'Positive', mentionCount: 450, topKeyword: 'Gamis Raya' },
    { platform: 'TikTok', sentiment: 'Neutral', mentionCount: 1200, topKeyword: 'Live Promo' },
    { platform: 'Twitter/X', sentiment: 'Negative', mentionCount: 30, topKeyword: 'Pengiriman Lama' }
];

export const MOCK_COMPETITORS: CompetitorData[] = [
    { name: 'Buttonscarves', priceComparison: 'Higher', promoActivity: true, lastChecked: 'Hari Ini' },
    { name: 'Ria Miranda', priceComparison: 'Equal', promoActivity: false, lastChecked: 'Kemarin' },
    { name: 'Kami Idea', priceComparison: 'Lower', promoActivity: true, lastChecked: '2 jam lalu' }
];

// --- MOCK STOCK MOVEMENTS ---
export const MOCK_STOCK_MOVEMENTS: StockMovement[] = [
    { id: 'MV-001', date: today, time: '14:30', productName: 'Dress Gamis - Navy', type: 'Sale', qty: -1, reference: 'INV-GI-001', warehouseId: 'w_gi', balanceAfter: 19 },
    { id: 'MV-002', date: today, time: '10:00', productName: 'Scarf Voal - Pink', type: 'Transfer In', qty: 50, reference: 'MUT-001', warehouseId: 'w_gi', balanceAfter: 150 },
    { id: 'MV-003', date: yesterday, time: '16:00', productName: 'Brooch Gold', type: 'Purchase', qty: 100, reference: 'PO-2024-001', warehouseId: 'w_ho', balanceAfter: 300 },
];

// --- MOCK INVENTORY HEALTH ---
export const MOCK_INVENTORY_HEALTH: InventoryHealth[] = [
    { productId: 'p1', productName: 'Scarf Voal - Dusty Pink', turnoverRate: 8.5, daysOfSupply: 15, ageClass: 'Fresh', status: 'Healthy', lastMovement: today },
    { productId: 'p3', productName: 'Dress Gamis - Navy', turnoverRate: 2.1, daysOfSupply: 45, ageClass: 'Slow Moving', status: 'Overstock', lastMovement: yesterday },
    { productId: 'p4', productName: 'Brooch Gold', turnoverRate: 12.0, daysOfSupply: 5, ageClass: 'Fresh', status: 'Understock', lastMovement: today },
];

// --- MOCK INVOICES ---
export const MOCK_INVOICES: Invoice[] = [
    { id: 'INV-2024-001', customerName: 'Butik Aisyah (B2B)', date: '2024-03-20', dueDate: '2024-04-20', amount: 25000000, status: 'Unpaid', items: [{ desc: 'Scarf Voal Bulk Order', qty: 200, price: 125000 }] },
    { id: 'INV-2024-002', customerName: 'Ibu Rina (Pre-order)', date: '2024-03-15', dueDate: '2024-03-15', amount: 5000000, status: 'Paid', items: [{ desc: 'Custom Dress PO', qty: 1, price: 5000000 }] }
];

// --- MOCK CAMPAIGNS ---
export const MOCK_CAMPAIGNS: MarketingCampaign[] = [
    { id: 'CMP-001', name: 'Ramadan Big Sale', channel: 'All', status: 'Active', budget: 50000000, spent: 15000000, revenueGenerated: 125000000, roi: 7.3, startDate: '2024-03-10', endDate: '2024-04-10' },
    { id: 'CMP-002', name: 'TikTok Live Marathon', channel: 'TikTok', status: 'Scheduled', budget: 10000000, spent: 0, revenueGenerated: 0, roi: 0, startDate: '2024-03-25', endDate: '2024-03-30' }
];

// --- MOCK IOT DEVICES ---
export const MOCK_IOT_DEVICES: IoTDevice[] = [
    { id: 'IOT-001', name: 'People Counter (Entrance)', type: 'People Counter', location: 'Grand Indonesia', status: 'Online', lastReading: 'Now', value: 1450 },
    { id: 'IOT-002', name: 'Smart Shelf (Scarf Zone)', type: 'Smart Shelf', location: 'Grand Indonesia', status: 'Online', lastReading: '5m ago', value: 'Low Stock' },
    { id: 'IOT-003', name: 'Temp Sensor (Server)', type: 'Temperature', location: 'HQ Server Room', status: 'Alert', lastReading: 'Now', value: '28°C' }
];
