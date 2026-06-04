import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Server-side in-memory store for "Save best result" feature
let savedItems: Array<{
  id: string;
  type: 'generation' | 'repurpose';
  timestamp: string;
  input: any;
  content: any;
  notes?: string;
}> = [
  {
    id: "rec_1",
    type: "generation",
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
    input: {
      niche: "Fintech & Personal Finance",
      targetAudience: "Gen Z beginners starting their first job",
      language: "English",
      tone: "Energetic & Fear-Inducing",
      platform: "Instagram Reels",
      goal: "Grow views and clicks to bio",
      style: "Controversial"
    },
    content: {
      hooks: [
        "Stop saving your money in a traditional bank account or you lose.",
        "Your bank is legally paying you 0.01% while inflation eats 4%. Here is the secret.",
        "Why rich teenagers never hold cash in hand.",
        "The absolute worst financial advice you received from your high school teacher.",
        "How to double your savings without working a single extra hour.",
        "Don't invest in index funds until you know this dark truth.",
        "Three financial lies you believe because of movie culture.",
        "Most people retire broke because they ignored this 5-minute rule in their 20s.",
        "Why saving $10 a day won't make you rich, but this will.",
        "The $5 rule that Elon Musk uses to grow his liquid net worth."
      ],
      scripts: [
        {
          id: 1,
          title: "The Silent Cash Drain",
          visuals: "Camera pans closely on a dollar bill burning in slowly, then cuts to the host standing in front of stock tickers or banking graphs with high-contrast text overlay: '0.01% interest is a SCAM'.",
          audio: "Listen, if you have five thousand dollars sitting in a basic savings account right now, you're literally giving free money away to people who don't care about you. Standard banks pay you point zero-one percent interest. If inflation is four percent, your money is losing purchasing power every single second. Switch to a High-Yield Savings Account today. Link in bio to find the top three options paying over five percent safe."
        },
        {
          id: 2,
          title: "Rich Kid Secrets",
          visuals: "Show a split-screen. Top side is a person buying luxury lattes; bottom side shows a compound interest graph skyrocketing. Heavy overlays.",
          audio: "Here is why wealthy kids stay wealthy without working. They don't hoard cash. They tuck it automatically into fractional index stock investments matching index trackers immediately on payday. Set a ten-dollar automatic trigger. No stress, just compound magic working while you sleep."
        },
        {
          id: 3,
          title: "The Bank Trap",
          visuals: "Host points directly at the camera with dramatic sound effect. Cuts to screenshots of bank terms showing ridiculous maintenance fees.",
          audio: "Your bank charges you twelve dollars a month just to hold your money? That is insane! They take your deposit, lend it out to buyers at eight percent, and charge you a fee for the privilege. Cancel that account tonight. Go with a zero-fee digital bank. Stop being the fuel for corporate bonuses!"
        }
      ],
      titles: [
        "The Savings Trap You're Falling For",
        "Stop Giving Free Money to Banks!",
        "Why Cash is Trash in 2026",
        "How Banks Literally Steal Your Wealth",
        "The Wealth Hack No Teacher Taught You"
      ],
      caption: "🚨 Stop letting inflation melt your hard-earned cash! Standard savings accounts are designed to keep you broke. Watch to discover the simple pivot rich teenagers use to compound their wealth seamlessly. High yield options are waiting. 👇 Double-tap if this was a wake-up call!",
      hashtags: ["personalfinance", "moneyhacks", "highyieldsavings", "inflation", "wealthgeneration", "savingtips", "genzfinance", "financialfreedom", "investingforbeginners", "shortspark"],
      ctas: [
        "Read the top high-yield recommendations in my bio right now!",
        "Comment 'MONEY' and I will send you my free calculator tracker!",
        "Follow for daily financial hacks they don't want you to know!"
      ]
    },
    notes: "Perfect for testing Reel formats! Got 24k views on the test."
  }
];

// Helper to check and initialize the GoogleGenAI instance safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// Generates an elegant client fallback payload tailored to creators' niche if API key is not configured
function getLocalFallbackPayload(input: any) {
  const niche = input.niche || "Health & Self Growth";
  const platform = input.platform || "Instagram Reels";
  const tone = input.tone || "Energetic & Informative";
  const style = input.style || "Educational";
  const goal = input.goal || "Build trust and increase followers";
  const target = input.targetAudience || "Busy young professionals";

  return {
    hooks: [
      `If you are interested in ${niche}, you are making a massive mistake.`,
      `Here is the 1-second secret to mastering ${niche} that experts hide.`,
      `The absolute best hack for ${target} looking to level up.`,
      `Stop doing this if your goal is to ${goal}.`,
      `Most people fail at ${niche} because they get this basic thing wrong.`,
      `Why 99% of people stay stuck with their current ${niche} habits.`,
      `The simple 3-step formula to solve your biggest ${niche} problem.`,
      `This one ${tone.toLowerCase()} habit completely changed my life.`,
      `Here is a quick lesson on ${niche} you need to hear today.`,
      `The sneaky truth about ${niche} that nobody talks about.`
    ],
    scripts: [
      {
        id: 1,
        title: `How to ${goal || "Succeed"} with ${niche}`,
        visuals: `Host holding an item matching ${niche} or standing in front of high-contrast green screen showing bullet points. Video cuts in tightly every 3 seconds for dynamic pacing.`,
        audio: `Listen up, if you are a part of the ${target} demographic, you've probably been looking for a real way to ${goal || "make progress"}. The truth is, people make ${niche} way too complicated. All you need to do is focus on one thing. Consistency over intensity. Make this minor adjustment tonight and watch your results skyrocket.`
      },
      {
        id: 2,
        title: "The Secret Weapon",
        visuals: "Extreme close-up of a diary or laptop screen, with a colorful focus bar sliding up. Energetic background music peaks.",
        audio: `Here is the sneaky little hack that instantly triggers progress in ${niche}. Instead of trying to fix everything, just schedule five minutes of focused work first thing in the morning. It keeps your brain primed, eliminates decision fatigue, and brings you closer to your goal of ${goal}. Try it tomorrow!`
      },
      {
        id: 3,
        title: "The Ultimate Trap",
        visuals: "Host shakes head with a red sign behind them. Fast text overlay: 'DO NOT FALL FOR THIS'.",
        audio: `Most beginners in ${niche} sabotage their progress before they even begin. They research for twenty hours, buy three masterclasses, but take zero action. That is educational procrastination! Stop studying, start doing. Comment below what you're creating today.`
      }
    ],
    titles: [
      `The #1 Hack for ${niche}`,
      `Why ${target} Stay Stuck!`,
      `The Smart Way to ${goal || "Succeed"}`,
      `${niche} Secrets Revealed`,
      `Do THIS for Instant Results`
    ],
    caption: `Stop overcomplicating ${niche}! 🚀 It's easy to get overwhelmed when trying to ${goal}, but success comes down to simple daily habits. This video breaks down the exact loop designed specifically for ${target}. Drop a comment with your thoughts and share this with an active friend. 👇`,
    hashtags: [
      niche.toLowerCase().replace(/[^a-z0-9]/g, ""),
      "contentcreation",
      "viralshorts",
      "creatorspace",
      "shortspark",
      "growthmindset",
      style.toLowerCase(),
      "successhacks",
      "boostviews",
      "algorithmplus"
    ],
    ctas: [
      `Save this post to transform your ${niche} strategy today!`,
      `Grab our free creator growth framework from the link on my page!`,
      `Follow for daily ${tone.toLowerCase()} tips on ${niche}!`
    ]
  };
}

// Endpoint to generate Shorts, Reels or Video plans
app.post("/api/generate", async (req, res) => {
  try {
    const { niche, targetAudience, language, tone, platform, goal, style } = req.body;

    const ai = getGeminiClient();
    if (!ai) {
      console.log("GEMINI_API_KEY is not configured or placeholder remains. Serving highly customized mock response.");
      const fallback = getLocalFallbackPayload({ niche, targetAudience, language, tone, platform, goal, style });
      return res.json({
        data: fallback,
        provider: 'mock-engine',
        warning: 'Using fallback engine. Add your GEMINI_API_KEY in Settings > Secrets to unlock live Gemini API generations.'
      });
    }

    const generatorPrompt = `
      You are an elite short-form content growth engineer specializing in YouTube Shorts, Instagram Reels, and Facebook videos.
      Your goal is to generate exceptionally viral, high-velocity short-form assets for:
      
      - Niche/Topic: ${niche}
      - Target Audience: ${targetAudience}
      - Language: ${language}
      - Tone: ${tone}
      - Platform Focus: ${platform}
      - Intent/Goal: ${goal}
      - Output Aesthetic/Style: ${style}
      
      Generate standard response parts following the requested rules:
      - 10 hook ideas designed to prevent drop-off in under 2 seconds.
      - 3 distinct script versions targeted for 20-40 seconds pacing, including rapid audio speech (human, authentic, no corporate lingo) and detailed visual prompts.
      - 5 high-CTR clickable titles under 50 characters.
      - 1 description caption optimized for platform engagement feeds with emojis.
      - 10 targeted viral hashtags.
      - 3 direct call-to-action lines.
      
      Refuse all corporate jargon. Keep dialogue punchy, natural, and highly retention-focused.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: generatorPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hooks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly 10 viral hook lines tailored to stop scroll instantly."
            },
            scripts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  visuals: { type: Type.STRING, description: "Highly visual dynamic directions and overlay descriptions." },
                  audio: { type: Type.STRING, description: "Authentic, high-pace natural raw dialogue copy." }
                },
                required: ["id", "title", "visuals", "audio"]
              },
              description: "Exactly 3 contrasting script drafts (20-40 seconds each)."
            },
            titles: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly 5 high-CTR titles."
            },
            caption: {
              type: Type.STRING,
              description: "A compelling feed post description, complete with conversational pitch and hook lines."
            },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly 10 niche specific hashtags."
            },
            ctas: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly 3 contrasting clear CTAs."
            }
          },
          required: ["hooks", "scripts", "titles", "caption", "hashtags", "ctas"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response received from Gemini API");
    }

    const parsedData = JSON.parse(resultText.trim());
    return res.json({
      data: parsedData,
      provider: 'gemini-3.5-flash'
    });

  } catch (error: any) {
    console.error("AI Generation Error: ", error);
    res.status(500).json({ error: error?.message || "Failed to generate AI contents." });
  }
});

// Endpoint for Topic Repurposing
app.post("/api/repurpose", async (req, res) => {
  try {
    const { topic, platform } = req.body;

    const ai = getGeminiClient();
    if (!ai) {
      console.log("No Gemini API client initialized. Serving repurpose fallback solution.");
      const fallbackRepurpose = {
        topic: topic || "Daily productivity",
        shortScript: {
          title: "The 3-Task Rule",
          visuals: "Close-up of three sticky notes being slapped onto a wooden board with a satisfying thumping sound.",
          audio: "If you feel exhausted at the end of the day but haven't done anything, listen closely. Pick three needle-moving tasks before you sleep. Nothing more. Work on them exclusively. Everything else is a distraction."
        },
        carouselPost: [
          { slide: 1, title: "The Productivity Lie", content: "Why being constantly busy is actually a form of laziness." },
          { slide: 2, title: "Rule of 3", content: "Limit focus exclusively to 3 tasks per day. No complex calendars." },
          { slide: 3, title: "Deep Focus Hour", content: "Work 90 minutes without checking notifications. Watch progress soar." },
          { slide: 4, title: "The Sunset Review", content: "Spend 5 minutes listing tomorrow's 3 tasks. Clear your sleep headspace." }
        ],
        caption: "Are you genuinely productive or just busy doing busywork? 🧠 The Rule of Three is a simple, high-impact cognitive shift. Switch to deep work blocks and reclaim your time. Live more, stress less. 👇 Save this to check back tomorrow!",
        hashtags: ["repurposelabs", "creatortips", "productivitysecrets", "careerhacks", "mindsetshift", "instagramtips", "shortspark"]
      };
      return res.json({
        data: fallbackRepurpose,
        provider: 'mock-engine',
        warning: 'Using fallback engine. Add your GEMINI_API_KEY in Settings > Secrets to unlock live Gemini API repurposing.'
      });
    }

    const prompt = `
      You are an expert marketer and cross-platform growth driver.
      Please repurpose this raw topic: "${topic}" for "${platform || "YouTube Shorts"}".
      Output exactly a JSON object having:
      1. 'shortScript': A 30-second highly punchy vertical script.
      2. 'carouselPost': An array of slide entries (4 or 5 slides) perfect for swipe carousels (LinkedIn / Instagram). Each slide must contain a 'slide', 'title', and brief snappy slide 'content'.
      3. 'caption': A high-performing, copy-paste social caption.
      4. 'hashtags': 10 strategic target hashtags.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            shortScript: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                visuals: { type: Type.STRING, description: "Brief scenic actions and frame cues." },
                audio: { type: Type.STRING, description: "Powerful talking script." }
              },
              required: ["title", "visuals", "audio"]
            },
            carouselPost: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  slide: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  content: { type: Type.STRING, description: "Engaging bullet slide summaries." }
                },
                required: ["slide", "title", "content"]
              }
            },
            caption: {
              type: Type.STRING,
              description: "Informative caption with bullet points summarizing the carousel swipe value."
            },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["shortScript", "carouselPost", "caption", "hashtags"]
        }
      }
    });

    const parsedData = JSON.parse(response.text.trim());
    return res.json({
      data: parsedData,
      provider: 'gemini-3.5-flash'
    });

  } catch (error: any) {
    console.error("AI Repurpose Error: ", error);
    res.status(500).json({ error: error?.message || "Failed to repurpose topic." });
  }
});

// GET saved results
app.get("/api/saved", (req, res) => {
  res.json(savedItems);
});

// POST save result
app.post("/api/saved", (req, res) => {
  const { type, input, content, notes } = req.body;
  if (!content) {
    return res.status(400).json({ error: "Content is required to save result." });
  }

  const newItem = {
    id: `rec_${Date.now()}`,
    type: type || 'generation',
    timestamp: new Date().toISOString(),
    input: input || {},
    content: content,
    notes: notes || ""
  };

  savedItems.unshift(newItem);
  res.json(newItem);
});

// DELETE saved result
app.delete("/api/saved/:id", (req, res) => {
  const { id } = req.params;
  savedItems = savedItems.filter(item => item.id !== id);
  res.json({ success: true, message: `Successfully deleted saved item ${id}` });
});

// Vite & Static file handler and server bootstrap
async function bootstrapViteAndListen() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ShortSpark AI backend server running on http://0.0.0.0:${PORT}`);
  });
}

bootstrapViteAndListen().catch(err => {
  console.error("Failed to boot up server: ", err);
});
