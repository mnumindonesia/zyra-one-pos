
import React, { useState, useEffect } from 'react';
import { 
    Users, Clock, Calendar, DollarSign, FileText, CheckCircle, 
    XCircle, AlertCircle, Search, Filter, Briefcase, UserPlus, 
    ChevronRight, CreditCard, Banknote, Download, Zap, BarChart3, TrendingUp, Store, Trophy
} from 'lucide-react';
import { MOCK_USERS, MOCK_ATTENDANCE, MOCK_SHIFTS, MOCK_PAYROLL, MOCK_SALES_PEOPLE } from '../constants';
import { User, Attendance, Payroll, Shift } from '../types';
import { ExportService } from '../services/exportService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface HRModuleProps {
    defaultTab?: 'employees' | 'attendance' | 'shifts' | 'payroll' | 'commissions' | 'sales_performance';
    userRole?: string;
}

export const HRModule: React.FC<HRModuleProps> = ({ defaultTab = 'employees', userRole }) => {
    const [activeTab, setActiveTab] = useState(defaultTab);
    const [employees, setEmployees] = useState<User[]>(MOCK_USERS);
    const [payrollList, setPayrollList] = useState<Payroll[]>(MOCK_PAYROLL);

    // Sync state with prop to allow navigation from sidebar
    useEffect(() => {
        if (defaultTab) {
            setActiveTab(defaultTab);
        }
    }, [defaultTab]);

    const isHQ = ['Owner', 'HRD', 'General Manager', 'Finance Manager'].includes(userRole || '');

    // --- LOGIC: AUTO CALCULATE PAYROLL ---
    const handleCalculatePayroll = () => {
        const newPayroll: Payroll[] = employees.map(emp => {
            // Mock Calculation
            const baseSalary = emp.baseSalary || 4500000;
            const attendanceCount = MOCK_ATTENDANCE.filter(a => a.userName === emp.name && a.status === 'On Time').length;
            const bonus = attendanceCount * 50000; // Bonus rajin
            const deductions = 100000; // BPJS etc
            
            return {
                id: `PAY-${Date.now()}-${Math.floor(Math.random()*1000)}`,
                employeeName: emp.name,
                period: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
                baseSalary,
                bonus,
                deductions,
                netSalary: baseSalary + bonus - deductions,
                status: 'Pending'
            };
        });
        setPayrollList([...newPayroll, ...payrollList]);
        alert(`Payroll calculated for ${employees.length} employees.`);
    };

    const handleExportCommissions = () => {
        const dataToExport = MOCK_SALES_PEOPLE.map(sp => {
            const rate = sp.currentAchievement >= sp.targetMonthly ? 0.02 : 0.01;
            const commission = sp.currentAchievement * rate;
            return {
                Name: sp.name,
                Target: sp.targetMonthly,
                Achieved: sp.currentAchievement,
                Rate: `${rate * 100}%`,
                Commission: commission
            };
        });
        ExportService.exportToExcel(dataToExport, 'Komisi_Sales_Bulan_Ini');
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header Tabs - Conditional Rendering based on Role */}
            <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex gap-1 overflow-x-auto no-scrollbar">
                {isHQ && (
                    <>
                        <button 
                            onClick={() => setActiveTab('employees')}
                            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'employees' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
                        >
                            <FileText size={16} /> Karyawan & Kontrak
                        </button>
                        <button 
                            onClick={() => setActiveTab('payroll')}
                            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'payroll' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
                        >
                            <DollarSign size={16} /> Payroll Otomatis
                        </button>
                    </>
                )}
                
                {/* Available for Store Managers and HQ */}
                <button 
                    onClick={() => setActiveTab('shifts')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'shifts' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
                >
                    <Calendar size={16} /> Jadwal Shift
                </button>
                <button 
                    onClick={() => setActiveTab('attendance')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'attendance' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
                >
                    <Clock size={16} /> Absensi Tim
                </button>
                <button 
                    onClick={() => setActiveTab('commissions')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'commissions' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
                >
                    <Banknote size={16} /> Komisi Sales
                </button>
                <button 
                    onClick={() => setActiveTab('sales_performance')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'sales_performance' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
                >
                    <BarChart3 size={16} /> Laporan Penjualan
                </button>
            </div>

            {/* CONTENT: EMPLOYEES & CONTRACTS (HQ ONLY) */}
            {activeTab === 'employees' && isHQ && (
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                        <div>
                            <h3 className="font-bold text-gray-900 text-lg">Database Karyawan & Kontrak</h3>
                            <p className="text-sm text-gray-500">Kelola status kepegawaian dan masa kontrak.</p>
                        </div>
                        <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-200">
                            <UserPlus size={14}/> Tambah Karyawan
                        </button>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] tracking-widest border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4">Nama Pegawai</th>
                                    <th className="px-6 py-4">Posisi / Role</th>
                                    <th className="px-6 py-4">Tipe Kontrak</th>
                                    <th className="px-6 py-4">Tanggal Bergabung</th>
                                    <th className="px-6 py-4 text-center">Status</th>
                                    <th className="px-6 py-4 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {employees.map(emp => (
                                    <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center font-bold text-indigo-700 text-xs">
                                                    {emp.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900">{emp.name}</p>
                                                    <p className="text-xs text-gray-500">{emp.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs border border-gray-200">{emp.role}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`text-xs font-bold px-2 py-1 rounded border ${
                                                emp.contractType === 'PKWTT' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                                emp.contractType === 'PKWT' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                                                'bg-gray-50 text-gray-600 border-gray-200'
                                            }`}>
                                                {emp.contractType || 'Probation'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 font-mono text-xs">{emp.joinDate || '-'}</td>
                                        <td className="px-6 py-4 text-center">
                                            {emp.status === 'Aktif' ? (
                                                <span className="inline-flex items-center gap-1 text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">
                                                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> Active
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 text-[10px] bg-red-100 text-red-700 px-2 py-1 rounded-full font-bold">
                                                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div> Inactive
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-xs text-indigo-600 font-bold hover:underline">Detail</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* CONTENT: COMMISSIONS (NEW) */}
            {activeTab === 'commissions' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-900 mb-2">Total Komisi Bulan Ini</h3>
                            <p className="text-3xl font-black text-emerald-600">Rp 12.500.000</p>
                            <p className="text-xs text-gray-500 mt-2">Berdasarkan 1.2% dari omzet penjualan.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-900 mb-2">Top Performer (Komisi)</h3>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 font-bold">
                                    <Trophy size={20}/>
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">Sari (Sales GI)</p>
                                    <p className="text-xs text-gray-500">Rp 2.400.000 (Earned)</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-gray-900 flex items-center gap-2">
                                <Banknote size={18} className="text-green-500"/> Rincian Komisi Sales
                            </h3>
                            <button 
                                onClick={handleExportCommissions}
                                className="text-xs font-bold text-indigo-600 flex items-center gap-1 border border-indigo-200 px-3 py-1.5 rounded-lg bg-white hover:bg-indigo-50"
                            >
                                <Download size={12}/> Export CSV
                            </button>
                        </div>
                        <table className="w-full text-sm text-left">
                            <thead className="bg-white text-gray-500 font-bold uppercase text-[10px] tracking-widest border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4">Nama Sales</th>
                                    <th className="px-6 py-4 text-center">Level</th>
                                    <th className="px-6 py-4 text-right">Target</th>
                                    <th className="px-6 py-4 text-right">Realisasi</th>
                                    <th className="px-6 py-4 text-right">Komisi (1-2%)</th>
                                    <th className="px-6 py-4 text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {MOCK_SALES_PEOPLE.map((sp, idx) => {
                                    const rate = sp.currentAchievement >= sp.targetMonthly ? 0.02 : 0.01;
                                    const commission = sp.currentAchievement * rate;
                                    return (
                                        <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img src={sp.avatar} className="w-8 h-8 rounded-full bg-gray-100" />
                                                    <p className="font-bold text-gray-900">{sp.name}</p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-[10px] font-bold">Lvl {sp.level}</span>
                                            </td>
                                            <td className="px-6 py-4 text-right text-gray-500 text-xs">Rp {(sp.targetMonthly/1000000).toFixed(0)}M</td>
                                            <td className="px-6 py-4 text-right font-bold text-gray-900">Rp {(sp.currentAchievement/1000000).toFixed(1)}M</td>
                                            <td className="px-6 py-4 text-right">
                                                <span className="font-mono font-bold text-green-600">Rp {commission.toLocaleString()}</span>
                                                <div className="text-[9px] text-gray-400">Rate: {(rate*100).toFixed(0)}%</div>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="bg-yellow-50 text-yellow-700 border border-yellow-200 px-2 py-1 rounded text-[10px] font-bold uppercase">Pending</span>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* CONTENT: SALES PERFORMANCE REPORT (NEW) */}
            {activeTab === 'sales_performance' && (
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <TrendingUp size={18} className="text-blue-500"/> Peringkat Penjualan Tim
                            </h3>
                            <select className="bg-gray-50 border border-gray-200 text-xs font-bold rounded-lg px-3 py-2 outline-none">
                                <option>Bulan Ini</option>
                                <option>Minggu Ini</option>
                            </select>
                        </div>
                        
                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={MOCK_SALES_PEOPLE}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB"/>
                                    <XAxis dataKey="name" tickFormatter={(val) => val.split(' ')[0]} axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 11}} dy={10}/>
                                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 11}} tickFormatter={(val) => `${val/1000000}M`}/>
                                    <Tooltip 
                                        cursor={{fill: '#F3F4F6'}}
                                        contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}}
                                        formatter={(value: number) => `Rp ${value.toLocaleString()}`}
                                    />
                                    <Bar dataKey="currentAchievement" radius={[6, 6, 0, 0]} barSize={40}>
                                        {MOCK_SALES_PEOPLE.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={index === 0 ? '#F59E0B' : index === 1 ? '#6366F1' : '#CBD5E1'} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {MOCK_SALES_PEOPLE.map((person, idx) => (
                            <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                                    <Users size={64}/>
                                </div>
                                <div className="relative z-10 flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-full border-2 border-gray-100 overflow-hidden">
                                        <img src={person.avatar} className="w-full h-full object-cover"/>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">{person.name}</h4>
                                        <p className="text-xs text-gray-500">{person.role}</p>
                                    </div>
                                </div>
                                <div className="space-y-2 relative z-10">
                                    <div className="flex justify-between text-xs text-gray-600">
                                        <span>Pencapaian</span>
                                        <span className="font-bold">{(person.currentAchievement/person.targetMonthly*100).toFixed(0)}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full rounded-full ${person.currentAchievement >= person.targetMonthly ? 'bg-green-500' : 'bg-blue-500'}`} 
                                            style={{width: `${Math.min((person.currentAchievement/person.targetMonthly)*100, 100)}%`}}
                                        ></div>
                                    </div>
                                    <div className="flex justify-between text-xs font-bold pt-2">
                                        <span className="text-gray-400">Target: {(person.targetMonthly/1000000).toFixed(0)}M</span>
                                        <span className="text-indigo-600">Rp {(person.currentAchievement/1000000).toFixed(1)}M</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* CONTENT: SHIFT SCHEDULE */}
            {activeTab === 'shifts' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        {/* Sidebar: Shift Types */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
                            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Clock size={18} className="text-orange-500"/> Jenis Shift</h3>
                            <div className="space-y-3">
                                <div className="p-3 bg-yellow-50 rounded-xl border border-yellow-200">
                                    <p className="font-bold text-yellow-800 text-sm">Shift Pagi</p>
                                    <p className="text-xs text-yellow-600">09:00 - 17:00</p>
                                </div>
                                <div className="p-3 bg-blue-50 rounded-xl border border-blue-200">
                                    <p className="font-bold text-blue-800 text-sm">Shift Siang</p>
                                    <p className="text-xs text-blue-600">13:00 - 21:00</p>
                                </div>
                                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200">
                                    <p className="font-bold text-purple-800 text-sm">Shift Malam</p>
                                    <p className="text-xs text-purple-600">15:00 - 23:00</p>
                                </div>
                            </div>
                            <button className="w-full mt-4 py-2 border-2 border-dashed border-gray-300 text-gray-400 font-bold text-xs rounded-xl hover:border-indigo-300 hover:text-indigo-500">
                                + Tambah Shift
                            </button>
                        </div>

                        {/* Main Schedule */}
                        <div className="lg:col-span-3 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-gray-900">Jadwal Minggu Ini</h3>
                                <div className="flex gap-2">
                                    <button className="px-3 py-1 bg-gray-100 rounded-lg text-xs font-bold text-gray-600">Prev</button>
                                    <button className="px-3 py-1 bg-gray-100 rounded-lg text-xs font-bold text-gray-600">Next</button>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {MOCK_SHIFTS.map((shift, idx) => (
                                    <div key={idx} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all bg-white relative overflow-hidden group">
                                        <div className={`absolute top-0 left-0 w-1 h-full ${shift.shiftName === 'Pagi' ? 'bg-yellow-400' : 'bg-blue-500'}`}></div>
                                        <div className="flex justify-between items-start mb-2 pl-3">
                                            <span className="text-xs font-bold text-gray-500 uppercase">{shift.day}</span>
                                            <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${shift.shiftName === 'Pagi' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'}`}>
                                                {shift.shiftName}
                                            </span>
                                        </div>
                                        <div className="pl-3">
                                            <p className="font-bold text-gray-900">{shift.userName}</p>
                                            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1"><Clock size={12}/> {shift.time}</p>
                                        </div>
                                    </div>
                                ))}
                                <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 flex items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 hover:border-indigo-300 hover:text-indigo-500 transition-colors">
                                    <span className="text-xs font-bold flex items-center gap-2"><UserPlus size={14}/> Assign Shift</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* CONTENT: ATTENDANCE */}
            {activeTab === 'attendance' && (
                <div className="space-y-6">
                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Total Karyawan</p>
                            <p className="text-2xl font-black text-gray-900">{employees.length}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Hadir (On Time)</p>
                            <p className="text-2xl font-black text-green-600">{MOCK_ATTENDANCE.filter(a => a.status === 'On Time').length}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Terlambat</p>
                            <p className="text-2xl font-black text-orange-500">{MOCK_ATTENDANCE.filter(a => a.status === 'Late').length}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Alpha / Cuti</p>
                            <p className="text-2xl font-black text-red-500">{employees.length - MOCK_ATTENDANCE.length}</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-gray-900">Log Kehadiran Hari Ini</h3>
                            <button className="text-xs font-bold text-indigo-600 hover:underline">Lihat Riwayat Bulanan</button>
                        </div>
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] tracking-widest border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4">Nama</th>
                                    <th className="px-6 py-4">Lokasi</th>
                                    <th className="px-6 py-4">Jam Masuk</th>
                                    <th className="px-6 py-4">Jam Keluar</th>
                                    <th className="px-6 py-4 text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {MOCK_ATTENDANCE.map((att, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-bold text-gray-900">{att.userName}</td>
                                        <td className="px-6 py-4 text-gray-600 text-xs">{att.location}</td>
                                        <td className="px-6 py-4 font-mono text-gray-700">{att.clockIn}</td>
                                        <td className="px-6 py-4 font-mono text-gray-400">{att.clockOut || '--:--'}</td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${att.status === 'On Time' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                {att.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* CONTENT: PAYROLL (HQ ONLY) */}
            {activeTab === 'payroll' && isHQ && (
                <div className="space-y-6">
                    <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl flex justify-between items-center">
                        <div>
                            <h3 className="text-lg font-bold text-indigo-900 flex items-center gap-2"><Zap size={18}/> Payroll Automation</h3>
                            <p className="text-xs text-indigo-700 mt-1">Hitung gaji berdasarkan data absensi, lembur, dan komisi secara otomatis.</p>
                        </div>
                        <button 
                            onClick={handleCalculatePayroll}
                            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2"
                        >
                            <Banknote size={18}/> Hitung Gaji Bulan Ini
                        </button>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-100">
                            <h3 className="font-bold text-gray-900">Riwayat Penggajian</h3>
                        </div>
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] tracking-widest border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4">Periode</th>
                                    <th className="px-6 py-4">Karyawan</th>
                                    <th className="px-6 py-4 text-right">Gaji Pokok</th>
                                    <th className="px-6 py-4 text-right">Tunjangan/Bonus</th>
                                    <th className="px-6 py-4 text-right">Potongan</th>
                                    <th className="px-6 py-4 text-right">Gaji Bersih</th>
                                    <th className="px-6 py-4 text-center">Slip Gaji</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {payrollList.map(pay => (
                                    <tr key={pay.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-xs font-bold text-gray-500">{pay.period}</td>
                                        <td className="px-6 py-4 font-bold text-gray-900">{pay.employeeName}</td>
                                        <td className="px-6 py-4 text-right font-mono text-gray-600">Rp {pay.baseSalary.toLocaleString()}</td>
                                        <td className="px-6 py-4 text-right font-mono text-green-600">+ Rp {pay.bonus.toLocaleString()}</td>
                                        <td className="px-6 py-4 text-right font-mono text-red-500">- Rp {pay.deductions.toLocaleString()}</td>
                                        <td className="px-6 py-4 text-right font-mono font-black text-indigo-700 text-base">Rp {pay.netSalary.toLocaleString()}</td>
                                        <td className="px-6 py-4 text-center">
                                            <button className="text-gray-400 hover:text-indigo-600 transition-colors" title="Download Slip">
                                                <Download size={16}/>
                                            </button>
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
