import { ArrowLeft, CheckCircle2, ClipboardCheck, Gift, RotateCcw, Trophy } from "lucide-react";
import { BADGES, CANTEEN_PERKS, LEARNING_MODULES } from "../data/content";
import { t, UI_COPY } from "../data/translations";
import { LanguageCode, WorkerProfile } from "../types";
import { playTone, speakText } from "../utils/speech";
import { IconHelper } from "./IconHelper";

interface ProgressRewardsViewProps {
  profile: WorkerProfile;
  onBack: () => void;
  onReviewWeakModule: (moduleId: string) => void;
  onRedeemPerk: (perkId: string, cost: number) => void;
}

export function ProgressRewardsView({
  profile,
  onBack,
  onReviewWeakModule,
  onRedeemPerk,
}: ProgressRewardsViewProps) {
  const lang: LanguageCode = profile.language;

  const safetyModules = LEARNING_MODULES.filter((m) => m.category === "safety");
  const hrModules = LEARNING_MODULES.filter((m) => m.category === "hr");

  const avgFor = (mods: typeof LEARNING_MODULES) => {
    const scores = mods
      .map((m) => profile.comprehensionScores[m.id])
      .filter((v): v is number => typeof v === "number");
    if (!scores.length) return 0;
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  };

  const safetyAvg = avgFor(safetyModules);
  const hrAvg = avgFor(hrModules);

  const weakModules = LEARNING_MODULES.filter(
    (m) =>
      profile.weakModuleIds.includes(m.id) ||
      (profile.comprehensionScores[m.id] !== undefined &&
        profile.comprehensionScores[m.id] < 75)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="btn-tactile btn-secondary min-h-[44px] px-3.5 py-2 rounded-xl flex items-center gap-2 font-semibold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t(UI_COPY.navHome, lang)}</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-950">{t(UI_COPY.navProgress, lang)}</h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Verified comprehension log, earned safety badges & canteen perks
            </p>
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-xl px-5 py-3 flex items-center gap-3">
          <Trophy className="w-5 h-5 text-amber-400" />
          <div>
            <p className="text-[11px] text-slate-300">Available Points</p>
            <p className="text-xl font-bold font-mono tabular-nums">{profile.points} pts</p>
          </div>
        </div>
      </div>

      {/* Comprehension Bars + Weak Topic Adaptive Review */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <h2 className="text-lg font-bold text-slate-950">
            Comprehension Log (Teach-Back Verified)
          </h2>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm font-semibold mb-1.5">
                <span className="text-slate-800">Factory Safety Rules</span>
                <span className="font-mono tabular-nums text-emerald-700">{safetyAvg}%</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 rounded-full transition-all"
                  style={{ width: `${safetyAvg}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm font-semibold mb-1.5">
                <span className="text-slate-800">HR, Payslip & Leave Rules</span>
                <span className="font-mono tabular-nums text-amber-700">{hrAvg}%</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-600 rounded-full transition-all"
                  style={{ width: `${hrAvg}%` }}
                />
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2.5">
            {LEARNING_MODULES.map((mod) => {
              const score = profile.comprehensionScores[mod.id];
              const done = profile.completedModuleIds.includes(mod.id);
              return (
                <div
                  key={mod.id}
                  className="flex items-center justify-between gap-3 py-2 text-sm"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        done ? "text-emerald-600" : "text-slate-300"
                      }`}
                    />
                    <span className="font-medium text-slate-800 truncate">
                      {t(mod.title, lang)}
                    </span>
                  </div>
                  <span className="font-mono tabular-nums text-xs font-semibold text-slate-600 shrink-0">
                    {score !== undefined ? `${score}%` : "Pending"}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Review Misunderstood Topics + Supervisor Verification Proof */}
        <section className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-950">Review Misunderstood Topics</h2>
            <p className="text-sm text-slate-600">
              WorkSense tracks topics where a quiz needed help and re-teaches them with visuals and slower audio.
            </p>

            {weakModules.length === 0 ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-medium text-emerald-900">
                All attempted topics are above 75% verified comprehension!
              </div>
            ) : (
              <div className="space-y-3">
                {weakModules.map((mod) => (
                  <div
                    key={mod.id}
                    className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-bold text-slate-950 text-sm">{t(mod.title, lang)}</p>
                      <p className="text-xs text-amber-800 mt-0.5">
                        Current score: {profile.comprehensionScores[mod.id] ?? 55}%
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onReviewWeakModule(mod.id)}
                      className="btn-tactile btn-primary-amber min-h-[44px] px-4 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Re-Teach</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold">
              <ClipboardCheck className="w-4 h-4" />
              <span>Supervisor Onboarding Proof</span>
            </div>
            <p className="text-sm text-slate-200">
              Worker <span className="font-bold text-white">{profile.name}</span> (<span className="font-mono tabular-nums">{profile.workerId}</span>) has verified comprehension in{" "}
              <span className="font-mono tabular-nums font-bold text-emerald-300">
                {profile.completedModuleIds.length}/{LEARNING_MODULES.length}
              </span>{" "}
              plant modules in preferred language.
            </p>
          </div>
        </section>
      </div>

      {/* Badges */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-950">Safety & Policy Badges</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BADGES.map((badge) => {
            const unlocked = badge.requiredModules.every((id) =>
              profile.completedModuleIds.includes(id)
            );
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-5 transition-colors ${
                  unlocked
                    ? "bg-white border-amber-300"
                    : "bg-slate-100 border-slate-200 opacity-75"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      unlocked
                        ? "bg-amber-500 text-white"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    <IconHelper name={badge.iconName} className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold text-slate-600">
                    {unlocked ? "Earned" : "Locked"}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-950">
                  {t(badge.title, lang)}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  {unlocked ? t(badge.description, lang) : t(badge.requirementText, lang)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Canteen Perk Counter */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Gift className="w-5 h-5 text-amber-600" />
          <h2 className="text-lg font-bold text-slate-950">Canteen Perk Counter</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CANTEEN_PERKS.map((perk) => {
            const redeemed = profile.redeemedPerkIds.includes(perk.id);
            const canAfford = profile.points >= perk.pointsCost;

            return (
              <div
                key={perk.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                    <IconHelper name={perk.iconName} className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-950">{t(perk.title, lang)}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      {t(perk.description, lang)}
                    </p>
                    <p className="mt-1 text-xs font-mono tabular-nums font-semibold text-slate-700">
                      {perk.pointsCost} points
                    </p>
                  </div>
                </div>

                {redeemed ? (
                  <div className="px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-mono font-bold text-center shrink-0">
                    COUPON: {perk.canteenCode}
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => {
                      playTone("success");
                      onRedeemPerk(perk.id, perk.pointsCost);
                      speakText(
                        `${t(perk.title, lang)} unlocked. Show code ${perk.canteenCode} at the canteen.`,
                        lang,
                        { slow: profile.slowAudio, volume: 1.0 }
                      );
                    }}
                    className="btn-tactile btn-primary-dark min-h-[48px] px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0"
                  >
                    {canAfford ? "Claim Canteen Token" : `Need ${perk.pointsCost} pts`}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
