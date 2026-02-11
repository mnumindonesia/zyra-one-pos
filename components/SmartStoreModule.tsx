
import React from 'react';
import { Wifi, Thermometer, Users, Video, AlertTriangle, Activity, Server, Box } from 'lucide-react';
import { MOCK_IOT_DEVICES } from '../constants';

export const SmartStoreModule = () => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
                        <Wifi size={24} className="text-indigo-500" /> Smart Store IoT
                    </h2>
                    <p className="text-sm text-gray-500">Real-time sensor monitoring and store environment analytics.</p>
                </div>
                <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1 rounded-lg border border-green-200 text-xs font-bold">
                    <Activity size={14}/> All Systems Normal
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {MOCK_IOT_DEVICES.map(device => (
                    <div key={device.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group">
                        <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform ${device.status === 'Alert' ? 'text-red-500' : 'text-gray-400'}`}>
                            {device.type === 'People Counter' ? <Users size={64}/> : device.type === 'Temperature' ? <Thermometer size={64}/> : device.type === 'Smart Shelf' ? <Box size={64}/> : <Video size={64}/>}
                        </div>
                        
                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${
                                device.status === 'Online' ? 'bg-green-100 text-green-700' : 
                                device.status === 'Alert' ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-gray-100 text-gray-500'
                            }`}>
                                {device.status}
                            </span>
                            <span className="text-[10px] text-gray-400 font-mono">{device.id}</span>
                        </div>

                        <div className="relative z-10">
                            <h3 className="font-bold text-gray-900 text-lg mb-1">{device.name}</h3>
                            <p className="text-xs text-gray-500 mb-6">{device.location}</p>
                            
                            <div className="flex items-end gap-2">
                                <span className="text-3xl font-black text-indigo-600">{device.value}</span>
                                <span className="text-xs font-bold text-gray-400 mb-1">
                                    {device.type === 'People Counter' ? 'Visitors Today' : device.type === 'Smart Shelf' ? 'Status' : 'Current'}
                                </span>
                            </div>
                            <p className="text-[10px] text-gray-400 mt-2">Last Update: {device.lastReading}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 text-lg">Analisis Kunjungan Toko (Footfall)</h3>
                <div className="h-48 flex items-end justify-between gap-2 px-4">
                    {[40, 65, 80, 50, 90, 120, 150, 140, 110, 80, 60, 45].map((val, i) => (
                        <div key={i} className="w-full bg-indigo-100 rounded-t-lg hover:bg-indigo-200 transition-colors relative group" style={{height: `${(val/150)*100}%`}}>
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                {val} org
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between mt-2 text-xs text-gray-400 font-bold uppercase tracking-wider">
                    <span>08:00</span>
                    <span>12:00</span>
                    <span>16:00</span>
                    <span>20:00</span>
                </div>
            </div>
        </div>
    );
};
