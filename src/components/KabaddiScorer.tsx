import React from 'react';

interface KabaddiScore {
  scoreA: number;
  scoreB: number;
  raidResult: string;
}

interface Props {
  score: KabaddiScore;
  onUpdate: (newScore: Partial<KabaddiScore>) => void;
  teamA: string;
  teamB: string;
}

export default function KabaddiScorer({ score, onUpdate, teamA, teamB }: Props) {
  const currentA = score.scoreA || 0;
  const currentB = score.scoreB || 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-6 bg-slate-900 border border-indigo-500/30 rounded-2xl relative overflow-hidden shadow-xl">
          <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
          <p className="text-[10px] font-black uppercase text-indigo-400 tracking-widest mb-3 truncate">{teamA}</p>
          <h2 className="text-5xl font-black italic text-white tracking-tighter">{currentA}</h2>
          <div className="flex gap-2 mt-4">
            <button onClick={() => onUpdate({ scoreA: currentA + 1 })} className="flex-1 bg-indigo-500 h-10 rounded-lg flex items-center justify-center font-bold">+</button>
            <button onClick={() => onUpdate({ scoreA: Math.max(0, currentA - 1) })} className="flex-1 bg-slate-800 border border-slate-700 h-10 rounded-lg flex items-center justify-center font-bold">-</button>
          </div>
        </div>
        
        <div className="text-center p-6 bg-slate-900 border border-slate-800 rounded-2xl relative overflow-hidden shadow-xl">
          <div className="absolute top-0 left-0 w-1 h-full bg-slate-700"></div>
          <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-3 truncate">{teamB}</p>
          <h2 className="text-5xl font-black italic text-white tracking-tighter">{currentB}</h2>
          <div className="flex gap-2 mt-4">
            <button onClick={() => onUpdate({ scoreB: currentB + 1 })} className="flex-1 bg-indigo-500 h-10 rounded-lg flex items-center justify-center font-bold">+</button>
            <button onClick={() => onUpdate({ scoreB: Math.max(0, currentB - 1) })} className="flex-1 bg-slate-800 border border-slate-700 h-10 rounded-lg flex items-center justify-center font-bold">-</button>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400 mb-4 px-1">Tactical Actions</h3>
        <div className="grid grid-cols-3 gap-3">
            <button className="h-12 bg-slate-800 border border-slate-700 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-700">LONA (+2)</button>
            <button className="h-12 bg-slate-800 border border-slate-700 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-700">TACKLE</button>
            <button className="h-12 bg-slate-800 border border-slate-700 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-700">ALL OUT</button>
        </div>
      </div>
    </div>
  );
}
