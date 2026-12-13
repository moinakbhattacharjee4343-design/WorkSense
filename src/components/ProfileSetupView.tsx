import { useRef, useState } from "react";
import { ArrowLeft, CheckCircle2, Mic, MicOff, RotateCcw, Volume2 } from "lucide-react";
import { IMG_AVATAR } from "../data/content";
import { LANGUAGES, t, UI_COPY } from "../data/translations";
import { LanguageCode, WorkerProfile } from "../types";
import { speakText, startListening } from "../utils/speech";

interface ProfileSetupViewProps {
  profile: WorkerProfile;
  onSaveProfile: (updated: Partial<WorkerProfile>) => void;
  onResetDemo: () => void;
  onBack: () => void;
}

export function ProfileSetupView({
  profile,
  onSaveProfile,
  onResetDemo,
  onBack,
}: ProfileSetupViewProps) {
  const [name, setName] = useState(profile.name);
  const [workerId, setWorkerId] = useState(profile.workerId);
  const [language, setLanguage] = useState<LanguageCode>(profile.language);
  const [supervisorPhone, setSupervisorPhone] = useState(profile.supervisorPhone);
  const [slowAudio, setSlowAudio] = useState(profile.slowAudio);
  const [offlineMode, setOfflineMode] = useState(profile.offlineMode);
  const [isListeningName, setIsListeningName] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  const stopListenRef = useRef<(() => void) | null>(null);

  const handleVoiceName = () => {
    if (isListeningName) {
      stopListenRef.current?.();
      setIsListeningName(false);
      return;
    }

    speakText(
      language === "hi"
        ? "कृपया अपना नाम बोलें।"
        : language === "bn"
        ? "অনুগ্রহ করে আপনার নাম বলুন।"
        : language === "ta"
        ? "உங்கள் பெயரைச் சொல்லுங்கள்."
        : "Please tell me your name.",
      language,
      { slow: slowAudio, volume: 1.0 }
    );

    setIsListeningName(true);
    stopListenRef.current = startListening(language, {
      onResult: (transcript) => {
        setName(transcript);
        setIsListeningName(false);
        speakText(
          language === "hi"
            ? `आपका नाम ${transcript}। क्या यह सही है?`
            : `Your name is ${transcript}. Is this correct?`,
          language,
          { slow: slowAudio, volume: 1.0 }
        );
      },
      onError: () => setIsListeningName(false),
      onEnd: () => setIsListeningName(false),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      name: name.trim() || "Rajesh Sharma",
      workerId: workerId.trim() || "KM-4082",
      language,
      supervisorPhone: supervisorPhone.trim() || "+91 98100 44210",
      slowAudio,
      offlineMode,
    });
    setSavedBanner(true);
    speakText(
      language === "hi"
        ? "प्रोफ़ाइल और भाषा सुरक्षित हो गई है।"
        : "Profile and language saved.",
      language,
      { slow: slowAudio, volume: 1.0 }
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="btn-tactile btn-secondary min-h-[44px] px-3.5 py-2 rounded-xl flex items-center gap-2 font-semibold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t(UI_COPY.navHome, profile.language)}</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-950">
              {t(UI_COPY.setupProfile, profile.language)}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Choose your preferred language, voice ID, and factory floor audio preferences
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6"
      >
        <div className="flex items-center gap-4">
          <img
            src={IMG_AVATAR}
            alt={name}
            referrerPolicy="no-referrer"
            className="w-16 h-16 rounded-2xl object-cover border border-slate-200"
          />
          <div>
            <p className="text-base font-bold text-slate-950">{name}</p>
            <p className="text-xs text-slate-600 font-mono tabular-nums">
              ID {workerId} · {profile.department}
            </p>
          </div>
        </div>

        {/* Large Language Selection Tiles */}
        <div className="space-y-2.5">
          <label className="block text-sm font-bold text-slate-900">
            Primary Language (Audio & Screens)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {LANGUAGES.map((item) => {
              const active = item.code === language;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setLanguage(item.code);
                    speakText(item.nativeName, item.code, { slow: slowAudio, volume: 1.0 });
                  }}
                  className={`btn-tactile min-h-[72px] p-3.5 rounded-xl text-left ${
                    active ? "btn-primary-dark" : "btn-secondary"
                  }`}
                >
                  <p className="text-lg font-bold">{item.nativeName}</p>
                  <p
                    className={`text-xs mt-0.5 ${
                      active ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {item.englishName}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Worker Name with Mic Input + Worker ID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="worker-name" className="block text-sm font-bold text-slate-900">
              Worker Name (Speak or Type)
            </label>
            <div className="flex gap-2">
              <input
                id="worker-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 min-w-0 min-h-[48px] px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
              <button
                type="button"
                onClick={handleVoiceName}
                aria-label="Speak your name"
                className={`btn-tactile min-h-[48px] min-w-[48px] rounded-xl flex items-center justify-center shrink-0 ${
                  isListeningName ? "btn-emergency" : "btn-primary-amber"
                }`}
              >
                {isListeningName ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="worker-id" className="block text-sm font-bold text-slate-900">
              Worker ID
            </label>
            <input
              id="worker-id"
              type="text"
              value={workerId}
              onChange={(e) => setWorkerId(e.target.value)}
              className="w-full min-h-[48px] px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="sup-phone" className="block text-sm font-bold text-slate-900">
            Emergency Supervisor Helpline Number
          </label>
          <input
            id="sup-phone"
            type="text"
            value={supervisorPhone}
            onChange={(e) => setSupervisorPhone(e.target.value)}
            className="w-full min-h-[48px] px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
        </div>

        {/* Toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={() => setSlowAudio((s) => !s)}
            aria-pressed={slowAudio}
            className={`btn-tactile min-h-[56px] px-4 py-3 rounded-xl border text-left flex items-center justify-between ${
              slowAudio ? "bg-amber-50 border-amber-400 shadow-xs" : "btn-secondary"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Volume2 className="w-5 h-5 text-amber-700" />
              <span className="text-sm font-semibold text-slate-900">Slow & Clear Audio</span>
            </div>
            <span className="text-xs font-bold text-slate-700">{slowAudio ? "ON" : "OFF"}</span>
          </button>

          <button
            type="button"
            onClick={() => setOfflineMode((o) => !o)}
            aria-pressed={offlineMode}
            className={`btn-tactile min-h-[56px] px-4 py-3 rounded-xl text-left flex items-center justify-between ${
              offlineMode ? "btn-primary-dark" : "btn-secondary"
            }`}
          >
            <span className="text-sm font-semibold">Offline Floor Demo Mode</span>
            <span className="text-xs font-bold">{offlineMode ? "ON" : "OFF"}</span>
          </button>
        </div>

        {savedBanner && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Profile preferences saved on this device.</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onResetDemo}
            className="btn-tactile btn-secondary min-h-[48px] px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo Progress</span>
          </button>

          <button
            type="submit"
            className="btn-tactile btn-primary-dark min-h-[52px] px-6 py-3 rounded-xl font-bold text-sm"
          >
            Save & Return to Home
          </button>
        </div>
      </form>
    </div>
  );
}
