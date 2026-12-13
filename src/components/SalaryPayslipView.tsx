import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  IndianRupee,
  PiggyBank,
  ShieldCheck,
  Volume2,
} from "lucide-react";
import { SALARY_LINE_ITEMS, SHIFT_SCHEDULE } from "../data/content";
import { t, UI_COPY } from "../data/translations";
import { LanguageCode, WorkerProfile } from "../types";
import { speakText } from "../utils/speech";

interface SalaryPayslipViewProps {
  profile: WorkerProfile;
  onBack: () => void;
  onOpenPayslipLesson: () => void;
}

export function SalaryPayslipView({
  profile,
  onBack,
  onOpenPayslipLesson,
}: SalaryPayslipViewProps) {
  const lang: LanguageCode = profile.language;
  const [selectedItemId, setSelectedItemId] = useState<string>(SALARY_LINE_ITEMS[4].id);
  const [extraHoursInput, setExtraHoursInput] = useState<number>(14);

  const earnings = SALARY_LINE_ITEMS.filter((i) => i.type === "earning");
  const deductions = SALARY_LINE_ITEMS.filter((i) => i.type === "deduction");

  const grossTotal = earnings.reduce((sum, item) => sum + item.amount, 0);
  const deductionTotal = deductions.reduce((sum, item) => sum + item.amount, 0);
  const netPay = grossTotal - deductionTotal;

  const selectedItem =
    SALARY_LINE_ITEMS.find((i) => i.id === selectedItemId) || SALARY_LINE_ITEMS[0];

  const speakFullBreakdown = () => {
    const summary: Record<LanguageCode, string> = {
      en: `October Payslip for ${profile.name}. Gross earnings are 19,800 rupees, including 2,100 rupees for 14 overtime hours. Deductions are 1,150 rupees PF savings and 200 rupees ESI health insurance. Net take-home pay is 18,450 rupees, and your total EPF vault balance is 48,300 rupees.`,
      hi: `${profile.name} की अक्टूबर सैलरी पर्ची। कुल कमाई 19,800 रुपये है, जिसमें 14 घंटे ओवरटाइम के 2,100 रुपये शामिल हैं। PF बचत 1,150 रुपये और ESI बीमा 200 रुपये है। बैंक में आने वाली कुल सैलरी 18,450 रुपये और आपका कुल PF बचत खाता 48,300 रुपये है।`,
      bn: `${profile.name}-এর অক্টোবর মাসের বেতন। মোট আয় ১৯,৮০০ টাকা, যার মধ্যে ১৪ ঘণ্টা ওভারটাইমের ২,১০০ টাকা আছে। PF সঞ্চয় ১,১৫০ টাকা এবং ESI বীমা ২০০ টাকা। হাতে পাওয়া বেতন ১৮,৪৫০ টাকা এবং মোট PF তহবিল ৪৮,৩০০ টাকা।`,
      ta: `${profile.name} அக்டோபர் சம்பள சீட்டு. மொத்த வருமானம் 19,800 ரூபாய், இதில் 14 மணி ஓவர்டைம் 2,100 ரூபாய். PF சேமிப்பு 1,150 ரூபாய், ESI காப்பீடு 200 ரூபாய். நிகர சம்பளம் 18,450 ரூபாய் மற்றும் மொத்த PF சேமிப்பு 48,300 ரூபாய்.`,
    };
    speakText(summary[lang], lang, { slow: profile.slowAudio, volume: 1.0 });
  };

  const speakEpfVault = () => {
    const epfScripts: Record<LanguageCode, string> = {
      en: `Your EPF Provident Fund balance is 48,300 rupees. Every month, 1,150 rupees from your salary and 1,150 rupees from Aditya Industries are deposited together—that is 2,300 rupees saved every month earning 8.25 percent interest.`,
      hi: `आपके PF खाते में अभी कुल 48,300 रुपये जमा हैं। हर महीने आपकी सैलरी से 1,150 रुपये और कंपनी की तरफ से 1,150 रुपये, यानी कुल 2,300 रुपये हर महीने 8.25% ब्याज के साथ बढ़ते हैं।`,
      bn: `আপনার PF অ্যাকাউন্টে মোট ৪৮,৩০০ টাকা জমা হয়েছে। প্রতি মাসে আপনার ১,১৫০ টাকা ও কোম্পানির ১,১৫০ টাকা মিলিয়ে ২,৩০০ টাকা ৮.২৫% সুদে বাড়ছে।`,
      ta: `உங்கள் PF கணக்கில் மொத்தம் 48,300 ரூபாய் உள்ளது. ஒவ்வொரு மாதமும் உங்கள் 1,150 ரூபாய் மற்றும் நிறுவனத்தின் 1,150 ரூபாய் சேர்த்து 2,300 ரூபாய் 8.25% வட்டியுடன் சேமிக்கப்படுகிறது.`,
    };
    speakText(epfScripts[lang], lang, { slow: profile.slowAudio, volume: 1.0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="btn-tactile btn-secondary min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-xl flex items-center gap-2 font-medium text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t(UI_COPY.navHome, lang)}</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-950">
              {t(UI_COPY.navSalary, lang)}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              {profile.name} · ID {profile.workerId} · October 2026 Pay Cycle
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={speakFullBreakdown}
            className="btn-tactile btn-primary-amber min-h-[48px] px-4 py-2.5 font-semibold text-sm rounded-xl flex items-center gap-2 whitespace-nowrap"
          >
            <Volume2 className="w-4 h-4" />
            <span>{t(UI_COPY.listenPayslip, lang)}</span>
          </button>
          <button
            type="button"
            onClick={onOpenPayslipLesson}
            className="btn-tactile btn-primary-dark min-h-[48px] px-4 py-2.5 font-semibold text-sm rounded-xl flex items-center gap-2 whitespace-nowrap"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Take Payslip Teach-Back (+20 pts)</span>
          </button>
        </div>
      </div>

      {/* Top Summary Strip + EPF Savings Vault */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 text-white rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-300">{t(UI_COPY.netPayLabel, lang)}</p>
          <p className="mt-2 text-3xl font-bold font-mono tabular-nums">
            ₹{netPay.toLocaleString("en-IN")}
          </p>
          <p className="mt-1.5 text-xs text-emerald-300">Paid to Bank · A/C ending 7842</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500">Total Gross Earnings</p>
          <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-emerald-700">
            +₹{grossTotal.toLocaleString("en-IN")}
          </p>
          <p className="mt-1.5 text-xs text-slate-600">24 days worked · 2 paid leaves · 14h OT</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500">Monthly PF + ESI Health</p>
          <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-slate-950">
            -₹{deductionTotal.toLocaleString("en-IN")}
          </p>
          <p className="mt-1.5 text-xs text-slate-600">₹1,150 PF + ₹200 Family ESI</p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-amber-900">
                {t(UI_COPY.epfBalanceLabel, lang)}
              </p>
              <PiggyBank className="w-4 h-4 text-amber-700" />
            </div>
            <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-slate-950">
              ₹48,300
            </p>
          </div>
          <button
            type="button"
            onClick={speakEpfVault}
            className="mt-2 text-left text-xs font-bold text-amber-900 hover:underline flex items-center gap-1"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>+₹2,300/mo · Hear PF Details</span>
          </button>
        </div>
      </section>

      {/* EPF Vault Visual Explanation Banner */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-950">
              EPF Employer Match: How Your ₹1,150 Doubles to ₹2,300 Every Month
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Your contribution (<span className="font-mono tabular-nums font-semibold">₹1,150</span>) + Aditya Industries match (<span className="font-mono tabular-nums font-semibold">₹1,150</span>) = <span className="font-mono tabular-nums font-bold text-emerald-700">₹2,300/month</span> saved in Govt UAN Account (earning 8.25% interest).
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={speakEpfVault}
          className="btn-tactile btn-primary-dark min-h-[48px] px-4 py-2.5 text-sm font-semibold rounded-xl flex items-center justify-center gap-2 shrink-0 whitespace-nowrap"
        >
          <Volume2 className="w-4 h-4" />
          <span>Explain PF in My Language</span>
        </button>
      </section>

      {/* Interactive Payslip Breakdown + Plain-Language Audio Explainer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-950">
              Tap Any Line to Hear Plain-Language Meaning
            </h2>
            <IndianRupee className="w-4 h-4 text-slate-500" />
          </div>

          <div className="divide-y divide-slate-100">
            {SALARY_LINE_ITEMS.map((item) => {
              const selected = item.id === selectedItemId;
              const isEarning = item.type === "earning";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedItemId(item.id);
                    speakText(
                      `${t(item.label, lang)}: ${item.amount} rupees. ${t(
                        item.simpleExplanation,
                        lang
                      )}`,
                      lang,
                      { slow: profile.slowAudio, volume: 1.0 }
                    );
                  }}
                  className={`w-full min-h-[64px] px-5 py-3.5 text-left flex items-center justify-between gap-4 transition-colors ${
                    selected ? "bg-amber-50" : "hover:bg-slate-50"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-semibold text-slate-950 truncate">
                      {t(item.label, lang)}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.hoursOrDays}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`text-base sm:text-lg font-bold font-mono tabular-nums ${
                        isEarning ? "text-emerald-700" : "text-amber-800"
                      }`}
                    >
                      {isEarning ? "+" : "-"}₹{item.amount.toLocaleString("en-IN")}
                    </span>
                    <Volume2 className="w-4 h-4 text-slate-400" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Item Visual Explainer + Interactive Overtime Verifier */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
            <p className="text-xs font-semibold text-amber-700">
              {selectedItem.type === "earning" ? "Earning Explained" : "Deduction Explained"}
            </p>
            <h3 className="mt-1 text-xl font-bold text-slate-950">
              {t(selectedItem.label, lang)}
            </h3>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-slate-900">
              ₹{selectedItem.amount.toLocaleString("en-IN")}
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              {t(selectedItem.simpleExplanation, lang)}
            </p>
            <button
              type="button"
              onClick={() =>
                speakText(t(selectedItem.simpleExplanation, lang), lang, {
                  slow: profile.slowAudio,
                  volume: 1.0,
                })
              }
              className="btn-tactile btn-primary-dark mt-4 min-h-[48px] w-full px-4 py-2.5 text-sm font-semibold rounded-xl flex items-center justify-center gap-2"
            >
              <Volume2 className="w-4 h-4" />
              <span>{t(UI_COPY.playAudio, lang)}</span>
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-950">Verify Your Overtime Pay</h3>
              <Clock className="w-4 h-4 text-slate-500" />
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Rate is fixed at ₹150 / extra hour. Slide to verify your extra hours:
            </p>
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span className="font-mono tabular-nums">{extraHoursInput} hours OT</span>
                <span className="font-mono tabular-nums text-emerald-700">
                  = ₹{(extraHoursInput * 150).toLocaleString("en-IN")}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                value={extraHoursInput}
                onChange={(e) => setExtraHoursInput(Number(e.target.value))}
                aria-label="Overtime hours"
                className="mt-2 w-full accent-amber-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 7-Day Shift Schedule Strip */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-amber-600" />
            <h2 className="text-lg font-bold text-slate-950">
              Weekly Shift Schedule · Assembly Line B
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-500">Sunday Weekly Off</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {SHIFT_SCHEDULE.map((day) => {
            const isHoliday = day.status === "holiday";
            const isLeave = day.status === "leave";
            return (
              <div
                key={day.id}
                className={`rounded-xl border p-3.5 flex flex-col justify-between ${
                  isHoliday
                    ? "bg-emerald-50 border-emerald-200"
                    : isLeave
                    ? "bg-amber-50 border-amber-200"
                    : "bg-slate-50 border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span>{t(day.dayShort, lang)}</span>
                  <span className="font-mono tabular-nums">{day.dateNum}</span>
                </div>
                <p className="mt-2 text-sm font-bold text-slate-950">
                  {t(day.shiftName, lang)}
                </p>
                <p className="mt-0.5 text-xs font-mono tabular-nums text-slate-600">
                  {day.timeRange}
                </p>
                {day.overtimeHours ? (
                  <p className="mt-1.5 text-[11px] font-semibold text-amber-800">
                    +{day.overtimeHours}h OT
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
