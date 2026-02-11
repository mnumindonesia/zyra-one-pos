
import React from 'react';

export type Theme = 'light' | 'dark';

export interface SubscriptionPlan {
  id: string;
  price: number;
  features: string[];
  color: string;
  businessTypeId?: string;
}

export interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string; // Icon identifier string
  category?: string; // 'Marketing', 'Operations', etc.
  active?: boolean; // For UI toggle state
}

export interface Tenant {
  id: string;
  businessName: string;
  businessType: string; // 'Retail', 'F&B', etc.
  ownerName: string;
  email: string;
  password?: string;
  plan: string;
  status: 'Aktif' | 'Non-Aktif' | 'Suspended';
  expiryDate: string;
  phone: string;
  paymentMethod: string;
  apiKey?: string;
  enabledModules?: string[]; // Core modules (pos, inventory, etc.)
  activeAddons?: string[]; // Marketplace addons (addon_wa_bot, etc.)
  googleSheetUrl?: string;
  googleScriptUrl?: string;
  logo?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  collection?: string; 
  fabric?: string; 
  size?: string; 
  color?: string; 
  price: number;
  costPrice: number; // HPP - Restricted visibility
  stock: number;
  image: string;
  sku: string;
  brand: string;
  unit: string;
  relatedProducts?: string[]; // IDs for Mix & Match
}

export interface CartItem extends Product {
  quantity: number;
  notes?: string;
  assignedSalesPerson?: string; 
}

export interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: React.ReactNode;
  alert?: boolean; 
  onClick?: () => void;
  darkParams?: boolean; 
}

export interface SalesPerson {
  id: string;
  name: string;
  role: 'SPG' | 'Cashier' | 'Live Host';
  targetMonthly: number;
  currentAchievement: number;
  xp?: number; // Gamification
  level?: number; // Gamification
  avatar?: string;
  warehouseId?: string; // NEW: For Leaderboard Filtering
}

export interface StaffMission {
    id: string;
    title: string;
    description: string;
    xpReward: number;
    target: number;
    progress: number;
    completed: boolean;
    type: 'Sales' | 'Operational' | 'Social';
}

// --- CLIENTELING TYPES ---
export interface ClientelingTask {
    id: string;
    customerId: string;
    customerName: string;
    type: 'Birthday' | 'New Arrival' | 'Re-engagement' | 'Pre-order';
    priority: 'High' | 'Medium' | 'Low';
    dueDate: string;
    status: 'Pending' | 'Done';
    suggestedAction: string;
}

export interface Lookbook {
    id: string;
    title: string;
    curatorId: string; // Sales Person ID
    products: string[]; // Product IDs
    createdAt: string;
    sharedCount: number;
    conversionRate: number;
}

export interface PaymentDetail {
  method: string;
  amount: number;
}

export interface SaleRecord {
  id: string;
  customer: string;
  customerType: 'New' | 'Returning' | 'VIP' | 'Regular' | 'Wholesale';
  salesPerson: string; 
  channel: 'Offline Store' | 'TikTok Shop' | 'Shopee' | 'Shopee Mall' | 'Tokopedia' | 'WhatsApp' | 'WhatsApp Business' | 'Website Resmi' | 'Zalora' | 'Bazaar Event'; 
  date: string; 
  time: string;
  total: number; 
  profit: number; 
  platformFee?: number; 
  netPayout?: number; 
  settlementDate?: string; 
  settlementReference?: string; 
  status: 'Diproses' | 'Dikirim' | 'Selesai' | 'Dibatalkan' | 'Retur'; 
  paymentStatus: 'Unpaid' | 'Paid' | 'Unsettled' | 'Settled'; 
  paymentMethod: string; 
  isSplitPayment?: boolean; 
  paymentDetails?: PaymentDetail[]; 
  items: number;
  products: { name: string; sku: string; variant: string; qty: number; price: number }[]; 
  warehouse: string; 
  shippingMethod?: 'Pickup' | 'GoSend Instant' | 'JNE Regular'; // NEW
  shippingCost?: number; // NEW
  isLiveSale?: boolean; // NEW: To track if sale came from live stream
  liveSessionId?: string; // NEW
}

// --- NEW TYPES FOR INTEGRATIONS & SUPPORT ---

export interface IntegrationConfig {
    id: string;
    name: string;
    category: 'Payment' | 'Logistics' | 'Accounting' | 'Hardware' | 'Marketplace';
    status: 'Connected' | 'Disconnected' | 'Error';
    description: string;
    iconName: string; // icon identifier
    connectedSince?: string;
    storeId?: string; // NEW: Specific to a store
    credentials?: {
        shopId?: string;
        appKey?: string;
        appSecret?: string;
        accessToken?: string;
    };
}

export interface SupportTicket {
    id: string;
    subject: string;
    status: 'Open' | 'In Progress' | 'Resolved';
    priority: 'Low' | 'Medium' | 'High';
    lastUpdate: string;
    messages: { sender: 'User' | 'Support' | 'AI', text: string, time: string }[];
}

export interface RolePermission {
    roleName: string;
    canViewHPP: boolean;
    canManualDiscount: boolean;
    canVoidTransaction: boolean;
    canViewGlobalReport: boolean;
    canRequestStock: boolean;
    canApproveStock: boolean;
}

export interface StockTransferRequest {
    id: string;
    date: string;
    requester: string; // Store Leader
    fromWarehouseId: string; // Gudang Pusat or Other Branch
    toWarehouseId: string;
    items: { productName: string; sku: string; qty: number }[];
    status: 'Pending Approval' | 'Approved' | 'In Transit' | 'Received' | 'Rejected';
    approvedBy?: string; // Area Manager
    notes?: string;
}

export interface CashDeposit {
    id: string;
    date: string;
    warehouseId: string;
    cashierName: string;
    systemTotal: number; // What POS says
    depositedAmount: number; // What was put in bank
    variance: number; // Selisih
    status: 'Matched' | 'Variance Alert' | 'Investigating';
    proofImage?: string;
}

export interface StoreSettlement {
    id: string;
    date: string;
    warehouseId: string;
    warehouseName: string;
    managerName: string;
    totalSales: number;
    cashSales: number;
    nonCashSales: number;
    transactionCount: number;
    cashOnHand: number;
    cashRemitted: number;
    expenses: number;
    variance: number;
    notes?: string;
    status: 'Submitted' | 'Verified' | 'Rejected';
    submittedAt: string;
}

export interface Warehouse {
    id: string;
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    features: string[];
}

export interface Supplier {
    id: string;
    name: string;
    code: string;
    phone: string;
    email: string;
}

export interface Customer {
    id: string;
    name: string;
    type: 'New' | 'Returning' | 'VIP' | 'Regular' | 'Wholesale';
    phone: string;
    email: string;
    city: string;
    warehouseId?: string;
    tier?: 'Silver' | 'Gold' | 'Platinum';
    points?: number;
    lastPurchaseDate?: string;
    totalSpent?: number;
    preferences?: string[];
    sizeProfile?: string;
}

export interface User {
    id: string;
    name: string;
    role: string;
    status: 'Aktif' | 'Non-Aktif';
    email: string;
    password?: string;
    tenantId: string;
    assignedWarehouseId?: string;
    permissions?: string[];
    photoUrl?: string;
    // HR Specific
    joinDate?: string;
    contractType?: 'PKWT' | 'PKWTT' | 'Freelance' | 'Probation';
    baseSalary?: number;
}

export interface Expense {
    id: string;
    name: string;
    category: string;
    date: string;
    amount: number;
}

export interface Category { id: string; name: string; slug: string; count: number; }
export interface Brand { id: string; name: string; count: number; }
export interface Unit { id: string; name: string; shortName: string; baseUnit: string; }
export interface KitchenTicket { id: string; table: string; items: CartItem[]; time: string; status: 'Pending' | 'Cooking' | 'Done'; }
export interface Promotion { id: string; name: string; type: string; value: string; status: 'Active' | 'Inactive'; startDate: string; endDate: string; }
export interface Attendance { id: string; userId: string; userName: string; date: string; clockIn: string; clockOut?: string; status: string; location?: string; }
export interface Payroll { id: string; employeeName: string; period: string; baseSalary: number; bonus: number; deductions: number; netSalary: number; status: 'Processed' | 'Pending'; }
export interface Quotation { id: string; customerName: string; date: string; total: number; status: 'Sent' | 'Accepted'; }
export interface Shift { id: string; userId: string; userName: string; day: string; shiftName: 'Pagi' | 'Siang' | 'Malam' | 'Off'; time: string; }
export interface PettyCashTransaction { id: string; date: string; type: 'Masuk' | 'Keluar'; amount: number; category: string; description: string; performedBy: string; warehouseId?: string; }
export interface FinancialTransfer { id: string; from: string; to: string; amount: number; date: string; status: 'Completed'; }
export interface BusinessTypeConfig { id: string; label: string; defaultModules: string[]; }
export interface StockMutation { id: string; date: string; fromWarehouseId: string; toWarehouseId: string; productName: string; sku: string; qty: number; status: string; approvedBy?: string; notes?: string; }
export interface BusinessValuation { totalAssets: number; cashPosition: number; liabilities: number; netWorth: number; projectedDividend: number; ebitda: number; }
export interface ProductionTimeline { id: string; collectionName: string; skuSeries: string; launchDate: string; currentStage: string; riskLevel: 'Low' | 'Medium' | 'High'; stages: { id: string; stageName: string; status: 'Pending' | 'In Progress' | 'Completed' | 'Delayed'; progress: number; deadline: string; }[]; }
export interface OTBBudget { category: string; totalBudget: number; usedBudget: number; remainingBudget: number; status: 'Open' | 'Closed' | 'Overbudget'; }
export interface StorePerformance { id: string; name: string; city: string; coordinates: { x: number, y: number }; status: 'Excellent' | 'Good' | 'Warning' | 'Critical'; dailyTarget: number; dailyAchievement: number; cctvUrl?: string; }
export interface SeasonalForecast { period: string; predictedRevenue: number; topCategory: string; recommendedStockIncrease: number; }
export interface LiveSession { id: string; platform: 'TikTok Shop' | 'Shopee Live'; hostName: string; warehouseId: string; startTime: string; endTime?: string; status: 'Live' | 'Ended'; revenue: number; ordersCount: number; }
export interface FraudAlert { id: string; severity: 'Low' | 'Medium' | 'High' | 'Critical'; type: string; message: string; location: string; time: string; status: 'New' | 'Investigating' | 'Resolved'; }
export interface QCInspection { id: string; date: string; productName: string; sku?: string; batchNo?: string; inspector?: string; checks: { fabricQuality: boolean; stitching: boolean; cleanliness: boolean; packaging: boolean; }; status: 'Passed' | 'Rejected'; notes?: string; }
export interface SaaSInvoice { id: string; tenantId: string; tenantName: string; plan: string; amount: number; date: string; dueDate: string; status: 'Paid' | 'Unpaid' | 'Overdue'; paymentMethod: string; }
export interface SentimentData { platform: string; sentiment: 'Positive' | 'Neutral' | 'Negative'; mentionCount: number; topKeyword: string; }
export interface CompetitorData { name: string; priceComparison: 'Higher' | 'Lower' | 'Equal'; promoActivity: boolean; lastChecked: string; }
export interface Ad { id: string; title: string; content: string; color?: string; active: boolean; }

// --- Added Missing Types ---
export interface TransferRecord {
    id: string;
    date: string;
    from: string;
    to: string;
    items: number;
    status: 'Pending' | 'Completed' | 'In Transit';
}

export interface Integration {
    id: string;
    name: string;
    type: string;
    status: 'Connected' | 'Disconnected';
    lastSync?: string;
    icon?: string;
}

export interface Adjustment {
    id: string;
    date: string;
    product: string;
    type: 'Penambahan' | 'Pengurangan';
    qty: number;
    reason: string;
}

// --- NEW TYPES FOR INVENTORY INTELLIGENCE ---
export interface StockMovement {
    id: string;
    date: string;
    time: string;
    productName: string;
    type: 'Sale' | 'Purchase' | 'Transfer In' | 'Transfer Out' | 'Adjustment' | 'Return';
    qty: number;
    reference: string; // Order ID, PO ID, etc.
    warehouseId: string;
    balanceAfter: number;
}

export interface InventoryHealth {
    productId: string;
    productName: string;
    turnoverRate: number; // e.g., 4.5 times/year
    daysOfSupply: number;
    ageClass: 'Fresh' | 'Slow Moving' | 'Dead Stock'; // Fresh (<30d), Slow (30-90d), Dead (>90d)
    status: 'Healthy' | 'Overstock' | 'Understock';
    lastMovement: string;
}

// --- NEW TYPES FOR FINANCE & MARKETING ---
export interface Invoice {
    id: string;
    customerName: string;
    date: string;
    dueDate: string;
    amount: number;
    status: 'Paid' | 'Unpaid' | 'Overdue';
    items: { desc: string; qty: number; price: number }[];
}

export interface MarketingCampaign {
    id: string;
    name: string;
    channel: 'All' | 'Instagram' | 'TikTok' | 'Email';
    status: 'Active' | 'Scheduled' | 'Ended';
    budget: number;
    spent: number;
    revenueGenerated: number;
    roi: number;
    startDate: string;
    endDate: string;
}

export interface IoTDevice {
    id: string;
    name: string;
    type: 'People Counter' | 'Temperature' | 'Smart Shelf' | 'CCTV';
    location: string; // Store Zone
    status: 'Online' | 'Offline' | 'Alert';
    lastReading: string;
    value: string | number; // "24°C" or 150 (people)
}
