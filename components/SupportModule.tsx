
import React, { useState } from 'react';
import { MessageSquare, Video, FileText, Send, User, Bot, Search, ChevronRight, PlayCircle, X } from 'lucide-react';
import { MOCK_TICKETS } from '../constants';

export const SupportModule = () => {
    const [message, setMessage] = useState('');
    const [chatHistory, setChatHistory] = useState<{sender: string, text: string}[]>([
        {sender: 'AI', text: 'Halo! Saya asisten virtual Mandjha. Ada yang bisa saya bantu hari ini?'}
    ]);
    const [playingVideo, setPlayingVideo] = useState<string | null>(null);

    const handleSend = () => {
        if (!message.trim()) return;
        setChatHistory([...chatHistory, {sender: 'User', text: message}]);
        setMessage('');
        
        // Simulate AI Response
        setTimeout(() => {
            setChatHistory(prev => [...prev, {sender: 'AI', text: 'Terima kasih. Tiket dukungan telah dibuat untuk tim teknis kami. Estimasi respons: 15 menit.'}]);
        }, 1000);
    };

    return (
        <div className="space-y-8 animate-fade-in h-[calc(100vh-140px)] flex flex-col">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center shrink-0">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Help Center & Support</h2>
                    <p className="text-sm text-gray-500">AI Chatbot, Video Tutorials, and Ticketing.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
                {/* Chat Interface */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col overflow-hidden">
                    <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600"><Bot size={18}/></div>
                            <span className="font-bold text-gray-900 text-sm">Mandjha AI Assistant</span>
                        </div>
                        <span className="text-[10px] text-green-600 font-bold bg-green-50 px-2 py-1 rounded-lg">Online</span>
                    </div>
                    
                    <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-white">
                        {chatHistory.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.sender === 'User' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                                    msg.sender === 'User' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-gray-100 text-gray-800 rounded-tl-none'
                                }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-4 border-t border-gray-100 bg-gray-50">
                        <div className="relative">
                            <input 
                                type="text" 
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ketik kendala Anda..." 
                                className="w-full pl-4 pr-12 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 text-sm"
                            />
                            <button onClick={handleSend} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                                <Send size={18}/>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Sidebar: Tutorials & Tickets */}
                <div className="flex flex-col gap-6 overflow-y-auto custom-scrollbar">
                    {/* Knowledge Base */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Video size={18} className="text-red-500"/> Video Tutorials</h3>
                        <div className="space-y-3">
                            {['Cara Input Barang Baru', 'Proses Retur Penjualan', 'Laporan Harian Kasir', 'Setting Printer Thermal'].map((title, i) => (
                                <div key={i} onClick={() => setPlayingVideo(title)} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:bg-gray-50 cursor-pointer group transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-red-50 group-hover:text-red-500 transition-colors"><PlayCircle size={14} /></div>
                                        <span className="text-xs font-bold text-gray-700">{title}</span>
                                    </div>
                                    <ChevronRight size={14} className="text-gray-400"/>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Active Tickets */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex-1">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><MessageSquare size={18} className="text-blue-500"/> Recent Tickets</h3>
                        <div className="space-y-3">
                            {MOCK_TICKETS.map(ticket => (
                                <div key={ticket.id} className="p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-[10px] font-bold text-blue-600">{ticket.id}</span>
                                        <span className={`text-[10px] font-bold px-2 rounded ${ticket.status === 'Open' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>{ticket.status}</span>
                                    </div>
                                    <p className="text-xs font-bold text-gray-900 mb-1">{ticket.subject}</p>
                                    <p className="text-[10px] text-gray-500">Updated {ticket.lastUpdate}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Modal */}
            {playingVideo && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-black w-full max-w-4xl aspect-video rounded-xl shadow-2xl relative border border-gray-800 flex items-center justify-center">
                        <button onClick={() => setPlayingVideo(null)} className="absolute -top-12 right-0 text-white hover:text-gray-300"><X size={24}/></button>
                        <div className="text-center text-white">
                            <PlayCircle size={64} className="mx-auto mb-4 opacity-50"/>
                            <h3 className="text-2xl font-bold">{playingVideo}</h3>
                            <p className="text-gray-400 mt-2">Video playback simulation</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
