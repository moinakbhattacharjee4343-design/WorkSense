import { Award, BookOpen, Home, Image, IndianRupee, Siren } from "lucide-react";
import { t, UI_COPY } from "../data/translations";
import { ActiveView, LanguageCode } from "../types";

interface TopBarProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  language: LanguageCode;
}

export function TopBar({ activeView, onNavigate, language }: TopBarProps) {
  const navItems: { id: ActiveView; label: string }[] = [
    { id: "home", label: t(UI_COPY.navHome, language) },
    { id: "salary", label: t(UI_COPY.navSalary, language) },
    { id: "safety", label: t(UI_COPY.navSafety, language) },
    { id: "library", label: t(UI_COPY.navLibrary, language) },
    { id: "progress", label: t(UI_COPY.navProgress, language) },
  ];

  return (
    <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="text-xl font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded"
        >
          WorkSense
        </button>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                  active
                    ? "text-slate-950 border-amber-600"
                    : "text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-300"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => onNavigate("profile")}
            className="btn-tactile btn-primary-dark min-h-[40px] px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap shrink-0"
          >
            {t(UI_COPY.setupProfile, language)}
          </button>
        </div>
      </div>
    </header>
  );
}

interface BottomNavProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  language: LanguageCode;
}

export function BottomNav({ activeView, onNavigate, language }: BottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2"
    >
      <div className="grid grid-cols-5 h-full items-center gap-1">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl transition-colors ${
            activeView === "home" ? "text-amber-700 bg-amber-50 font-semibold" : "text-slate-600"
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[11px] font-medium truncate max-w-[64px] mt-0.5">
            {t(UI_COPY.navHome, language)}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("salary")}
          className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl transition-colors ${
            activeView === "salary" ? "text-amber-700 bg-amber-50 font-semibold" : "text-slate-600"
          }`}
        >
          <IndianRupee className="w-5 h-5" />
          <span className="text-[11px] font-medium truncate max-w-[64px] mt-0.5">
            {t(UI_COPY.navSalary, language)}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("safety")}
          className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl transition-colors ${
            activeView === "safety" ? "text-amber-700 bg-amber-50 font-semibold" : "text-slate-600"
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-[11px] font-medium truncate max-w-[64px] mt-0.5">
            {t(UI_COPY.navSafety, language)}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("library")}
          className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl transition-colors ${
            activeView === "library" ? "text-amber-700 bg-amber-50 font-semibold" : "text-slate-600"
          }`}
        >
          <Image className="w-5 h-5" />
          <span className="text-[11px] font-medium truncate max-w-[64px] mt-0.5">
            {t(UI_COPY.navLibrary, language)}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("emergency")}
          className="btn-tactile btn-emergency min-h-[48px] flex flex-col items-center justify-center rounded-xl"
        >
          <Siren className="w-5 h-5" />
          <span className="text-[11px] font-semibold truncate max-w-[64px] mt-0.5">
            {t(UI_COPY.emergencyBtn, language)}
          </span>
        </button>
      </div>
    </nav>
  );
}
