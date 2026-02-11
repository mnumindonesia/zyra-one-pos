
import React, { useState } from 'react';
import { Trophy, Star, Target, CheckCircle, Zap, Crown, User, ArrowUp, Globe, Store } from 'lucide-react';
import { MOCK_SALES_PEOPLE, MOCK_STAFF_MISSIONS } from '../constants';
import { StaffMission, SalesPerson, User as UserType } from '../types';

interface StaffGamificationProps {
    currentUser?: UserType | null;
    currentWarehouseId?: string;
}

export const StaffGamification: React.FC<StaffGamificationProps> = ({ currentUser, currentWarehouseId }) => {
    // Find matching sales profile or default to first mock
    const [salesProfile] = useState<SalesPerson>(
        MOCK_SALES_PEOPLE.find(sp => sp.name === currentUser?.name) || 
        { ...MOCK_SALES_PEOPLE[0], name: currentUser?.name || 'Staff Member' }
    ); 
    
    const [missions, setMissions] = useState<StaffMission[]>(MOCK_STAFF_MISSIONS);
    const [viewMode, setViewMode] = useState<'local' | 'global'>('local');

    const completeMission = (id: string) => {
        setMissions(prev => prev.map(m => m.id === id ? { ...m, completed: true, progress: m.target } : m));
        alert('Mission Completed! XP Earned.');
    };

    // Filter Logic: If global, show all. If local, show only same warehouse. If no warehouseId (HQ), show all.
    const leaderboardData = viewMode === 'global' || !currentWarehouseId
        ? MOCK_SALES_PEOPLE 
        : MOCK_SALES_PEOPLE.filter(sp => sp.warehouseId === currentWarehouseId);

    const sortedLeaderboard = [...leaderboardData].sort((a, b) => (b.xp || 0) - (a.xp || 0));

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Hero Profile */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 opacity-10"><Trophy size={200}/></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                    <div className="relative">
                        <img src={salesProfile.avatar || 'https://ui-avatars.com/api/?name=Staff'} className="w-24 h-24 rounded-full border-4 border-white shadow-lg bg-indigo-200" alt="Avatar"/>
                        <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-yellow-900 text-xs font-black px-3 py-1 rounded-full border-2 border-white shadow-sm">
                            LVL {salesProfile.level || 1}
                        </div>
                    </div>
                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-3xl font-black mb-2">Hello, {salesProfile.name}!</h2>
                        <div className="flex flex-col gap-2">
                            <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-indigo-200">
                                <span>XP Progress</span>
                                <span>{salesProfile.xp || 0} / 5000 XP</span>
                            </div>
                            <div className="w-full h-3 bg-black/20 rounded-full overflow-hidden backdrop-blur-sm">
                                <div className="h-full bg-yellow-400 rounded-full" style={{width: '65%'}}></div>
                            </div>
                            <p className="text-sm text-indigo-100 mt-1">🔥 You're in the top 5% of staff this week!</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Daily Missions */}
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="font-black text-xl text-gray-900 flex items-center gap-2">
                        <Target className="text-red-500"/> Daily Missions
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                        {missions.map(mission => (
                            <div key={mission.id} className={`p-5 rounded-2xl border-2 transition-all ${mission.completed ? 'bg-green-50 border-green-200 opacity-75' : 'bg-white border-gray-100 hover:border-indigo-200 hover:shadow-md'}`}>
                                <div className="flex justify-between items-start">
                                    <div className="flex items-start gap-4">
                                        <div className={`p-3 rounded-xl ${mission.completed ? 'bg-green-200 text-green-700' : 'bg-indigo-50 text-indigo-600'}`}>
                                            {mission.completed ? <CheckCircle size={24}/> : <Zap size={24}/>}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 text-lg">{mission.title}</h4>
                                            <p className="text-sm text-gray-500 mb-3">{mission.description}</p>
                                            <div className="flex items-center gap-3">
                                                <span className="text-xs font-bold bg-yellow-100 text-yellow-700 px-2 py-1 rounded-lg">+{mission.xpReward} XP</span>
                                                <span className="text-xs font-bold text-gray-400">{mission.type}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-2xl font-black text-gray-900">{mission.progress}/{mission.target}</span>
                                        {!mission.completed && (
                                            <button onClick={() => completeMission(mission.id)} className="block mt-2 text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-indigo-700 transition-colors">
                                                Claim
                                            </button>
                                        )}
                                    </div>
                                </div>
                                {!mission.completed && (
                                    <div className="mt-4 w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-indigo-500 rounded-full transition-all" style={{width: `${(mission.progress/mission.target)*100}%`}}></div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Leaderboard */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-fit">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-black text-xl text-gray-900 flex items-center gap-2">
                            <Crown className="text-yellow-500"/> Rankings
                        </h3>
                        <div className="flex bg-gray-100 p-1 rounded-lg">
                            <button 
                                onClick={() => setViewMode('local')}
                                className={`p-1.5 rounded-md transition-all ${viewMode === 'local' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
                                title="My Store"
                            >
                                <Store size={16}/>
                            </button>
                            <button 
                                onClick={() => setViewMode('global')}
                                className={`p-1.5 rounded-md transition-all ${viewMode === 'global' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
                                title="Global / All Stores"
                            >
                                <Globe size={16}/>
                            </button>
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        {sortedLeaderboard.length > 0 ? sortedLeaderboard.map((person, idx) => (
                            <div key={person.id} className={`flex items-center gap-4 p-3 rounded-xl transition-colors ${person.name === currentUser?.name ? 'bg-indigo-50 border border-indigo-100' : 'hover:bg-gray-50'}`}>
                                <div className={`font-black text-lg w-6 text-center ${idx === 0 ? 'text-yellow-500' : idx === 1 ? 'text-gray-400' : idx === 2 ? 'text-orange-500' : 'text-gray-300'}`}>
                                    #{idx + 1}
                                </div>
                                <img src={person.avatar} className="w-10 h-10 rounded-full bg-gray-200" alt={person.name}/>
                                <div className="flex-1">
                                    <p className="font-bold text-sm text-gray-900">{person.name}</p>
                                    <p className="text-[10px] text-gray-500">{person.warehouseId?.replace('w_', '').toUpperCase() || 'HQ'} • Lvl {person.level}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-black text-indigo-600 text-sm">{person.xp}</p>
                                    <p className="text-[10px] text-gray-400 font-bold">XP</p>
                                </div>
                            </div>
                        )) : (
                            <div className="text-center py-8 text-gray-400 text-sm">No other staff in this store.</div>
                        )}
                    </div>
                    
                    <button className="w-full mt-6 py-3 bg-gray-50 text-gray-600 font-bold rounded-xl hover:bg-gray-100 transition-colors text-sm">
                        View Full Report
                    </button>
                </div>
            </div>
        </div>
    );
};
