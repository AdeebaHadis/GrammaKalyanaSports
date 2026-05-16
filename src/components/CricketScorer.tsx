import React from 'react';

interface CricketScore {
  runs: number;
  wickets: number;
  overs: string;
  battingTeam: 'A' | 'B';
}

interface Props {
  score: CricketScore;
  onUpdate: (newScore: Partial<CricketScore>) => void;
  teamA: string;
  teamB: string;
}

export default function CricketScorer({ score, onUpdate, teamA, teamB }: Props) {
  const currentScore = score.runs || 0;
  const currentWickets = score.wickets || 0;
  const currentOvers = score.overs || "0.0";
  const batting = score.battingTeam === 'A' ? teamA : teamB;

  const addRuns = (r: number) => onUpdate({ runs: currentScore + r });
  const addWicket = () => onUpdate({ wickets: currentWickets + 1 });

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl"></div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] font-black uppercase text-indigo-400 tracking-[0.2em]">Live Scoreboard</span>
          <span className="text-[10px] font-mono text-slate-500 uppercase">RR: 8.42</span>
        </div>
        <div className="text-center">
          <h2 className="text-7xl font-extrabold italic tracking-tighter text-white">
            {currentScore}<span className="text-slate-500 text-4xl">-{currentWickets}</span>
          </h2>
          <div className="flex justify-center gap-6 mt-4">
             <div className="text-center">
               <p className="text-[10px] uppercase text-slate-500 font-bold tracking-widest">Overs</p>
               <p className="text-xl font-mono font-bold text-slate-100">{currentOvers}</p>
             </div>
             <div className="text-center border-l border-slate-800 pl-6">
               <p className="text-[10px] uppercase text-slate-500 font-bold tracking-widest">Batting</p>
               <p className="text-sm font-black text-indigo-400 uppercase truncate max-w-[120px]">{batting}</p>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <button onClick={() => addRuns(1)} className="h-16 bg-slate-800 rounded-xl flex flex-col items-center justify-center border border-slate-700 hover:bg-slate-700 active:scale-95 transition-all">
          <span className="text-xl font-bold">1</span>
          <span className="text-[9px] text-slate-400 uppercase font-black">Run</span>
        </button>
        <button onClick={() => addRuns(4)} className="h-16 bg-slate-800 rounded-xl flex flex-col items-center justify-center border border-slate-700 hover:bg-slate-700 active:scale-95 transition-all">
          <span className="text-xl font-bold">4</span>
          <span className="text-[9px] text-indigo-400 uppercase font-black">Boundary</span>
        </button>
        <button onClick={() => addRuns(6)} className="h-16 bg-slate-800 rounded-xl flex flex-col items-center justify-center border border-slate-700 hover:bg-slate-700 active:scale-95 transition-all">
          <span className="text-xl font-bold">6</span>
          <span className="text-[9px] text-amber-400 uppercase font-black">Maximum</span>
        </button>
        <button onClick={addWicket} className="h-16 bg-red-900/20 border border-red-500/50 rounded-xl flex flex-col items-center justify-center hover:bg-red-900/30 active:scale-95 transition-all">
          <span className="text-xl font-bold text-red-500">W</span>
          <span className="text-[9px] text-red-400 uppercase font-black">Wicket</span>
        </button>
        <button onClick={() => addRuns(0)} className="h-16 bg-slate-800 rounded-xl flex flex-col items-center justify-center border border-slate-700 hover:bg-slate-700 active:scale-95 transition-all">
          <span className="text-xl font-bold">0</span>
          <span className="text-[9px] text-slate-400 uppercase font-black">Dot Ball</span>
        </button>
        <button className="h-16 bg-slate-800 rounded-xl flex flex-col items-center justify-center border border-slate-700 hover:bg-slate-700 active:scale-95 transition-all">
          <span className="text-lg font-bold">WD</span>
          <span className="text-[9px] text-slate-400 uppercase font-black">Wide</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button 
           onClick={() => onUpdate({ battingTeam: score.battingTeam === 'A' ? 'B' : 'A', runs: 0, wickets: 0, overs: '0.0' })}
           className="btn-secondary text-[10px] uppercase tracking-widest font-black h-12"
        >
          Switch Innings
        </button>
        <button className="btn-secondary text-[10px] uppercase tracking-widest font-black h-12">Undo Ball</button>
      </div>
    </div>
  );
}
