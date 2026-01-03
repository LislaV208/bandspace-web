'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Lock, Mail, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export const LoginForm: React.FC = () => {
  const { loginWithGoogle, isLoading } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Email/Password login not implemented yet
  };

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-8 shadow-2xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
          Band<span className="text-slate-400">Space</span>
        </h1>
        <p className="text-slate-400 text-sm">Zaloguj się do swojego workspace'u.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Email</label>
          <div className="relative">
             <div className="absolute left-3 top-3 text-slate-500">
               <Mail size={18} />
             </div>
             <input 
               type="email" 
               disabled
               className="w-full bg-[#1E293B] border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-700 opacity-50 cursor-not-allowed"
               placeholder="Wkrótce..."
             />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Hasło</label>
          <div className="relative">
             <div className="absolute left-3 top-3 text-slate-500">
               <Lock size={18} />
             </div>
             <input 
               type="password" 
               disabled
               className="w-full bg-[#1E293B] border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-700 opacity-50 cursor-not-allowed"
               placeholder="••••••••"
             />
          </div>
        </div>

        <button 
          type="submit"
          disabled
          className="w-full bg-cyan-600/50 text-white/50 font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 mt-2 cursor-not-allowed"
        >
          Zaloguj się <ArrowRight size={18} />
        </button>
      </form>

      <div className="my-6 flex items-center gap-4">
        <div className="h-px bg-slate-800 flex-1" />
        <span className="text-slate-500 text-xs">LUB</span>
        <div className="h-px bg-slate-800 flex-1" />
      </div>

      <button 
        onClick={() => loginWithGoogle()}
        disabled={isLoading}
        className="w-full bg-white text-slate-900 font-bold py-2.5 rounded-lg hover:bg-slate-100 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
      >
         {isLoading ? (
           <Loader2 className="animate-spin" size={20} />
         ) : (
           <>
            <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Kontynuuj z Google
           </>
         )}
      </button>
      
      <div className="mt-8 text-center text-sm text-slate-400">
        Nie masz konta? <Link href="/register" className="text-cyan-400 hover:text-cyan-300 font-medium">Załóż je tutaj</Link>
      </div>
    </div>
  );
};
