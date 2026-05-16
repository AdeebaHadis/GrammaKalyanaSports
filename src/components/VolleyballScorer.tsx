import React from 'react';

interface VolleyballScore {
  setsA: number;
  setsB: number;
  pointsA: number;
  pointsB: number;
}

interface Props {
  score: VolleyballScore;
  onUpdate: (newScore: Partial<VolleyballScore>) => void;
  teamA: string;
  teamB: string;
}

export default function VolleyballScorer({ score, onUpdate, teamA, teamB }: Props) {
  const ptsA = score.pointsA || 0;
  const ptsB = score.pointsB || 0;
  const setsA = score.setsA || 0;
  const setsB = score.setsB || 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center bg-slate-900 p-6 border border-slate-800 rounded-2xl shadow-xl">
         <div className="text-left w-24">
            <p className="text-[10px] font-black opacity-40 uppercase tracking-widest truncate">{teamA}</p>
            <h2 className="text-5xl font-black italic text-white tracking-tighter">{ptsA}</h2>
         </div>
         <div className="text-center flex-1">
            <span className="text-[10px] font-black uppercase text-indigo-400 tracking-widest">SETS won</span>
            <div className="flex justify-center gap-3 mt-1">
               <div className="flex gap-1.5">
                  <span className={cn("text-lg", setsA > 0 ? "text-indigo-400" : "text-slate-800")}>⬤</span>
                  <span className={cn("text-lg", setsA > 1 ? "text-indigo-400" : "text-slate-800")}>⬤</span>
               </div>
               <div className="mx-2 text-slate-800 font-bold">|</div>
               <div className="flex gap-1.5">
                  <span className={cn("text-lg", setsB > 0 ? "text-indigo-400" : "text-slate-800")}>⬤</span>
                  <span className={cn("text-lg", setsB > 1 ? "text-indigo-400" : "text-slate-800")}>⬤</span>
               </div>
            </div>
         </div>
         <div className="text-right w-24">
            <p className="text-[10px] font-black opacity-40 uppercase tracking-widest truncate">{teamB}</p>
            <h2 className="text-5xl font-black italic text-white tracking-tighter">{ptsB}</h2>
         </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-3">
           <button onClick={() => onUpdate({ pointsA: ptsA + 1 })} className="h-24 bg-indigo-600 rounded-2xl text-4xl font-black text-white shadow-lg active:scale-95 transition-all text-center">+</button>
           <button onClick={() => onUpdate({ pointsA: Math.max(0, ptsA - 1) })} className="btn-secondary py-3 text-[10px] uppercase font-black tracking-widest">Revert Point</button>
        </div>
        <div className="flex flex-col gap-3">
           <button onClick={() => onUpdate({ pointsB: ptsB + 1 })} className="h-24 bg-indigo-600 rounded-2xl text-4xl font-black text-white shadow-lg active:scale-95 transition-all text-center">+</button>
           <button onClick={() => onUpdate({ pointsB: Math.max(0, ptsB - 1) })} className="btn-secondary py-3 text-[10px] uppercase font-black tracking-widest">Revert Point</button>
        </div>
      </div>

      <button 
        onClick={() => {
           if (ptsA > ptsB) onUpdate({ setsA: setsA + 1, pointsA: 0, pointsB: 0 });
           else onUpdate({ setsB: setsB + 1, pointsA: 0, pointsB: 0 });
        }}
        className="w-full h-14 bg-slate-800 border border-indigo-500/30 text-indigo-400 font-black uppercase tracking-[0.2em] text-xs rounded-xl hover:bg-slate-700 transition-all"
      >
        CONCLUDE SET
      </button>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
