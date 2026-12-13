import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Film,
  Mic,
  MicOff,
  RotateCcw,
  Volume2,
} from "lucide-react";
import { LEARNING_MODULES } from "../data/content";
import { t, UI_COPY } from "../data/translations";
import { LanguageCode, LearningModule, WorkerProfile } from "../types";
import { playTone, speakText, startListening, stopSpeaking } from "../utils/speech";
import { IconHelper } from "./IconHelper";
import { SafetyDiagramVisual } from "./VisualOriginals";

interface SafetyModulesViewProps {
  profile: WorkerProfile;
  initialModuleId?: string | null;
  onBack: () => void;
  onCompleteModule: (moduleId: string, score: number, pointsEarned: number, isWeak: boolean) => void;
}

export function SafetyModulesView({
  profile,
  initialModuleId,
  onBack,
  onCompleteModule,
}: SafetyModulesViewProps) {
  const lang: LanguageCode = profile.language;
  const [filter, setFilter] = useState<"all" | "safety" | "hr">("all");
  const [activeModuleId, setActiveModuleId] = useState<string | null>(initialModuleId ?? null);

  useEffect(() => {
    if (initialModuleId) {
      setActiveModuleId(initialModuleId);
    }
  }, [initialModuleId]);

  const activeModule = LEARNING_MODULES.find((m) => m.id === activeModuleId) ?? null;

  if (activeModule) {
    return (
      <ModulePlayer
        module={activeModule}
        profile={profile}
        onExit={() => {
          stopSpeaking();
          setActiveModuleId(null);
        }}
        onComplete={(score, isWeak) => {
          onCompleteModule(activeModule.id, score, activeModule.pointsReward, isWeak);
        }}
      />
    );
  }

  const visibleModules = LEARNING_MODULES.filter((m) =>
    filter === "all" ? true : m.category === filter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="btn-tactile btn-secondary min-h-[44px] px-3.5 py-2 rounded-xl flex items-center gap-2 font-medium text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t(UI_COPY.navHome, lang)}</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-950">{t(UI_COPY.navSafety, lang)}</h1>
            <p className="text-xs sm:text-sm text-slate-600">
              2-minute audio & visual lessons with adaptive teach-back checks
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl shadow-xs">
          {(["all", "safety", "hr"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`btn-tactile min-h-[40px] px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap ${
                filter === tab
                  ? "btn-primary-dark"
                  : "text-slate-600 hover:text-slate-950 hover:bg-slate-100"
              }`}
            >
              {tab === "all" ? "All Topics" : tab === "safety" ? "Factory Safety" : "HR & Payslip"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleModules.map((mod) => {
          const score = profile.comprehensionScores[mod.id];
          const isCompleted = profile.completedModuleIds.includes(mod.id);
          const needsReview = profile.weakModuleIds.includes(mod.id);

          return (
            <div
              key={mod.id}
              className="surface-card rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {mod.imagePath ? (
                  <div className="relative h-44 bg-slate-100 overflow-hidden">
                    <img
                      src={mod.imagePath}
                      alt={t(mod.title, lang)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-44 bg-slate-900 text-white flex items-center justify-center">
                    <IconHelper name={mod.iconName} className="w-16 h-16 text-amber-400" />
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">
                      {mod.category === "safety" ? "Safety" : "HR & Pay"}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{mod.durationLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">+{mod.pointsReward} pts</span>
                  </div>

                  <h2 className="mt-2 text-lg font-bold text-slate-950">
                    {t(mod.title, lang)}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {t(mod.subtitle, lang)}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold">
                  {needsReview ? (
                    <span className="text-amber-700">Needs Adaptive Review ({score ?? 55}%)</span>
                  ) : isCompleted ? (
                    <span className="text-emerald-700">Verified · {score ?? 90}% understood</span>
                  ) : (
                    <span className="text-slate-500">Not started yet</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`btn-tactile min-h-[48px] w-full px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 ${
                    needsReview ? "btn-primary-amber" : "btn-primary-dark"
                  }`}
                >
                  <span>{needsReview ? "Re-Teach & Pass" : isCompleted ? "Review Lesson" : "Start Lesson"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface ModulePlayerProps {
  module: LearningModule;
  profile: WorkerProfile;
  onExit: () => void;
  onComplete: (score: number, isWeak: boolean) => void;
}

function ModulePlayer({ module, profile, onExit, onComplete }: ModulePlayerProps) {
  const lang = profile.language;
  const [stage, setStage] = useState<"lesson" | "quiz" | "adaptive" | "teachback" | "done">("lesson");
  const [stepIdx, setStepIdx] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [videoFrameIdx, setVideoFrameIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [retriedAdaptive, setRetriedAdaptive] = useState(false);

  // Teach-back state
  const [teachAnswer, setTeachAnswer] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [teachResult, setTeachResult] = useState<{
    understood: boolean;
    score: number;
    feedback: string;
    adaptiveTip: string;
  } | null>(null);

  const stopListenRef = useRef<(() => void) | null>(null);
  const currentStep = module.steps[stepIdx];

  useEffect(() => {
    if (stage === "lesson" && currentStep) {
      speakText(t(currentStep.spokenText, lang), lang, {
        slow: profile.slowAudio,
        volume: 1.0,
      });
    } else if (stage === "quiz") {
      speakText(t(module.quiz.question, lang), lang, {
        slow: profile.slowAudio,
        volume: 1.0,
      });
    } else if (stage === "adaptive") {
      // Adaptive slower audio explanation
      speakText(t(module.quiz.adaptiveExplanation, lang), lang, {
        slow: true,
        volume: 1.0,
      });
    } else if (stage === "teachback") {
      speakText(t(module.teachBack.prompt, lang), lang, {
        slow: profile.slowAudio,
        volume: 1.0,
      });
    }
  }, [stage, stepIdx, lang, module, currentStep, profile.slowAudio]);

  // Explainer storyboard video auto-advance
  useEffect(() => {
    if (!showVideo || !module.videoFrames?.length) return;
    const frame = module.videoFrames[videoFrameIdx];
    if (frame) {
      speakText(t(frame.caption, lang), lang, { slow: profile.slowAudio, volume: 1.0 });
    }
    const timer = window.setTimeout(() => {
      setVideoFrameIdx((prev) => (prev + 1) % module.videoFrames!.length);
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [showVideo, videoFrameIdx, module.videoFrames, lang, profile.slowAudio]);

  const handleAnswerQuiz = (optionId: string) => {
    setSelectedOption(optionId);
    if (optionId === module.quiz.correctOptionId) {
      playTone("success");
      setStage("teachback");
    } else {
      playTone("retry");
      setRetriedAdaptive(true);
      setStage("adaptive");
    }
  };

  const handleSimplerCheck = (yesClicked: boolean) => {
    if (yesClicked === module.quiz.simplerCorrectYes) {
      playTone("success");
      setStage("teachback");
    } else {
      playTone("retry");
      speakText(t(module.quiz.adaptiveExplanation, lang), lang, { slow: true, volume: 1.0 });
    }
  };

  const handleToggleMic = () => {
    if (isListening) {
      stopListenRef.current?.();
      setIsListening(false);
      return;
    }
    setIsListening(true);
    stopListenRef.current = startListening(lang, {
      onResult: (transcript) => {
        setTeachAnswer(transcript);
        setIsListening(false);
      },
      onError: () => setIsListening(false),
      onEnd: () => setIsListening(false),
    });
  };

  const evaluateTeachBack = async (answerOverride?: string) => {
    const finalInput = (answerOverride ?? teachAnswer).trim();
    if (!finalInput) return;

    setIsEvaluating(true);
    try {
      if (!profile.offlineMode) {
        const res = await fetch("/api/teachback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: t(module.teachBack.prompt, lang),
            userAnswer: finalInput,
            expectedKeywords: module.teachBack.expectedKeywords,
            expectedConcepts: module.teachBack.expectedKeywords,
            language: lang,
            moduleTitle: t(module.title, lang),
          }),
        });
        if (res.ok) {
          const data = await res.json();
          const finalScore = retriedAdaptive ? Math.min(data.score, 85) : data.score;
          setTeachResult({
            understood: Boolean(data.understood),
            score: finalScore,
            feedback: data.feedback,
            adaptiveTip: data.adaptiveTip,
          });
          if (data.understood) {
            playTone("success");
            onComplete(finalScore, false);
          } else {
            playTone("retry");
            onComplete(finalScore, true);
          }
          speakText(data.feedback, lang, { slow: profile.slowAudio, volume: 1.0 });
          setIsEvaluating(false);
          return;
        }
      }

      // Offline / local keyword matching fallback
      const lower = finalInput.toLowerCase();
      const matched = module.teachBack.expectedKeywords.some((kw) =>
        lower.includes(kw.toLowerCase())
      );
      const score = matched ? (retriedAdaptive ? 84 : 94) : 52;
      const result = {
        understood: matched,
        score,
        feedback: matched
          ? lang === "hi"
            ? "बहुत बढ़िया! आपने मुख्य सुरक्षा नियम सही समझा और समझाया।"
            : "Great job! You clearly explained the core safety rule."
          : lang === "hi"
          ? "मुख्य शब्द छूट गया। आइए नीचे दिए उदाहरण को एक बार फिर देखें।"
          : "You missed the key safety action. Review the highlighted example below and try once more.",
        adaptiveTip: t(module.teachBack.sampleGoodAnswer, lang),
      };
      setTeachResult(result);
      if (matched) {
        playTone("success");
        onComplete(score, false);
      } else {
        playTone("retry");
        onComplete(score, true);
      }
      speakText(result.feedback, lang, { slow: profile.slowAudio, volume: 1.0 });
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onExit}
          className="btn-tactile btn-secondary min-h-[44px] px-3.5 py-2 rounded-xl flex items-center gap-2 text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Modules</span>
        </button>

        <span className="text-xs sm:text-sm font-semibold text-slate-600">
          {stage === "lesson"
            ? `Step ${stepIdx + 1} of ${module.steps.length}`
            : stage === "quiz"
            ? "Quick Check"
            : stage === "adaptive"
            ? "Simpler Re-Explanation"
            : stage === "teachback"
            ? "Voice Teach-Back"
            : "Completed"}
        </span>
      </div>

      {/* Stage 1: Visual + Audio Lesson & Optional Video Explainer */}
      {stage === "lesson" && currentStep && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          {showVideo && module.videoFrames?.length ? (
            <div className="bg-slate-950 text-white p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-amber-400">
                  Short Visual Explainer ({videoFrameIdx + 1}/{module.videoFrames.length})
                </span>
                <button
                  type="button"
                  onClick={() => setShowVideo(false)}
                  className="btn-tactile btn-glass min-h-[38px] px-3 py-1 rounded-lg text-xs font-semibold"
                >
                  Back to Slide
                </button>
              </div>
              <div className="min-h-[220px] rounded-xl bg-slate-900 border border-slate-800 p-5 flex flex-col items-center justify-center text-center gap-4">
                <SafetyDiagramVisual tag={module.videoFrames[videoFrameIdx].visualTag} />
                <p className="text-base sm:text-lg font-bold max-w-xl">
                  {t(module.videoFrames[videoFrameIdx].caption, lang)}
                </p>
              </div>
              <div className="flex items-center justify-center gap-2">
                {module.videoFrames.map((f, idx) => (
                  <button
                    key={f.visualTag}
                    type="button"
                    onClick={() => setVideoFrameIdx(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === videoFrameIdx ? "w-10 bg-amber-500" : "w-3 bg-slate-700"
                    }`}
                    aria-label={`Frame ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          ) : currentStep.imagePath ? (
            <div className="h-64 sm:h-80 bg-slate-100">
              <img
                src={currentStep.imagePath}
                alt={t(currentStep.title, lang)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="py-6 px-4 bg-slate-950 flex items-center justify-center">
              <SafetyDiagramVisual tag={currentStep.iconName} />
            </div>
          )}

          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-slate-950">
                {t(currentStep.title, lang)}
              </h2>
              <div className="flex items-center gap-2">
                {module.hasExplainerVideo && !showVideo && (
                  <button
                    type="button"
                    onClick={() => {
                      setVideoFrameIdx(0);
                      setShowVideo(true);
                    }}
                    className="btn-tactile btn-secondary min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl flex items-center gap-2"
                  >
                    <Film className="w-4 h-4" />
                    <span>Watch 15s Explainer</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    speakText(t(currentStep.spokenText, lang), lang, {
                      slow: profile.slowAudio,
                      volume: 1.0,
                    })
                  }
                  className="btn-tactile btn-primary-amber min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl flex items-center gap-2"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{t(UI_COPY.playAudio, lang)}</span>
                </button>
              </div>
            </div>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {t(currentStep.body, lang)}
            </p>

            <div className="pt-2 flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="btn-tactile btn-secondary min-h-[48px] px-5 py-2.5 rounded-xl disabled:opacity-40 font-semibold text-sm"
              >
                Previous
              </button>

              {stepIdx < module.steps.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setShowVideo(false);
                    setStepIdx((i) => i + 1);
                  }}
                  className="btn-tactile btn-primary-dark min-h-[52px] px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setShowVideo(false);
                    setStage("quiz");
                  }}
                  className="btn-tactile btn-primary-amber min-h-[52px] px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2"
                >
                  <span>Check My Understanding</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stage 2: Micro-Quiz */}
      {stage === "quiz" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-amber-700">Quick Safety & Policy Check</p>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold text-slate-950">
                {t(module.quiz.question, lang)}
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                speakText(t(module.quiz.question, lang), lang, {
                  slow: profile.slowAudio,
                  volume: 1.0,
                })
              }
              className="btn-tactile btn-secondary min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center shrink-0"
              aria-label="Play question audio"
            >
              <Volume2 className="w-5 h-5 text-slate-800" />
            </button>
          </div>

          <div className="space-y-3">
            {module.quiz.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleAnswerQuiz(opt.id)}
                className={`btn-tactile w-full min-h-[64px] p-4 rounded-2xl border text-left flex items-center gap-4 ${
                  selectedOption === opt.id
                    ? "border-amber-600 bg-amber-50 shadow-xs"
                    : "btn-secondary"
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                  <IconHelper name={opt.iconName} className="w-6 h-6" />
                </div>
                <span className="text-base font-semibold text-slate-900">
                  {t(opt.label, lang)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Stage 3: Adaptive Re-Explanation (When User Missed Question) */}
      {stage === "adaptive" && (
        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-950">
              Let’s Look at This Another Way (Slower Audio)
            </h2>
            <button
              type="button"
              onClick={() =>
                speakText(t(module.quiz.adaptiveExplanation, lang), lang, {
                  slow: true,
                  volume: 1.0,
                })
              }
              className="btn-tactile btn-secondary min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2"
            >
              <Volume2 className="w-4 h-4" />
              <span>Listen Slowly</span>
            </button>
          </div>

          <p className="text-base sm:text-lg text-slate-900 leading-relaxed font-medium">
            {t(module.quiz.adaptiveExplanation, lang)}
          </p>

          <div className="bg-white border border-amber-200 rounded-xl p-5 space-y-4">
            <p className="text-base font-bold text-slate-950">
              {t(module.quiz.simplerCheckQuestion, lang)}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleSimplerCheck(true)}
                className="btn-tactile btn-primary-emerald min-h-[56px] rounded-xl font-bold text-base"
              >
                Yes (हाँ / হ্যাঁ / ஆம்)
              </button>
              <button
                type="button"
                onClick={() => handleSimplerCheck(false)}
                className="btn-tactile btn-secondary min-h-[56px] rounded-xl font-bold text-base"
              >
                No (नहीं / না / இல்லை)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stage 4: Voice Teach-Back Challenge */}
      {stage === "teachback" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-emerald-700">
                Final Step · {t(UI_COPY.teachBackTitle, lang)}
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold text-slate-950">
                {t(module.teachBack.prompt, lang)}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{t(module.teachBack.hint, lang)}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                speakText(t(module.teachBack.prompt, lang), lang, {
                  slow: profile.slowAudio,
                  volume: 1.0,
                })
              }
              className="btn-tactile btn-secondary min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center shrink-0"
              aria-label="Hear teach-back prompt"
            >
              <Volume2 className="w-5 h-5 text-slate-800" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleToggleMic}
              className={`btn-tactile min-h-[56px] px-5 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shrink-0 ${
                isListening ? "btn-emergency" : "btn-primary-amber"
              }`}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              <span>{isListening ? "Listening..." : "Speak Your Answer"}</span>
            </button>

            <input
              type="text"
              value={teachAnswer}
              onChange={(e) => setTeachAnswer(e.target.value)}
              placeholder={t(module.teachBack.sampleGoodAnswer, lang)}
              className="flex-1 min-w-0 min-h-[56px] px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm sm:text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={isEvaluating || !teachAnswer.trim()}
              onClick={() => evaluateTeachBack()}
              className="btn-tactile btn-primary-dark min-h-[52px] px-6 py-3 rounded-xl font-bold text-sm"
            >
              {isEvaluating ? "Checking Comprehension..." : "Submit Teach-Back"}
            </button>

            <button
              type="button"
              onClick={() => {
                const sample = t(module.teachBack.sampleGoodAnswer, lang);
                setTeachAnswer(sample);
                evaluateTeachBack(sample);
              }}
              className="btn-tactile btn-secondary min-h-[52px] px-4 py-3 rounded-xl font-semibold text-sm"
            >
              Use Example Answer
            </button>
          </div>

          {teachResult && (
            <div
              className={`rounded-2xl p-5 border space-y-4 ${
                teachResult.understood
                  ? "bg-emerald-50 border-emerald-200"
                  : "bg-amber-50 border-amber-200"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-base text-slate-950">
                  <CheckCircle2
                    className={`w-5 h-5 ${
                      teachResult.understood ? "text-emerald-700" : "text-amber-700"
                    }`}
                  />
                  <span>
                    {teachResult.understood
                      ? `Comprehension Verified (${teachResult.score}%) · +${module.pointsReward} Points`
                      : `Needs Practice (${teachResult.score}%)`}
                  </span>
                </div>
              </div>
              <p className="text-sm sm:text-base text-slate-800">{teachResult.feedback}</p>
              <p className="text-xs sm:text-sm text-slate-700 bg-white/80 rounded-xl p-3">
                Key point: {teachResult.adaptiveTip}
              </p>
              <div className="flex flex-wrap gap-3">
                {teachResult.understood ? (
                  <button
                    type="button"
                    onClick={onExit}
                    className="btn-tactile btn-primary-emerald min-h-[48px] px-5 py-2.5 font-bold text-sm rounded-xl"
                  >
                    Done & Collect Points
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setTeachResult(null);
                      setTeachAnswer("");
                    }}
                    className="btn-tactile btn-primary-amber min-h-[48px] px-5 py-2.5 font-bold text-sm rounded-xl flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Try Teach-Back Again</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
