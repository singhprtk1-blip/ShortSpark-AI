import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import GeneratorDashboard from './components/GeneratorDashboard';
import SavedResultsPage from './components/SavedResultsPage';
import PricingPage from './components/PricingPage';
import { UserState } from './types';
import { Flame, Sparkles, BookOpen, Layers } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [userState, setUserState] = useState<UserState>({
    plan: 'Free',
    generationsCount: 1, // Started with 1 for demo purposes
    maxFreeGenerations: 5,
    isLoggedIn: true,
    email: 'singhprtk1@gmail.com'
  });

  // Track database refreshes
  const [dbRefreshTrigger, setDbRefreshTrigger] = useState<number>(0);

  // Sync state changes for HTML document dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Sync state with db count on mount
  useEffect(() => {
    const fetchUsage = async () => {
      try {
        const res = await fetch("/api/saved");
        if (res.ok) {
          const data = await res.json();
          // Count database records to coordinate simulation metrics
          if (data && data.length > 1) {
            setUserState(prev => ({
              ...prev,
              generationsCount: Math.min(prev.maxFreeGenerations, data.length)
            }));
          }
        }
      } catch (err) {
        console.error("Health sync check skipped.", err);
      }
    };
    fetchUsage();
  }, []);

  const triggerDbRefresh = () => {
    setDbRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-transparent transition-colors flex flex-col justify-between relative text-gray-900 dark:text-zinc-100">
      <Analytics />
      <div className="mesh-bg" />
      
      {/* Top Main Navigation header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userState={userState}
        setUserState={setUserState}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Container Workspace Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        
        {/* Navigation Content Router */}
        {activeTab === 'home' && (
          <LandingPage 
            onStartGenerating={() => setActiveTab('generator')} 
            onViewPricing={() => setActiveTab('pricing')} 
          />
        )}

        {activeTab === 'generator' && (
          <GeneratorDashboard 
            userState={userState} 
            setUserState={setUserState} 
            onSaveSuccess={triggerDbRefresh}
          />
        )}

        {activeTab === 'saved' && (
          <SavedResultsPage 
            refreshTrigger={dbRefreshTrigger} 
          />
        )}

        {activeTab === 'pricing' && (
          <PricingPage 
            userState={userState} 
            setUserState={setUserState} 
          />
        )}

      </main>

      {/* Sleek Creator Footer info */}
      <footer className="w-full border-t border-gray-200 dark:border-white/10 bg-white/30 dark:bg-black/30 backdrop-blur-md py-8 text-center text-xs text-gray-500 dark:text-zinc-400 space-y-3 relative z-10">

        <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-zinc-400 font-semibold mb-2">
          <Flame className="w-3.5 h-3.5 text-orange-500 fill-current" />
          <span>ShortSpark AI</span>
          <span className="text-gray-300 dark:text-zinc-750">|</span>
          <span>Made for YouTube, Instagram, and Facebook Creators</span>
        </div>
        
        <p className="max-w-md mx-auto px-4 leading-relaxed font-sans text-[11px]">
          ShortSpark AI is not affiliated with Google or Meta. Optimized with Gemini 3.5 AI APIs to deliver retention patterns. All rights reserved &copy; 2026.
        </p>

        <div className="flex justify-center gap-4 pt-1 text-[11px] font-bold text-orange-600 dark:text-orange-400">
          <span className="cursor-pointer hover:underline" onClick={() => setActiveTab('generator')}>Creator Tools</span>
          <span>&middot;</span>
          <span className="cursor-pointer hover:underline" onClick={() => setActiveTab('pricing')}>Stripe Integration Blueprint</span>
          <span>&middot;</span>
          <span className="cursor-pointer hover:underline" onClick={() => setActiveTab('saved')}>Firebase DB Ready Sync</span>
        </div>
      </footer>

    </div>
  );
}
