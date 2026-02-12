
import { 
    collection, getDocs, addDoc, updateDoc, doc, 
    query, where, orderBy, writeBatch, onSnapshot,
    getDoc, setDoc, deleteDoc
} from "firebase/firestore";
import { db, isFirebaseReady } from "../firebaseConfig";
import { MOCK_PRODUCTS, MOCK_SALES, MOCK_CUSTOMERS, MOCK_USERS, MOCK_WAREHOUSES, MOCK_TENANTS } from '../constants';
import { Product, SaleRecord, Customer, User, Warehouse, StoreSettlement, Tenant } from '../types';

// Collection Names
const COLL = {
    PRODUCTS: 'products',
    SALES: 'sales',
    CUSTOMERS: 'customers',
    USERS: 'users',
    WAREHOUSES: 'warehouses',
    SETTLEMENTS: 'settlements',
    PENDING_ORDERS: 'pending_orders'
};

// Helper: Timeout Wrapper for Promises
const withTimeout = <T>(promise: Promise<T>, ms: number = 2500, fallback: T): Promise<T> => {
    return new Promise((resolve) => {
        const timer = setTimeout(() => {
            console.warn(`Firebase request timed out after ${ms}ms. Using fallback data.`);
            resolve(fallback);
        }, ms);

        promise
            .then((val) => {
                clearTimeout(timer);
                resolve(val);
            })
            .catch((err) => {
                clearTimeout(timer);
                console.warn("Firebase request failed:", err);
                resolve(fallback);
            });
    });
};

export const API = {
    // --- AUTHENTICATION (API READY) ---
    login: async (email: string, password: string): Promise<{ role: 'saas_owner' | 'tenant_admin' | 'staff', tenant?: Tenant, user?: User }> => {
        // Simulate API latency
        await new Promise(resolve => setTimeout(resolve, 800));

        // 1. Check SaaS Owner (Super Admin)
        if (email === 'mazlansyahhh@gmail.com' && password === 'Syahrul89@') {
            return { role: 'saas_owner', user: { id: 'saas_admin', name: 'Super Admin', role: 'Owner', status: 'Aktif', email, tenantId: '' } };
        }

        // 2. Check Demo Tenant
        if (email === 'test@toko.com' && password === 'test') {
             const demo = MOCK_TENANTS.find(t => t.id === 'demo');
             if (demo) {
                 return { role: 'tenant_admin', tenant: demo, user: { id: 'u_owner', name: demo.ownerName, role: 'Owner', status: 'Aktif', email, tenantId: demo.id } };
             }
        }
        
        // 3. Check Real Tenants
        const tenant = MOCK_TENANTS.find(t => t.email === email);
        if (tenant && tenant.password === password) { 
            return { role: 'tenant_admin', tenant: tenant, user: { id: 'u_owner', name: tenant.ownerName, role: 'Owner', status: 'Aktif', email: tenant.email, tenantId: tenant.id } }; 
        }
        
        // 4. Check Staff
        const staff = MOCK_USERS.find(u => u.email === email);
        if (staff && staff.password === password) {
            if (staff.status !== 'Aktif') throw new Error('Akun dinonaktifkan.');
            const relatedTenant = MOCK_TENANTS.find(t => t.id === staff.tenantId);
            if (relatedTenant) { 
                return { role: 'staff', tenant: relatedTenant, user: staff }; 
            }
        }

        throw new Error('Email atau password salah.');
    },

    // --- TENANTS (API READY) ---
    getTenants: async (): Promise<Tenant[]> => {
        return MOCK_TENANTS;
    },

    // --- INITIAL SEEDING (Run once to populate DB) ---
    seedDatabase: async () => {
        if (!isFirebaseReady) return false;
        
        try {
            // Wrap getDocs in timeout to prevent hanging on initial load if backend is unreachable
            const productsSnap = await withTimeout(
                getDocs(collection(db, COLL.PRODUCTS)), 
                2000, 
                null
            );

            // If null (timeout) or not empty, skip seeding
            if (!productsSnap || !productsSnap.empty) return false;

            console.log("Seeding Database...");
            const batch = writeBatch(db);
            
            MOCK_PRODUCTS.forEach(p => {
                const ref = doc(db, COLL.PRODUCTS, p.id);
                batch.set(ref, p);
            });
            MOCK_CUSTOMERS.forEach(c => {
                const ref = doc(db, COLL.CUSTOMERS, c.id);
                batch.set(ref, c);
            });
            MOCK_WAREHOUSES.forEach(w => {
                const ref = doc(db, COLL.WAREHOUSES, w.id);
                batch.set(ref, w);
            });
            MOCK_SALES.forEach(s => {
                const ref = doc(db, COLL.SALES, s.id);
                batch.set(ref, s);
            });

            await batch.commit();
            console.log("Database Seeded Successfully!");
            return true;
        } catch (error) {
            console.warn("Seeding skipped or failed (Network/Auth Error).");
            return false;
        }
    },

    // --- PRODUCTS ---
    getProducts: async (): Promise<Product[]> => {
        if (!isFirebaseReady) return MOCK_PRODUCTS;

        const fetchPromise = async () => {
            const q = query(collection(db, COLL.PRODUCTS));
            const snapshot = await getDocs(q);
            if (snapshot.empty) return MOCK_PRODUCTS;
            return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        };

        return withTimeout(fetchPromise(), 3000, MOCK_PRODUCTS);
    },

    subscribeProducts: (callback: (data: Product[]) => void) => {
        if (!isFirebaseReady) {
            callback(MOCK_PRODUCTS);
            return () => {};
        }

        let hasResponded = false;
        const safetyTimer = setTimeout(() => {
            if (!hasResponded) {
                console.warn("Product sync timed out. Falling back to mocks.");
                callback(MOCK_PRODUCTS);
            }
        }, 2500);

        try {
            return onSnapshot(collection(db, COLL.PRODUCTS), 
                (snapshot) => {
                    hasResponded = true;
                    clearTimeout(safetyTimer);
                    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
                    callback(data.length > 0 ? data : MOCK_PRODUCTS);
                }, 
                (error) => {
                    hasResponded = true;
                    clearTimeout(safetyTimer);
                    console.warn("Product Sync Error (Using Mock):", error);
                    callback(MOCK_PRODUCTS);
                }
            );
        } catch (e) {
            hasResponded = true;
            clearTimeout(safetyTimer);
            console.warn("Firebase Init Failed (Using Mock):", e);
            callback(MOCK_PRODUCTS);
            return () => {}; 
        }
    },

    addProduct: async (product: Product) => {
        if (!isFirebaseReady) return product;
        try {
            const ref = doc(collection(db, COLL.PRODUCTS));
            await setDoc(ref, { ...product, id: ref.id }); 
            return { ...product, id: ref.id };
        } catch { return product; }
    },

    // --- SALES ---
    getSales: async (): Promise<SaleRecord[]> => {
        if (!isFirebaseReady) return MOCK_SALES;

        const fetchPromise = async () => {
            const q = query(collection(db, COLL.SALES), orderBy('date', 'desc'));
            const snapshot = await getDocs(q);
            if (snapshot.empty) return MOCK_SALES;
            return snapshot.docs.map(doc => doc.data() as SaleRecord);
        };

        return withTimeout(fetchPromise(), 3000, MOCK_SALES);
    },

    subscribeSales: (callback: (data: SaleRecord[]) => void) => {
        if (!isFirebaseReady) {
            callback(MOCK_SALES);
            return () => {};
        }

        let hasResponded = false;
        const safetyTimer = setTimeout(() => {
            if (!hasResponded) {
                console.warn("Sales sync timed out. Falling back to mocks.");
                callback(MOCK_SALES);
            }
        }, 2500);

        try {
            const q = query(collection(db, COLL.SALES), orderBy('date', 'desc'));
            return onSnapshot(q, 
                (snapshot) => {
                    hasResponded = true;
                    clearTimeout(safetyTimer);
                    const data = snapshot.docs.map(doc => doc.data() as SaleRecord);
                    callback(data.length > 0 ? data : MOCK_SALES);
                },
                (error) => {
                    hasResponded = true;
                    clearTimeout(safetyTimer);
                    console.warn("Sales Sync Error (Using Mock):", error);
                    callback(MOCK_SALES);
                }
            );
        } catch (e) {
            hasResponded = true;
            clearTimeout(safetyTimer);
            callback(MOCK_SALES);
            return () => {};
        }
    },

    createSale: async (sale: SaleRecord) => {
        if (!isFirebaseReady) return sale;
        try {
            const batch = writeBatch(db);
            const saleRef = doc(db, COLL.SALES, sale.id);
            batch.set(saleRef, sale);

            for (const item of sale.products) {
                const q = query(collection(db, COLL.PRODUCTS), where("name", "==", item.name));
                const pSnap = await getDocs(q);
                
                if (!pSnap.empty) {
                    const pDoc = pSnap.docs[0];
                    const currentStock = pDoc.data().stock || 0;
                    batch.update(pDoc.ref, { stock: Math.max(0, currentStock - item.qty) });
                }
            }
            await batch.commit();
            return sale;
        } catch { return sale; }
    },

    // --- PENDING ORDERS ---
    getPendingOrders: async (): Promise<any[]> => {
        if (!isFirebaseReady) return [];
        return withTimeout(
            getDocs(query(collection(db, COLL.PENDING_ORDERS))).then(snap => snap.docs.map(d => ({ id: d.id, ...d.data() }))),
            2000, 
            []
        );
    },

    subscribePendingOrders: (callback: (data: any[]) => void) => {
        if (!isFirebaseReady) return () => {};
        
        let hasResponded = false;
        const safetyTimer = setTimeout(() => {
            if (!hasResponded) {
                console.warn("Pending Orders sync timed out. Returning empty.");
                callback([]);
            }
        }, 2000);

        try {
            return onSnapshot(collection(db, COLL.PENDING_ORDERS), (snapshot) => {
                hasResponded = true;
                clearTimeout(safetyTimer);
                const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                callback(data);
            }, (error) => {
                hasResponded = true;
                clearTimeout(safetyTimer);
                console.warn("Pending Orders Sync Error:", error);
                callback([]);
            });
        } catch {
            return () => {};
        }
    },

    createPendingOrder: async (order: any) => {
        if (!isFirebaseReady) return true;
        try {
            await setDoc(doc(db, COLL.PENDING_ORDERS, order.id), order);
            return true;
        } catch { return false; }
    },

    removePendingOrder: async (orderId: string) => {
        if (!isFirebaseReady) return true;
        try {
            await deleteDoc(doc(db, COLL.PENDING_ORDERS, orderId));
            return true;
        } catch { return false; }
    },

    // --- CUSTOMERS ---
    getCustomers: async (): Promise<Customer[]> => {
        if (!isFirebaseReady) return MOCK_CUSTOMERS;
        return withTimeout(
            getDocs(collection(db, COLL.CUSTOMERS)).then(snap => snap.empty ? MOCK_CUSTOMERS : snap.docs.map(d => d.data() as Customer)),
            3000,
            MOCK_CUSTOMERS
        );
    },

    addCustomer: async (customer: Customer) => {
        if (!isFirebaseReady) return customer;
        try {
            await setDoc(doc(db, COLL.CUSTOMERS, customer.id), customer);
            return customer;
        } catch { return customer; }
    },

    // --- WAREHOUSES ---
    getWarehouses: async (): Promise<Warehouse[]> => {
        if (!isFirebaseReady) return MOCK_WAREHOUSES;
        return withTimeout(
            getDocs(collection(db, COLL.WAREHOUSES)).then(snap => snap.empty ? MOCK_WAREHOUSES : snap.docs.map(d => d.data() as Warehouse)),
            3000,
            MOCK_WAREHOUSES
        );
    },

    // --- SETTLEMENTS ---
    getSettlements: async (): Promise<StoreSettlement[]> => {
        if (!isFirebaseReady) return [];
        return withTimeout(
            getDocs(collection(db, COLL.SETTLEMENTS)).then(snap => snap.docs.map(d => d.data() as StoreSettlement)),
            3000,
            []
        );
    },

    createSettlement: async (settlement: StoreSettlement) => {
        if (!isFirebaseReady) return settlement;
        try {
            await setDoc(doc(db, COLL.SETTLEMENTS, settlement.id), settlement);
            return settlement;
        } catch { return settlement; }
    },

    resetDatabase: async () => {
        console.log("Reset via API not supported in Cloud Mode for safety.");
        localStorage.clear();
        window.location.reload();
    }
};
