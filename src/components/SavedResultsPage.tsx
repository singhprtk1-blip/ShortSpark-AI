import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trash2, Copy, Check, MessageSquare, Calendar, Filter, Search, 
  ExternalLink, Layers, Sparkles, PenTool, CheckCircle, Clock, Download 
} from 'lucide-react';
import { SavedItem } from '../types';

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

interface SavedResultsPageProps {
  refreshTrigger: number;
}

export default function SavedResultsPage({ refreshTrigger }: SavedResultsPageProps) {
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'generation' | 'repurpose'>('all');
  const [copyStates, setCopyStates] = useState<Record<string, boolean>>({});
  const [activeExpandedCard, setActiveExpandedCard] = useState<string | null>(null);

  // Fetch saved plans on component mount or trigger updates
  const fetchSavedFromDB = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/saved");
      if (res.ok) {
        const data = await res.json();
        setSavedItems(data);
      }
    } catch (err) {
      console.error("Database sync failed.", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSavedFromDB();
  }, [refreshTrigger]);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this saved result from your archive?")) return;
    
    try {
      const res = await fetch(`/api/saved/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setSavedItems(prev => prev.filter(item => item.id !== id));
      }
    } catch (err) {
      alert("Failed to delete the saved item.");
    }
  };

  const handleCopyText = (text: string, clipId: string) => {
    navigator.clipboard.writeText(text);
    setCopyStates(prev => ({ ...prev, [clipId]: true }));
    setTimeout(() => {
      setCopyStates(prev => ({ ...prev, [clipId]: false }));
    }, 2000);
  };

  const handleExportCSV = () => {
    if (savedItems.length === 0) {
      alert("No stored generation data available to export yet. Build some kits first!");
      return;
    }

    // Define CSV Headers
    const headers = [
      "Saved ID",
      "Timestamp",
      "Type",
      "Niche or Topic",
      "Target Audience",
      "Target Platform",
      "Tone / Vibe",
      "Creative Goal",
      "Output Style",
      "Saved Custom Notes",
      "Hooks count",
      "Hooks List",
      "Generated Titles list",
      "Scripts summary",
      "Caption",
      "Hashtags",
      "CTA list / Slide highlights"
    ];

    const escapeCSVVal = (val: any): string => {
      if (val === undefined || val === null) return "";
      let str = "";
      if (Array.isArray(val)) {
        str = val.join(" | ");
      } else if (typeof val === 'object') {
        str = JSON.stringify(val);
      } else {
        str = String(val);
      }
      return `"${str.replace(/"/g, '""')}"`;
    };

    const csvRows = [headers.join(",")];

    savedItems.forEach(item => {
      const isGen = item.type === 'generation';
      const inputData = item.input as any;
      const contentData = item.content as any;

      // Type
      const typeStr = isGen ? "Generation Kit" : "Repurpose Package";

      // Niche or Topic
      const focusStr = isGen ? (inputData.niche || "") : (inputData.topic || "");

      // Target Audience
      const audienceStr = isGen ? (inputData.targetAudience || "") : "General";

      // Platform
      const platformStr = inputData.platform || "";

      // Tone
      const toneStr = isGen ? (inputData.tone || "") : "Dynamic";

      // Goal
      const goalStr = isGen ? (inputData.goal || "") : "Content Repurposing";

      // Style
      const styleStr = isGen ? (inputData.style || "") : "Interactive Stack";

      // Notes
      const notesStr = item.notes || "";

      // Hooks
      let hooksCount = 0;
      let hooksListStr = "";
      if (isGen && contentData.hooks) {
        hooksCount = contentData.hooks.length;
        hooksListStr = contentData.hooks.join("\n");
      }

      // Titles
      let titlesListStr = "";
      if (isGen && contentData.titles) {
        titlesListStr = contentData.titles.join("\n");
      }

      // Scripts summary
      let scriptsSummary = "";
      if (isGen && contentData.scripts) {
        scriptsSummary = contentData.scripts
          .map((s: any) => `[Version ${s.id}: ${s.title}] Visuals: ${s.visuals} | Audio: ${s.audio}`)
          .join("\n\n");
      } else if (!isGen && contentData.shortScript) {
        const s = contentData.shortScript;
        scriptsSummary = `[Short Video: ${s.title}] Visuals: ${s.visuals} | Audio: ${s.audio}`;
      }

      // Caption
      const captionStr = contentData.caption || "";

      // Hashtags
      const hashtagsStr = contentData.hashtags ? contentData.hashtags.map((h: string) => `#${h}`).join(" ") : "";

      // CTAs or Slide details
      let ctaOrSlidesStr = "";
      if (isGen && contentData.ctas) {
        ctaOrSlidesStr = contentData.ctas.join("\n");
      } else if (!isGen && contentData.carouselPost) {
        ctaOrSlidesStr = contentData.carouselPost
          .map((slide: any) => `Slide ${slide.slide}: ${slide.title} - ${slide.content}`)
          .join("\n");
      }

      const row = [
        escapeCSVVal(item.id),
        escapeCSVVal(item.timestamp),
        escapeCSVVal(typeStr),
        escapeCSVVal(focusStr),
        escapeCSVVal(audienceStr),
        escapeCSVVal(platformStr),
        escapeCSVVal(toneStr),
        escapeCSVVal(goalStr),
        escapeCSVVal(styleStr),
        escapeCSVVal(notesStr),
        escapeCSVVal(hooksCount),
        escapeCSVVal(hooksListStr),
        escapeCSVVal(titlesListStr),
        escapeCSVVal(scriptsSummary),
        escapeCSVVal(captionStr),
        escapeCSVVal(hashtagsStr),
        escapeCSVVal(ctaOrSlidesStr)
      ];

      csvRows.push(row.join(","));
    });

    const csvContent = "\ufeff" + csvRows.join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `creator_analytics_export_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter content
  const filteredItems = savedItems.filter(item => {
    const matchesSearch = 
      (item.notes && item.notes.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.type === 'generation' 
        ? (item.input as any).niche?.toLowerCase().includes(searchTerm.toLowerCase())
        : (item.input as any).topic?.toLowerCase().includes(searchTerm.toLowerCase()));
        
    const matchesType = filterType === 'all' || item.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-8" id="saved_results_page">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-orange-500" />
            <span>Saved Creator Library</span>
          </h2>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
            Review, export, and examine your saved viral scripts, hooks vaults, and repurpose slidestacks. Currently syncing live with DB.
          </p>
        </div>

        {/* CSV Creator Analytics Exporter Action */}
        <div className="flex-shrink-0">
          <button
            onClick={handleExportCSV}
            disabled={loading || savedItems.length === 0}
            className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 disabled:from-zinc-700 disabled:to-zinc-800 disabled:opacity-50 text-white font-extrabold text-xs rounded-xl shadow-lg hover:shadow-orange-500/20 shadow-orange-650/10 transition-all flex items-center justify-center gap-2 border border-orange-500/15 cursor-pointer disabled:cursor-not-allowed"
            title="Export all generated kits and repurpose stats as a spreadsheet"
          >
            <Download className="w-4 h-4 animate-bounce" style={{ animationDuration: '3s' }} />
            <span>Export Creator Insights (CSV)</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass bg-white/5 dark:bg-zinc-950/20 rounded-2xl p-4 border border-white/10 shadow-lg flex flex-col sm:flex-row gap-3 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search saved niches or notes..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-zinc-950 p-1 rounded-xl w-full sm:w-auto">
          <button
            onClick={() => setFilterType('all')}
            className={`flex-1 sm:flex-none px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
              filterType === 'all'
                ? 'bg-white dark:bg-zinc-900 text-orange-600 dark:text-orange-400 shadow-sm'
                : 'text-gray-500 dark:text-zinc-400 hover:text-gray-900'
            }`}
          >
            All Items
          </button>
          <button
            onClick={() => setFilterType('generation')}
            className={`flex-1 sm:flex-none px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
              filterType === 'generation'
                ? 'bg-white dark:bg-zinc-900 text-orange-600 dark:text-orange-400 shadow-sm'
                : 'text-gray-500 dark:text-zinc-400 hover:text-gray-900'
            }`}
          >
            Generator Kits
          </button>
          <button
            onClick={() => setFilterType('repurpose')}
            className={`flex-1 sm:flex-none px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
              filterType === 'repurpose'
                ? 'bg-white dark:bg-zinc-900 text-orange-600 dark:text-orange-400 shadow-sm'
                : 'text-gray-500 dark:text-zinc-400 hover:text-gray-900'
            }`}
          >
            Repurposed
          </button>
        </div>

      </div>

      {/* Loading list state */}
      {loading && (
        <div className="p-12 text-center border border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-2xl">
          <span className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin inline-block" />
          <h4 className="font-bold text-sm text-gray-700 dark:text-zinc-300 mt-2">Accessing Saved Records...</h4>
        </div>
      )}

      {/* Empty Results view */}
      {!loading && filteredItems.length === 0 && (
        <div className="glass bg-white/5 dark:bg-zinc-950/10 rounded-3xl p-16 text-center border border-dashed border-white/20 shadow-md">
          <Clock className="w-8 h-8 text-gray-400 mx-auto" />
          <h3 className="text-base font-bold text-gray-950 dark:text-white mt-4">No Saved Results Unlocked</h3>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
            Try applying filters or generating brand new items in our creator lab and hitting "Save to Library".
          </p>
        </div>
      )}

      {/* Saved Items List */}
      {!loading && filteredItems.length > 0 && (
        <div className="space-y-6">
          {filteredItems.map((item) => {
            const dateStr = new Date(item.timestamp).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            });

            const isGen = item.type === 'generation';
            const inputData = item.input as any;
            const contentData = item.content as any;
            const isExpanded = activeExpandedCard === item.id;

            return (
              <div
                key={item.id}
                className="glass bg-white/5 dark:bg-zinc-950/15 rounded-3xl border border-white/10 shadow-xl hover:border-orange-500/30 dark:hover:border-orange-500/30 transition-all overflow-hidden"
                id={`saved_card_${item.id}`}
              >
                {/* Upper banner Header */}
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-zinc-800/60 bg-gray-50/50 dark:bg-zinc-950/20">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`inline-flex items-center gap-1 text-[10px] uppercase font-extrabold px-2 py-0.5 rounded ${
                        isGen 
                          ? 'bg-orange-100 dark:bg-orange-950/40 text-orange-700 dark:text-orange-400' 
                          : 'bg-purple-100 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400'
                      }`}>
                        {isGen ? <Sparkles className="w-3 h-3" /> : <PenTool className="w-3 h-3" />}
                        <span>{isGen ? 'Generation Kit' : 'Repurpose Package'}</span>
                      </span>

                      <span className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{dateStr}</span>
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-gray-900 dark:text-white leading-snug">
                      {isGen 
                        ? `Niche Focus: ${inputData.niche || 'N/A'}` 
                        : `Topic Focus: ${inputData.topic || 'N/A'}`
                      }
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveExpandedCard(isExpanded ? null : item.id)}
                      className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 text-xs font-bold text-gray-700 dark:text-zinc-200 bg-white dark:bg-zinc-900 hover:bg-gray-100 dark:hover:bg-zinc-800"
                    >
                      {isExpanded ? 'Hide Details' : 'Expand Details'}
                    </button>
                    
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-red-100 dark:border-red-950/10 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                      title="Delete card"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Sub-body highlighting custom notes */}
                {item.notes && (
                  <div className="px-5 py-2.5 bg-amber-50/20 dark:bg-amber-950/10 border-b border-gray-100 dark:border-zinc-800 text-xs text-amber-700 dark:text-amber-400 font-bold flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Notes: "{item.notes}"</span>
                  </div>
                )}

                {/* Main Extended Body containing formatted values */}
                {isExpanded && (
                  <div className="p-6 space-y-6">
                    {isGen ? (
                      // Generator Type Displays
                      <div className="space-y-6">
                        
                        {/* 10 Hooks preview */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[11px] font-extrabold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Hooks Vault Preview</span>
                            <AnimatedCopyButton
                              onClick={() => handleCopyText(contentData.hooks.join('\n'), `hist-hooks-${item.id}`)}
                              isCopied={!!copyStates[`hist-hooks-${item.id}`]}
                              text="Copy All Hooks"
                              copiedText="Copied"
                              className="text-xs text-orange-600 font-semibold"
                              iconSize={13}
                              showTooltip={false}
                            />
                          </div>
                          <div className="p-4 rounded-xl bg-white/5 dark:bg-black/30 text-xs text-gray-800 dark:text-zinc-300 leading-relaxed space-y-1.5 font-sans border border-white/5">
                            {contentData.hooks.slice(0, 4).map((h: string, idx: number) => (
                              <div key={idx} className="flex gap-2">
                                <span className="text-orange-500 font-bold">{idx + 1}.</span>
                                <span>{h}</span>
                              </div>
                            ))}
                            {contentData.hooks.length > 4 && (
                              <div className="text-gray-400 font-semibold italic pt-1 text-[11px]">
                                ...and {contentData.hooks.length - 4} more scroll-stopping hooks saved in record.
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Script outline */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[11px] font-extrabold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Paced Scripts Breakdown</span>
                          </div>
                          
                          <div className="space-y-4">
                            {contentData.scripts.slice(0, 2).map((script: any, sIdx: number) => (
                              <div key={sIdx} className="p-4 rounded-xl bg-white/5 dark:bg-black/20 border border-white/5">
                                <div className="text-xs font-bold text-gray-900 dark:text-white mb-1">
                                  Script Version {script.id}: {script.title}
                                </div>
                                <div className="text-[11px] text-gray-500 mb-2 italic">
                                  Visual: {script.visuals}
                                </div>
                                <p className="text-xs text-gray-800 dark:text-zinc-300 font-semibold">
                                  "{script.audio}"
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Title indices */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          <div>
                            <span className="text-[11px] font-extrabold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 block mb-2">
                              Generated Titles
                            </span>
                            <ul className="space-y-1 bg-gray-50 dark:bg-zinc-950 p-3 rounded-lg text-gray-800 dark:text-zinc-300 list-disc pl-4 font-sans">
                              {contentData.titles.map((t: string, idx: number) => (
                                <li key={idx}>{t}</li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <span className="text-[11px] font-extrabold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 block mb-2">
                              Target Details Check
                            </span>
                            <div className="space-y-1 p-3 bg-gray-50 dark:bg-zinc-950 rounded-lg text-zinc-400">
                              <div>Goal: <span className="font-bold text-gray-800 dark:text-zinc-200">{inputData.goal}</span></div>
                              <div>Tone: <span className="font-bold text-gray-800 dark:text-zinc-200">{inputData.tone}</span></div>
                              <div>Platform: <span className="font-bold text-gray-800 dark:text-zinc-200">{inputData.platform}</span></div>
                            </div>
                          </div>
                        </div>

                      </div>
                    ) : (
                      // Repurpose type Displays
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-purple-50/10 dark:bg-purple-950/10 border border-purple-100/30 dark:border-purple-900/30">
                          <span className="text-[11px] font-extrabold uppercase tracking-widest text-purple-600 block mb-2">
                            Repurposed Script Blueprint
                          </span>
                          <div className="text-xs font-bold text-gray-950 dark:text-white mb-1">
                            {contentData.shortScript?.title}
                          </div>
                          <p className="text-xs text-gray-600 dark:text-zinc-300 italic mb-2">
                            Visual Actions: {contentData.shortScript?.visuals}
                          </p>
                          <p className="text-xs font-semibold text-gray-900 dark:text-zinc-200">
                            Dialogue: "{contentData.shortScript?.audio}"
                          </p>
                        </div>

                        {/* Slides summary */}
                        <div>
                          <span className="text-[11px] font-extrabold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 block mb-2">
                            Slider Carousel Stack Preview ({contentData.carouselPost?.length || 0} Slides)
                          </span>
                          
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {contentData.carouselPost?.map((slide: any, sIdx: number) => (
                              <div key={sIdx} className="p-3 rounded-lg bg-zinc-950 text-white flex flex-col justify-between min-h-[100px] border border-zinc-800">
                                <span className="text-[9px] text-zinc-500 font-extrabold font-mono">Slide {slide.slide}</span>
                                <div className="text-[10px] font-bold truncate mt-1 text-purple-400">{slide.title}</div>
                                <p className="text-[10px] text-zinc-300 line-clamp-2 mt-1">{slide.content}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
