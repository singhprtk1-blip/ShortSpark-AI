import React from 'react';
import { Sparkles, Play, ShieldCheck, Zap, Heart, TrendingUp, HelpCircle, Users, Layers, Award } from 'lucide-react';

interface LandingPageProps {
  onStartGenerating: () => void;
  onViewPricing: () => void;
}

export default function LandingPage({ onStartGenerating, onViewPricing }: LandingPageProps) {
  const targetCreators = [
    {
      title: "Faceless Channels",
      desc: "Perfect for stock-footage and voiceover niches. Skip filming, generate highly emotional or storytelling narration text instantly.",
      badge: "High Growth",
      color: "from-purple-500 to-indigo-600"
    },
    {
      title: "Freelance Editors",
      desc: "Produce more daily content assets for multiple clients. Hand your clients 10 hook variants and complete multi-platform caption bundles in seconds.",
      badge: "Save 15h/Week",
      color: "from-amber-500 to-orange-600"
    },
    {
      title: "Solopreneurs",
      desc: "Build your brand, grow views, and funnel traffic to your digital products. Scale views on automated autopilots.",
      badge: "High Revenue",
      color: "from-teal-500 to-emerald-600"
    }
  ];

  const features = [
    {
      icon: <TrendingUp className="w-6 h-6 text-orange-500" />,
      title: "Dopamine-driven Hooks",
      description: "Generates 10 catchy, fast-paced psychological hooks that prevent immediate viewer skip-out on Reels and Shorts."
    },
    {
      icon: <Layers className="w-6 h-6 text-purple-500" />,
      title: "Platform-Specific Optimization",
      description: "Customize scripts for the unique style of YouTube Shorts, Instagram Reels, and Facebook video feeds instantly."
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      title: "Omni-Repurpose Engine",
      description: "Paste a single theme and generate a complete multi-format package: short video script, slider carousel idea, and caption."
    }
  ];

  return (
    <div className="space-y-24 pb-20 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-12 md:pt-20 text-center max-w-4xl mx-auto px-4 sm:px-6">
        {/* Abstract blur circles */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[340px] md:w-[600px] h-[340px] bg-gradient-to-tr from-orange-400/20 to-amber-500/10 blur-[100px] -z-10 rounded-full" />
        
        {/* Viral Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100 dark:bg-orange-950/40 text-orange-700 dark:text-orange-400 text-xs font-bold mb-6 border border-orange-200/50 dark:border-orange-900/30 animate-bounce">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Short-Form Organic Algorithm Accelerator</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.1]">
          Generate Viral Short Ideas in{' '}
          <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 bg-clip-text text-transparent">
            10 Seconds Flat
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
          The ultimate AI brainstorming and script blueprint generator for **YouTube Shorts, Reels, and Facebook Creators** looking to maximize retention, followers, and ad revenue.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            id="hero_cta_generate"
            onClick={onStartGenerating}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white rounded-2xl font-bold font-sans tracking-wide shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-3 group"
          >
            <span>Start Generating Free</span>
            <Play className="w-4 h-4 fill-current group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            id="hero_cta_pricing"
            onClick={onViewPricing}
            className="w-full sm:w-auto px-8 py-4 border border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-gray-200 hover:bg-gray-100/50 dark:hover:bg-zinc-800/50 hover:text-gray-900 dark:hover:text-white rounded-2xl font-semibold transition-all"
          >
            See Pricing & Capabilities
          </button>
        </div>

        {/* Metric stats bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 px-4 py-8 rounded-3xl glass bg-white/5 dark:bg-white/5 border border-white/10 shadow-lg">
          <div>
            <div className="text-3xl font-extrabold text-orange-600 dark:text-orange-400">10M+</div>
            <div className="text-xs text-gray-500 dark:text-zinc-400 mt-1 uppercase font-bold tracking-wider">Views Generated</div>
          </div>
          <div className="border-l border-gray-200/20 dark:border-white/10">
            <div className="text-3xl font-extrabold text-orange-600 dark:text-orange-400">96.4%</div>
            <div className="text-xs text-gray-500 dark:text-zinc-400 mt-1 uppercase font-bold tracking-wider">Hook retention</div>
          </div>
          <div className="border-l border-gray-200/20 dark:border-white/10">
            <div className="text-3xl font-extrabold text-orange-600 dark:text-orange-400">2.5k</div>
            <div className="text-xs text-gray-500 dark:text-zinc-400 mt-1 uppercase font-bold tracking-wider">Active Creators</div>
          </div>
          <div className="border-l border-gray-200/20 dark:border-white/10">
            <div className="text-3xl font-extrabold text-orange-600 dark:text-orange-400">&lt; 3s</div>
            <div className="text-xs text-gray-500 dark:text-zinc-400 mt-1 uppercase font-bold tracking-wider">AI Generation time</div>
          </div>
        </div>
      </section>

      {/* Target Audiences Bento Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Who uses ShortSpark AI?
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-300">
            Designed specifically to bypass the creative block and supply the rapid output speed required to beat short-form algorithms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {targetCreators.map((creator, i) => (
            <div
              key={i}
              className="relative p-8 rounded-3xl glass bg-white/5 dark:bg-white/5 shadow-xl border border-white/10 flex flex-col justify-between hover:border-orange-500/35 dark:hover:border-orange-500/35 hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <span className={`inline-block text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded bg-gradient-to-r ${creator.color} text-white mb-6 shadow-sm`}>
                  {creator.badge}
                </span>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {creator.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-zinc-300 leading-relaxed">
                  {creator.desc}
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-gray-200/20 dark:border-white/10 flex items-center gap-1.5 text-xs text-orange-600 dark:text-orange-400 font-bold cursor-pointer hover:underline">
                <span>View Creator Playbook</span>
                <span>&rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* App features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="glass bg-white/5 dark:bg-white/3 rounded-3xl p-8 md:p-14 border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="font-bold text-xs uppercase tracking-widest text-orange-600 dark:text-orange-400">Advanced Engine Core</span>
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mt-3 leading-tight">
                Designed to stop the scroll.
              </h2>
              <p className="text-gray-600 dark:text-zinc-300 mt-4 text-sm leading-relaxed max-w-lg">
                Creators fail because of key performance metrics like **average view duration**. Our system analyzes the psychological patterns of high-retention content and embeds those templates into every script we draft.
              </p>
              
              <div className="mt-8 space-y-6">
                {features.map((feat, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 p-2.5 rounded-xl glass bg-white/5 dark:bg-white/5 border border-white/10">
                      {feat.icon}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 dark:text-white">{feat.title}</h4>
                      <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">{feat.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive screenshot visualizer mockup */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="text-[10px] font-mono text-zinc-500">generator-output.json</div>
                <div className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950/40 text-emerald-400 border border-emerald-900/30">Ready</div>
              </div>

              <div className="space-y-4 font-mono text-xs text-zinc-350">
                <div>
                  <span className="text-purple-400">"platform":</span> <span className="text-emerald-400">"Instagram Reels"</span>,
                </div>
                <div>
                  <span className="text-purple-400">"outputStyle":</span> <span className="text-emerald-400">"Controversial"</span>,
                </div>
                <div>
                  <span className="text-purple-400">"hooks"</span>: [
                  <div className="pl-4 text-amber-300">"Stop holding cash or you are literally giving cash away...",</div>
                  <div className="pl-4 text-amber-300">"Your bank is legally paying you 0.01% while inflation eats 4%..."</div>
                  ]
                </div>
                <div>
                  <span className="text-purple-400">"script_draft_1"</span>: {`{`}
                  <div className="pl-4 text-zinc-500">// 20-30s high retention pattern</div>
                  <div className="pl-4 text-purple-400">"narrator_audio":</div>
                  <div className="pl-6 text-zinc-300 text-[11px] leading-relaxed">
                    "Standard banks pay point-zero-one percent. If inflation is four percent, your money melts every second. Switch to High-Yield. Click description..."
                  </div>
                  {`}`}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Creator FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Creator FAQs
          </h2>
        </div>
        <div className="space-y-6">
          <div className="p-6 rounded-2xl glass bg-white/5 dark:bg-white/5 border border-white/10">
            <h4 className="font-bold text-gray-900 dark:text-white">Why should I trust these hooks over standard suggestions?</h4>
            <p className="mt-2 text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
              Standard suggestions are generic text. ShortSpark is engineered around psychological triggers—curiosity gaps, controversial pattern interrupts, and micro-lesson expectations—modeled directly on viral shorts with over 5M+ views.
            </p>
          </div>
          <div className="p-6 rounded-2xl glass bg-white/5 dark:bg-white/5 border border-white/10">
            <h4 className="font-bold text-gray-900 dark:text-white">Can I copy the outputs exactly?</h4>
            <p className="mt-2 text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
              Absolutely! Every output card provides an instant one-click copy button, as well as saved catalog control. However, we highly encourage adapting 10-15% of the language to fit your personal voice.
            </p>
          </div>
        </div>
      </section>

      {/* Final Bottom Banner Hero */}
      <section className="text-center max-w-4xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl p-10 md:p-14 glass bg-white/5 dark:bg-white/5 text-white overflow-hidden border border-white/15 shadow-2xl">
          <div className="absolute top-0 right-0 w-[240px] h-[240px] bg-orange-600/10 blur-[80px] -z-10 rounded-full" />
          <h2 className="text-3xl font-extrabold sm:text-4xl text-gray-900 dark:text-white">
            Scale Your Creator Brand Today
          </h2>
          <p className="mt-4 text-gray-600 dark:text-zinc-350 text-sm sm:text-base max-w-lg mx-auto">
            Stop starting at a blank cursor. Get professional-grade ideas formatted with custom hooks, narrator audio drafts, and platforms indicators.
          </p>
          <div className="mt-8 flex justify-center">
            <button
              id="footer_cta"
              onClick={onStartGenerating}
              className="px-8 py-4 btn-spark text-white rounded-2xl font-bold transition-all shadow-md duration-200 cursor-pointer"
            >
              Go to Creator Lab Generator
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
