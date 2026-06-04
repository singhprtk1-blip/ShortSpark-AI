import React from 'react';
import { Sparkles, Moon, Sun, Zap, Trash2 } from 'lucide-react';
import { UserState } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userState: UserState;
  setUserState: React.Dispatch<React.SetStateAction<UserState>>;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  userState,
  setUserState,
  darkMode,
  setDarkMode
}: NavbarProps) {
  const toggleLogin = () => {
    setUserState(prev => ({
      ...prev,
      isLoggedIn: !prev.isLoggedIn,
      plan: prev.isLoggedIn ? 'Free' : prev.plan, // Reset to premium simulator on login
      email: prev.isLoggedIn ? '' : 'singhprtk1@gmail.com'
    }));
  };

  const currentUsage = userState.generationsCount;
  const maxFree = userState.maxFreeGenerations;
  const isPro = userState.plan === 'Pro';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-150 dark:border-white/10 bg-white/30 dark:bg-slate-950/20 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Branding */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2.5 cursor-pointer group"
          id="nav_brand"
        >
          <div className="p-2 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 bg-clip-text text-transparent">
              ShortSpark
            </span>
            <span className="text-xs font-semibold ml-1 px-1.5 py-0.5 rounded bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400">
              AI
            </span>
          </div>
        </div>

        {/* Tab Links - Desktop */}
        <nav className="hidden md:flex items-center gap-1 bg-white/20 dark:bg-white/5 border border-gray-150 dark:border-white/5 backdrop-blur-md p-1 rounded-xl">
          <button
            id="tab_home"
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'home'
                ? 'bg-white/80 dark:bg-white/10 text-orange-600 dark:text-orange-400 shadow-sm font-bold'
                : 'text-gray-600 dark:text-slate-350 hover:text-gray-950 dark:hover:text-white'
            }`}
          >
            Home
          </button>
          <button
            id="tab_generator"
            onClick={() => setActiveTab('generator')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'generator'
                ? 'bg-white/80 dark:bg-white/10 text-orange-600 dark:text-orange-400 shadow-sm font-bold'
                : 'text-gray-600 dark:text-slate-350 hover:text-gray-950 dark:hover:text-white'
            }`}
          >
            Creator Lab
          </button>
          <button
            id="tab_saved"
            onClick={() => setActiveTab('saved')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'saved'
                ? 'bg-white/80 dark:bg-white/10 text-orange-600 dark:text-orange-400 shadow-sm font-bold'
                : 'text-gray-600 dark:text-slate-350 hover:text-gray-950 dark:hover:text-white'
            }`}
          >
            Saved Library
          </button>
          <button
            id="tab_pricing"
            onClick={() => setActiveTab('pricing')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'pricing'
                ? 'bg-white/80 dark:bg-white/10 text-orange-600 dark:text-orange-400 shadow-sm font-bold'
                : 'text-gray-600 dark:text-slate-350 hover:text-gray-950 dark:hover:text-white'
            }`}
          >
            Pricing
          </button>
        </nav>

        {/* Controls and Account status */}
        <div className="flex items-center gap-3" id="nav_controls">
          {/* Credit indicator */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/20 dark:bg-orange-950/20 text-orange-700 dark:text-orange-300 border border-gray-200 dark:border-orange-900/30">
            <Zap className="w-3.5 h-3.5 fill-current" />
            {isPro ? (
              <span>Pro Plan: Unlimited</span>
            ) : (
              <span>Credits: {maxFree - currentUsage} left today</span>
            )}
          </div>

          {/* Theme switcher */}
          <button
            id="theme_toggle"
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl text-gray-500 dark:text-zinc-400 hover:bg-white/10 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white transition-colors"
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Sign In Simulation */}
          <button
            id="auth_toggle_btn"
            onClick={toggleLogin}
            className={`text-xs font-semibold px-4 py-2 rounded-xl transition-all ${
              userState.isLoggedIn
                ? 'border border-gray-200 dark:border-white/10 text-gray-700 dark:text-zinc-300 bg-white/10 dark:bg-white/5 backdrop-blur-md hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20'
                : 'bg-orange-500 hover:bg-orange-650 text-white shadow-lg shadow-orange-500/10 border border-orange-400/20'
            }`}
          >
            {userState.isLoggedIn ? 'Sign Out' : 'Sign In'}
          </button>
        </div>
      </div>

      {/* Mobile nav indicator tabs */}
      <div className="md:hidden flex h-11 border-t border-gray-150 dark:border-white/10 bg-white/30 dark:bg-slate-950/40 backdrop-blur-xl justify-around text-xs">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex-1 flex items-center justify-center font-medium ${
            activeTab === 'home' ? 'text-orange-600 dark:text-orange-400 font-bold' : 'text-gray-500 dark:text-zinc-400'
          }`}
        >
          Home
        </button>
        <button
          onClick={() => setActiveTab('generator')}
          className={`flex-1 flex items-center justify-center font-medium ${
            activeTab === 'generator' ? 'text-orange-600 dark:text-orange-400 font-bold' : 'text-gray-500 dark:text-zinc-400'
          }`}
        >
          Creator Lab
        </button>
        <button
          onClick={() => setActiveTab('saved')}
          className={`flex-1 flex items-center justify-center font-medium ${
            activeTab === 'saved' ? 'text-orange-600 dark:text-orange-400 font-bold' : 'text-gray-500 dark:text-zinc-400'
          }`}
        >
          Saved
        </button>
        <button
          onClick={() => setActiveTab('pricing')}
          className={`flex-1 flex items-center justify-center font-medium ${
            activeTab === 'pricing' ? 'text-orange-600 dark:text-orange-400 font-bold' : 'text-gray-500 dark:text-zinc-400'
          }`}
        >
          Pricing
        </button>
      </div>
    </header>

  );
}
