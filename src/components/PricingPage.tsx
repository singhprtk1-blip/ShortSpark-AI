import React, { useState } from 'react';
import { Check, Zap, Sparkles, AlertCircle, Shield, Award, HelpCircle } from 'lucide-react';
import { UserState } from '../types';

interface PricingPageProps {
  userState: UserState;
  setUserState: React.Dispatch<React.SetStateAction<UserState>>;
}

export default function PricingPage({ userState, setUserState }: PricingPageProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const featuresFree = [
    "5 daily AI generations",
    "Standard platform metrics preset",
    "Standard Output Styles (3 styles)",
    "Generate 10 Hooks & 3 Scripts",
    "Client-side backup folder save history",
  ];

  const featuresPro = [
    "Unlimited daily AI generations",
    "Full access to Google Gemini 3.5 models",
    "ALL 5 specialized output styles",
    "Omni-Repurpose Lab access (Carousels, LinkedIn, email blueprints)",
    "Complete persistence saved history backing library",
    "Priority support & API key custom proxy bindings",
    "Stripe integration blueprints & webhooks ready",
  ];

  const handleSimulateCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutLoading(true);

    // Simulate Stripe payment request delay
    setTimeout(() => {
      setCheckoutLoading(false);
      setCheckoutSuccess(true);
      
      // Update UserState to Pro
      setUserState(prev => ({
        ...prev,
        plan: 'Pro'
      }));

      setTimeout(() => {
        setCheckoutSuccess(false);
        setShowCheckoutModal(false);
        setCardNumber('');
        setCardExpiry('');
        setCardCvc('');
      }, 2500);

    }, 2000);
  };

  const currentPrice = billingCycle === 'monthly' ? 19 : 14;

  return (
    <div className="space-y-12" id="pricing_screen">
      
      {/* Top Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 pb-4">
        <span className="text-xs font-extrabold uppercase tracking-widest text-orange-600 bg-orange-100/60 dark:bg-orange-950/30 dark:text-orange-400 px-3 py-1 rounded-full border border-orange-200/40">
          Scaling Plans for Creators
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 dark:text-white leading-tight">
          Flexible Pricing Tailored for Organic Algorithm Growth
        </h2>
        <p className="text-sm sm:text-base text-gray-550 dark:text-zinc-400 leading-relaxed">
          Produce 10x more high-performance content assets per day. Stop starting from scratch. Power your faceless channel, editorial brand, or freelancing workflow.
        </p>
      </div>

      {/* Monthly vs Annual Toggle */}
      <div className="flex justify-center items-center gap-3">
        <span className="text-sm font-semibold text-gray-600 dark:text-zinc-400">Monthly billing</span>
        <button
          onClick={() => setBillingCycle(prev => prev === 'monthly' ? 'yearly' : 'monthly')}
          className="relative inline-flex h-6 w-11 items-center rounded-full bg-orange-600 focus:outline-none transition-colors"
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
        <span className="text-sm font-semibold text-gray-650 dark:text-zinc-300 flex items-center gap-1.5">
          <span>Yearly billing</span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200/40">
            Save 25%
          </span>
        </span>
      </div>

      {/* Plan Visual Cards Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
        
        {/* FREE PLAN */}
        <div className="glass bg-white/5 dark:bg-zinc-950/15 rounded-3xl p-8 border border-white/10 flex flex-col justify-between shadow-xl relative">
          <div>
            <span className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest block mb-1">Beginner Start</span>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Free Creator Plan</h3>
            <p className="text-xs text-gray-550 dark:text-zinc-450 mt-1 max-w-xs">
              Test ideas, generate scroll shoppers hooks, and draft general 20s script layouts day to day.
            </p>

            <div className="mt-6 flex items-baseline text-gray-950 dark:text-white">
              <span className="text-4xl font-extrabold tracking-tight">$0</span>
              <span className="ml-1 text-sm font-semibold text-gray-450">/ month</span>
            </div>

            {/* Checklist features */}
            <div className="mt-8 space-y-4 border-t border-gray-100 dark:border-zinc-800 pt-6">
              {featuresFree.map((feat, idx) => (
                <div key={idx} className="flex gap-2.5 text-xs">
                  <Check className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 dark:text-zinc-300 font-medium">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4">
            <button
              disabled={userState.plan === 'Free'}
              className="w-full py-3 border border-gray-200 dark:border-zinc-800 text-xs font-bold rounded-xl text-gray-500 dark:text-zinc-400"
            >
              {userState.plan === 'Free' ? 'Current Active Plan' : 'Free Tier'}
            </button>
          </div>
        </div>

        {/* PRO PLAN */}
        <div className="glass bg-gradient-to-br from-orange-500/5 to-amber-500/5 dark:from-orange-500/10 dark:to-amber-500/10 rounded-3xl p-8 border-2 border-orange-500/80 flex flex-col justify-between shadow-xl relative">
          
          <div className="absolute top-0 right-6 -translate-y-1/2 rounded-full px-3 py-1 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-[9px] font-extrabold uppercase tracking-wide shadow-sm flex items-center gap-1">
            <Sparkles className="w-3 h-3 animate-pulse" />
            <span>Most Active Creators Best Choice</span>
          </div>

          <div>
            <span className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest block mb-1">Scale Acceleration</span>
            <h3 className="text-xl font-bold text-gray-950 dark:text-white flex items-center gap-1.5">
              <span>Pro Spark Creator</span>
              <Zap className="w-4 h-4 fill-current text-amber-500" />
            </h3>
            <p className="text-xs text-gray-550 dark:text-zinc-400 mt-1 max-w-xs">
              Complete limitless templates access, multi-slide carousels conversion, and cloud persistent library.
            </p>

            <div className="mt-6 flex items-baseline text-gray-950 dark:text-white">
              <span className="text-4xl font-extrabold tracking-tight">${currentPrice}</span>
              <span className="ml-1 text-sm font-semibold text-gray-450">/ {billingCycle === 'monthly' ? 'month' : 'month (billed yearly)'}</span>
            </div>

            {/* Checklist features */}
            <div className="mt-8 space-y-4 border-t border-gray-100 dark:border-zinc-800 pt-6">
              {featuresPro.map((feat, idx) => (
                <div key={idx} className="flex gap-2.5 text-xs">
                  <Check className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 dark:text-zinc-100 font-semibold">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4">
            <button
              id="upgrade_pro_btn"
              onClick={() => setShowCheckoutModal(true)}
              className="w-full py-3.5 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white text-xs font-extrabold rounded-xl transition-all shadow-md shadow-orange-500/10 cursor-pointer"
            >
              {userState.plan === 'Pro' ? 'Manage Custom Billing' : 'Upgrade to Pro Spark'}
            </button>
          </div>
        </div>

      </div>

      {/* Stripe Prepped visual checklist note */}
      <div className="max-w-4xl mx-auto p-4 rounded-2xl glass bg-white/5 dark:bg-zinc-950/20 border border-white/10 text-xs text-gray-550 dark:text-zinc-400 flex items-center justify-center gap-2.5">
        <Shield className="w-4 h-4 text-orange-500" />
        <span>Secure server actions prepped for Stripe subscriptions. Payments processed via 256-bit bank encrypted tunnels. Cancel any time.</span>
      </div>

      {/* --- MOCK STRIPE CHECKOUT MODAL --- */}
      {showCheckoutModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative">
            
            {/* Success state */}
            {checkoutSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center mx-auto scale-110">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">Simulated Stripe Success!</h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Your payment has completed successfully. We updated your ShortSpark account plan state configuration to **Pro Creator**. Congratulations!
                </p>
              </div>
            ) : (
              // Payment form state
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-extrabold text-gray-900 dark:text-white">Upgrade to Premium</h4>
                  <p className="text-xs text-gray-550 dark:text-zinc-400 mt-1">
                    Complete this simulated Stripe form of ${currentPrice} to activate premium AI parameters.
                  </p>
                </div>

                <form onSubmit={handleSimulateCheckout} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-widest mb-1">
                      Cardholder Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="singhprtk1@gmail.com"
                      className="w-full px-3.5 py-2 text-xs bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-widest mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      placeholder="4242 •••• •••• 4242"
                      onChange={e => setCardNumber(e.target.value)}
                      className="w-full px-3.5 py-2 text-xs bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-widest mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="MM / YY"
                        value={cardExpiry}
                        onChange={e => setCardExpiry(e.target.value)}
                        className="w-full px-3.5 py-2 text-xs bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-widest mb-1">
                        CVC Code
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="123"
                        value={cardCvc}
                        onChange={e => setCardCvc(e.target.value)}
                        className="w-full px-3.5 py-2 text-xs bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end pt-4 border-t border-gray-100 dark:border-zinc-800">
                    <button
                      type="button"
                      onClick={() => setShowCheckoutModal(false)}
                      className="px-4 py-2 text-xs font-semibold border border-gray-200 dark:border-zinc-800 text-gray-600 rounded-xl hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={checkoutLoading}
                      className="px-5 py-2 text-xs font-bold bg-orange-600 hover:bg-orange-500 disabled:bg-gray-400 text-white rounded-xl flex items-center gap-1 cursor-pointer"
                    >
                      {checkoutLoading && <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />}
                      <span>{checkoutLoading ? 'Processing Stripe...' : 'Complete simulated pay'}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
