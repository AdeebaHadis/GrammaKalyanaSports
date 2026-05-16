import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import Layout from '../components/Layout';
import { Match, Sport } from '../types';
import { Share2, Users, Trophy, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FanScoreboard() {
  const { matchId } = useParams();
  const [match, setMatch] = useState<Match | null>(null);

  useEffect(() => {
    if (!matchId) return;
    const unsubscribe = onSnapshot(doc(db, 'matches', matchId), (doc) => {
      if (doc.exists()) {
        setMatch({ id: doc.id, ...doc.data() } as Match);
      }
    });
    return unsubscribe;
  }, [matchId]);

  const getShareText = () => {
    if (!match) return '';
    const { teamA, teamB, score, sport, tournamentName } = match;
    let scoreText = '';

    if (sport === Sport.CRICKET) {
      scoreText = `${teamA} ${score?.runs || 0}/${score?.wickets || 0} (${score?.overs || '0.0'} ov) vs ${teamB}`;
    } else if (sport === Sport.KABADDI) {
      scoreText = `${teamA} (${score?.scoreA || 0}) vs ${teamB} (${score?.scoreB || 0})`;
    } else if (sport === Sport.VOLLEYBALL) {
      scoreText = `${teamA} vs ${teamB} (Sets: ${score?.setsA || 0}-${score?.setsB || 0} | Pts: ${score?.pointsA || 0}-${score?.pointsB || 0})`;
    }

    return `🔥 ${tournamentName} LIVE!\n🏆 ${scoreText}\n\nWatch live on Village Champs:`;
  };

  const handleShare = () => {
    const url = window.location.href;
    const text = getShareText();

    if (navigator.share) {
      navigator.share({
        title: `VILLAGE CHAMPS LIVE`,
        text: text,
        url
      });
    } else {
      navigator.clipboard.writeText(`${text} ${url}`);
      alert('LIVE SCORE COPIED TO CLIPBOARD!');
    }
  };

  if (!match) return <Layout hideNav>FINDING MATCH...</Layout>;

  return (
    <Layout hideNav>
      <div className="flex flex-col gap-4 animate-in fade-in duration-700 max-w-lg mx-auto">
        <div className="flex justify-between items-center mb-2">
           <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest italic">{match.status === 'LIVE' ? 'LIVE BROADCAST' : 'MATCH ARCHIVE'}</span>
           </div>
           <span className="text-[10px] font-mono text-slate-500">{match.sport} • {match.tournamentName}</span>
        </div>

        <div className="card-fan min-h-[480px]">
           {/* Visual Background Decoration */}
           <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px]"></div>
           <div className="absolute -left-20 bottom-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-[80px]"></div>

           <div className="p-8 relative z-10 flex flex-col h-full flex-1">
              <div className="text-center">
                 <h3 className="text-2xl font-black italic tracking-tighter text-white uppercase">
                   {match.teamA} <span className="text-slate-500 text-base not-italic mx-1">VS</span> {match.teamB}
                 </h3>
                 <p className="text-[10px] font-bold text-cyan-400 tracking-[0.2em] uppercase mt-1">Village Championship Final</p>
              </div>

              {/* Main Huge Score */}
              <div className="flex-1 flex items-center justify-center py-10">
                 <AnimatePresence mode="wait">
                    {match.sport === Sport.CRICKET && (
                      <motion.div 
                        key={match.score?.runs}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center"
                      >
                         <div className="text-[100px] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 drop-shadow-2xl">
                           {match.score?.runs || 0}<span className="text-4xl text-slate-400 ml-1">-{match.score?.wickets || 0}</span>
                         </div>
                         <div className="flex justify-center gap-6 mt-4">
                            <div className="text-center">
                               <p className="text-[8px] uppercase text-slate-500 font-bold tracking-[0.2em]">Overs</p>
                               <p className="text-xl font-mono font-bold text-slate-100">{match.score?.overs || "0.0"}</p>
                            </div>
                            <div className="text-center">
                               <p className="text-[8px] uppercase text-slate-500 font-bold tracking-[0.2em]">Proj Score</p>
                               <p className="text-xl font-mono font-bold text-indigo-400">184</p>
                            </div>
                         </div>
                      </motion.div>
                    )}
                    {(match.sport === Sport.KABADDI || match.sport === Sport.VOLLEYBALL) && (
                      <motion.div 
                        key={match.score?.scoreA || match.score?.pointsA}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center"
                      >
                         <div className="flex items-center gap-6">
                            <span className="text-8xl font-black italic text-white">{match.score?.scoreA || match.score?.pointsA || 0}</span>
                            <span className="text-4xl font-black text-slate-700">:</span>
                            <span className="text-8xl font-black italic text-white">{match.score?.scoreB || match.score?.pointsB || 0}</span>
                         </div>
                         {match.sport === Sport.VOLLEYBALL && (
                           <p className="text-xs font-black text-indigo-400 uppercase tracking-widest mt-4">SETS: {match.score?.setsA || 0} - {match.score?.setsB || 0}</p>
                         )}
                      </motion.div>
                    )}
                 </AnimatePresence>
              </div>

              {/* Share Info Area */}
              <div className="flex items-center gap-4 bg-slate-900/80 p-5 rounded-2xl border border-white/5 backdrop-blur-md">
                 <div className="flex-1">
                    <p className="text-[11px] font-bold text-white">Share Live Status</p>
                    <p className="text-[9px] text-slate-500">Blast the score to your WhatsApp circles.</p>
                 </div>
                 <button 
                  onClick={handleShare}
                  className="px-6 py-3 bg-white text-slate-950 rounded-lg font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 shadow-xl transition-all"
                 >
                    Share
                 </button>
              </div>
           </div>
        </div>

        <button 
          onClick={() => window.location.href = '/'}
          className="w-full py-4 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 hover:text-white transition-colors"
        >
          ← EXIT BROADCAST
        </button>
      </div>
    </Layout>
  );
}
