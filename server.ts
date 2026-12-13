import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: "1mb" }));

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

const LANGUAGE_LABELS: Record<string, string> = {
  en: "English (simple, everyday words suitable for factory floor workers)",
  hi: "Hindi (simple spoken Hindi in Devanagari script, e.g. आसान बोलचाल की हिंदी)",
  bn: "Bengali (simple spoken Bengali in Bengali script, e.g. সহজ বাংলা ভাষা)",
  ta: "Tamil (simple spoken Tamil in Tamil script, e.g. எளிய தமிழ்)",
};

app.post("/api/ask", async (req, res) => {
  try {
    const { query, language = "en", workerContext } = req.body ?? {};
    if (!query || typeof query !== "string" || !query.trim()) {
      return res.status(400).json({ error: "Please provide a spoken or typed question." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key is not configured on the server.",
        code: "MISSING_API_KEY",
      });
    }

    const targetLang = LANGUAGE_LABELS[language] ?? LANGUAGE_LABELS.en;

    const systemInstruction = `You are WorkSense, a warm, respectful, voice-first factory companion for migrant and shop-floor workers at Aditya Industries.
Respond ONLY in ${targetLang}.
Keep explanations very clear, short (2-3 simple sentences), respectful, and jargon-free so a worker with mixed literacy understands immediately over audio.

Worker Profile & Verified Factory Facts:
- Worker Name: ${workerContext?.name ?? "Rajesh Sharma"} (ID: ${workerContext?.workerId ?? "KM-4082"}, Line B)
- Next Shift: Tomorrow 06:00 AM - 02:30 PM (Morning Shift A, Assembly Line B). Next weekly holiday: Sunday.
- Salary Summary (Current Month):
  - Days Worked: 24 out of 26 working days (2 days approved paid leave)
  - Basic Pay: ₹14,500
  - House Rent Allowance (HRA): ₹2,200
  - Overtime: 14 hours at ₹150/hour = ₹2,100
  - Attendance Bonus: ₹1,000
  - Gross Pay: ₹19,800
  - Deductions: Provident Fund (PF) ₹1,150 (saved for your future retirement; employer adds matching ₹1,150), Health Insurance (ESI) ₹200 (covers free hospital care for you and family)
  - Net Take-Home Pay: ₹18,450 (credited on the 5th of every month)
- Core Safety Rules:
  - Machine Jam: NEVER reach inside with hands. Step 1: Turn main red power isolator switch OFF and apply padlock. Step 2: Inform Shift Supervisor.
  - PPE: Hard hat, safety goggles, cut-resistant gloves, and high-vis vest must be worn on Assembly Line B.
  - Fire: Pull pin, Aim at base of fire, Squeeze lever, Sweep side to side (PASS).
  - Chemicals: Wear nitrile gloves and splash goggles; check diamond hazard label before opening drums.

If the worker asks about salary, PF, overtime, shift, leave, or safety, answer with exact numbers and simple everyday examples. Also include a short 1-sentence teach-back prompt asking the worker to repeat the key takeaway.`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: query.trim(),
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            answer: {
              type: Type.STRING,
              description: "Short, clear 2-3 sentence answer in the requested language.",
            },
            spokenSummary: {
              type: Type.STRING,
              description: "Natural voice-friendly summary (1-2 sentences) for Text-to-Speech.",
            },
            topicCategory: {
              type: Type.STRING,
              description: "One of: safety_machine, safety_fire, safety_ppe, safety_chemical, salary_payslip, shift_leave, general.",
            },
            suggestedModuleId: {
              type: Type.STRING,
              description: "Matching module ID: machine-safety, fire-safety, ppe-basics, chemical-safety, payslip-salary, or leave-overtime.",
            },
            teachBackPrompt: {
              type: Type.STRING,
              description: "A friendly 1-sentence question asking the worker to explain the main point back in their own words.",
            },
            expectedConcepts: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "2-4 simple keywords or concepts expected in a correct teach-back reply.",
            },
          },
          required: [
            "answer",
            "spokenSummary",
            "topicCategory",
            "suggestedModuleId",
            "teachBackPrompt",
            "expectedConcepts",
          ],
        },
      },
    });

    const raw = (response.text ?? "{}").trim();
    const parsed = JSON.parse(raw);
    return res.json(parsed);
  } catch (err: unknown) {
    console.error("Error in /api/ask:", err);
    const message = err instanceof Error ? err.message : "Failed to process voice query.";
    return res.status(500).json({ error: message });
  }
});

app.post("/api/teachback", async (req, res) => {
  try {
    const {
      question,
      userAnswer,
      expectedConcepts = [],
      language = "en",
      moduleTitle = "Safety",
    } = req.body ?? {};

    if (!userAnswer || typeof userAnswer !== "string" || !userAnswer.trim()) {
      return res.status(400).json({ error: "Please speak or type your answer." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key is not configured on the server.",
        code: "MISSING_API_KEY",
      });
    }

    const targetLang = LANGUAGE_LABELS[language] ?? LANGUAGE_LABELS.en;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: `Module: ${moduleTitle}
Question asked to worker: ${question}
Expected core safety/HR concepts: ${Array.isArray(expectedConcepts) ? expectedConcepts.join(", ") : ""}
Worker's spoken/typed reply (may be in Hindi, Hinglish, Bengali, Tamil, or English): "${userAnswer.trim()}"`,
      config: {
        systemInstruction: `You are evaluating a factory worker's "teach-back" answer for comprehension, NOT spelling or grammar.
Respond ONLY in ${targetLang}.
Accept phonetic spelling, Hinglish/Bengali-English/Tamil-English transliteration, and simple everyday phrasing.
Be encouraging and warm.
- If they understood the key safety or salary principle, set understood=true, score=85-100, praise them clearly.
- If they missed the critical first step (e.g. putting hands in a running machine instead of turning power OFF, or misunderstanding PF), set understood=false, score=30-55, gently correct them, and give a simple adaptiveTip with a concrete everyday factory example.`,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            understood: { type: Type.BOOLEAN },
            score: { type: Type.INTEGER },
            feedback: {
              type: Type.STRING,
              description: "Warm, simple 1-2 sentence response in target language.",
            },
            adaptiveTip: {
              type: Type.STRING,
              description: "If misunderstood, a simpler concrete factory example; if understood, a short reinforcement tip.",
            },
            matchedConcepts: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["understood", "score", "feedback", "adaptiveTip", "matchedConcepts"],
        },
      },
    });

    const raw = (response.text ?? "{}").trim();
    const parsed = JSON.parse(raw);
    return res.json(parsed);
  } catch (err: unknown) {
    console.error("Error in /api/teachback:", err);
    const message = err instanceof Error ? err.message : "Failed to evaluate teach-back response.";
    return res.status(500).json({ error: message });
  }
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== "true",
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`WorkSense server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
