import { useRef, useState } from "react";
import { motion } from "motion/react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  HardHat,
  Images,
  IndianRupee,
  Mic,
  MicOff,
  PiggyBank,
  Send,
  ShieldCheck,
  Siren,
  Volume2,
  VolumeX,
  WifiOff,
} from "lucide-react";
import {
  IMG_AVATAR,
  IMG_FACTORY_HERO,
  IMG_LOCKOUT,
  IMG_PAYSLIP,
  IMG_PPE,
  LEARNING_MODULES,
  matchOfflineFaq,
  SAMPLE_VOICE_PROMPTS,
} from "../data/content";
import { LANGUAGES, t, UI_COPY } from "../data/translations";
import { ActiveView, LanguageCode, VoiceQaResponse, WorkerProfile } from "../types";
import {
  playTone,
  speakText,
  startListening,
  stopSpeaking,
} from "../utils/speech";
import { ComprehensionRing, KaamMitraEmblem } from "./VisualOriginals";

interface HomeDashboardProps {
  profile: WorkerProfile;
  onChangeLanguage: (lang: LanguageCode) => void;
  onToggleSlowAudio: () => void;
  onToggleOffline: () => void;
  onNavigate: (view: ActiveView) => void;
  onOpenModule: (moduleId: string) => void;
  onAwardPoints: (pts: number) => void;
}

export function HomeDashboard({
  profile,
  onChangeLanguage,
  onToggleSlowAudio,
  onToggleOffline,
  onNavigate,
  onOpenModule,
  onAwardPoints,
}: HomeDashboardProps) {
  const lang = profile.language;
  const [queryText, setQueryText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [qaResult, setQaResult] = useState<VoiceQaResponse | null>(null);

  const [teachBackInput, setTeachBackInput] = useState("");
  const [teachBackStatus, setTeachBackStatus] = useState<{
    understood: boolean;
    feedback: string;
  } | null>(null);
  const [isCheckingTeachBack, setIsCheckingTeachBack] = useState(false);
  const stopListenRef = useRef<(() => void) | null>(null);

  const scores = Object.values(profile.comprehensionScores);
  const avgComprehension = scores.length
    ? Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length)
    : 0;

  const speakMessage = (text: string) => {
    setIsSpeaking(true);
    speakText(text, lang, {
      slow: profile.slowAudio,
      volume: 1.0,
      onEnd: () => setIsSpeaking(false),
    });
  };

  const handleStopAudio = () => {
    stopSpeaking();
    setIsSpeaking(false);
  };

  const submitQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed) return;

    setQueryText(trimmed);
    setVoiceError(null);
    setTeachBackStatus(null);
    setTeachBackInput("");
    setIsLoading(true);

    try {
      if (profile.offlineMode) {
        const offline = matchOfflineFaq(trimmed, lang);
        setQaResult(offline);
        speakMessage(offline.spokenSummary);
        return;
      }

      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: trimmed,
          language: lang,
          workerContext: {
            name: profile.name,
            workerId: profile.workerId,
            department: profile.department,
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not get AI answer");
      }

      const fullResult: VoiceQaResponse = {
        ...data,
        source: "gemini",
      };
      setQaResult(fullResult);
      speakMessage(fullResult.spokenSummary || fullResult.answer);
    } catch (err: unknown) {
      const fallback = matchOfflineFaq(trimmed, lang);
      setQaResult(fallback);
      const errMsg = err instanceof Error ? err.message : "Using offline cached answer";
      setVoiceError(`${errMsg} — showing offline guide answer.`);
      speakMessage(fallback.spokenSummary);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleMic = () => {
    if (isListening) {
      stopListenRef.current?.();
      setIsListening(false);
      return;
    }

    setVoiceError(null);
    setIsListening(true);
    stopListenRef.current = startListening(lang, {
      onResult: (transcript) => {
        setIsListening(false);
        submitQuestion(transcript);
      },
      onError: (reason) => {
        setVoiceError(reason);
      },
      onEnd: () => {
        setIsListening(false);
      },
    });
  };

  const handleVerifyTeachBack = async (answerText: string) => {
    if (!qaResult || !answerText.trim()) return;
    setIsCheckingTeachBack(true);

    try {
      if (profile.offlineMode) {
        const normalized = answerText.toLowerCase();
        const matched = qaResult.expectedConcepts.some((kw) =>
          normalized.includes(kw.toLowerCase())
        );
        if (matched) {
          playTone("success");
          onAwardPoints(5);
          setTeachBackStatus({
            understood: true,
            feedback:
              lang === "hi"
                ? "शाबाश! आपने बिल्कुल सही समझा (+5 अंक मिले)।"
                : lang === "bn"
                ? "দারুণ! আপনি একদম ঠিক বুঝেছেন (+5 পয়েন্ট)।"
                : lang === "ta"
                ? "அருமை! சரியாகப் புரிந்துகொண்டீர்கள் (+5 புள்ளிகள்)."
                : "Great job! You explained that clearly (+5 points earned).",
          });
        } else {
          playTone("retry");
          setTeachBackStatus({
            understood: false,
            feedback:
              lang === "hi"
                ? "करीब हैं! मुख्य बात दोहराएं या नीचे 'चित्र पाठ देखें' खोलें।"
                : "Almost there! Try repeating the main step or open the Visual Lesson.",
          });
        }
        return;
      }

      const res = await fetch("/api/teachback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: qaResult.teachBackPrompt,
          userAnswer: answerText,
          expectedKeywords: qaResult.expectedConcepts,
          expectedConcepts: qaResult.expectedConcepts,
          language: lang,
          moduleTitle: qaResult.topicCategory,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Check failed");

      if (data.understood) {
        playTone("success");
        onAwardPoints(5);
      } else {
        playTone("retry");
      }
      setTeachBackStatus({
        understood: Boolean(data.understood),
        feedback: `${data.feedback} ${data.adaptiveTip ?? ""}`.trim(),
      });
      speakMessage(data.feedback);
    } catch {
      const normalized = answerText.toLowerCase();
      const matched = qaResult.expectedConcepts.some((kw) =>
        normalized.includes(kw.toLowerCase())
      );
      setTeachBackStatus({
        understood: matched,
        feedback: matched
          ? "Well understood! (+5 points)"
          : "Let us review the visual card together to make this clear.",
      });
    } finally {
      setIsCheckingTeachBack(false);
    }
  };

  const handleListenPayslip = () => {
    const scripts: Record<LanguageCode, string> = {
      en: `Hello ${profile.name}. Your October net take-home salary is 18,450 rupees, including 2,100 rupees for 14 overtime hours. Your monthly PF deduction of 1,150 rupees is matched by the factory, bringing your total EPF savings vault to 48,300 rupees.`,
      hi: `नमस्ते ${profile.name}। अक्टूबर में आपके हाथ में आने वाली सैलरी 18,450 रुपये है, जिसमें 14 घंटे ओवरटाइम के 2,100 रुपये शामिल हैं। आपका 1,150 रुपये PF और कंपनी के 1,150 रुपये मिलाकर आपका कुल PF बचत खाता 48,300 रुपये हो गया है।`,
      bn: `নমস্কার ${profile.name}। অক্টোবর মাসে আপনার হাতে পাওয়া বেতন ১৮,৪৫০ টাকা, যার মধ্যে ১৪ ঘণ্টা ওভারটাইমের ২,১০০ টাকা আছে। আপনার ১,১৫০ টাকা ও কোম্পানির ১,১৫০ টাকা মিলিয়ে মোট PF সঞ্চয় ৪৮,৩০০ টাকা।`,
      ta: `வணக்கம் ${profile.name}. அக்டோபர் நிகர சம்பளம் 18,450 ரூபாய், இதில் 14 மணி ஓவர்டைம் 2,100 ரூபாய் உள்ளது. உங்கள் 1,150 ரூபாய் PF மற்றும் நிறுவனத்தின் 1,150 ரூபாய் சேர்ந்து மொத்த PF சேமிப்பு 48,300 ரூபாய்.`,
    };
    speakMessage(scripts[lang]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-7"
    >
      {/* Editorial Worker Greeting & Workspace Controls (Unboxed for visual breathing room) */}
      <section className="pb-5 border-b border-slate-200/90 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="flex items-center gap-4 min-w-0">
          <img
            src={IMG_AVATAR}
            alt={profile.name}
            referrerPolicy="no-referrer"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover ring-2 ring-white shadow-sm shrink-0"
          />
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500 truncate">
              {profile.plantName} · {profile.department}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight truncate">
              {t(UI_COPY.welcomeGreeting, lang)}, {profile.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-mono tabular-nums mt-0.5">
              Worker ID {profile.workerId}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="group"
            aria-label="Language selector"
            className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl shadow-xs"
          >
            {LANGUAGES.map((item) => {
              const active = item.code === lang;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLanguage(item.code)}
                  className={`btn-tactile min-h-[40px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 ${
                    active
                      ? "btn-primary-dark"
                      : "text-slate-600 hover:text-slate-950 hover:bg-slate-100"
                  }`}
                >
                  {item.nativeName}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleSlowAudio}
            aria-pressed={profile.slowAudio}
            className={`btn-tactile min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 ${
              profile.slowAudio
                ? "btn-primary-amber"
                : "btn-secondary"
            }`}
          >
            <Volume2 className="w-4 h-4 shrink-0" />
            <span>{t(UI_COPY.slowAudioLabel, lang)}</span>
          </button>

          <button
            type="button"
            onClick={onToggleOffline}
            aria-pressed={profile.offlineMode}
            className={`btn-tactile min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 ${
              profile.offlineMode
                ? "btn-primary-dark"
                : "btn-secondary"
            }`}
          >
            <WifiOff className="w-4 h-4 shrink-0" />
            <span>{t(UI_COPY.offlineReadyLabel, lang)}</span>
          </button>
        </div>
      </section>

      {/* Main Focal Split: Voice Companion (Left) + Salary & EPF Fintech Card (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Voice-First Ask WorkSense */}
        <section className="lg:col-span-7 surface-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5 max-w-xl">
                <KaamMitraEmblem className="w-11 h-11 shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-2xl sm:text-[2rem] leading-[1.18] font-bold text-slate-950 tracking-tight text-balance">
                    {t(UI_COPY.heroTitle, lang)}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
                    {t(UI_COPY.heroSubtitle, lang)}
                  </p>
                </div>
              </div>
              {isSpeaking && (
                <button
                  type="button"
                  onClick={handleStopAudio}
                  className="btn-tactile btn-primary-dark min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shrink-0 whitespace-nowrap"
                >
                  <VolumeX className="w-4 h-4" />
                  <span>{t(UI_COPY.stopAudio, lang)}</span>
                </button>
              )}
            </div>

            {/* Glove-Ready Voice Console */}
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleToggleMic}
                className={`btn-tactile min-h-[64px] pl-3.5 pr-6 py-3 rounded-2xl font-bold text-base flex items-center justify-center gap-3 shrink-0 whitespace-nowrap ${
                  isListening ? "btn-emergency" : "btn-primary-amber"
                }`}
              >
                <span className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </span>
                <span>{isListening ? t(UI_COPY.listeningNow, lang) : t(UI_COPY.tapAndSpeak, lang)}</span>
              </button>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitQuestion(queryText);
                }}
                className="flex-1 flex items-center gap-2 bg-slate-50 border border-slate-200 focus-within:border-amber-500 focus-within:bg-white rounded-2xl p-1.5 transition-colors"
              >
                <input
                  type="text"
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  placeholder={SAMPLE_VOICE_PROMPTS[lang][0]}
                  className="flex-1 min-w-0 bg-transparent px-3.5 py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isLoading || !queryText.trim()}
                  aria-label="Send question"
                  className="btn-tactile btn-primary-dark min-h-[48px] min-w-[48px] rounded-xl flex items-center justify-center shrink-0"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>

            {(isListening || isSpeaking) && (
              <div className="mt-4 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-amber-900">
                  {isListening ? t(UI_COPY.listeningNow, lang) : "WorkSense Audio Playing"}
                </span>
                <div className="flex items-center gap-1 h-5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((bar) => (
                    <motion.span
                      key={bar}
                      animate={{ scaleY: [0.35, 1, 0.45] }}
                      transition={{
                        duration: 0.55,
                        repeat: Infinity,
                        delay: bar * 0.08,
                      }}
                      className="w-1 h-5 rounded-full bg-amber-600 origin-center"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quick Voice Question Prompts */}
            <div className="mt-5">
              <p className="text-xs font-medium text-slate-500 mb-2">
                {lang === "hi"
                  ? "बोलने या सुनने के लिए किसी एक पर टैप करें:"
                  : lang === "bn"
                  ? "শুনতে যেকোনো একটি প্রশ্নে ট্যাপ করুন:"
                  : lang === "ta"
                  ? "கேட்க ஏதேனும் ஒன்றைத் தட்டவும்:"
                  : "Tap a common floor question:"}
              </p>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_VOICE_PROMPTS[lang].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => submitQuestion(prompt)}
                    className="btn-tactile btn-secondary min-h-[42px] px-4 py-2 text-left text-xs sm:text-sm font-medium rounded-xl"
                  >
                    “{prompt}”
                  </button>
                ))}
              </div>
            </div>
          </div>

          {isLoading && (
            <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700">
              {lang === "hi"
                ? "जवाब तैयार हो रहा है..."
                : lang === "bn"
                ? "উত্তর তৈরি হচ্ছে..."
                : lang === "ta"
                ? "பதில் தயாராகிறது..."
                : "Preparing clear audio answer..."}
            </div>
          )}

          {voiceError && (
            <div className="mt-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{voiceError}</span>
            </div>
          )}

          {qaResult && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16 }}
              className="mt-6 pt-5 border-t border-slate-200 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-base sm:text-lg font-medium text-slate-950 leading-relaxed">
                  {qaResult.answer}
                </p>
                <button
                  type="button"
                  onClick={() => speakMessage(qaResult.spokenSummary || qaResult.answer)}
                  className="btn-tactile btn-primary-amber min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shrink-0 whitespace-nowrap"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{t(UI_COPY.playAudio, lang)}</span>
                </button>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                <p className="text-xs font-semibold text-slate-500">
                  {t(UI_COPY.teachBackTitle, lang)}
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  {qaResult.teachBackPrompt}
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={teachBackInput}
                    onChange={(e) => setTeachBackInput(e.target.value)}
                    placeholder={
                      lang === "hi"
                        ? "यहाँ लिखें या बोलकर दोहराएं..."
                        : "Type or speak your short reply..."
                    }
                    className="flex-1 min-w-0 min-h-[44px] px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                  <button
                    type="button"
                    disabled={isCheckingTeachBack || !teachBackInput.trim()}
                    onClick={() => handleVerifyTeachBack(teachBackInput)}
                    className="btn-tactile btn-primary-dark min-h-[44px] px-4 py-2 text-sm font-semibold rounded-xl whitespace-nowrap shrink-0"
                  >
                    {isCheckingTeachBack ? "..." : t(UI_COPY.checkUnderstandingBtn, lang)}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModule(qaResult.suggestedModuleId || "machine-safety")}
                    className="btn-tactile btn-secondary min-h-[44px] px-4 py-2 text-sm font-semibold rounded-xl whitespace-nowrap shrink-0"
                  >
                    {t(UI_COPY.seeVisualLessonBtn, lang)}
                  </button>
                </div>

                {teachBackStatus && (
                  <div
                    className={`p-3 rounded-xl text-sm font-medium flex items-center gap-2 ${
                      teachBackStatus.understood
                        ? "bg-emerald-50 text-emerald-900 border border-emerald-200"
                        : "bg-amber-50 text-amber-900 border border-amber-200"
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{teachBackStatus.feedback}</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </section>

        {/* Right: Executive Fintech Worker Salary & EPF Vault Card */}
        <section className="lg:col-span-5 bg-[#0B1220] bg-[radial-gradient(ellipse_at_top_right,_rgba(245,158,11,0.16),_transparent_55%)] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-slate-300">
                {t(UI_COPY.netPayLabel, lang)}
              </p>
              <span className="text-xs font-mono tabular-nums text-emerald-300">
                Credited 5th Oct
              </span>
            </div>

            <div className="mt-2.5 flex items-baseline gap-3">
              <span className="text-4xl sm:text-5xl font-bold font-mono tabular-nums tracking-tight text-white">
                ₹18,450
              </span>
              <span className="text-sm text-emerald-300 font-semibold font-mono tabular-nums">
                +₹2,100 OT
              </span>
            </div>

            {/* Visual Rupee Split Bar */}
            <div className="mt-5 space-y-2">
              <div className="h-2.5 rounded-full bg-slate-800/90 overflow-hidden flex">
                <div className="bg-emerald-400 h-full" style={{ width: "93%" }} />
                <div className="bg-amber-400 h-full" style={{ width: "6%" }} />
                <div className="bg-sky-400 h-full" style={{ width: "1%" }} />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-300 font-mono tabular-nums">
                <span>93% Take-Home</span>
                <span>6% Your PF</span>
                <span>1% ESI</span>
              </div>
            </div>

            {/* EPF Savings Vault */}
            <div className="mt-5 rounded-2xl bg-white/[0.06] border border-white/10 p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
                  <PiggyBank className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-300">{t(UI_COPY.epfBalanceLabel, lang)}</p>
                  <p className="text-xl font-bold font-mono tabular-nums text-white">
                    ₹48,300
                  </p>
                </div>
              </div>
              <div className="text-right font-mono tabular-nums">
                <p className="text-xs font-semibold text-emerald-300">+₹2,300 / mo</p>
                <p className="text-[11px] text-slate-400">You + Factory Match</p>
              </div>
            </div>

            <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs sm:text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Gross (Basic + HRA + OT + Bonus)</span>
                <span className="font-mono tabular-nums font-semibold">₹19,800</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">PF Savings + ESI Health Insurance</span>
                <span className="font-mono tabular-nums font-semibold text-amber-300">
                  -₹1,350
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleListenPayslip}
              className="btn-tactile btn-primary-amber min-h-[52px] px-4 py-3 font-bold text-sm rounded-xl flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Volume2 className="w-5 h-5 shrink-0" />
              <span>{t(UI_COPY.listenPayslip, lang)}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("salary")}
              className="btn-tactile btn-glass min-h-[52px] px-4 py-3 font-semibold text-sm rounded-xl flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>{t(UI_COPY.viewFullPayslip, lang)}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </section>
      </div>

      {/* Unified 4-Column KPI Strip (Reduces card clutter via hairline dividers) */}
      <section className="surface-card rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/90 overflow-hidden">
        <button
          type="button"
          onClick={() => onNavigate("salary")}
          className="text-left p-5 hover:bg-slate-50/80 transition-colors flex items-start justify-between gap-3"
        >
          <div>
            <p className="text-xs font-medium text-slate-500">{t(UI_COPY.nextShiftLabel, lang)}</p>
            <p className="mt-1.5 text-xl font-bold font-mono tabular-nums text-slate-950">
              06:00 – 14:30
            </p>
            <p className="mt-1 text-xs text-slate-600">{t(UI_COPY.nextShiftMeta, lang)}</p>
          </div>
          <Calendar className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate("salary")}
          className="text-left p-5 hover:bg-slate-50/80 transition-colors flex items-start justify-between gap-3"
        >
          <div>
            <p className="text-xs font-medium text-slate-500">{t(UI_COPY.attendanceLabel, lang)}</p>
            <p className="mt-1.5 text-xl font-bold font-mono tabular-nums text-slate-950">
              24 / 26 Days
            </p>
            <p className="mt-1 text-xs text-emerald-700 font-semibold">
              {t(UI_COPY.bonusSafeLabel, lang)}
            </p>
          </div>
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate("progress")}
          className="text-left p-5 hover:bg-slate-50/80 transition-colors flex items-start justify-between gap-3"
        >
          <div>
            <p className="text-xs font-medium text-slate-500">
              {t(UI_COPY.comprehensionLabel, lang)}
            </p>
            <p className="mt-1.5 text-xl font-bold font-mono tabular-nums text-slate-950">
              {avgComprehension}%
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {profile.completedModuleIds.length}/{LEARNING_MODULES.length} verified
            </p>
          </div>
          <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate("progress")}
          className="text-left p-5 hover:bg-slate-50/80 transition-colors flex items-start justify-between gap-3"
        >
          <div>
            <p className="text-xs font-medium text-slate-500">
              {t(UI_COPY.rewardsCanteenLabel, lang)}
            </p>
            <p className="mt-1.5 text-xl font-bold font-mono tabular-nums text-slate-950">
              {profile.points} pts
            </p>
            <p className="mt-1 text-xs text-amber-700 font-semibold">
              {t(UI_COPY.freeChaiReady, lang)}
            </p>
          </div>
          <Award className="w-5 h-5 text-amber-600 shrink-0" />
        </button>
      </section>

      {/* Big Glove-Friendly Primary Feature Tiles with Photographic & Visual Clarity */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <button
          type="button"
          onClick={() => onNavigate("safety")}
          className="group text-left surface-card hover:border-amber-500 rounded-2xl overflow-hidden flex flex-col justify-between transition-all active:scale-[0.99]"
        >
          <div className="relative h-32 bg-slate-900 overflow-hidden">
            <img
              src={IMG_LOCKOUT}
              alt={t(UI_COPY.navSafety, lang)}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-3 left-4 w-9 h-9 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center">
              <HardHat className="w-5 h-5" />
            </div>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-950">
                  {t(UI_COPY.navSafety, lang)}
                </h3>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition-colors" />
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t(UI_COPY.tileSafetyDesc, lang)}
              </p>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("salary")}
          className="group text-left surface-card hover:border-amber-500 rounded-2xl overflow-hidden flex flex-col justify-between transition-all active:scale-[0.99]"
        >
          <div className="relative h-32 bg-slate-900 overflow-hidden">
            <img
              src={IMG_PAYSLIP}
              alt={t(UI_COPY.navSalary, lang)}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
              <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
                <IndianRupee className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold font-mono tabular-nums text-emerald-300">
                ₹18,450 · ₹48,300 PF
              </span>
            </div>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-950">
                  {t(UI_COPY.navSalary, lang)}
                </h3>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition-colors" />
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t(UI_COPY.tileSalaryDesc, lang)}
              </p>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("library")}
          className="group text-left surface-card hover:border-amber-500 rounded-2xl overflow-hidden flex flex-col justify-between transition-all active:scale-[0.99]"
        >
          <div className="relative h-32 bg-slate-900 overflow-hidden">
            <img
              src={IMG_PPE}
              alt={t(UI_COPY.navLibrary, lang)}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-3 left-4 w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <Images className="w-5 h-5" />
            </div>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-950">
                  {t(UI_COPY.navLibrary, lang)}
                </h3>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition-colors" />
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t(UI_COPY.tileLibraryDesc, lang)}
              </p>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("progress")}
          className="group text-left surface-card hover:border-amber-500 rounded-2xl overflow-hidden flex flex-col justify-between transition-all active:scale-[0.99]"
        >
          <div className="relative h-32 bg-slate-900 overflow-hidden">
            <img
              src={IMG_FACTORY_HERO}
              alt={t(UI_COPY.navProgress, lang)}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <ComprehensionRing percent={avgComprehension} size={46} strokeWidth={4} />
                <span className="text-xs font-mono tabular-nums font-bold text-amber-300">
                  {profile.points} pts
                </span>
              </div>
              <Award className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-950">
                  {t(UI_COPY.navProgress, lang)}
                </h3>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition-colors" />
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t(UI_COPY.tileRewardsDesc, lang)}
              </p>
            </div>
          </div>
        </button>
      </section>

      {/* Prominent Red Emergency Strip (Always Visible on Home) */}
      <section className="bg-red-600 text-white rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <Siren className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-lg font-bold">
              {t(UI_COPY.emergencyBtn, lang)}
            </h3>
            <p className="text-sm text-red-100">
              {t(UI_COPY.emergencyBannerDesc, lang)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate("emergency")}
          className="btn-tactile btn-secondary min-h-[56px] px-6 py-3 text-red-700 font-bold text-base rounded-xl shrink-0 whitespace-nowrap"
        >
          {t(UI_COPY.openEmergencyCta, lang)}
        </button>
      </section>
    </motion.div>
  );
}
