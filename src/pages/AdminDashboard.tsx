import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import Layout from '../components/Layout';
import { Trophy, Users, Radio, ChevronDown } from 'lucide-react';
import { Sport, MatchStatus } from '../types';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [tournamentName, setTournamentName] = useState('');
  const [sport, setSport] = useState<Sport>(Sport.CRICKET);
  const [teamA, setTeamA] = useState('');
  const [teamB, setTeamB] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleStartMatch = async () => {
    if (!tournamentName || !teamA || !teamB) return alert('PLEASE COMPLETE ALL FIELDS');
    setLoading(true);
    try {
      const docRef = await addDoc(collection(db, 'matches'), {
        tournamentName,
        sport,
        teamA,
        teamB,
        status: MatchStatus.LIVE,
        scorerId: auth.currentUser?.uid,
        score: {}, 
        createdAt: serverTimestamp(),
      });
      navigate(`/scoring/${docRef.id}`);
    } catch (err) {
      console.error(err);
      alert('FAILED TO INITIALIZE MATCH');
    }
    setLoading(false);
  };

  return (
    <Layout>
      <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <h2 className="text-xs font-black uppercase text-indigo-400 tracking-[0.2em] mb-4">New Production</h2>
          <h1 className="text-3xl font-black italic tracking-tighter uppercase leading-none text-white">LAUNCH MATCH</h1>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">EVENT TITLE</label>
            <div className="relative">
              <Trophy className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400" size={18} />
              <input 
                type="text" 
                placeholder="Tournament Name"
                className="input-field pl-12"
                value={tournamentName}
                onChange={(e) => setTournamentName(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">DISCIPLINE</label>
            <div className="relative">
               <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400">sports_score</span>
               <select 
                className="input-field pl-12 appearance-none uppercase font-bold"
                value={sport}
                onChange={(e) => setSport(e.target.value as Sport)}
               >
                 <option value={Sport.CRICKET}>CRICKET MODE</option>
                 <option value={Sport.KABADDI}>KABADDI MODE</option>
                 <option value={Sport.VOLLEYBALL}>VOLLEYBALL MODE</option>
               </select>
               <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            </div>
          </div>

          <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">HOME TEAM</label>
              <div className="relative">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="text" 
                  placeholder="Red Devils"
                  className="input-field pl-12 bg-slate-900"
                  value={teamA}
                  onChange={(e) => setTeamA(e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4 py-2">
               <div className="h-[1px] bg-slate-800 flex-1" />
               <span className="italic font-black text-indigo-400 text-sm">VS</span>
               <div className="h-[1px] bg-slate-800 flex-1" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">AWAY TEAM</label>
              <div className="relative">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="text" 
                  placeholder="City Giants"
                  className="input-field pl-12 bg-slate-900"
                  value={teamB}
                  onChange={(e) => setTeamB(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-slate-800 shadow-lg group">
             <img src="https://images.unsplash.com/photo-1595841696667-aa9d3e346f56?q=80&w=1080&auto=format&fit=crop" className="w-full h-32 object-cover brightness-50 group-hover:scale-110 transition-transform duration-1000" />
             <div className="absolute inset-0 flex items-center justify-center bg-indigo-900/40">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                   <span className="font-black text-[10px] uppercase tracking-[0.2em] text-white">Broadcasting Online</span>
                </div>
             </div>
          </div>

          <button 
            onClick={handleStartMatch}
            disabled={loading}
            className="btn-primary w-full h-16 flex items-center justify-center gap-3 text-sm font-black tracking-widest uppercase disabled:opacity-50"
          >
            {loading ? 'INITIALIZING...' : 'ACTIVATE LIVE BROADCAST'} <Radio size={20} />
          </button>
        </div>
      </div>
    </Layout>
  );
}
