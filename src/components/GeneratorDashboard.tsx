import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Play, Copy, Check, Save, RotateCcw, ArrowRight, Layers, 
  HelpCircle, CheckCircle2, Film, MessageCircle, FileText, ChevronRight, 
  ChevronLeft, ClipboardCheck, Info, Flame, Lightbulb, PenTool, Download
} from 'lucide-react';

interface AnimatedCopyButtonProps {
  onClick: () => void;
  isCopied: boolean;
  text?: string;
  copiedText?: string;
  className?: string;
  iconSize?: number;
  btnId?: string;
  title?: string;
  showTooltip?: boolean;
}

function AnimatedCopyButton({
  onClick,
  isCopied,
  text,
  copiedText = "Copied!",
  className = "",
  iconSize = 14,
  btnId,
  title,
  showTooltip = true
}: AnimatedCopyButtonProps) {
  return (
    <div className="relative inline-block" id={btnId}>
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        title={title}
        className={`transition-colors duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${className}`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={isCopied ? "check" : "copy"}
            initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.6, opacity: 0, rotate: 20 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="flex items-center justify-center"
          >
            {isCopied ? (
              <Check className="text-emerald-500" style={{ width: iconSize, height: iconSize }} />
            ) : (
              <Copy style={{ width: iconSize, height: iconSize }} />
            )}
          </motion.div>
        </AnimatePresence>

        {text && (
          <span className="relative overflow-hidden block">
            <AnimatePresence mode="wait">
              <motion.span
                key={isCopied ? "copied-text" : "normal-text"}
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -15, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="block"
              >
                {isCopied ? copiedText : text}
              </motion.span>
            </AnimatePresence>
          </span>
        )}
      </motion.button>

      {/* Floating Tooltip */}
      {showTooltip && (
        <AnimatePresence>
          {isCopied && (
            <motion.div
              initial={{ opacity: 0, y: 5, scale: 0.85, x: "-50%" }}
              animate={{ opacity: 1, y: -24, scale: 1, x: "-50%" }}
              exit={{ opacity: 0, y: -34, scale: 0.85, x: "-50%" }}
              transition={{ type: "spring", stiffness: 500, damping: 20 }}
              className="absolute z-50 left-1/2 px-2 py-1 bg-emerald-600 text-[10px] font-extrabold text-white rounded-lg shadow-lg shadow-emerald-600/20 border border-emerald-500/25 pointer-events-none whitespace-nowrap"
            >
              Copied!
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

const getScriptStats = (text: string) => {
  if (!text) return { words: 0, speakTime: 0, readTime: 0, characters: 0 };
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  // speaking speed ~145 WPM (2.4 words/second) representing a natural conversational pacing
  const speakTime = Math.ceil((words / 145) * 60);
  const readTime = Math.ceil((words / 200) * 60);
  return { words, speakTime, readTime, characters: text.length };
};

import { GeneratorInput, GeneratedResult, RepurposeResult, Platform, OutputStyle, SavedItem, UserState } from '../types';

interface GeneratorDashboardProps {
  userState: UserState;
  setUserState: React.Dispatch<React.SetStateAction<UserState>>;
  onSaveSuccess: () => void;
}

export default function GeneratorDashboard({ userState, setUserState, onSaveSuccess }: GeneratorDashboardProps) {
  // --- Standard Generator State ---
  const [inputs, setInputs] = useState<GeneratorInput>({
    niche: '',
    targetAudience: '',
    language: 'English',
    tone: 'Energetic & Humorous',
    platform: 'YouTube Shorts',
    goal: 'Increase followers & retention',
    style: 'Entertaining'
  });

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [saveNotes, setSaveNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState(false);
  const [copyStates, setCopyStates] = useState<Record<string, boolean>>({});

  // --- Repurposer Lab State ---
  const [repurposeTopic, setRepurposeTopic] = useState('');
  const [repurposePlatform, setRepurposePlatform] = useState<Platform>('Instagram Reels');
  const [repurposeLoading, setRepurposeLoading] = useState(false);
  const [repurposeResult, setRepurposeResult] = useState<RepurposeResult | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Active generator workspace tab ('generator' or 'repurpose')
  const [activeWorkspaceSubTab, setActiveWorkspaceSubTab] = useState<'generate' | 'repurpose'>('generate');

  // Multi-step loading messages
  const loadingSteps = [
    "Establishing high-speed pipeline...",
    "Scanning current platform retention metadata...",
    "Drafting 10 high-dopamine hook variants...",
    "Generating 3 natural, raw script narrations...",
    "Crating 5 high-CTR titles and engaging hashtags...",
    "Optimizing structured payload layout..."
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep(prev => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  // Handle Preset quick click
  const applyPreset = (preset: { niche: string; target: string; tone: string; platform: Platform; goal: string; style: OutputStyle }) => {
    setInputs({
      niche: preset.niche,
      targetAudience: preset.target,
      language: 'English',
      tone: preset.tone,
      platform: preset.platform,
      goal: preset.goal,
      style: preset.style
    });
  };

  const presets = [
    {
      label: "AI Side Hustles",
      niche: "AI automation & side hustles",
      target: "Gen-Z & 9-to-5 employees looking to escape the office",
      tone: "Alarming & Motivational",
      platform: "YouTube Shorts" as Platform,
      goal: "Grow subscriber count & comments",
      style: "Controversial" as OutputStyle
    },
    {
      label: "Mindful Morning Habits",
      niche: "Biohacking & morning productivity loops",
      target: "Busy software developers & managers",
      tone: "Calm, Educational & Grounded",
      platform: "Instagram Reels" as Platform,
      goal: "Drive traffic to free newsletter signup",
      style: "Educational" as OutputStyle
    },
    {
      label: "The Unpopular Financial Lie",
      niche: "Index fund secrets standard banks keep hidden",
      target: "Ambitious absolute beginners starting from $0",
      tone: "Bold & Direct",
      platform: "Facebook video" as Platform,
      goal: "Generate clicks to bio recommendations page",
      style: "Storytelling" as OutputStyle
    }
  ];

  // Copy helper
  const handleCopyToClipboard = (textToCopy: string, clipId: string) => {
    navigator.clipboard.writeText(textToCopy);
    setCopyStates(prev => ({ ...prev, [clipId]: true }));
    setTimeout(() => {
      setCopyStates(prev => ({ ...prev, [clipId]: false }));
    }, 2000);
  };

  // Run primary generator
  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputs.niche || !inputs.targetAudience) {
      alert("Please specify a niche and target audience to fuel the creative engine!");
      return;
    }

    // Free tier usage limits validation (Pro tier has unlimited)
    if (userState.plan === 'Free' && userState.generationsCount >= userState.maxFreeGenerations) {
      alert("Daily generator limit reached! Upgrade to the Pro Plan in our Pricing Tab for unlimited generations, premium models, and automatic saved record management!");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputs)
      });
      const resData = await response.json();
      
      if (resData.error) {
        throw new Error(resData.error);
      }

      setResult(resData.data);
      
      // Update generation counts
      setUserState(prev => ({
        ...prev,
        generationsCount: prev.generationsCount + 1
      }));
    } catch (err: any) {
      console.error(err);
      alert("Failed to compile AI insights: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Run repurposer engine
  const handleRepurpose = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repurposeTopic) {
      alert("Please supply a raw topic to repurpose!");
      return;
    }

    if (userState.plan === 'Free' && userState.generationsCount >= userState.maxFreeGenerations) {
      alert("Daily creator limit reached! Switch to Pro in the Pricing Tab to unlock repurposing and unlimited generation workflows.");
      return;
    }

    setRepurposeLoading(true);
    setRepurposeResult(null);

    try {
      const response = await fetch("/api/repurpose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: repurposeTopic,
          platform: repurposePlatform
        })
      });
      const resData = await response.json();

      if (resData.error) {
        throw new Error(resData.error);
      }

      setRepurposeResult(resData.data);
      setCarouselIndex(0);

      setUserState(prev => ({
        ...prev,
        generationsCount: prev.generationsCount + 1
      }));
    } catch (err: any) {
      console.error(err);
      alert("Failed to repurpose topic: " + err.message);
    } finally {
      setRepurposeLoading(false);
    }
  };

  // Save current active result to library backend database
  const handleSaveToDatabase = async () => {
    if (!result && !repurposeResult) return;

    setIsSaving(true);
    try {
      const payload = activeWorkspaceSubTab === 'generate' ? {
        type: 'generation',
        input: inputs,
        content: result,
        notes: saveNotes
      } : {
        type: 'repurpose',
        input: { topic: repurposeTopic, platform: repurposePlatform },
        content: repurposeResult,
        notes: saveNotes
      };

      const res = await fetch("/api/saved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        setSaveSuccessMessage(true);
        setSaveNotes('');
        onSaveSuccess();
        setTimeout(() => setSaveSuccessMessage(false), 3000);
      } else {
        throw new Error("Unable to request resource write.");
      }
    } catch (err: any) {
      alert("Backend save failed: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  // Copy whole script formatted in elegant markdown
  const copyFullMarkdownReport = () => {
    if (!result) return;
    
    const formatted = `
# SHORT-FORM VIRAL REPORT (ShortSpark AI)
**Niche/Topic:** ${inputs.niche}
**Target Audience:** ${inputs.targetAudience}
**Tone:** ${inputs.tone}
**Platform Preset:** ${inputs.platform}
**Goal:** ${inputs.goal}
**Style Option:** ${inputs.style}

---

## 10 HIGH-DOPAMINE HOOKS
${result.hooks.map((h, i) => `${i + 1}. "${h}"`).join('\n')}

---

## PACED SCRIPTS
${result.scripts.map(s => `
### SCRIPT #${s.id}: ${s.title}
* **Visual Direction:** ${s.visuals}
* **Narrator dialogue:** "${s.audio}"
`).join('\n')}

---

## HIGH-CTR TITLES
${result.titles.map((t, i) => `- "${t}"`).join('\n')}

---

## OPTIMIZED SOCIAL CAPTION
"${result.caption}"

---

## VIRAL HASHTAG INDEX
${result.hashtags.map(h => `#${h}`).join(' ')}

---

## CALL-TO-ACTIONS
${result.ctas.map((c, i) => `Option ${i + 1}: "${c}"`).join('\n')}
    `.trim();

    handleCopyToClipboard(formatted, 'full-report');
  };

  // --- Export Results to CSV File ---
  const handleExportResultCSV = () => {
    if (!result) return;
    
    // Rows list
    const csvRows = [
      ["Section", "ID / Item #", "Main Content / Dialogue", "Meta Details / Cues / Statistics"].join(",")
    ];

    const escapeCSV = (val: string): string => {
      const clean = val || "";
      return `"${clean.replace(/"/g, '""')}"`;
    };

    // Add Metadata details
    csvRows.push([
      escapeCSV("Metadata"),
      escapeCSV("Niche"),
      escapeCSV(inputs.niche),
      escapeCSV(`Target: ${inputs.targetAudience} | Platform: ${inputs.platform} | Tone: ${inputs.tone} | Goal: ${inputs.goal} | Style: ${inputs.style}`)
    ].join(","));

    // Add Hooks
    result.hooks.forEach((hook, idx) => {
      csvRows.push([
        escapeCSV("Hook"),
        escapeCSV(`Hook #${idx + 1}`),
        escapeCSV(hook),
        escapeCSV("")
      ].join(","));
    });

    // Add Scripts
    result.scripts.forEach((script, idx) => {
      const stats = getScriptStats(script.audio);
      csvRows.push([
        escapeCSV("Script"),
        escapeCSV(`Version ${script.id}`),
        escapeCSV(script.audio),
        escapeCSV(`Title: ${script.title} | Visuals: ${script.visuals} | (Stats: ${stats.words} words, ~${stats.speakTime}s speak time)`)
      ].join(","));
    });

    // Add Titles
    result.titles.forEach((title, idx) => {
      csvRows.push([
        escapeCSV("Suggested Title"),
        escapeCSV(`Title #${idx + 1}`),
        escapeCSV(title),
        escapeCSV("")
      ].join(","));
    });

    // Add Caption
    csvRows.push([
      escapeCSV("Social Caption"),
      escapeCSV("Primary Caption"),
      escapeCSV(result.caption),
      escapeCSV("")
    ].join(","));

    // Add Hashtags
    csvRows.push([
      escapeCSV("Viral Hashtags"),
      escapeCSV("All Tags"),
      escapeCSV(result.hashtags.map(h => `#${h}`).join(" ")),
      escapeCSV("")
    ].join(","));

    // Add CTAs
    result.ctas.forEach((cta, idx) => {
      csvRows.push([
        escapeCSV("Call-to-Action"),
        escapeCSV(`CTA Option ${idx + 1}`),
        escapeCSV(cta),
        escapeCSV("")
      ].join(","));
    });

    const csvContent = "\ufeff" + csvRows.join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ShortSpark_Creator_Kit_${inputs.niche.replace(/\s+/g, '_') || 'script'}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // --- Export Results to Styled Self-Contained HTML ---
  const handleExportResultHTML = () => {
    if (!result) return;

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ShortSpark AI Creator Kit - ${result.scripts[0]?.title || 'Viral Script'}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
  <style>
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    .mono {
      font-family: 'JetBrains Mono', monospace;
    }
  </style>
</head>
<body class="bg-gray-900 text-gray-100 min-h-screen p-4 md:p-8 selection:bg-orange-500 selection:text-white">
  <div class="max-w-4xl mx-auto space-y-8">
    
    <!-- Top Brand Header Block -->
    <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-650 to-amber-500 p-8 md:p-10 shadow-2xl border border-orange-500/20">
      <div class="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-white/10 blur-2xl"></div>
      <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span class="text-xs font-black text-orange-100 uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/10">ShortSpark AI Engine</span>
          <h1 class="text-3xl md:text-4xl font-extrabold mt-3 tracking-tight text-white">Your Viral Creator Kit</h1>
          <p class="text-orange-100 text-sm mt-2 max-w-xl font-medium">This professional performance file was compiled using advanced retentive storytelling mechanics, pacing logs, and high-Dopamine psychological triggers.</p>
        </div>
        <div class="flex-shrink-0 text-left md:text-right">
          <span class="text-xs font-semibold text-orange-200 block">Generated On</span>
          <span class="text-sm font-bold text-white mono">${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>
    </div>

    <!-- Metadata Details Bento Container -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-gray-800/45 p-6 rounded-2xl border border-gray-800 shadow-xl">
      <div>
        <span class="text-[10px] font-extrabold text-orange-400 uppercase tracking-wider block">Niche Industry</span>
        <span class="text-sm font-bold text-white mt-0.5 block">${inputs.niche}</span>
      </div>
      <div>
        <span class="text-[10px] font-extrabold text-orange-400 uppercase tracking-wider block">Target Platform</span>
        <span class="text-sm font-bold text-white mt-0.5 block">${inputs.platform}</span>
      </div>
      <div>
        <span class="text-[10px] font-extrabold text-orange-400 uppercase tracking-wider block">Brand Tone & Persona</span>
        <span class="text-sm font-bold text-white mt-0.5 block">${inputs.tone}</span>
      </div>
      <div>
        <span class="text-[10px] font-extrabold text-orange-400 uppercase tracking-wider block">Campaign Goal</span>
        <span class="text-sm font-bold text-white mt-0.5 block">${inputs.goal}</span>
      </div>
    </div>

    <!-- 10 High-Dopamine Hooks Drawer -->
    <div class="bg-gray-800/60 p-6 md:p-8 rounded-3xl border border-gray-800 shadow-xl">
      <div class="flex items-center justify-between border-b border-gray-700/50 pb-4 mb-6">
        <h2 class="text-lg font-extrabold tracking-tight text-white flex items-center gap-2">
          🔥 10 Scroll-Stopping Dopamine Hooks
        </h2>
        <span class="text-xs text-gray-400 font-bold">First 3 Seconds Max Retention</span>
      </div>
      <div class="space-y-3">
        ${result.hooks.map((h, idx) => `
          <div class="p-4 bg-gray-900/60 rounded-xl border border-gray-800 hover:border-orange-500/20 transition-all flex items-start gap-4">
            <span class="font-mono text-xs text-orange-500 font-bold bg-orange-500/10 px-2 py-0.5 rounded">${idx + 1}</span>
            <p class="text-sm font-semibold text-gray-200 leading-relaxed">${h}</p>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- 3 Paced Scripts -->
    <div class="space-y-6">
      <div class="border-b border-gray-800 pb-3 flex items-center justify-between">
        <h2 class="text-xl font-black text-white flex items-center gap-2">
          🎬 Retentive Video Narration Scripts
        </h2>
        <span class="text-xs text-orange-400 font-extrabold px-2.5 py-1 bg-orange-500/10 rounded-lg">3 Variations Included</span>
      </div>

      ${result.scripts.map((script, idx) => {
        const stats = getScriptStats(script.audio);
        return `
          <div class="bg-gray-800/60 p-6 md:p-8 rounded-3xl border border-gray-800 shadow-xl space-y-6 relative group overflow-hidden">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-gray-700/30 pb-4">
              <span class="text-xs font-black bg-orange-500/10 text-orange-400 border border-orange-500/20 px-3 py-1 rounded">
                VERSION ${script.id}: ${script.title}
              </span>
              
              <!-- Analytics Stats -->
              <div class="flex items-center gap-4 text-xs font-semibold text-gray-400">
                <span class="mono">${stats.words} words</span>
                <span class="w-[3px] h-[3px] bg-gray-600 rounded-full"></span>
                <span class="text-orange-400 font-bold mono">~${stats.speakTime}s speech tempo</span>
              </div>
            </div>

            <!-- Visual Flow Cue -->
            <div class="bg-gray-900/50 p-4 rounded-xl border-l-4 border-orange-500/40 text-xs">
              <span class="text-[10px] font-black uppercase text-orange-400 tracking-widest block mb-1">Visual scene/overlay direction:</span>
              <p class="text-gray-300 italic">"${script.visuals}"</p>
            </div>

            <!-- Speech Audio Dialogue Text -->
            <div class="bg-gray-900/95 p-5 rounded-2xl border border-gray-800 space-y-2">
              <span class="text-[10px] font-black uppercase text-gray-500 tracking-widest block">Narration voice/audio dialogue:</span>
              <p class="text-gray-100 font-medium text-base leading-relaxed whitespace-pre-line">"${script.audio}"</p>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <!-- Titles & Metadata Cluster -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      <!-- List of Suggested Titles -->
      <div class="bg-gray-800/60 p-6 rounded-3xl border border-gray-800 shadow-xl space-y-4">
        <h3 class="text-base font-extrabold text-white border-b border-gray-700/50 pb-2 flex items-center gap-2">
          ✨ High-CTR Suggested Titles
        </h3>
        <div class="space-y-3.5">
          ${result.titles.map((t, idx) => `
            <div class="text-sm font-semibold p-3 bg-gray-900/40 rounded-xl border border-gray-800 hover:border-orange-500/15">
              <span class="text-orange-500 font-mono text-xs mr-1.5">[Title #${idx + 1}]</span> "${t}"
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Outro & CTA lists -->
      <div class="bg-gray-850/60 p-6 rounded-3xl border border-gray-800 shadow-xl space-y-4">
        <h3 class="text-base font-extrabold text-white border-b border-gray-700/50 pb-2 flex items-center gap-2">
          🎯 Retentive CTA Options
        </h3>
        <div class="space-y-3.5">
          ${result.ctas.map((c, idx) => `
            <div class="text-sm font-semibold p-3 bg-gray-900/40 rounded-xl border border-gray-800 hover:border-orange-500/15">
              <span class="text-emerald-500 font-mono text-xs mr-1.5">[Option #${idx + 1}]</span> "${c}"
            </div>
          `).join('')}
        </div>
      </div>

    </div>

    <!-- Caption & Hashtags -->
    <div class="bg-gray-800/60 p-6 md:p-8 rounded-3xl border border-gray-800 shadow-xl space-y-5">
      <h3 class="text-base font-extrabold text-white border-b border-gray-700/50 pb-2.5">
        📝 Ready-to-Post Social Caption & Hashtag Catalog
      </h3>
      
      <div class="bg-gray-900/80 p-5 rounded-xl border border-gray-800 text-sm leading-relaxed text-gray-200">
        "${result.caption}"
      </div>

      <div class="flex flex-wrap gap-2 pt-2">
        ${result.hashtags.map(h => `
          <span class="text-xs font-extrabold px-3 py-1.5 bg-gray-900/90 text-orange-400 rounded-lg border border-gray-800 hover:border-orange-500/20">
            #${h}
          </span>
        `).join('')}
      </div>
    </div>

    <!-- Footer block -->
    <div class="text-center text-xs text-gray-500 pt-8 border-t border-gray-800">
      This creator file was compiled via <span class="text-orange-500 font-bold">ShortSpark AI™</span>. Keep building, keep scaling.
    </div>

  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ShortSpark_Creator_Kit_${inputs.niche.replace(/\s+/g, '_') || 'script'}.html`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // --- Export Repurposed Content to CSV ---
  const handleExportRepurposeCSV = () => {
    if (!repurposeResult) return;

    const csvRows = [
      ["Section", "Slide / Detail", "Dialogue / Text Block Content", "Meta Information / Visual Cues"].join(",")
    ];

    const escapeCSV = (val: string): string => {
      const clean = val || "";
      return `"${clean.replace(/"/g, '""')}"`;
    };

    // Meta Row
    csvRows.push([
      escapeCSV("Repurposed Core Topic"),
      escapeCSV("Primary Subject"),
      escapeCSV(repurposeResult.topic),
      escapeCSV(`Target Repurpose Platform: ${repurposePlatform}`)
    ].join(","));

    // Carousel Slide Rows
    repurposeResult.carouselPost.forEach((slide) => {
      csvRows.push([
        escapeCSV("Instagram/LinkedIn Carousel Slide"),
        escapeCSV(`Slide ${slide.slide}`),
        escapeCSV(slide.content),
        escapeCSV(`Title Header: ${slide.title}`)
      ].join(","));
    });

    // Short Video Script Row
    const scriptStats = getScriptStats(repurposeResult.shortScript.audio);
    csvRows.push([
      escapeCSV("Short Video Script"),
      escapeCSV("Script Version"),
      escapeCSV(repurposeResult.shortScript.audio),
      escapeCSV(`Title: ${repurposeResult.shortScript.title} | Visuals: ${repurposeResult.shortScript.visuals} | (Stats: ${scriptStats.words} words, ~${scriptStats.speakTime}s speech)`)
    ].join(","));

    // Feed Caption Row
    csvRows.push([
      escapeCSV("Viral Post Caption"),
      escapeCSV("Social Feed Caption"),
      escapeCSV(repurposeResult.caption),
      escapeCSV("")
    ].join(","));

    // Hashtags Row
    csvRows.push([
      escapeCSV("Recommended Hashtags"),
      escapeCSV("All Tags"),
      escapeCSV(repurposeResult.hashtags.map(h => `#${h}`).join(" ")),
      escapeCSV("")
    ].join(","));

    const csvContent = "\ufeff" + csvRows.join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Repurposed_Kit_${repurposeResult.topic.replace(/\s+/g, '_') || 'repurpose'}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // --- Export Repurposed Content to Structured HTML ---
  const handleExportRepurposeHTML = () => {
    if (!repurposeResult) return;

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Omni-Repurposed Creator Set - ${repurposeResult.topic}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
  <style>
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    .mono {
      font-family: 'JetBrains Mono', monospace;
    }
  </style>
</head>
<body class="bg-gray-900 text-gray-100 min-h-screen p-4 md:p-8 selection:bg-purple-500 selection:text-white">
  <div class="max-w-4xl mx-auto space-y-8">
    
    <!-- Top Brand Header Block -->
    <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-800 to-indigo-600 p-8 md:p-10 shadow-2xl border border-purple-500/20">
      <div class="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-white/10 blur-2xl"></div>
      <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span class="text-xs font-black text-purple-100 uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/10">Omni-Repurpose Lab</span>
          <h1 class="text-3xl md:text-4xl font-extrabold mt-3 tracking-tight text-white">Your Multi-Channel Pack</h1>
          <p class="text-purple-100 text-sm mt-2 max-w-xl font-medium">This professional performance file decomposes your original subject topic into swipeable graphics, pacing scripts, and campaign elements.</p>
        </div>
        <div class="flex-shrink-0 text-left md:text-right">
          <span class="text-xs font-semibold text-purple-200 block">Synthesized On</span>
          <span class="text-sm font-bold text-white mono">${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>
    </div>

    <!-- Active Topic Container -->
    <div class="bg-gray-800/40 p-5 rounded-2xl border border-gray-800 shadow-md">
      <span class="text-[10px] font-extrabold text-purple-400 uppercase tracking-wider block">Raw Master Subject</span>
      <p class="text-base font-bold text-white mt-1">"${repurposeResult.topic}"</p>
    </div>

    <!-- Carousel Swipeable Deck Presentation Mock -->
    <div class="bg-gray-800/60 p-6 md:p-8 rounded-3xl border border-gray-800 shadow-xl space-y-6">
      <div class="border-b border-gray-700/50 pb-4 mb-2 flex items-center justify-between">
        <h2 class="text-lg font-extrabold tracking-tight text-white flex items-center gap-2">
          🎨 Graphic Carousel Swipe Deck
        </h2>
        <span class="text-xs text-purple-400 font-extrabold px-2.5 py-1 bg-purple-500/15 rounded-lg border border-purple-500/25">${repurposeResult.carouselPost.length} Slide Deck</span>
      </div>

      <!-- Slide Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        ${repurposeResult.carouselPost.map(slide => `
          <div class="bg-gradient-to-br from-indigo-950/40 to-indigo-900/20 p-5 rounded-2xl border border-indigo-500/20 shadow-lg flex flex-col justify-between min-h-[160px] relative">
            <span class="absolute top-4 right-4 text-xs font-black mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">Slide ${slide.slide}</span>
            <div class="mt-4">
              <h4 class="text-xs font-extrabold uppercase tracking-widest text-indigo-300">${slide.title}</h4>
              <p class="text-sm font-semibold text-gray-200 mt-2.5 leading-relaxed">"${slide.content}"</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Short video scripts -->
    <div class="bg-gray-800/60 p-6 md:p-8 rounded-3xl border border-gray-800 shadow-xl space-y-5">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-gray-700/30 pb-4">
        <h2 class="text-lg font-extrabold tracking-tight text-white flex items-center gap-2">
          🎬 Repurposed Short Video Script
        </h2>
        
        <!-- Speech Analytics -->
        ${(() => {
          const stats = getScriptStats(repurposeResult.shortScript.audio);
          return `
            <div class="flex items-center gap-4 text-xs font-semibold text-gray-400">
              <span class="mono">${stats.words} words</span>
              <span class="w-[3px] h-[3px] bg-gray-600 rounded-full"></span>
              <span class="text-purple-400 font-bold mono font-sans">~${stats.speakTime}s speech tempo</span>
            </div>
          `;
        })()}
      </div>

      <div class="text-xs font-semibold px-2.5 py-1 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20 inline-block">
        Script Title: ${repurposeResult.shortScript.title}
      </div>

      <div class="bg-gray-900/50 p-4 rounded-xl border-l-4 border-purple-500/40 text-xs">
        <span class="text-[10px] font-black uppercase text-purple-400 tracking-widest block mb-1">Visual scene/camera direction:</span>
        <p class="text-gray-300 italic">"${repurposeResult.shortScript.visuals}"</p>
      </div>

      <div class="bg-gray-900/90 p-5 rounded-2xl border border-gray-800 space-y-2">
        <span class="text-[10px] font-black uppercase text-gray-500 tracking-widest block">Narrator dialogue:</span>
        <p class="text-gray-100 font-medium text-base leading-relaxed whitespace-pre-line">"${repurposeResult.shortScript.audio}"</p>
      </div>
    </div>

    <!-- Captions & Hashtags -->
    <div class="bg-gray-800/60 p-6 md:p-8 rounded-3xl border border-gray-800 shadow-xl space-y-5">
      <h3 class="text-base font-extrabold text-white border-b border-gray-700/50 pb-2.5">
        📝 Optimized Social Feed Caption
      </h3>
      
      <div class="bg-gray-900/80 p-5 rounded-xl border border-gray-800 text-sm leading-relaxed text-gray-200">
        "${repurposeResult.caption}"
      </div>

      <div class="flex flex-wrap gap-2 pt-2">
        ${repurposeResult.hashtags.map(h => `
          <span class="text-xs font-extrabold px-3 py-1.5 bg-gray-900/90 text-purple-400 rounded-lg border border-gray-800 hover:border-purple-500/20">
            #${h}
          </span>
        `).join('')}
      </div>
    </div>

    <!-- Footer block -->
    <div class="text-center text-xs text-gray-500 pt-8 border-t border-gray-800">
      This creator file was compiled via <span class="text-purple-500 font-bold">ShortSpark AI™</span>. Keep building, keep scaling.
    </div>

  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Repurposed_Kit_${repurposeResult.topic.replace(/\s+/g, '_') || 'repurpose'}.html`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-10" id="generator_workspace">
      
      {/* Sub Tabs Toggle */}
      <div className="flex border-b border-gray-150 dark:border-zinc-800">
        <button
          onClick={() => setActiveWorkspaceSubTab('generate')}
          className={`px-5 py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeWorkspaceSubTab === 'generate'
              ? 'border-orange-500 text-orange-600 dark:text-orange-400'
              : 'border-transparent text-gray-500 hover:text-gray-800 dark:hover:text-zinc-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-orange-500" />
          <span>Short-Form Generator</span>
        </button>
        <button
          onClick={() => setActiveWorkspaceSubTab('repurpose')}
          className={`px-5 py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeWorkspaceSubTab === 'repurpose'
              ? 'border-orange-500 text-orange-600 dark:text-orange-400'
              : 'border-transparent text-gray-500 hover:text-gray-800 dark:hover:text-zinc-200'
          }`}
        >
          <PenTool className="w-4 h-4 text-purple-500" />
          <span>Omni-Repurpose Lab</span>
        </button>
      </div>

      {activeWorkspaceSubTab === 'generate' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Inputs Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass bg-white/5 dark:bg-zinc-950/15 rounded-3xl p-6 border border-white/10 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 rounded-lg bg-orange-100 dark:bg-orange-950/20 text-orange-600">
                  <Layers className="w-4 h-4" />
                </div>
                <h3 className="font-extrabold text-base text-gray-900 dark:text-white">Formulate Viral Content</h3>
              </div>
              
              <form onSubmit={handleGenerate} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wide mb-1.5">
                    What is your Niche / Topic?
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Daily productivity tips, AI side hustles"
                    value={inputs.niche}
                    onChange={e => setInputs(prev => ({ ...prev, niche: e.target.value }))}
                    className="w-full px-4 py-2 text-sm bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wide mb-1.5">
                    Target Audience
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gen-Z college dropouts, busy single moms"
                    value={inputs.targetAudience}
                    onChange={e => setInputs(prev => ({ ...prev, targetAudience: e.target.value }))}
                    className="w-full px-4 py-2 text-sm bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wide mb-1.5">
                      Platform Target
                    </label>
                    <select
                      value={inputs.platform}
                      onChange={e => setInputs(prev => ({ ...prev, platform: e.target.value as Platform }))}
                      className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                    >
                      <option value="YouTube Shorts">YouTube Shorts</option>
                      <option value="Instagram Reels">Instagram Reels</option>
                      <option value="Facebook video">Facebook Reels</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wide mb-1.5">
                      Aesthetic Style
                    </label>
                    <select
                      value={inputs.style}
                      onChange={e => setInputs(prev => ({ ...prev, style: e.target.value as OutputStyle }))}
                      className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                    >
                      <option value="Educational">Educational</option>
                      <option value="Emotional">Emotional</option>
                      <option value="Entertaining">Entertaining</option>
                      <option value="Controversial">Controversial</option>
                      <option value="Storytelling">Storytelling</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wide mb-1.5">
                      Language
                    </label>
                    <input
                      type="text"
                      placeholder="English"
                      value={inputs.language}
                      onChange={e => setInputs(prev => ({ ...prev, language: e.target.value }))}
                      className="w-full px-3 py-1.5 text-sm bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wide mb-1.5">
                      Brand Tone
                    </label>
                    <input
                      type="text"
                      placeholder="Bold & Energetic"
                      value={inputs.tone}
                      onChange={e => setInputs(prev => ({ ...prev, tone: e.target.value }))}
                      className="w-full px-3 py-1.5 text-sm bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wide mb-1.5">
                    Conversion Goal
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. grow clicks to bio link, grow channel subscription"
                    value={inputs.goal}
                    onChange={e => setInputs(prev => ({ ...prev, goal: e.target.value }))}
                    className="w-full px-4 py-2 text-sm bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 disabled:from-gray-400 disabled:to-gray-400 text-white font-extrabold rounded-2xl tracking-wide shadow-md shadow-orange-500/10 hover:shadow-orange-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Drafting Ideas...</span>
                    </span>
                  ) : (
                    <>
                      <span>Ignite Creative Spark</span>
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Quick Presets card */}
            <div className="glass bg-white/5 dark:bg-zinc-950/10 rounded-3xl p-5 border border-white/15 shadow-lg">
              <span className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wide">Instant Creator Presets</span>
              <div className="mt-3.5 space-y-2.5">
                {presets.map((preset, index) => (
                  <button
                    key={index}
                    onClick={() => applyPreset(preset)}
                    className="w-full text-left p-3 rounded-xl bg-white/10 dark:bg-black/30 border border-white/10 hover:border-orange-500/40 hover:bg-orange-50/10 dark:hover:bg-orange-950/10 transition-all flex items-center justify-between group"
                  >
                    <div>
                      <div className="text-xs font-extrabold text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                        {preset.label}
                      </div>
                      <div className="text-[10px] text-gray-500 dark:text-zinc-500 max-w-[200px] truncate">
                        {preset.niche}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-orange-500 group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Workspace */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Loading Progression State */}
            {loading && (
              <div className="glass bg-white/5 dark:bg-zinc-950/20 rounded-3xl p-10 text-center border border-white/10 shadow-2xl">
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="w-16 h-16 rounded-full border-4 border-orange-100 dark:border-orange-950/40 border-t-orange-600 animate-spin" />
                  <Sparkles className="w-6 h-6 text-orange-500 absolute animate-pulse" />
                </div>
                
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">ShortSpark Engine Active</h4>
                <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">Please wait while Gemini generates retention-mode metrics.</p>

                {/* Progress bar visual sequence */}
                <div className="mt-8 max-w-md mx-auto space-y-3.5 text-left border-t border-gray-100 dark:border-zinc-805 pt-6">
                  {loadingSteps.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs leading-relaxed">
                      {loadingStep > idx ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-50 dark:fill-zinc-900 flex-shrink-0" />
                      ) : loadingStep === idx ? (
                        <span className="w-4 h-4 border-2 border-orange-500 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 flex-shrink-0" />
                      )}
                      <span className={`font-medium ${
                        loadingStep === idx 
                          ? 'text-orange-600 dark:text-orange-400 font-bold' 
                          : loadingStep > idx 
                            ? 'text-gray-700 dark:text-zinc-300' 
                            : 'text-gray-400'
                      }`}>
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Empty view state */}
            {!loading && !result && (
              <div className="glass bg-white/5 dark:bg-zinc-950/10 border-2 border-dashed border-white/20 rounded-3xl p-16 text-center shadow-lg">
                <div className="p-4 rounded-full bg-white/10 dark:bg-black/30 border border-white/10 inline-block shadow-sm">
                  <Flame className="w-8 h-8 text-orange-500 animate-bounce" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-gray-950 dark:text-white">Your Creator Lab is Primed</h3>
                <p className="text-sm text-gray-500 dark:text-zinc-400 max-w-sm mx-auto mt-2">
                  Pre-fill inputs or grab a preset on the left side, then click 'Ignite Creative Spark' to create virally engineered hooks, scripts, and hashtags.
                </p>
                <div className="mt-6 flex justify-center">
                  <button 
                    onClick={() => applyPreset(presets[0])}
                    className="px-4 py-2 bg-white dark:bg-zinc-900 text-xs font-bold border border-gray-200 dark:border-zinc-800 rounded-xl text-gray-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 transition-all flex items-center gap-1.5"
                  >
                    <span>Pre-fill "AI Side Hustles"</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Content Results Display Workspace */}
            {!loading && result && (
              <div className="space-y-6">
                
                {/* Flow Control Header Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 glass bg-white/5 dark:bg-zinc-950/15 p-4 rounded-2xl border border-white/10 shadow-md">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2 py-1 rounded bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 border border-orange-200/50 dark:border-orange-900/40">
                      Targeted: {inputs.platform}
                    </span>
                    <span className="text-xs font-bold px-2 py-1 rounded bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200/50 dark:border-purple-900/45">
                      Style: {inputs.style}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-2">
                    <AnimatedCopyButton
                      onClick={copyFullMarkdownReport}
                      isCopied={!!copyStates['full-report']}
                      text="Copy All Report"
                      copiedText="Copied Report"
                      className="px-3.5 py-2 text-xs font-bold bg-white dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 border border-gray-200 dark:border-zinc-800 rounded-xl hover:bg-gray-100"
                      iconSize={14}
                      showTooltip={false}
                    />

                    <button
                      onClick={handleExportResultCSV}
                      title="Export all generated contents to CSV file"
                      className="px-3.5 py-2 text-xs font-bold bg-white dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 border border-gray-200 dark:border-zinc-800 rounded-xl hover:bg-gray-100 hover:text-orange-600 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-orange-500" />
                      <span>Export CSV</span>
                    </button>

                    <button
                      onClick={handleExportResultHTML}
                      title="Download beautiful self-contained HTML page"
                      className="px-3.5 py-2 text-xs font-bold bg-white dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 border border-gray-200 dark:border-zinc-800 rounded-xl hover:bg-gray-100 hover:text-orange-600 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-orange-500" />
                      <span>Export HTML</span>
                    </button>
                    
                    <button
                      onClick={handleGenerate}
                      title="Re-run generation"
                      className="p-2 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-gray-600 hover:text-orange-500 rounded-xl hover:bg-gray-100 transition-all text-xs flex items-center justify-center cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Card 1: 10 HIGH-DOPAMINE HOOKS */}
                <div className="glass bg-white/5 dark:bg-zinc-950/20 rounded-3xl p-6 border border-white/10 shadow-xl">
                  <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800/60 pb-3.5 mb-4">
                    <div className="flex items-center gap-2">
                       <div className="p-1.5 rounded-lg bg-orange-100 dark:bg-orange-950/20 text-orange-600">
                        <Flame className="w-4 h-4" />
                      </div>
                      <h4 className="font-extrabold text-sm text-gray-900 dark:text-white uppercase tracking-wide">
                        10 High-Dopamine Scroll Stoppers
                      </h4>
                    </div>
                    <AnimatedCopyButton
                      onClick={() => handleCopyToClipboard(result.hooks.join('\n'), 'hooks-all')}
                      isCopied={!!copyStates['hooks-all']}
                      text="Copy Vault"
                      copiedText="Copied"
                      className="text-xs font-bold text-gray-500 hover:text-orange-500 transition-colors"
                      iconSize={14}
                      showTooltip={false}
                    />
                  </div>

                  <div className="space-y-2.5">
                    {result.hooks.map((hook, i) => (
                      <div 
                        key={i}
                        className="p-3.5 rounded-xl bg-white/5 dark:bg-black/30 border border-white/5 hover:border-orange-500/20 transition-colors flex items-start gap-3 group"
                      >
                        <span className="font-mono text-xs text-orange-500 dark:text-orange-400 font-extrabold bg-orange-100/40 dark:bg-orange-950/50 w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <div className="flex-1 text-sm font-semibold text-gray-900 dark:text-zinc-200">
                          {hook}
                        </div>
                        <AnimatedCopyButton
                          onClick={() => handleCopyToClipboard(hook, `hook-${i}`)}
                          isCopied={!!copyStates[`hook-${i}`]}
                          className="opacity-0 group-hover:opacity-100 p-1.5 rounded bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-gray-500 hover:text-orange-500 transition-all cursor-pointer"
                          title="Copy hook line"
                          iconSize={14}
                          showTooltip={true}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card 2: 3 NARRATOR SCRIPTS */}
                <div className="glass bg-white/5 dark:bg-zinc-950/20 rounded-3xl p-6 border border-white/10 shadow-xl space-y-6">
                  <div className="flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800/60 pb-3.5">
                    <div className="p-1.5 rounded-lg bg-orange-100 dark:bg-orange-950/20 text-orange-600">
                      <Film className="w-4 h-4" />
                    </div>
                    <h4 className="font-extrabold text-sm text-gray-900 dark:text-white uppercase tracking-wide">
                      3 Paced Scripts (20-40 Seconds Retention Blueprint)
                    </h4>
                  </div>

                  <div className="space-y-6">
                    {result.scripts.map((script, idx) => {
                      const stats = getScriptStats(script.audio);
                      return (
                        <div 
                          key={idx}
                          className="p-5 rounded-2xl bg-white/5 dark:bg-black/20 border border-white/10 relative overflow-hidden group"
                        >
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-xs font-extrabold px-2.5 py-1 rounded-md bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-400 border border-orange-200/40 dark:border-orange-900/30">
                              Version {script.id}: {script.title}
                            </span>
                            <AnimatedCopyButton
                              onClick={() => handleCopyToClipboard(`Script Title: ${script.title}\nVisual Cue: ${script.visuals}\nDialogue Audio: ${script.audio}`, `script-v-${idx}`)}
                              isCopied={!!copyStates[`script-v-${idx}`]}
                              className="p-1.5 rounded bg-white dark:bg-zinc-900 text-gray-500 border border-gray-150 dark:border-zinc-800 hover:text-orange-500 transition-all cursor-pointer"
                              title="Copy script code"
                              iconSize={14}
                              showTooltip={true}
                            />
                          </div>

                          {/* Script Analytics Card */}
                          <div className="mb-4 p-3 rounded-xl bg-orange-55/20 dark:bg-orange-950/10 border border-orange-500/10 flex items-center justify-around text-center gap-4">
                            <div className="flex-1">
                              <span className="text-[9px] font-extrabold text-orange-600/80 dark:text-orange-400 uppercase tracking-widest block mb-0.5">Word Count</span>
                              <span className="text-xs font-black text-gray-800 dark:text-zinc-100 font-mono">{stats.words} words</span>
                            </div>
                            <div className="h-6 w-[1px] bg-orange-500/15" />
                            <div className="flex-1">
                              <span className="text-[9px] font-extrabold text-orange-600/80 dark:text-orange-400 uppercase tracking-widest block mb-0.5">Est. Speech Time</span>
                              <span className="text-xs font-black text-orange-600 dark:text-orange-400 font-mono">~{stats.speakTime}s</span>
                            </div>
                            <div className="h-6 w-[1px] bg-orange-500/15" />
                            <div className="flex-1">
                              <span className="text-[9px] font-extrabold text-orange-600/80 dark:text-orange-400 uppercase tracking-widest block mb-0.5 font-sans">Silent Read</span>
                              <span className="text-xs font-black text-gray-500 dark:text-zinc-400 font-mono">~{stats.readTime}s</span>
                            </div>
                          </div>

                          {/* Visual directions */}
                          <div className="mb-3.5 bg-white/70 dark:bg-zinc-900/50 p-3 rounded-xl border border-dashed border-gray-200 dark:border-zinc-800/80">
                          <span className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest block mb-1 flex items-center gap-1">
                            <Layers className="w-3 h-3 text-orange-500" />
                            <span>Visual Commands</span>
                          </span>
                          <p className="text-xs text-gray-600 dark:text-zinc-300 italic">{script.visuals}</p>
                        </div>

                        {/* Real dialogue speaking audio */}
                        <div className="bg-orange-50/30 dark:bg-orange-950/10 p-3.5 rounded-xl border border-orange-100/50 dark:border-orange-900/20">
                          <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest block mb-1.5 flex items-center gap-1">
                            <MessageCircle className="w-3 h-3" />
                            <span>Narrator Dialogue (Authentic Speech Copy)</span>
                          </span>
                          <p className="text-sm text-gray-900 dark:text-zinc-100 font-medium leading-relaxed font-sans">
                            "{script.audio}"
                          </p>
                        </div>
                      </div>
                    ); })}
                  </div>
                </div>

                {/* Card 3, 4, 5, 6 Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* High-CTR Titles */}
                  <div className="glass bg-white/5 dark:bg-zinc-950/20 rounded-3xl p-6 border border-white/10 shadow-xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-4 border-b border-gray-100 dark:border-zinc-800 pb-3">
                        <div className="p-1 px-1.5 rounded-md bg-purple-100 dark:bg-purple-950/20 text-purple-600">
                          <Lightbulb className="w-4 h-4" />
                        </div>
                        <h4 className="font-extrabold text-xs uppercase text-gray-900 dark:text-white tracking-widest">
                          5 High-CTR YouTube/Reel Titles
                        </h4>
                      </div>
                      
                      <div className="space-y-2">
                        {result.titles.map((title, tIdx) => (
                          <div 
                            key={tIdx}
                            className="p-2.5 bg-gray-50 dark:bg-zinc-950 rounded-xl text-xs font-semibold text-gray-800 dark:text-zinc-200 flex items-center justify-between gap-2 group border border-transparent hover:border-purple-500/20 animate-none"
                          >
                            <span className="flex-1 truncate">{title}</span>
                            <AnimatedCopyButton
                              onClick={() => handleCopyToClipboard(title, `title-${tIdx}`)}
                              isCopied={!!copyStates[`title-${tIdx}`]}
                              className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-purple-500 transition-opacity cursor-pointer p-0.5"
                              iconSize={14}
                              showTooltip={true}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Caption & Call-to-actions */}
                  <div className="glass bg-white/5 dark:bg-zinc-950/20 rounded-3xl p-6 border border-white/10 shadow-xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-4 border-b border-gray-100 dark:border-zinc-800 pb-3 justify-between">
                        <div className="flex items-center gap-2">
                          <div className="p-1 px-1.5 rounded-md bg-amber-100 dark:bg-amber-950/20 text-amber-600">
                            <FileText className="w-4 h-4" />
                          </div>
                          <h4 className="font-extrabold text-xs uppercase text-gray-900 dark:text-white tracking-widest">
                            Social Caption Copy-Paste
                          </h4>
                        </div>
                        <AnimatedCopyButton
                          onClick={() => handleCopyToClipboard(result.caption, 'main-lbl-caption')}
                          isCopied={!!copyStates['main-lbl-caption']}
                          text="Copy"
                          copiedText="Copied"
                          className="text-xs font-semibold text-gray-400 hover:text-amber-500"
                          iconSize={13}
                          showTooltip={false}
                        />
                      </div>

                      <div className="p-3 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-100 dark:border-zinc-805">
                        <p className="text-xs text-gray-700 dark:text-zinc-300 leading-relaxed font-sans italic">
                          {result.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Hashtags Card */}
                  <div className="glass bg-white/5 dark:bg-zinc-950/20 rounded-3xl p-6 border border-white/10 shadow-xl">
                    <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 pb-3 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-sm text-gray-400 dark:text-zinc-500">#</span>
                        <h4 className="font-extrabold text-xs uppercase text-gray-900 dark:text-white tracking-widest">
                          10 Viral Hashtags index
                        </h4>
                      </div>
                      <AnimatedCopyButton
                        onClick={() => handleCopyToClipboard(result.hashtags.map(h => `#${h}`).join(' '), 'hash-copy-all')}
                        isCopied={!!copyStates['hash-copy-all']}
                        text="Copy all"
                        copiedText="Copied"
                        className="text-xs font-bold text-gray-400 hover:text-orange-500 transition-colors"
                        iconSize={13}
                        showTooltip={false}
                      />
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {result.hashtags.map((tag, idx) => (
                        <span 
                          key={idx}
                          className="text-[10px] font-extrabold px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 border border-gray-150 dark:border-zinc-700/40"
                        >
                          #{tag.trim()}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Lines */}
                  <div className="glass bg-white/5 dark:bg-zinc-950/15 rounded-3xl p-6 border border-white/10 shadow-xl">
                    <div className="flex items-center gap-2 mb-4 border-b border-gray-100 dark:border-zinc-800 pb-3">
                      <div className="p-1 px-1.5 rounded-md bg-emerald-100 dark:bg-emerald-950/20 text-emerald-600">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <h4 className="font-extrabold text-xs uppercase text-gray-900 dark:text-white tracking-widest">
                        3 Conversational CTAs
                      </h4>
                    </div>

                    <div className="space-y-2">
                      {result.ctas.map((cta, idx) => (
                        <div 
                          key={idx}
                          className="p-2 bg-gray-100/40 dark:bg-zinc-950/20 text-xs text-gray-700 dark:text-zinc-300 rounded-lg flex items-center justify-between gap-1 group"
                        >
                          <span className="font-bold mr-1 text-emerald-500">Option {idx + 1}:</span>
                          <span className="flex-1 truncate">{cta}</span>
                          <AnimatedCopyButton
                            onClick={() => handleCopyToClipboard(cta, `cta-${idx}`)}
                            isCopied={!!copyStates[`cta-${idx}`]}
                            className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-emerald-500 transition-opacity p-0.5"
                            iconSize={13}
                            showTooltip={true}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Save Best Result Floating Bar */}
                <div className="bg-orange-50/20 dark:bg-orange-950/10 p-6 rounded-3xl border border-orange-100/50 dark:border-orange-900/30 flex flex-col md:flex-row items-center gap-4">
                  <div className="flex-1">
                    <h5 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                      <Save className="w-4 h-4 text-orange-500" />
                      <span>Save This Best Result to Library</span>
                    </h5>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">
                      Store this complete kit, platforms indices, and titles under your library for easy future retrieval and repurposing schedules.
                    </p>
                    <input
                      type="text"
                      placeholder="Add customizable notes (e.g., Use this for Monday morning finance run)"
                      value={saveNotes}
                      onChange={e => setSaveNotes(e.target.value)}
                      className="mt-3 w-full px-3 py-1.5 text-xs bg-white dark:bg-zinc-950 text-gray-950 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                    />
                  </div>
                  
                  <div className="w-full md:w-auto flex-shrink-0">
                    <button
                      id="save_generation_btn"
                      onClick={handleSaveToDatabase}
                      disabled={isSaving}
                      className="w-full md:w-auto px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-orange-500/10 flex items-center justify-center gap-2 group cursor-pointer"
                    >
                      {isSaving ? (
                        <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Save className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                      )}
                      <span>{isSaving ? 'Saving...' : 'Save to Library'}</span>
                    </button>
                  </div>
                </div>

                {saveSuccessMessage && (
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 text-xs font-bold border border-emerald-100 dark:border-emerald-900/30 text-center animate-pulse">
                    🚀 Result saved successfully! Check the "Saved Library" tab to view or export.
                  </div>
                )}

              </div>
            )}

          </div>

        </div>
      ) : (
        // --- Repurposer Lab Workspace Tab ---
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="repurposer_workspace">
          
          {/* Left Form */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass bg-white/5 dark:bg-zinc-950/15 rounded-3xl p-6 border border-white/10 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 rounded-lg bg-purple-100 dark:bg-purple-950/20 text-purple-600">
                  <PenTool className="w-4 h-4" />
                </div>
                <h3 className="font-extrabold text-base text-gray-900 dark:text-white">Omni-Repurpose Lab</h3>
              </div>

              <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed mb-4">
                Have a single great topic outline? This tool automatically converts it into a high-retention 30s vertical script, a professional 4-slide swipeable slider carousel, and organic social caption tags.
              </p>

              <form onSubmit={handleRepurpose} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wide mb-1.5">
                    What topic or short phrase should we repurpose?
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="e.g. 3 stupid investments teenagers make because of TikTok hype, or 5 quick stretches to fix bad posture."
                    value={repurposeTopic}
                    onChange={e => setRepurposeTopic(e.target.value)}
                    className="w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wide mb-1.5">
                    Platform Mode
                  </label>
                  <select
                    value={repurposePlatform}
                    onChange={e => setRepurposePlatform(e.target.value as Platform)}
                    className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                  >
                    <option value="Instagram Reels">Instagram Reels / Carousel</option>
                    <option value="YouTube Shorts">YouTube Shorts</option>
                    <option value="Facebook video">Facebook Video Creator</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={repurposeLoading}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:from-zinc-400 text-white text-sm font-extrabold rounded-2xl shadow-md cursor-pointer transition-all flex items-center justify-center gap-2"
                >
                  {repurposeLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Converting topic...</span>
                    </span>
                  ) : (
                    <>
                      <span>Deconstruct & Re-Format</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
            
            {/* Quick ideas hint block */}
            <div className="bg-gray-50 dark:bg-zinc-900/50 p-5 rounded-3xl border border-gray-150 dark:border-zinc-800/60 text-xs">
              <span className="font-bold text-gray-900 dark:text-white block mb-2">💡 Quick Inspiration Topics</span>
              <ul className="space-y-2 text-gray-600 dark:text-zinc-400">
                <li className="cursor-pointer hover:text-purple-600 dark:hover:text-purple-400 transition-colors" onClick={() => setRepurposeTopic("How standard banks eat your funds via 0.01% interests and hidden maintenance bills")}>
                  &rarr; "Why hoarding standard paper cash is mathematically keeping you broke"
                </li>
                <li className="cursor-pointer hover:text-purple-600 dark:hover:text-purple-400 transition-colors" onClick={() => setRepurposeTopic("5 minutes morning deep breathing sequence for tech software engineers")}>
                  &rarr; "The 300-second developer habit that clears mind block"
                </li>
              </ul>
            </div>
          </div>

          {/* Right Repurposed Results Display */}
          <div className="lg:col-span-8 space-y-6">
            
            {repurposeLoading && (
              <div className="glass bg-white/5 dark:bg-zinc-950/20 rounded-3xl p-12 text-center border border-white/10 shadow-xl">
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="w-16 h-16 rounded-full border-4 border-purple-100 dark:border-purple-950/40 border-t-purple-600 animate-spin" />
                  <PenTool className="w-6 h-6 text-purple-500 absolute animate-bounce" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">Synthesizing Broad Format Package</h4>
                <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">Gemini is rewriting your topic into video dialogue, high-retention slides, and social captions.</p>
              </div>
            )}

            {!repurposeLoading && !repurposeResult && (
              <div className="glass bg-white/5 dark:bg-zinc-950/10 border-2 border-dashed border-white/20 rounded-3xl p-16 text-center shadow-lg">
                <div className="p-4 rounded-full bg-white/10 dark:bg-black/30 border border-white/10 inline-block shadow-sm">
                  <PenTool className="w-8 h-8 text-purple-500" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-gray-950 dark:text-white">Omni-Repurpose Terminal</h3>
                <p className="text-sm text-gray-500 dark:text-zinc-400 max-w-sm mx-auto mt-2">
                  Paste a raw draft topic or blog highlight in the form on the left. We'll decompose it into slider carousels, caption blocks, and video scripts.
                </p>
              </div>
            )}

            {!repurposeLoading && repurposeResult && (
              <div className="space-y-6">
                
                {/* Result Control Strip */}
                <div className="glass bg-white/5 dark:bg-purple-950/10 p-4 rounded-2xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-sm">
                  <span className="text-xs font-bold text-purple-700 dark:text-purple-300 truncate max-w-xs md:max-w-md">
                    Active Topic: "{repurposeResult.topic}"
                  </span>
                  
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={handleExportRepurposeCSV}
                      title="Export repurposed blocks to CSV file"
                      className="px-3 py-1.5 text-xs font-semibold bg-white dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 border border-gray-200 dark:border-zinc-800 rounded-lg hover:bg-gray-50 hover:text-purple-600 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-purple-500" />
                      <span>Export CSV</span>
                    </button>

                    <button
                      onClick={handleExportRepurposeHTML}
                      title="Download gorgeous repurposed offline HTML deck"
                      className="px-3 py-1.5 text-xs font-semibold bg-white dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 border border-gray-200 dark:border-zinc-800 rounded-lg hover:bg-gray-50 hover:text-purple-600 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-purple-500" />
                      <span>Export HTML</span>
                    </button>

                    <AnimatedCopyButton
                      onClick={() => handleCopyToClipboard(JSON.stringify(repurposeResult, null, 2), 'repurpose-raw-key')}
                      isCopied={!!copyStates['repurpose-raw-key']}
                      text="Export JSON"
                      copiedText="Copied JSON"
                      className="px-3 py-1.5 text-xs font-semibold bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-805 text-gray-700 dark:text-zinc-300 rounded-lg hover:bg-gray-50"
                      iconSize={13}
                      showTooltip={false}
                    />
                  </div>
                </div>

                {/* format 1: Carousel swipeable visual mock */}
                <div className="glass bg-white/5 dark:bg-zinc-950/20 border border-white/10 shadow-xl rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4 border-b border-gray-100 dark:border-zinc-820 pb-3">
                    <h4 className="font-extrabold text-sm text-gray-900 dark:text-white uppercase tracking-wide flex items-center gap-1.5">
                      <span>LinkedIn / Instagram Swipeable Carousel Post</span>
                    </h4>
                    
                    <AnimatedCopyButton
                      onClick={() => handleCopyToClipboard(repurposeResult.carouselPost.map(p => `Slide ${p.slide}: ${p.title}\n${p.content}`).join('\n\n'), 'all-slides')}
                      isCopied={!!copyStates['all-slides']}
                      text="Copy All Slides Text"
                      copiedText="Copied slides"
                      className="text-xs font-bold text-purple-600 dark:text-purple-400"
                      iconSize={13}
                      showTooltip={false}
                    />
                  </div>

                  {/* Carousel Live Interactive slider render */}
                  <div className="bg-gradient-to-tr from-zinc-900 via-zinc-950 to-purple-950 text-white rounded-2xl p-8 min-h-[220px] flex flex-col justify-between relative shadow-xl">
                    <div className="flex justify-between items-center pb-2 border-b border-white/10">
                      <span className="text-[10px] font-bold text-purple-400 tracking-widest uppercase">ShortSpark Swiper Post</span>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-zinc-800 text-purple-300 font-extrabold">
                        Slide {repurposeResult.carouselPost[carouselIndex]?.slide} of {repurposeResult.carouselPost.length}
                      </span>
                    </div>

                    <div className="my-6">
                      <h5 className="text-xl font-extrabold tracking-tight mb-2 text-white bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                        {repurposeResult.carouselPost[carouselIndex]?.title}
                      </h5>
                      <p className="text-sm text-zinc-300 leading-relaxed font-sans max-w-lg mt-2">
                        {repurposeResult.carouselPost[carouselIndex]?.content}
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-white/10">
                      <span className="text-[10px] text-zinc-500 font-semibold italic">Swipe or click arrows &rarr;</span>
                      
                      <div className="flex items-center gap-2">
                        <button
                          disabled={carouselIndex === 0}
                          onClick={() => setCarouselIndex(p => Math.max(0, p - 1))}
                          className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-white transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          disabled={carouselIndex === repurposeResult.carouselPost.length - 1}
                          onClick={() => setCarouselIndex(p => Math.min(repurposeResult.carouselPost.length - 1, p + 1))}
                          className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-white transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Quick slide raw content text block wrapper */}
                  <div className="mt-4 p-4 rounded-xl bg-gray-50 dark:bg-zinc-950 border border-gray-150 dark:border-zinc-800 text-xs flex items-center justify-between">
                    <div>
                      <span className="font-bold text-gray-900 dark:text-white">Active slide text copy:</span>
                      <p className="text-gray-500 dark:text-zinc-400 mt-1">"{repurposeResult.carouselPost[carouselIndex]?.content}"</p>
                    </div>
                    <AnimatedCopyButton
                      onClick={() => handleCopyToClipboard(repurposeResult.carouselPost[carouselIndex]?.content, `slide-active-${carouselIndex}`)}
                      isCopied={!!copyStates[`slide-active-${carouselIndex}`]}
                      text="Copy"
                      copiedText="Copied"
                      className="px-2.5 py-1.5 bg-white dark:bg-zinc-900 text-xs border border-gray-200 dark:border-zinc-800 rounded-lg text-gray-700 dark:text-zinc-300 font-sans font-semibold"
                      iconSize={13}
                      showTooltip={false}
                    />
                  </div>
                </div>

                {/* format 2: Short script blueprint */}
                <div className="glass bg-white/5 dark:bg-zinc-950/20 border border-white/10 shadow-xl rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4 border-b border-gray-100 dark:border-zinc-820 pb-3">
                    <h4 className="font-extrabold text-sm text-gray-900 dark:text-white uppercase tracking-wide flex items-center gap-1.5">
                      <Film className="w-4 h-4 text-purple-500" />
                      <span>Repurposed 30s Short Video Script</span>
                    </h4>
                    <AnimatedCopyButton
                      onClick={() => handleCopyToClipboard(`Script: ${repurposeResult.shortScript.title}\nVisual: ${repurposeResult.shortScript.visuals}\nDialogue: ${repurposeResult.shortScript.audio}`, 'repurp-sc')}
                      isCopied={!!copyStates['repurp-sc']}
                      text="Copy Script"
                      copiedText="Copied"
                      className="text-xs font-semibold text-purple-600 dark:text-purple-400"
                      iconSize={13}
                      showTooltip={false}
                    />
                  </div>

                  <div className="p-4 rounded-2xl bg-gray-50/50 dark:bg-zinc-950/40 border border-gray-150 dark:border-zinc-800 space-y-3.5">
                    <div className="text-xs font-extrabold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 inline-block">
                      Title: {repurposeResult.shortScript.title}
                    </div>

                    {/* Script Analytics Card */}
                    {(() => {
                      const stats = getScriptStats(repurposeResult.shortScript.audio);
                      return (
                        <div className="p-3 rounded-xl bg-purple-500/5 dark:bg-purple-500/10 border border-purple-500/10 flex items-center justify-around text-center gap-4">
                          <div className="flex-1">
                            <span className="text-[9px] font-extrabold text-purple-600/80 dark:text-purple-400 uppercase tracking-widest block mb-0.5">Word Count</span>
                            <span className="text-xs font-black text-gray-800 dark:text-zinc-100 font-mono">{stats.words} words</span>
                          </div>
                          <div className="h-6 w-[1px] bg-purple-500/15" />
                          <div className="flex-1">
                            <span className="text-[9px] font-extrabold text-purple-600/80 dark:text-purple-400 uppercase tracking-widest block mb-0.5">Est. Speech Time</span>
                            <span className="text-xs font-black text-purple-600 dark:text-purple-400 font-mono">~{stats.speakTime}s</span>
                          </div>
                          <div className="h-6 w-[1px] bg-purple-500/15" />
                          <div className="flex-1">
                            <span className="text-[9px] font-extrabold text-purple-600/80 dark:text-purple-400 uppercase tracking-widest block mb-0.5 font-sans">Silent Read</span>
                            <span className="text-xs font-black text-gray-500 dark:text-zinc-400 font-mono">~{stats.readTime}s</span>
                          </div>
                        </div>
                      );
                    })()}
                    
                    <div className="p-3 bg-white dark:bg-zinc-900 border border-dashed border-gray-200 dark:border-zinc-800 rounded-xl">
                      <span className="text-[10px] font-extrabold tracking-widest text-zinc-400 dark:text-zinc-500 uppercase block mb-1">Visual scene flow</span>
                      <p className="text-xs text-gray-600 dark:text-zinc-300 italic">{repurposeResult.shortScript.visuals}</p>
                    </div>

                    <div className="p-3.5 bg-purple-55/10 dark:bg-purple-950/10 rounded-xl border border-purple-100/30 dark:border-purple-900/20">
                      <span className="text-[10px] font-extrabold tracking-widest text-purple-600 dark:text-purple-400 uppercase block mb-1">Narration dialogue text</span>
                      <p className="text-sm font-semibold text-gray-900 dark:text-zinc-200 leading-relaxed">
                        "{repurposeResult.shortScript.audio}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* format 3: caption & tags */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  <div className="glass bg-white/5 dark:bg-zinc-950/20 border border-white/10 shadow-xl rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-3 border-b border-gray-100 dark:border-zinc-800 pb-2.5">
                      <h4 className="font-extrabold text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">Repurposed Feed caption</h4>
                      <AnimatedCopyButton
                        onClick={() => handleCopyToClipboard(repurposeResult.caption, 'repurp-cap')}
                        isCopied={!!copyStates['repurp-cap']}
                        text="Copy"
                        copiedText="Copied"
                        className="text-xs font-bold text-purple-600 cursor-pointer"
                        iconSize={13}
                        showTooltip={false}
                      />
                    </div>
                    <p className="text-xs text-gray-700 dark:text-zinc-300 font-sans italic leading-relaxed">
                      {repurposeResult.caption}
                    </p>
                  </div>

                  <div className="glass bg-white/5 dark:bg-zinc-950/20 border border-white/10 shadow-xl rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-3 border-b border-gray-100 dark:border-zinc-800 pb-2.5">
                      <h4 className="font-extrabold text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">Strategic Tags</h4>
                      <AnimatedCopyButton
                        onClick={() => handleCopyToClipboard(repurposeResult.hashtags.map(h => `#${h}`).join(' '), 'repurp-tags')}
                        isCopied={!!copyStates['repurp-tags']}
                        text="Copy"
                        copiedText="Copied"
                        className="text-xs font-bold text-purple-600 cursor-pointer"
                        iconSize={13}
                        showTooltip={false}
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {repurposeResult.hashtags.map((tag, idx) => (
                        <span 
                          key={idx}
                          className="text-[10px] font-bold px-2 py-1 rounded bg-gray-150 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 border border-gray-200/50 dark:border-zinc-700/60"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Save best Repurp visual footer */}
                <div className="bg-purple-50/20 dark:bg-purple-950/10 p-6 rounded-3xl border border-purple-100/50 dark:border-purple-900/30 flex flex-col md:flex-row items-center gap-4">
                  <div className="flex-1">
                    <h5 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                      <Save className="w-4 h-4 text-purple-500" />
                      <span>Save Repurposed Content Kit</span>
                    </h5>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">
                      Store this broad multi-format set in your saved catalog to review or export later.
                    </p>
                    <input
                      type="text"
                      placeholder="Add customizable notes (e.g. Slide swipe carousel for LinkedIn)"
                      value={saveNotes}
                      onChange={e => setSaveNotes(e.target.value)}
                      className="mt-3 w-full px-3 py-1.5 text-xs bg-white dark:bg-zinc-950 text-gray-950 dark:text-white border border-gray-200 dark:border-zinc-805 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                    />
                  </div>
                  
                  <div className="w-full md:w-auto flex-shrink-0">
                    <button
                      id="save_repurpose_btn"
                      onClick={handleSaveToDatabase}
                      disabled={isSaving}
                      className="w-full md:w-auto px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-purple-500/10 flex items-center justify-center gap-2 group cursor-pointer"
                    >
                      {isSaving ? (
                        <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Save className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                      )}
                      <span>{isSaving ? 'Saving...' : 'Save to Library'}</span>
                    </button>
                  </div>
                </div>

                {saveSuccessMessage && (
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 text-xs font-bold border border-emerald-100 dark:border-emerald-900 text-center animate-pulse">
                    🚀 Result saved successfully! Check the "Saved Library" tab to view or export.
                  </div>
                )}

              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
