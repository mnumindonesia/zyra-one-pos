
import React, { useState, useMemo, useEffect } from 'react';
import { Search, Plus, Minus, Trash2, ShoppingCart, CreditCard, RotateCcw, PauseCircle, LayoutGrid, Box, User, Home, Tag, Printer, CheckCircle, ArrowRight, AlertCircle, X, Send, Smartphone, Globe, ShoppingBag, Split, Zap, Clock, Camera, Award, Truck, QrCode, Wifi, WifiOff, Sparkles, RefreshCw, Lock, Banknote, Mic, MicOff, Waves, Bell } from 'lucide-react';
import { CATEGORIES, BRANDS, MOCK_CUSTOMERS, MOCK_WAREHOUSES, PAYMENT_METHODS_DETAILED, SALES_CHANNELS, MOCK_SALES_PEOPLE } from '../constants';
import { CartItem, Product, SaleRecord, PaymentDetail, User as UserType } from '../types';
import { API } from '../services/api';
import { ExportService } from '../services/exportService';

interface POSProps {
  onAddSale?: (sale: SaleRecord) => void;
  currentWarehouseId?: string | null;
  currentUser?: UserType | null;
}

// ... (ShiftManager) ...
const ShiftManager = ({ onBack }: { onBack?: () => void }) => {
    const [shiftState, setShiftState] = useState<'closed' | 'open'>('open');
    const [cashData, setCashData] = useState({
        opening: 1500000,
        sales: 4500000,
        withdraw: 0,
        closing: 0
    });

    const handleCloseShift = () => {
        if(confirm("Konfirmasi tutup shift? Z-Report akan dicetak.")) {
            setShiftState('closed');
            // Generate Z-Report PDF
            const reportData = [
                { Item: 'Kas Awal', Value: `Rp ${cashData.opening.toLocaleString()}` },
                { Item: 'Total Penjualan Tunai', Value: `Rp ${cashData.sales.toLocaleString()}` },
                { Item: 'Total Diharapkan', Value: `Rp ${(cashData.opening + cashData.sales).toLocaleString()}` },
                { Item: 'Uang Fisik (Actual)', Value: `Rp ${cashData.closing.toLocaleString()}` },
                { Item: 'Selisih (Variance)', Value: `Rp ${(cashData.closing - (cashData.opening + cashData.sales)).toLocaleString()}` },
            ];
            ExportService.exportToPDF(
                [{ header: 'Keterangan', dataKey: 'Item' }, { header: 'Nilai', dataKey: 'Value' }],
                reportData,
                `Z-Report_${new Date().toISOString().split('T')[0]}`,
                'Z-Report (Laporan Tutup Shift)'
            );
        }
    }

    if (shiftState === 'closed') {
        return (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-gray-50 rounded-3xl border border-gray-200">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
                    <CheckCircle size={40}/>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Shift Ditutup</h2>
                <p className="text-gray-500 mb-8">Laporan Z-Report telah diunduh.</p>
                <button onClick={() => setShiftState('open')} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg">Mulai Shift Baru</button>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden h-full flex flex-col">
            <div className="p-6 border-b border-gray-100 bg-gray-50">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Lock size={20} className="text-indigo-600"/> Manajemen Shift
                </h2>
                <p className="text-xs text-gray-500 mt-1">Register #01 • Kasir: Citi</p>
            </div>
            
            <div className="p-8 flex-1 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
                        <p className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2">Kas Awal</p>
                        <p className="text-2xl font-bold text-gray-900">Rp {cashData.opening.toLocaleString()}</p>
                        <p className="text-[10px] text-gray-400 mt-2">Dimulai pukul 08:30</p>
                    </div>
                    <div className="p-6 bg-green-50 rounded-2xl border border-green-100">
                        <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-2">Penjualan Tunai</p>
                        <p className="text-2xl font-bold text-gray-900">Rp {cashData.sales.toLocaleString()}</p>
                        <p className="text-[10px] text-gray-400 mt-2">12 Transaksi</p>
                    </div>
                </div>

                <div className="space-y-4 mb-8">
                    <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">Rekonsiliasi</h3>
                    
                    <div className="flex justify-between items-center py-2">
                        <span className="text-sm text-gray-600">Ekspektasi Uang di Laci</span>
                        <span className="font-bold text-gray-900">Rp {(cashData.opening + cashData.sales).toLocaleString()}</span>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Hitung Uang Fisik (Blind)</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">Rp</span>
                            <input 
                                type="number" 
                                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-xl font-bold text-gray-900 focus:border-blue-500 outline-none"
                                placeholder="0"
                                onChange={(e) => setCashData({...cashData, closing: Number(e.target.value)})}
                            />
                        </div>
                    </div>

                    <div className="flex justify-between items-center py-2 px-4 bg-red-50 rounded-lg text-red-700">
                        <span className="text-sm font-bold">Selisih (Variance)</span>
                        <span className="font-bold">Rp {(cashData.closing - (cashData.opening + cashData.sales)).toLocaleString()}</span>
                    </div>
                </div>

                <button onClick={handleCloseShift} className="w-full py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 shadow-lg shadow-red-200 transition-all flex items-center justify-center gap-2">
                    <Lock size={18}/> Tutup Shift & Cetak Laporan
                </button>
            </div>
        </div>
    )
}

export const POS: React.FC<POSProps> = ({ onAddSale, currentWarehouseId, currentUser }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // ROLE CHECK
  const isSPG = currentUser?.role === 'Sales Assistant' || currentUser?.role === 'SPG';
  const isCashier = currentUser?.role === 'Cashier' || currentUser?.role === 'Store Manager' || currentUser?.role === 'Owner';

  const [heldOrders, setHeldOrders] = useState<{id: string, items: CartItem[], time: string, customer: string}[]>([]);
  
  // New State for Pending Orders (from API/LocalStorage)
  const [pendingOrders, setPendingOrders] = useState<any[]>([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedBrand, setSelectedBrand] = useState('Semua');
  const [isOffline, setIsOffline] = useState(false);
  const [offlineQueue, setOfflineQueue] = useState<SaleRecord[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState(MOCK_CUSTOMERS[0].id);
  const [selectedSalesPerson, setSelectedSalesPerson] = useState(currentUser?.name || MOCK_SALES_PEOPLE[0].name);
  const [selectedChannel, setSelectedChannel] = useState('Offline Store');
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [receiptModalOpen, setReceiptModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<string>('Tunai');
  const [cashReceived, setCashReceived] = useState<string>('');
  const [lastTransaction, setLastTransaction] = useState<{id: string, total: number, change: number, method: string, date: string, spg: string} | null>(null);
  const [deliveryType, setDeliveryType] = useState<'Pickup' | 'Delivery'>('Pickup');
  const [shippingCost, setShippingCost] = useState(0);
  const [isSplitPayment, setIsSplitPayment] = useState(false);
  const [splitPayments, setSplitPayments] = useState<PaymentDetail[]>([{ method: 'Tunai', amount: 0 }]);
  const [upsellModalOpen, setUpsellModalOpen] = useState(false);
  const [currentUpsellProduct, setCurrentUpsellProduct] = useState<Product | null>(null);
  
  // VOICE COMMAND STATE
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  // --- FETCH PRODUCTS & PENDING ORDERS ---
  useEffect(() => {
      API.getProducts().then(setProducts);
      
      // Load pending orders immediately
      loadPendingOrders();

      // Poll for new pending orders every 5 seconds (simulating realtime)
      const interval = setInterval(loadPendingOrders, 5000);
      return () => clearInterval(interval);
  }, []);

  const loadPendingOrders = async () => {
      const pending = await API.getPendingOrders();
      setPendingOrders(pending);
  };

  const currentCustomerData = MOCK_CUSTOMERS.find(c => c.id === selectedCustomer);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'Semua' || product.category === selectedCategory;
      const matchesBrand = selectedBrand === 'Semua' || product.brand === selectedBrand;
      return matchesSearch && matchesCategory && matchesBrand;
    });
  }, [products, searchQuery, selectedCategory, selectedBrand]);

  const addToCart = (product: Product, skipUpsell = false) => {
    if (product.stock <= 0) return; 
    if (!skipUpsell && product.relatedProducts && product.relatedProducts.length > 0) {
        const relatedInCart = product.relatedProducts.some(rId => cart.find(c => c.id === rId));
        if (!relatedInCart) {
            setCurrentUpsellProduct(product);
            setUpsellModalOpen(true);
        }
    }
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) return prev; 
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1, assignedSalesPerson: selectedSalesPerson }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const product = products.find(p => p.id === id);
        const newQty = item.quantity + delta;
        if (product && newQty > product.stock) return item; 
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const holdOrder = () => {
      if (cart.length === 0) return;
      const orderId = `HOLD-${Date.now().toString().slice(-4)}`;
      const customerName = MOCK_CUSTOMERS.find(c => c.id === selectedCustomer)?.name || 'Tamu';
      setHeldOrders(prev => [...prev, { id: orderId, items: [...cart], time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), customer: customerName }]);
      setCart([]);
      alert(`Pesanan Disimpan Sementara (Lokal): ${orderId}`);
  };

  const restoreHeldOrder = (orderId: string) => {
      const order = heldOrders.find(o => o.id === orderId);
      if (order) {
          setCart(order.items);
          setHeldOrders(prev => prev.filter(o => o.id !== orderId));
      }
  };

  const restorePendingOrder = async (orderId: string) => {
      const order = pendingOrders.find(o => o.id === orderId);
      if (order) {
          setCart(order.items);
          // Remove from pending list in DB
          await API.removePendingOrder(orderId);
          loadPendingOrders(); // Refresh local list
          setSelectedCustomer(order.customerId);
          setSelectedSalesPerson(order.salesPerson);
      }
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.11;
  const total = subtotal + tax + shippingCost; 
  const totalSplitPaid = splitPayments.reduce((sum, p) => sum + p.amount, 0);
  const remainingSplit = total - totalSplitPaid;
  const change = paymentMethod === 'Tunai' ? (Number(cashReceived) || 0) - total : 0;
  const totalCost = cart.reduce((sum, item) => sum + (item.costPrice * item.quantity), 0);
  const profit = subtotal - totalCost;

  // --- NEW: SPG SEND TO CASHIER LOGIC ---
  const handleSendToCashier = async () => {
      const orderId = `Q-${Date.now().toString().slice(-4)}`;
      const customerName = MOCK_CUSTOMERS.find(c => c.id === selectedCustomer)?.name || 'Tamu';
      
      const pendingOrder = {
          id: orderId,
          items: [...cart],
          time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
          customer: customerName,
          customerId: selectedCustomer,
          salesPerson: selectedSalesPerson,
          total: total
      };

      await API.createPendingOrder(pendingOrder);
      setCart([]);
      loadPendingOrders(); // Refresh to show current status if needed
      alert(`Pesanan ${orderId} berhasil dikirim ke Kasir!`);
  };

  const handleCheckout = () => {
      const trxId = `INV-${Date.now().toString().slice(-6)}`;
      const customerObj = MOCK_CUSTOMERS.find(c => c.id === selectedCustomer);
      const newSale: SaleRecord = {
          id: trxId,
          customer: customerObj?.name || 'Pelanggan Umum',
          customerType: customerObj?.type || 'Regular',
          salesPerson: selectedSalesPerson, 
          channel: selectedChannel as any,
          date: new Date().toLocaleDateString('id-ID'),
          time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
          total: total,
          profit: profit,
          status: 'Selesai',
          paymentStatus: 'Paid',
          paymentMethod: isSplitPayment ? 'Split Payment' : paymentMethod,
          isSplitPayment: isSplitPayment,
          paymentDetails: isSplitPayment ? splitPayments : undefined,
          items: cart.reduce((acc, item) => acc + item.quantity, 0),
          warehouse: currentWarehouseId || 'w1',
          shippingMethod: deliveryType === 'Delivery' ? 'GoSend Instant' : 'Pickup',
          shippingCost: shippingCost,
          products: cart.map(item => ({
              name: item.name,
              sku: item.sku,
              variant: (item.color && item.size) ? `${item.color} - ${item.size}` : item.color || item.size || 'Standard',
              qty: item.quantity,
              price: item.price
          }))
      };

      if (isOffline) {
          setOfflineQueue(prev => [newSale, ...prev]);
      } else {
          if (onAddSale) onAddSale(newSale);
      }

      setLastTransaction({
          id: trxId,
          total: total,
          change: (!isSplitPayment && paymentMethod === 'Tunai') ? change : 0,
          method: isSplitPayment ? 'Split Payment' : paymentMethod,
          date: new Date().toLocaleString('id-ID'),
          spg: selectedSalesPerson
      });
      setCheckoutModalOpen(false);
      setReceiptModalOpen(true);
  };

  const syncOfflineTransactions = () => {
      if (offlineQueue.length > 0 && onAddSale) {
          offlineQueue.forEach(sale => onAddSale(sale));
          setOfflineQueue([]);
          alert(`${offlineQueue.length} transactions synced to cloud!`);
      }
  };

  const closeReceipt = () => {
      setReceiptModalOpen(false);
      setCart([]);
      setCashReceived('');
      setPaymentMethod('Tunai');
      setIsSplitPayment(false);
      setSplitPayments([{ method: 'Tunai', amount: 0 }]);
      setShippingCost(0);
      setDeliveryType('Pickup');
  };

  const addSplitPaymentLine = () => setSplitPayments([...splitPayments, { method: 'Tunai', amount: 0 }]);
  const updateSplitPayment = (index: number, field: keyof PaymentDetail, value: any) => {
      const newSplits = [...splitPayments];
      newSplits[index] = { ...newSplits[index], [field]: value };
      setSplitPayments(newSplits);
  };
  const removeSplitPayment = (index: number) => {
      if (splitPayments.length > 1) setSplitPayments(splitPayments.filter((_, i) => i !== index));
  };

  const triggerVirtualTryOn = (product: Product) => alert(`Launching AR Virtual Try-On for ${product.name}. Camera Access Required.`);

  // --- VOICE COMMAND HANDLER ---
  const toggleVoiceCommand = () => {
      if (isListening) {
          setIsListening(false);
          setTranscript('');
      } else {
          setIsListening(true);
          setTranscript("Mendengarkan...");
          // Simulate voice recognition delay
          setTimeout(() => {
              const demoCommand = "Tambah Scarf Voal Pink";
              setTranscript(demoCommand);
              setTimeout(() => {
                  // Mock Logic: Parse "Add [Product]"
                  const product = products.find(p => p.name.includes("Scarf Voal"));
                  if (product) {
                      addToCart(product, true);
                      setTranscript("Scarf Voal ditambahkan ke keranjang.");
                  } else {
                      setTranscript("Produk tidak ditemukan.");
                  }
                  setTimeout(() => setIsListening(false), 1500);
              }, 1000);
          }, 1500);
      }
  };

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-160px)] gap-6 animate-fade-in relative">
      
      {/* OFFLINE INDICATOR & VOICE AI */}
      <div className="absolute -top-10 right-0 flex items-center gap-3">
          <button 
            onClick={toggleVoiceCommand}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-sm ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
          >
              {isListening ? <MicOff size={14}/> : <Mic size={14}/>} 
              {isListening ? 'Mendengarkan...' : 'Voice AI'}
          </button>

          {offlineQueue.length > 0 && !isOffline && (
              <button onClick={syncOfflineTransactions} className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold animate-bounce flex items-center gap-2">
                  <RefreshCw size={14}/> Sync {offlineQueue.length} Pending
              </button>
          )}
          <button onClick={() => setIsOffline(!isOffline)} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${isOffline ? 'bg-red-500 text-white' : 'bg-white text-green-600 border border-green-200'}`}>
              {isOffline ? <><WifiOff size={14}/> Mode Offline</> : <><Wifi size={14}/> Online</>}
          </button>
      </div>

      {/* VOICE OVERLAY */}
      {isListening && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 bg-black/80 backdrop-blur-md text-white px-8 py-4 rounded-full flex items-center gap-4 shadow-2xl animate-fade-in border border-white/10">
              <div className="flex gap-1 h-4 items-center">
                  <span className="w-1 h-2 bg-red-500 rounded-full animate-[bounce_1s_infinite]"></span>
                  <span className="w-1 h-4 bg-red-500 rounded-full animate-[bounce_1.2s_infinite]"></span>
                  <span className="w-1 h-3 bg-red-500 rounded-full animate-[bounce_0.8s_infinite]"></span>
              </div>
              <span className="font-medium text-sm">{transcript}</span>
          </div>
      )}

      {/* Left: Product Grid */}
      <div className="flex-1 flex flex-col bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 space-y-5 bg-white">
          <div className="flex flex-wrap gap-4">
             <div className="relative flex-1 min-w-[200px] group">
               <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors pointer-events-none" size={18} />
               <input type="text" placeholder="Cari nama produk atau SKU..." className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-900 transition-all font-medium text-sm placeholder-gray-400" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
             </div>
             
             {/* Only show User selection if Cashier, SPG is locked to self */}
             <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors">
                <div className="p-1.5 bg-blue-100 rounded-lg text-blue-600"><User size={16}/></div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Sales / SPG</span>
                    <select className="bg-transparent text-sm font-bold outline-none text-gray-900 cursor-pointer -ml-1 appearance-none" value={selectedSalesPerson} onChange={(e) => setSelectedSalesPerson(e.target.value)} disabled={isSPG}>
                    {MOCK_SALES_PEOPLE.map(sp => <option key={sp.id} value={sp.name}>{sp.name}</option>)}
                    </select>
                </div>
             </div>
             <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors">
                <div className="p-1.5 bg-green-100 rounded-lg text-green-600"><User size={16}/></div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Pelanggan</span>
                    <select className="bg-transparent text-sm font-bold outline-none text-gray-900 cursor-pointer -ml-1 appearance-none" value={selectedCustomer} onChange={(e) => setSelectedCustomer(e.target.value)}>
                    {MOCK_CUSTOMERS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>
             </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${selectedCategory === cat ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-gray-900'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-gray-50 custom-scrollbar">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map(product => {
              const isLowStock = product.stock <= 15;
              const isOutOfStock = product.stock === 0;
              return (
                <div key={product.id} className={`relative bg-white rounded-2xl border border-gray-200 transition-all duration-300 group overflow-hidden flex flex-col h-full shadow-sm ${isOutOfStock ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:border-blue-500/50 hover:shadow-lg hover:-translate-y-1'}`}>
                  <div className="h-40 bg-gray-100 relative overflow-hidden" onClick={() => !isOutOfStock && addToCart(product)}>
                     <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 cursor-pointer" />
                     {!isOutOfStock && (
                         <button onClick={(e) => { e.stopPropagation(); triggerVirtualTryOn(product); }} className="absolute bottom-2 right-2 bg-black/60 backdrop-blur text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black" title="Virtual Try-On">
                             <Camera size={14} />
                         </button>
                     )}
                     <div className="absolute top-3 right-3 flex gap-2 pointer-events-none">
                        {isLowStock && !isOutOfStock && <div className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-md animate-pulse">Low Stock</div>}
                        <div className="bg-white/90 backdrop-blur-sm border border-gray-100 text-gray-900 text-[10px] font-bold px-2 py-1 rounded-md shadow-md">{product.stock} {product.unit}</div>
                     </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between" onClick={() => !isOutOfStock && addToCart(product)}>
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">{product.category}</p>
                      <h4 className="font-bold text-gray-900 text-sm line-clamp-2 leading-snug cursor-pointer">{product.name}</h4>
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <span className="font-bold text-blue-600 text-base">Rp {product.price.toLocaleString()}</span>
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all cursor-pointer ${isOutOfStock ? 'bg-gray-100 text-gray-400' : 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'}`}>
                        {isOutOfStock ? <X size={14}/> : <Plus size={16} />}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Cart */}
      <div className="w-full lg:w-[400px] flex flex-col bg-white rounded-3xl shadow-sm border border-gray-100 h-full relative overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-white flex justify-between items-center">
          <div>
            <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">Pesanan Saat Ini</h3>
            {currentCustomerData && currentCustomerData.tier && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide flex items-center gap-1 w-fit mt-1 ${currentCustomerData.tier === 'Platinum' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600'}`}>
                    <Award size={10} /> Member {currentCustomerData.tier}
                </span>
            )}
          </div>
          <div className="flex gap-2">
              <button onClick={holdOrder} className="p-2.5 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 hover:bg-amber-100 transition-colors" disabled={cart.length === 0} title="Simpan Pesanan"><PauseCircle size={18} /></button>
              <button onClick={clearCart} className="p-2.5 rounded-xl bg-red-50 border border-red-100 text-red-600 hover:bg-red-100 transition-colors" disabled={cart.length === 0} title="Kosongkan Keranjang"><Trash2 size={18} /></button>
          </div>
        </div>

        {/* --- PENDING ORDERS / HELD ORDERS LIST --- */}
        {((isCashier && pendingOrders.length > 0) || heldOrders.length > 0) && cart.length === 0 && (
            <div className="bg-amber-50/50 p-4 border-b border-amber-100">
                <p className="text-[10px] font-bold text-amber-600 mb-2 uppercase tracking-wide flex items-center gap-2">
                    <Bell size={12} className={pendingOrders.length > 0 ? "animate-swing" : ""}/> 
                    {isCashier ? "Antrian Pesanan (Incoming)" : "Pesanan Disimpan"}
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                    {/* Render Local Held Orders */}
                    {heldOrders.map(order => (
                        <button key={order.id} onClick={() => restoreHeldOrder(order.id)} className="bg-white border border-amber-200 px-3 py-2 rounded-lg text-xs min-w-[140px] text-left hover:border-amber-400 transition-all shadow-sm">
                            <span className="font-bold block text-amber-800 flex justify-between">{order.id} <PauseCircle size={10}/></span>
                            <span className="text-gray-500 block truncate">{order.customer}</span>
                        </button>
                    ))}
                    
                    {/* Render Pending Orders from SPG (For Cashier) */}
                    {isCashier && pendingOrders.map(order => (
                        <button key={order.id} onClick={() => restorePendingOrder(order.id)} className="bg-white border border-blue-200 px-3 py-2 rounded-lg text-xs min-w-[140px] text-left hover:border-blue-400 transition-all shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                            <span className="font-bold block text-blue-800 flex justify-between">{order.id} <span className="text-[8px] bg-blue-100 px-1 rounded">SPG</span></span>
                            <span className="text-gray-500 block truncate">{order.customer}</span>
                            <span className="text-[9px] text-gray-400 block mt-0.5">Rp {order.total?.toLocaleString()}</span>
                        </button>
                    ))}
                </div>
            </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar bg-white">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4 border border-gray-100">
                  <ShoppingBag size={28} className="opacity-50" />
              </div>
              <p className="font-bold text-base text-gray-500">Keranjang Kosong</p>
              <p className="text-xs">Scan barcode atau pilih produk</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-3 bg-white p-3 rounded-xl border border-gray-100 hover:border-blue-500/30 transition-colors group shadow-sm">
                <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover bg-gray-100" />
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                  <div>
                      <h4 className="font-bold text-gray-900 text-sm truncate">{item.name}</h4>
                      <div className="flex gap-2 mt-0.5">
                          <p className="text-[10px] text-gray-500 bg-gray-50 px-1.5 rounded border border-gray-200">SP: {item.assignedSalesPerson?.split(' ')[0]}</p>
                          {item.color && <p className="text-[10px] text-gray-500 bg-gray-50 px-1.5 rounded border border-gray-200">{item.color}</p>}
                      </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-blue-600 font-bold text-sm">Rp {item.price.toLocaleString()}</p>
                    <div className="flex items-center bg-gray-50 rounded-lg p-0.5 border border-gray-200">
                        <button onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 flex items-center justify-center hover:bg-white rounded-md text-gray-500 hover:text-gray-900 transition-colors"><Minus size={12} /></button>
                        <span className="text-xs font-bold w-6 text-center text-gray-900">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 flex items-center justify-center hover:bg-white rounded-md text-gray-500 hover:text-gray-900 transition-colors"><Plus size={12} /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-white border-t border-gray-100 z-20">
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-xs font-medium text-gray-500">
              <span>Subtotal</span>
              <span className="text-gray-900">Rp {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-xs font-medium text-gray-500">
              <span>Pajak (11%)</span>
              <span className="text-gray-900">Rp {tax.toLocaleString()}</span>
            </div>
            {currentCustomerData?.points && (
                <div className="flex justify-between text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                    <span>Poin didapat</span>
                    <span>+{Math.floor(subtotal / 10000)} pts</span>
                </div>
            )}
            <div className="flex justify-between text-2xl font-bold text-gray-900 pt-4 border-t border-gray-100">
              <span>Total</span>
              <span className="text-blue-600">Rp {total.toLocaleString()}</span>
            </div>
          </div>
          
          {/* DYNAMIC ACTION BUTTON BASED ON ROLE */}
          {isSPG ? (
              <button 
                disabled={cart.length === 0} 
                onClick={handleSendToCashier} 
                className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-orange-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
              >
                <Send size={20} />
                <span>Kirim ke Kasir</span>
              </button>
          ) : (
              <button 
                disabled={cart.length === 0} 
                onClick={() => { setCashReceived(''); setCheckoutModalOpen(true); }} 
                className="w-full btn-primary text-white py-4 rounded-xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
              >
                <CreditCard size={20} />
                <span>Lanjut Pembayaran</span>
              </button>
          )}
        </div>
      </div>

      {upsellModalOpen && currentUpsellProduct && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[120] p-4 animate-fade-in">
              <div className="bg-white rounded-2xl max-w-2xl w-full p-0 shadow-2xl animate-scale-in border border-gray-100 overflow-hidden">
                  <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white flex justify-between items-center">
                      <div className="flex items-center gap-3">
                          <Sparkles size={24} className="text-yellow-400 animate-pulse"/>
                          <h3 className="font-bold text-lg">Lengkapi Gaya Anda</h3>
                      </div>
                      <button onClick={() => setUpsellModalOpen(false)} className="text-white/80 hover:text-white"><X size={20}/></button>
                  </div>
                  <div className="p-6">
                      <div className="flex items-center gap-4 mb-6">
                          <img src={currentUpsellProduct.image} alt={currentUpsellProduct.name} className="w-16 h-16 rounded-lg object-cover bg-gray-100"/>
                          <div>
                              <p className="text-xs text-gray-500 uppercase font-bold">Pilihan Anda</p>
                              <h4 className="font-bold text-gray-900">{currentUpsellProduct.name}</h4>
                          </div>
                      </div>
                      <p className="text-sm font-medium text-gray-600 mb-4">Cocok dipadukan dengan:</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {currentUpsellProduct.relatedProducts?.map(relId => {
                              const relProduct = products.find(p => p.id === relId);
                              if (!relProduct) return null;
                              return (
                                  <div key={relId} className="border border-gray-200 rounded-xl p-3 flex flex-col hover:border-purple-300 transition-colors cursor-pointer group" onClick={() => {addToCart(relProduct, true); setUpsellModalOpen(false);}}>
                                      <div className="relative mb-3">
                                          <img src={relProduct.image} className="w-full h-24 object-cover rounded-lg bg-gray-100"/>
                                          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                                              <Plus className="text-white"/>
                                          </div>
                                      </div>
                                      <p className="font-bold text-xs text-gray-900 line-clamp-1">{relProduct.name}</p>
                                      <p className="text-xs text-purple-600 font-bold mt-1">Rp {relProduct.price.toLocaleString()}</p>
                                  </div>
                              )
                          })}
                      </div>
                  </div>
                  <div className="p-4 border-t border-gray-100 bg-gray-50 text-right">
                      <button onClick={() => setUpsellModalOpen(false)} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-xs font-bold hover:bg-gray-300 transition-colors">Lewati Penawaran</button>
                  </div>
              </div>
          </div>
      )}

      {checkoutModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-8 shadow-2xl animate-scale-in border border-gray-100 max-h-[90vh] overflow-y-auto custom-scrollbar relative">
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Pembayaran</h2>
                    <p className="text-gray-500 text-sm mt-1">Selesaikan transaksi.</p>
                </div>
                <button onClick={() => setCheckoutModalOpen(false)} className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-900 flex items-center justify-center transition-colors"><X size={18}/></button>
            </div>
            <div className="bg-gray-100 p-1 rounded-xl flex gap-1 mb-6">
                <button onClick={() => { setDeliveryType('Pickup'); setShippingCost(0); }} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${deliveryType === 'Pickup' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>Ambil di Toko</button>
                <button onClick={() => { setDeliveryType('Delivery'); setShippingCost(15000); }} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${deliveryType === 'Delivery' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}><Truck size={14}/> Kirim</button>
            </div>
            <div className="bg-blue-50 p-6 rounded-xl text-center mb-8 border border-blue-100">
               <p className="text-blue-600 text-xs font-bold uppercase tracking-wider mb-2">Total Tagihan</p>
               <p className="text-4xl font-bold text-gray-900">Rp {total.toLocaleString()}</p>
               {shippingCost > 0 && <p className="text-xs text-blue-400 font-bold mt-2">+ Ongkir Rp {shippingCost.toLocaleString()}</p>}
            </div>
            <div className="flex justify-end mb-6">
                <button onClick={() => setIsSplitPayment(!isSplitPayment)} className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-lg transition-all border ${isSplitPayment ? 'bg-blue-600 border-blue-500 text-white' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                    <Split size={14}/> {isSplitPayment ? 'Split Aktif' : 'Aktifkan Split'}
                </button>
            </div>
            {!isSplitPayment ? (
                <>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Metode Pembayaran</p>
                    <div className="grid grid-cols-3 gap-3 mb-8">
                    {PAYMENT_METHODS_DETAILED.map((method) => (
                        <button key={method} onClick={() => setPaymentMethod(method)} className={`flex flex-col items-center justify-center p-3 border rounded-xl transition-all text-xs font-bold text-center h-20 ${paymentMethod === method ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}>{method}</button>
                    ))}
                    </div>
                    {(paymentMethod.includes('QRIS') || paymentMethod.includes('Wallet')) && (
                        <div className="mb-8 p-6 bg-white border border-gray-200 rounded-xl flex flex-col items-center justify-center animate-fade-in shadow-sm">
                            <QrCode size={120} className="text-gray-900 mb-4" />
                            <p className="text-sm font-bold text-gray-900">Scan untuk Bayar</p>
                            <p className="text-xs text-gray-500">Menunggu pembayaran...</p>
                        </div>
                    )}
                    {paymentMethod === 'Tunai' && (
                        <div className="space-y-6 mb-8 animate-fade-in bg-gray-50 p-6 rounded-xl border border-gray-200">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Uang Diterima</label>
                            <div className="relative">
                                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-lg">Rp</span>
                                <input type="number" autoFocus value={cashReceived} onChange={(e) => setCashReceived(e.target.value)} className="w-full border border-gray-300 bg-white rounded-xl pl-12 pr-4 py-4 text-2xl font-bold focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-gray-900 transition-all placeholder-gray-400" placeholder="0" />
                            </div>
                        </div>
                        <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-200">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Kembalian</span>
                            <span className={`font-mono font-bold text-xl ${change < 0 ? 'text-red-500' : 'text-green-600'}`}>Rp {change.toLocaleString()}</span>
                        </div>
                        <div className="flex gap-2">
                            {[total, 50000, 100000].map(amt => (
                                amt >= total && (
                                    <button key={amt} onClick={() => setCashReceived(amt.toString())} className="flex-1 py-2 text-[10px] font-bold border border-gray-300 bg-white rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
                                        {amt === total ? 'Uang Pas' : amt.toLocaleString()}
                                    </button>
                                )
                            ))}
                        </div>
                        </div>
                    )}
                </>
            ) : (
                <div className="space-y-4 mb-8 animate-fade-in bg-gray-50 p-6 rounded-xl border border-gray-200">
                    {splitPayments.map((payment, idx) => (
                        <div key={idx} className="flex gap-3 items-center">
                             <select value={payment.method} onChange={(e) => updateSplitPayment(idx, 'method', e.target.value)} className="w-1/3 px-4 py-3 border border-gray-300 rounded-xl text-sm font-bold bg-white text-gray-900 outline-none focus:border-blue-500">
                                 {PAYMENT_METHODS_DETAILED.map(m => <option key={m} value={m}>{m}</option>)}
                             </select>
                             <input type="number" value={payment.amount || ''} onChange={(e) => updateSplitPayment(idx, 'amount', Number(e.target.value))} className="flex-1 px-4 py-3 border border-gray-300 rounded-xl font-bold bg-white text-gray-900 outline-none focus:border-blue-500 placeholder-gray-400" placeholder="Jumlah"/>
                             <button onClick={() => removeSplitPayment(idx)} className="text-red-500 hover:bg-red-50 p-3 rounded-xl transition-colors"><Trash2 size={18}/></button>
                        </div>
                    ))}
                    <button onClick={addSplitPaymentLine} className="text-xs text-blue-600 font-bold hover:text-blue-700 flex items-center gap-1 mt-2 uppercase tracking-wide"><Plus size={14}/> Tambah Pembayaran</button>
                    <div className="bg-white p-4 rounded-xl border border-gray-200 space-y-2 mt-4">
                        <div className="flex justify-between text-xs font-medium text-gray-500 uppercase tracking-wide">
                            <span>Terbayar</span>
                            <span className="font-bold text-gray-900">Rp {totalSplitPaid.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-xs font-bold uppercase tracking-wide">
                            <span className="text-gray-500">Sisa</span>
                            <span className={`font-black ${remainingSplit > 0 ? 'text-red-500' : 'text-green-600'}`}>Rp {remainingSplit > 0 ? remainingSplit.toLocaleString() : '0 (Lunas)'}</span>
                        </div>
                    </div>
                </div>
            )}
            <button disabled={isSplitPayment ? remainingSplit > 0 : (paymentMethod === 'Tunai' && (Number(cashReceived) < total))} onClick={handleCheckout} className="w-full btn-primary text-white py-4 rounded-xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]">
              <Zap size={20} fill="currentColor"/> Selesaikan Transaksi
            </button>
          </div>
        </div>
      )}

      {receiptModalOpen && lastTransaction && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[110] p-4 animate-fade-in">
              <div className="bg-white rounded-xl w-full max-w-sm shadow-2xl overflow-hidden animate-scale-in relative printable-area">
                  <div className="p-8 font-mono text-sm text-gray-900 leading-relaxed bg-white">
                      <div className="text-center mb-8">
                          <h2 className="text-xl font-black uppercase tracking-tight mb-1">Zyra One Store</h2>
                          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Luxury Retail System</p>
                      </div>
                      <div className="border-b-2 border-dashed border-gray-200 pb-4 mb-4 text-[10px] font-bold text-gray-600 uppercase tracking-wide">
                          <div className="flex justify-between mb-1"><span>Tanggal</span><span>{lastTransaction.date}</span></div>
                          <div className="flex justify-between mb-1"><span>Ref</span><span>{lastTransaction.id}</span></div>
                      </div>
                      <div className="space-y-3 mb-6 border-b-2 border-dashed border-gray-200 pb-6">
                          {cart.map(item => (
                              <div key={item.id}>
                                  <div className="font-bold text-gray-900 uppercase text-xs">{item.name}</div>
                                  <div className="flex justify-between text-gray-600 mt-1 text-xs">
                                      <span>{item.quantity} x {item.price.toLocaleString()}</span>
                                      <span className="font-bold">{(item.quantity * item.price).toLocaleString()}</span>
                                  </div>
                              </div>
                          ))}
                          {shippingCost > 0 && (
                              <div className="flex justify-between text-gray-600 text-xs mt-2 pt-2 border-t border-dashed border-gray-100">
                                  <span>Ongkir (GoSend)</span>
                                  <span className="font-bold">{shippingCost.toLocaleString()}</span>
                              </div>
                          )}
                      </div>
                      <div className="space-y-2 mb-8">
                          <div className="flex justify-between font-black text-xl text-gray-900">
                              <span>TOTAL</span>
                              <span>Rp {lastTransaction.total.toLocaleString()}</span>
                          </div>
                          {isSplitPayment && splitPayments.length > 0 ? (
                              <div className="mt-4 border-t border-gray-200 pt-3">
                                  {splitPayments.map((p, i) => (
                                      <div key={i} className="flex justify-between text-xs font-bold text-gray-700 mb-1 uppercase">
                                          <span>{p.method}</span>
                                          <span>Rp {p.amount.toLocaleString()}</span>
                                      </div>
                                  ))}
                              </div>
                          ) : (
                              <>
                                {lastTransaction.method === 'Tunai' && (
                                    <>
                                        <div className="flex justify-between mt-4 pt-3 border-t border-gray-200 text-gray-700 font-bold text-xs uppercase">
                                            <span>Tunai</span>
                                            <span>Rp {Number(cashReceived).toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between font-black text-gray-900 text-sm uppercase">
                                            <span>Kembali</span>
                                            <span>Rp {lastTransaction.change.toLocaleString()}</span>
                                        </div>
                                    </>
                                )}
                              </>
                          )}
                      </div>
                      <div className="text-center text-[10px] text-gray-400 font-bold mt-4 uppercase tracking-widest"><p>Terima kasih telah berbelanja</p></div>
                  </div>
                  <div className="bg-gray-50 p-5 border-t border-gray-200 flex gap-3 no-print">
                      <button onClick={closeReceipt} className="flex-1 py-3 text-gray-600 font-bold border border-gray-300 rounded-xl hover:bg-white transition-all text-xs uppercase tracking-wide">Tutup</button>
                      <button onClick={() => window.print()} className="flex-1 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-all shadow-lg flex items-center justify-center gap-2 text-xs uppercase tracking-wide"><Printer size={16}/> Cetak</button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export { ShiftManager };
