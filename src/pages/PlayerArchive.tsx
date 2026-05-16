import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { Search, ChevronDown, Trophy } from 'lucide-react';
import { collection, query, onSnapshot, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Player } from '../types';
import { motion } from 'motion/react';

export default function PlayerArchive() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'players'), limit(20));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Player));
      setPlayers(data);
    });
    return unsubscribe;
  }, []);

  // Mock data if Firestore is empty for initial view
  const displayPlayers = players.length > 0 ? players : [
    { id: '1', name: 'RAVI KUMAR', role: 'ALL ROUNDER', stats: { 'AVG': 45.2, 'SR': 142 }, imageUrl: 'https://images.unsplash.com/photo-1548142813-c348350df2dc?q=80&w=400&fit=crop' },
    { id: '2', name: 'ANIL SINGH', role: 'PACE BOWLER', stats: { 'WKT': 22, 'ECON': 6.8 }, imageUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=400&fit=crop' },
    { id: '3', name: 'VIJAY PRASAD', role: 'LEAD RAIDER', stats: { 'PTS': 310, 'STRK': 84 }, imageUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400&fit=crop' },
  ].filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <Layout>
      <div className="flex flex-col gap-6 animate-in fade-in duration-700">
        <div className="bg-slate-900 border border-slate-800 p-2 rounded-2xl flex items-center shadow-inner">
          <Search className="ml-4 text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder="Search players or teams..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-medium py-3 px-3 text-white placeholder:text-slate-600"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
           {['All Sports', 'Cricket', 'Kabaddi', 'Volleyball'].map((cat, i) => (
             <button 
              key={cat}
              className={cn(
                "px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all",
                i === 0 ? "bg-primary text-white shadow-lg" : "bg-slate-900 text-slate-500 hover:text-slate-300"
              )}
             >
               {cat}
             </button>
           ))}
        </div>

        <section className="mt-2">
          <div className="flex justify-between items-end mb-6">
            <div>
               <h2 className="text-white font-black uppercase tracking-tight text-2xl italic leading-none">PLAYER POOL</h2>
               <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mt-1">Found {displayPlayers.length} matches</p>
            </div>
            <button className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-1 hover:text-white">
              Filter <ChevronDown size={12} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {displayPlayers.map((player) => (
              <motion.div 
                key={player.id} 
                whileHover={{ y: -4 }}
                className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl relative group"
              >
                <div className="absolute top-0 right-0 p-4">
                   <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center border border-white/5">
                      <Trophy size={14} className="text-amber-500" />
                   </div>
                </div>

                <div className="flex items-center gap-6 p-5">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden border border-white/10 shadow-xl group-hover:border-primary/50 transition-colors">
                      <img src={player.imageUrl} alt={player.name} className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 transition-all duration-500" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-indigo-600 w-8 h-8 rounded-lg flex items-center justify-center font-black text-[10px] border-2 border-slate-950">
                       PRO
                    </div>
                  </div>

                  <div className="flex-1">
                    <h4 className="text-xl font-black italic tracking-tighter uppercase leading-none text-white">{player.name}</h4>
                    <p className="text-[10px] font-bold text-slate-500 mb-4 tracking-widest mt-1">{player.role}</p>
                    
                    <div className="flex gap-3">
                      {Object.entries(player.stats).map(([k, v]) => (
                        <div key={k} className="bg-slate-900/50 border border-white/5 rounded-lg px-2.5 py-1.5 flex flex-col min-w-[50px]">
                           <span className="text-[7px] font-black text-slate-600 uppercase tracking-widest leading-none mb-1">{k}</span>
                           <span className="text-xs font-mono font-black text-indigo-400 leading-none">{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-900/50 border-t border-slate-800 p-3 px-5 flex justify-between items-center group-hover:bg-slate-800 transition-colors">
                   <span className="text-[9px] font-bold text-slate-500 uppercase">Profile Details</span>
                   <span className="text-[9px] font-black text-indigo-400">VIEW FULL STATS →</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
