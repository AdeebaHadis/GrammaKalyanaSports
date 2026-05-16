import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, onSnapshot, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import Layout from '../components/Layout';
import { Match, Sport } from '../types';
import CricketScorer from '../components/CricketScorer';
import KabaddiScorer from '../components/KabaddiScorer';
import VolleyballScorer from '../components/VolleyballScorer';
import { Radio, Share2, CheckCircle2 } from 'lucide-react';

export default function ScorerDashboard() {
  const { matchId } = useParams();
  const [match, setMatch] = useState<Match | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!matchId) return;
    const unsubscribe = onSnapshot(doc(db, 'matches', matchId), (doc) => {
      if (doc.exists()) {
        setMatch({ id: doc.id, ...doc.data() } as Match);
      }
    });
    return unsubscribe;
  }, [matchId]);

  const updateScore = async (newFields: any) => {
    if (!matchId) return;
    const matchRef = doc(db, 'matches', matchId);
    await updateDoc(matchRef, {
      score: { ...match?.score, ...newFields },
      updatedAt: serverTimestamp(),
    });
  };

  const completeMatch = async () => {
    if (!matchId || !window.confirm('END MATCH?')) return;
    await updateDoc(doc(db, 'matches', matchId), {
      status: 'COMPLETED',
      updatedAt: serverTimestamp(),
    });
    navigate('/');
  };

  if (!match) return <Layout>LOADING MATCH...</Layout>;

  return (
    <Layout>
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-start">
          <div>
            <span className="flex items-center gap-1 text-primary text-[10px] font-black uppercase italic mb-1">
              <Radio size={12} className="animate-pulse" /> LIVE BROADCAST
            </span>
            <h1 className="text-3xl font-black uppercase italic tracking-tighter leading-none">{match.tournamentName}</h1>
            <p className="text-xs font-bold opacity-60 uppercase mt-1">{match.teamA} VS {match.teamB}</p>
          </div>
          <button 
            onClick={() => {
              const url = `${window.location.origin}/live/${match.id}`;
              navigator.share ? navigator.share({ title: match.tournamentName, url }) : alert('URL COPIED');
            }}
            className="p-3 border-2 border-primary text-primary"
          >
            <Share2 size={20} />
          </button>
        </div>

        <div className="mt-4">
           {match.sport === Sport.CRICKET && (
             <CricketScorer score={match.score} onUpdate={updateScore} teamA={match.teamA} teamB={match.teamB} />
           )}
           {match.sport === Sport.KABADDI && (
             <KabaddiScorer score={match.score} onUpdate={updateScore} teamA={match.teamA} teamB={match.teamB} />
           )}
           {match.sport === Sport.VOLLEYBALL && (
             <VolleyballScorer score={match.score} onUpdate={updateScore} teamA={match.teamA} teamB={match.teamB} />
           )}
        </div>

        <button 
          onClick={completeMatch}
          className="mt-8 border-2 border-red-500 text-red-500 font-black uppercase p-6 flex items-center justify-center gap-3 hover:bg-red-500 hover:text-black transition-all"
        >
          <CheckCircle2 size={24} /> FINISH & SAVE MATCH
        </button>
      </div>
    </Layout>
  );
}
