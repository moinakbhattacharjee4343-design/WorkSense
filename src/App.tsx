import { useEffect, useState } from "react";
import { Siren } from "lucide-react";
import { EmergencyView } from "./components/EmergencyView";
import { HomeDashboard } from "./components/HomeDashboard";
import { ProfileSetupView } from "./components/ProfileSetupView";
import { ProgressRewardsView } from "./components/ProgressRewardsView";
import { SafetyModulesView } from "./components/SafetyModulesView";
import { SalaryPayslipView } from "./components/SalaryPayslipView";
import { BottomNav, TopBar } from "./components/TopBar";
import { VisualLibraryView } from "./components/VisualLibraryView";
import { DEFAULT_PROFILE } from "./data/content";
import { t, UI_COPY } from "./data/translations";
import { ActiveView, LanguageCode, WorkerProfile } from "./types";
import { stopSpeaking } from "./utils/speech";

const STORAGE_KEY = "kaammitra_worker_profile_v1";

function loadProfile(): WorkerProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<WorkerProfile>;
    return { ...DEFAULT_PROFILE, ...parsed };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export default function App() {
  const [profile, setProfile] = useState<WorkerProfile>(loadProfile);
  const [activeView, setActiveView] = useState<ActiveView>("home");
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const navigate = (view: ActiveView) => {
    stopSpeaking();
    if (view !== "safety") {
      setSelectedModuleId(null);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openModule = (moduleId: string, forceSlowAudio?: boolean) => {
    stopSpeaking();
    if (forceSlowAudio) {
      setProfile((prev) => ({ ...prev, slowAudio: true }));
    }
    setSelectedModuleId(moduleId);
    setActiveView("safety");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCompleteModule = (
    moduleId: string,
    score: number,
    pointsEarned: number,
    isWeak: boolean
  ) => {
    setProfile((prev) => {
      const alreadyDone = prev.completedModuleIds.includes(moduleId);
      const nextCompleted = alreadyDone
        ? prev.completedModuleIds
        : isWeak
        ? prev.completedModuleIds
        : [...prev.completedModuleIds, moduleId];

      const nextWeak = isWeak
        ? Array.from(new Set([...prev.weakModuleIds, moduleId]))
        : prev.weakModuleIds.filter((id) => id !== moduleId);

      const addedPoints = alreadyDone || isWeak ? 5 : pointsEarned;

      return {
        ...prev,
        points: prev.points + addedPoints,
        completedModuleIds: nextCompleted,
        weakModuleIds: nextWeak,
        comprehensionScores: {
          ...prev.comprehensionScores,
          [moduleId]: Math.max(prev.comprehensionScores[moduleId] ?? 0, score),
        },
      };
    });
  };

  const handleRedeemPerk = (perkId: string, cost: number) => {
    setProfile((prev) => {
      if (prev.redeemedPerkIds.includes(perkId) || prev.points < cost) return prev;
      return {
        ...prev,
        points: prev.points - cost,
        redeemedPerkIds: [...prev.redeemedPerkIds, perkId],
      };
    });
  };

  return (
    <div className="min-h-screen bg-[#f4f5f7] text-slate-900 flex flex-col">
      <TopBar
        activeView={activeView}
        onNavigate={navigate}
        language={profile.language}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
        {activeView === "home" && (
          <HomeDashboard
            profile={profile}
            onChangeLanguage={(language: LanguageCode) =>
              setProfile((prev) => ({ ...prev, language }))
            }
            onToggleSlowAudio={() =>
              setProfile((prev) => ({ ...prev, slowAudio: !prev.slowAudio }))
            }
            onToggleOffline={() =>
              setProfile((prev) => ({ ...prev, offlineMode: !prev.offlineMode }))
            }
            onNavigate={navigate}
            onOpenModule={(id) => openModule(id)}
            onAwardPoints={(pts) =>
              setProfile((prev) => ({ ...prev, points: prev.points + pts }))
            }
          />
        )}

        {activeView === "salary" && (
          <SalaryPayslipView
            profile={profile}
            onBack={() => navigate("home")}
            onOpenPayslipLesson={() => openModule("payslip-salary")}
          />
        )}

        {activeView === "safety" && (
          <SafetyModulesView
            profile={profile}
            initialModuleId={selectedModuleId}
            onBack={() => navigate("home")}
            onCompleteModule={handleCompleteModule}
          />
        )}

        {activeView === "library" && (
          <VisualLibraryView
            profile={profile}
            onBack={() => navigate("home")}
            onQuizModule={(moduleId) => openModule(moduleId)}
          />
        )}

        {activeView === "progress" && (
          <ProgressRewardsView
            profile={profile}
            onBack={() => navigate("home")}
            onReviewWeakModule={(moduleId) => openModule(moduleId, true)}
            onRedeemPerk={handleRedeemPerk}
          />
        )}

        {activeView === "emergency" && (
          <EmergencyView profile={profile} onBack={() => navigate("home")} />
        )}

        {activeView === "profile" && (
          <ProfileSetupView
            profile={profile}
            onSaveProfile={(updated) => {
              setProfile((prev) => ({ ...prev, ...updated }));
              navigate("home");
            }}
            onResetDemo={() => {
              setProfile(DEFAULT_PROFILE);
              navigate("home");
            }}
            onBack={() => navigate("home")}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-slate-200/80 bg-white/60">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-xs text-slate-500">
          <span>WorkSense · Multilingual Worker Comprehension Guide</span>
          <span>{profile.plantName} · Supervisor Helpline {profile.supervisorPhone}</span>
        </div>
      </footer>

      {/* Desktop Always-Accessible Emergency FAB */}
      {activeView !== "emergency" && (
        <button
          type="button"
          onClick={() => navigate("emergency")}
          className="hidden md:flex btn-tactile btn-emergency fixed bottom-6 right-6 z-40 min-h-[56px] px-5 py-3 font-bold text-sm rounded-2xl items-center gap-2.5"
        >
          <Siren className="w-5 h-5" />
          <span>{t(UI_COPY.emergencyBtn, profile.language)}</span>
        </button>
      )}

      {/* Mobile Bottom Thumb-Zone Navigation (includes Emergency) */}
      <BottomNav
        activeView={activeView}
        onNavigate={navigate}
        language={profile.language}
      />
    </div>
  );
}
