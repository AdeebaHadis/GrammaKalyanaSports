import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { Play, Lock, Trophy, BarChart2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="flex flex-col gap-6 animate-in fade-in duration-700">
        <div className="mb-2">
          <span className="text-primary italic font-black text-xs uppercase tracking-[0.2em] mb-2 block">VILLAGE CHAMPIONS • 2026</span>
          <h1 className="text-5xl font-black italic tracking-tighter leading-[0.9] uppercase text-white">
            THE FIELD<br /><span className="text-indigo-400">IS CALLING.</span>
          </h1>
        </div>

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/archive')}
          className="bg-primary p-6 rounded-2xl flex justify-between items-center text-white group shadow-xl shadow-primary/20 transition-all border border-white/10"
        >
          <div className="text-left">
            <span className="text-[10px] font-black uppercase tracking-widest text-white/60">LIVE BROADCAST</span>
            <h2 className="text-3xl font-black uppercase leading-none italic tracking-tighter">SPECTATE LIVE</h2>
          </div>
          <BarChart2 size={40} className="text-white brightness-125" strokeWidth={3} />
        </motion.button>

        <div className="grid grid-cols-1 gap-4">
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/login')}
            className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex justify-between items-center text-slate-100 hover:bg-slate-800 transition-all shadow-lg"
          >
            <div className="text-left">
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">MANAGEMENT</span>
              <h2 className="text-xl font-bold uppercase leading-none mt-1">SCORER PORTAL</h2>
            </div>
            <Lock size={24} className="text-slate-500" />
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/archive')}
            className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex justify-between items-center text-slate-100 hover:bg-slate-800 transition-all shadow-lg"
          >
            <div className="text-left">
              <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400">STATISTICS</span>
              <h2 className="text-xl font-bold uppercase leading-none mt-1">PLAYER ARCHIVE</h2>
            </div>
            <Trophy size={24} className="text-slate-500" />
          </motion.button>
        </div>

        <div className="relative mt-4 group cursor-pointer overflow-hidden rounded-2xl border border-slate-800 shadow-2xl">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px]"></div>
          <img 
            src="https://images.unsplash.com/photo-1544698310-74ea9d1c8258?q=80&w=1080&auto=format&fit=crop" 
            alt="Sports Grid" 
            className="w-full h-56 object-cover grayscale opacity-40 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-end">
             <div className="border-l-4 border-primary pl-4">
                <span className="text-cyan-400 font-bold text-xs uppercase tracking-[0.2em]">Regional Finals</span>
                <p className="text-lg font-black uppercase italic leading-none mt-1">CHAMPIONSHIP WEEK COVERAGE</p>
                <p className="text-[10px] uppercase text-slate-500 font-bold mt-2">Broadcast starts in 2 hours</p>
             </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
