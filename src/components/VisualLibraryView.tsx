import { useEffect, useState } from "react";
import { ArrowLeft, Film, HelpCircle, Volume2, X } from "lucide-react";
import { VISUAL_LIBRARY } from "../data/content";
import { t, UI_COPY } from "../data/translations";
import { LanguageCode, VisualLibraryItem, WorkerProfile } from "../types";
import { speakText, stopSpeaking } from "../utils/speech";
import { IconHelper } from "./IconHelper";

interface VisualLibraryViewProps {
  profile: WorkerProfile;
  onBack: () => void;
  onQuizModule: (moduleId: string) => void;
}

const CATEGORIES = ["All", "PPE", "Machine", "Fire", "Chemical", "HR & Pay"] as const;

export function VisualLibraryView({
  profile,
  onBack,
  onQuizModule,
}: VisualLibraryViewProps) {
  const lang: LanguageCode = profile.language;
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [selectedItem, setSelectedItem] = useState<VisualLibraryItem | null>(null);
  const [videoStepIdx, setVideoStepIdx] = useState(0);

  const items = VISUAL_LIBRARY.filter((item) =>
    category === "All" ? true : item.category === category
  );

  useEffect(() => {
    if (!selectedItem?.hasVideo || !selectedItem.videoSteps?.length) return;
    const timer = window.setInterval(() => {
      setVideoStepIdx((prev) => (prev + 1) % selectedItem.videoSteps!.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [selectedItem]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onBack();
            }}
            className="btn-tactile btn-secondary min-h-[44px] px-3.5 py-2 rounded-xl flex items-center gap-2 font-semibold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t(UI_COPY.navHome, lang)}</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-950">{t(UI_COPY.navLibrary, lang)}</h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Tap any safety icon or payslip card to hear instructions or watch a quick clip
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Category Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-xl w-fit shadow-xs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`btn-tactile min-h-[40px] px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap ${
              category === cat
                ? "btn-primary-dark"
                : "text-slate-600 hover:text-slate-950 hover:bg-slate-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Large Touch-Friendly Icon & Image Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => (
          <div
            key={item.id}
            className="surface-card rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <button
              type="button"
              onClick={() => {
                setVideoStepIdx(0);
                setSelectedItem(item);
                speakText(t(item.audioScript, lang), lang, {
                  slow: profile.slowAudio,
                  volume: 1.0,
                });
              }}
              className="text-left flex-1"
            >
              {item.imagePath ? (
                <div className="h-40 bg-slate-100 overflow-hidden">
                  <img
                    src={item.imagePath}
                    alt={t(item.title, lang)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="h-40 bg-slate-50 border-b border-slate-100 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center">
                    <IconHelper name={item.iconName} className="w-10 h-10" />
                  </div>
                </div>
              )}

              <div className="p-5">
                <p className="text-xs font-medium text-slate-500">
                  {item.category}
                  {item.hasVideo ? " · Short Video Available" : ""}
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-950">
                  {t(item.title, lang)}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {t(item.shortRule, lang)}
                </p>
              </div>
            </button>

            <div className="px-5 pb-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  speakText(t(item.audioScript, lang), lang, {
                    slow: profile.slowAudio,
                    volume: 1.0,
                  })
                }
                className="btn-tactile btn-primary-amber flex-1 min-h-[44px] px-3.5 py-2 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4" />
                <span>{t(UI_COPY.playAudio, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => onQuizModule(item.linkedModuleId)}
                className="btn-tactile btn-secondary min-h-[44px] px-3.5 py-2 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Quiz Me</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal with Short Video Storyboard */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-xl">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-950">
                {t(selectedItem.title, lang)}
              </h3>
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setSelectedItem(null);
                }}
                aria-label="Close"
                className="btn-tactile btn-secondary min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedItem.hasVideo && selectedItem.videoSteps?.length ? (
              <div className="bg-slate-950 text-white p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                  <Film className="w-4 h-4" />
                  <span>
                    Short Video Step {videoStepIdx + 1} of {selectedItem.videoSteps.length}
                  </span>
                </div>
                <div className="min-h-[140px] rounded-xl bg-slate-900 border border-slate-800 p-5 flex flex-col items-center justify-center text-center">
                  <IconHelper
                    name={selectedItem.iconName}
                    className="w-12 h-12 text-amber-400 mb-3"
                  />
                  <p className="text-base sm:text-lg font-bold">
                    {t(selectedItem.videoSteps[videoStepIdx], lang)}
                  </p>
                </div>
              </div>
            ) : selectedItem.imagePath ? (
              <img
                src={selectedItem.imagePath}
                alt={t(selectedItem.title, lang)}
                referrerPolicy="no-referrer"
                className="w-full h-56 object-cover"
              />
            ) : (
              <div className="h-44 bg-slate-900 flex items-center justify-center">
                <IconHelper name={selectedItem.iconName} className="w-16 h-16 text-amber-400" />
              </div>
            )}

            <div className="p-5 space-y-4">
              <p className="text-base text-slate-800 leading-relaxed">
                {t(selectedItem.audioScript, lang)}
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    speakText(t(selectedItem.audioScript, lang), lang, {
                      slow: profile.slowAudio,
                      volume: 1.0,
                    })
                  }
                  className="btn-tactile btn-primary-amber min-h-[48px] px-4 py-2.5 font-semibold text-sm rounded-xl flex items-center justify-center gap-2"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{t(UI_COPY.playAudio, lang)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const modId = selectedItem.linkedModuleId;
                    setSelectedItem(null);
                    onQuizModule(modId);
                  }}
                  className="btn-tactile btn-primary-dark min-h-[48px] px-4 py-2.5 font-semibold text-sm rounded-xl flex items-center justify-center gap-2"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Quiz Me</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
