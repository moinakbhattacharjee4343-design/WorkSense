import { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, PhoneCall, Siren, Volume2 } from "lucide-react";
import { EMERGENCY_PROTOCOLS, IMG_FIRST_AID } from "../data/content";
import { t, UI_COPY } from "../data/translations";
import { LanguageCode, WorkerProfile } from "../types";
import { playTone, speakText, stopSpeaking } from "../utils/speech";
import { IconHelper } from "./IconHelper";

interface EmergencyViewProps {
  profile: WorkerProfile;
  onBack: () => void;
}

export function EmergencyView({ profile, onBack }: EmergencyViewProps) {
  const lang: LanguageCode = profile.language;
  const [selectedId, setSelectedId] = useState<"fire" | "electric" | "bleeding" | null>(null);
  const [alertSent, setAlertSent] = useState(false);

  const selectedProtocol =
    EMERGENCY_PROTOCOLS.find((p) => p.id === selectedId) ?? null;

  useEffect(() => {
    playTone("emergency");
    const prompt: Record<LanguageCode, string> = {
      en: "Emergency mode active. Tap Fire, Electric Shock, or Bleeding for immediate instructions.",
      hi: "आपातकालीन मदद चालू है। आग, बिजली का झटका, या खून बहने में से एक चुनें।",
      bn: "জরুরি সাহায্য চালু হয়েছে। আগুন, বিদ্যুৎস্পৃষ্ট বা রক্তপাতের মধ্যে একটি বেছে নিন।",
      ta: "அவசர உதவி தயார். தீ, மின்சார அதிர்ச்சி அல்லது காயம் இதில் ஒன்றைத் தேர்ந்தெடுக்கவும்.",
    };
    speakText(prompt[lang], lang, { slow: false, volume: 1.0 });

    return () => stopSpeaking();
  }, [lang]);

  const handleSelectEmergency = (id: "fire" | "electric" | "bleeding") => {
    setSelectedId(id);
    const proto = EMERGENCY_PROTOCOLS.find((p) => p.id === id);
    if (!proto) return;
    const fullAudio = `${t(proto.alertBanner, lang)} ${proto.steps
      .map((s) => `Step ${s.stepNumber}: ${t(s.instruction, lang)}`)
      .join(" ")}`;
    speakText(fullAudio, lang, { slow: false, volume: 1.0 });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            onBack();
          }}
          className="btn-tactile btn-secondary min-h-[44px] px-4 py-2 rounded-xl flex items-center gap-2 font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t(UI_COPY.navHome, lang)}</span>
        </button>

        <span className="text-xs font-semibold text-red-700">
          Offline First-Aid Ready · Plant Unit 2
        </span>
      </div>

      {/* Emergency Banner with Real Wall Station Reference */}
      <div className="bg-red-600 text-white rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-8 p-6 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <Siren className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">{t(UI_COPY.emergencyBtn, lang)}</h1>
            <p className="text-sm sm:text-base text-red-100 mt-1">
              Tap what happened below to hear loud step-by-step first aid immediately.
            </p>
          </div>
        </div>
        <div className="md:col-span-4 h-36 md:h-auto relative">
          <img
            src={IMG_FIRST_AID}
            alt="Plant First-Aid Cabinet and Emergency Exit"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
      </div>

      {/* 3 Giant Glove-Friendly Emergency Selector Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {EMERGENCY_PROTOCOLS.map((proto) => {
          const active = proto.id === selectedId;
          return (
            <button
              key={proto.id}
              type="button"
              onClick={() => handleSelectEmergency(proto.id)}
              className={`btn-tactile min-h-[128px] p-5 rounded-2xl text-left flex flex-col justify-between ${
                active
                  ? "btn-emergency"
                  : "bg-white border-2 border-red-200 hover:border-red-500 text-slate-950 shadow-xs"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  active ? "bg-white/20 text-white" : "bg-red-50 text-red-600"
                }`}
              >
                <IconHelper name={proto.iconName} className="w-7 h-7" />
              </div>
              <span className="mt-4 text-xl font-bold">{t(proto.title, lang)}</span>
            </button>
          );
        })}
      </div>

      {/* Step-by-Step First Aid Cards */}
      {selectedProtocol && (
        <div className="bg-white border-2 border-red-300 rounded-2xl p-6 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg sm:text-xl font-bold text-red-700">
              {t(selectedProtocol.alertBanner, lang)}
            </h2>
            <button
              type="button"
              onClick={() => handleSelectEmergency(selectedProtocol.id)}
              className="btn-tactile btn-secondary min-h-[44px] px-4 py-2 text-red-800 font-semibold text-sm rounded-xl flex items-center gap-2"
            >
              <Volume2 className="w-4 h-4" />
              <span>Repeat Loud Audio</span>
            </button>
          </div>

          <div className="space-y-3">
            {selectedProtocol.steps.map((step) => (
              <div
                key={step.stepNumber}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-red-600 text-white font-bold font-mono flex items-center justify-center shrink-0">
                  {step.stepNumber}
                </div>
                <p className="text-base sm:text-lg font-semibold text-slate-950 leading-snug pt-1">
                  {t(step.instruction, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Call Supervisor Action */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-300">Direct Floor Helpline</p>
          <p className="text-lg font-bold mt-0.5">
            {profile.supervisorName} · {profile.supervisorPhone}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`tel:${profile.supervisorPhone.replace(/\s+/g, "")}`}
            onClick={() => setAlertSent(true)}
            className="btn-tactile btn-emergency min-h-[56px] px-6 py-3 font-bold text-base rounded-xl flex items-center justify-center gap-2.5 whitespace-nowrap"
          >
            <PhoneCall className="w-5 h-5" />
            <span>{t(UI_COPY.callSupervisor, lang)}</span>
          </a>
        </div>
      </div>

      {alertSent && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>
            Emergency alert & location (Assembly Line B · ID {profile.workerId}) sent to{" "}
            {profile.supervisorName}.
          </span>
        </div>
      )}
    </div>
  );
}
