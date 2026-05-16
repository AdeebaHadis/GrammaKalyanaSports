import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../lib/firebase';
import Layout from '../components/Layout';
import { Trophy, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/admin');
    } catch (err) {
      setError('AUTHENTICATION FAILED. CHECK CREDENTIALS.');
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      navigate('/admin');
    } catch (err) {
      setError('GOOGLE LOGIN FAILED.');
    }
  };

  return (
    <Layout hideNav>
      <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 max-w-sm mx-auto px-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/20">
            <Trophy size={40} className="text-white" />
          </div>
          <h1 className="text-4xl font-black uppercase italic tracking-tighter leading-none mb-2">SCORER <span className="text-indigo-400">HUB</span></h1>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Secure Match Control Portal</p>
        </div>

        <form onSubmit={handleLogin} className="w-full flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">E-MAIL ADDRESS</label>
            <input 
              type="email" 
              placeholder="name@tournament.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">PASSWORD</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              required
            />
          </div>

          {error && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 font-bold text-[10px] text-center bg-red-500/10 border border-red-500/20 p-3 rounded-xl uppercase tracking-widest"
            >
              {error}
            </motion.p>
          )}

          <motion.button 
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="btn-primary w-full h-14 flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest"
          >
            AUTHORIZE ACCESS <ArrowRight size={18} />
          </motion.button>

          <div className="flex items-center gap-4 py-2">
             <div className="h-[1px] bg-slate-800 flex-1" />
             <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">or sign in with</span>
             <div className="h-[1px] bg-slate-800 flex-1" />
          </div>

          <button 
            type="button"
            onClick={handleGoogleLogin}
            className="btn-secondary w-full h-14 text-sm font-bold flex items-center justify-center gap-3"
          >
             GOOGLE ACCOUNT
          </button>
        </form>

        <div className="text-center flex flex-col gap-4">
          <button className="text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:text-white transition-colors">Forgot Password?</button>
          <button 
            onClick={() => navigate('/')} 
            className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2 justify-center hover:text-indigo-300 transition-colors"
          >
            ← RETURN TO PUBLIC VIEW
          </button>
        </div>
      </div>
    </Layout>
  );
}
