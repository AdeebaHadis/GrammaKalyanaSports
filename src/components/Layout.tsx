import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, PlayCircle, ClipboardList, Settings, UserCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  hideNav?: boolean;
}

export default function Layout({ children, title, hideNav = false }: LayoutProps) {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'HUB', icon: Home, path: '/', active: location.pathname === '/' },
    { label: 'POOL', icon: PlayCircle, path: '/archive', active: location.pathname === '/archive' },
    { label: 'SCORING', icon: ClipboardList, path: '/admin', active: location.pathname === '/admin', protected: true },
    { label: 'ADMIN', icon: Settings, path: '/admin', active: location.pathname === '/admin', adminOnly: true },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans text-slate-100 overflow-x-hidden">
      {/* Top App Bar - Immersive Style */}
      <header className="h-16 border-b border-border bg-slate-900/50 flex items-center justify-between px-6 fixed top-0 w-full z-50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="font-black text-lg text-white italic">V</span>
          </div>
          <h1 
            onClick={() => navigate('/')}
            className="text-lg font-bold tracking-tighter cursor-pointer uppercase italic"
          >
            VERSUS<span className="text-primary italic">LIVE</span>
          </h1>
        </div>

        <nav className="hidden sm:flex gap-1 bg-slate-800/50 p-1 rounded-full">
          <button 
            onClick={() => navigate('/')}
            className={cn(
              "px-4 py-1.5 rounded-full text-xs font-bold transition-all",
              location.pathname === '/' ? "bg-primary text-white shadow-inner" : "text-slate-400 hover:text-white"
            )}
          >
            Tournament Hub
          </button>
          <button 
            onClick={() => navigate('/archive')}
            className={cn(
              "px-4 py-1.5 rounded-full text-xs font-bold transition-all",
              location.pathname === '/archive' ? "bg-primary text-white shadow-inner" : "text-slate-400 hover:text-white"
            )}
          >
            Players
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></div>
          <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest hidden xs:block">Live Server</span>
        </div>
      </header>

      <main className="flex-1 mt-20 mb-24 px-6 max-w-lg mx-auto w-full">
        {title && <h2 className="text-2xl font-black uppercase mb-6 tracking-tight text-indigo-400">{title}</h2>}
        {children}
      </main>

      {/* Bottom Nav - Immersive Style */}
      {!hideNav && (
        <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center bg-slate-950/90 backdrop-blur-lg h-20 border-t border-border px-4">
          {navItems.map((item) => {
            if (item.protected && !user) return null;
            if (item.adminOnly && !isAdmin) return null;

            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className={cn(
                  "flex flex-col items-center justify-center flex-1 h-14 rounded-xl transition-all duration-200",
                   item.active ? "bg-primary/20 text-primary border border-primary/20" : "text-slate-500 hover:text-slate-300"
                )}
              >
                <item.icon size={22} strokeWidth={item.active ? 3 : 2} />
                <span className="text-[9px] font-bold uppercase tracking-widest mt-1.5">{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
