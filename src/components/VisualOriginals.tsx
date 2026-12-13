interface EmblemProps {
  className?: string;
}

export function KaamMitraEmblem({ className = "w-9 h-9" }: EmblemProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="14" fill="#0F172A" />
      <path
        d="M12 26C12 18.8203 17.3726 13 24 13C30.6274 13 36 18.8203 36 26H12Z"
        fill="#F59E0B"
      />
      <rect x="10" y="25.5" width="28" height="3.5" rx="1.75" fill="#FBBF24" />
      <path
        d="M24 10.5V15.5"
        stroke="#FDE68A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M17 34.5C19 37 21.5 38 24 38C26.5 38 29 37 31 34.5"
        stroke="#34D399"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="19" cy="32" r="1.5" fill="#E2E8F0" />
      <circle cx="29" cy="32" r="1.5" fill="#E2E8F0" />
    </svg>
  );
}

interface ComprehensionRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export function ComprehensionRing({
  percent,
  size = 64,
  strokeWidth = 6,
  label,
}: ComprehensionRingProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#34D399"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="absolute text-xs font-bold font-mono tabular-nums text-white">
        {label ?? `${clamped}%`}
      </span>
    </div>
  );
}

interface SafetyDiagramProps {
  tag: string;
}

export function SafetyDiagramVisual({ tag }: SafetyDiagramProps) {
  if (tag === "LOCKOUT_OFF" || tag === "Lock") {
    return (
      <svg
        viewBox="0 0 360 180"
        className="w-full h-44 max-w-md mx-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="360" height="180" rx="16" fill="#0F172A" />
        <rect x="34" y="30" width="128" height="120" rx="12" fill="#FACC15" />
        <circle cx="98" cy="90" r="38" fill="#DC2626" />
        <rect x="64" y="83" width="68" height="14" rx="7" fill="#FEF2F2" />
        <text x="98" y="47" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
          MAIN POWER
        </text>
        <text x="98" y="142" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">
          OFF POSITION
        </text>
        <path d="M182 90H226" stroke="#34D399" strokeWidth="3" strokeDasharray="5 5" />
        <rect x="234" y="76" width="84" height="68" rx="10" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.5" />
        <path
          d="M254 76V58C254 45.85 263.85 36 276 36C288.15 36 298 45.85 298 58V76"
          stroke="#E2E8F0"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <text x="276" y="106" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">
          LOCKED
        </text>
        <text x="276" y="124" textAnchor="middle" fill="#CBD5E1" fontSize="10">
          DO NOT START
        </text>
      </svg>
    );
  }

  if (tag === "AIM_BASE" || tag === "PULL_PIN" || tag === "SWEEP_SIDE" || tag === "DoorOpen") {
    return (
      <svg
        viewBox="0 0 360 180"
        className="w-full h-44 max-w-md mx-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="360" height="180" rx="16" fill="#0F172A" />
        <rect x="42" y="48" width="52" height="96" rx="10" fill="#DC2626" />
        <rect x="56" y="34" width="24" height="14" rx="4" fill="#CBD5E1" />
        <path d="M94 56C116 56 120 76 142 94" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
        <path d="M148 98L230 132" stroke="#38BDF8" strokeWidth="4" strokeDasharray="6 4" />
        <path
          d="M266 56C282 78 296 98 296 122C296 138 282 150 266 150C250 150 236 138 236 122C236 100 250 82 266 56Z"
          fill="#F97316"
        />
        <path
          d="M266 94C276 106 282 116 282 128C282 138 274 146 266 146C258 146 250 138 250 128C250 116 256 106 266 94Z"
          fill="#FACC15"
        />
        <circle cx="242" cy="136" r="14" stroke="#34D399" strokeWidth="2.5" strokeDasharray="3 3" />
        <text x="180" y="28" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">
          AIM AT BASE OF FIRE (NOT TOP SMOKE)
        </text>
      </svg>
    );
  }

  if (tag === "GROSS_EARNINGS" || tag === "PF_SAVINGS" || tag === "NET_PAY" || tag === "PiggyBank") {
    return (
      <svg
        viewBox="0 0 360 180"
        className="w-full h-44 max-w-md mx-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="360" height="180" rx="16" fill="#0F172A" />
        <rect x="26" y="42" width="130" height="96" rx="12" fill="#1E293B" stroke="#334155" />
        <text x="91" y="72" textAnchor="middle" fill="#94A3B8" fontSize="11">
          YOUR PF DEDUCTION
        </text>
        <text x="91" y="106" textAnchor="middle" fill="#FBBF24" fontSize="24" fontWeight="800">
          ₹1,150
        </text>
        <text x="180" y="98" textAnchor="middle" fill="#34D399" fontSize="22" fontWeight="800">
          +
        </text>
        <rect x="204" y="42" width="130" height="96" rx="12" fill="#064E3B" stroke="#10B981" />
        <text x="269" y="72" textAnchor="middle" fill="#A7F3D0" fontSize="11">
          FACTORY 100% MATCH
        </text>
        <text x="269" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="800">
          ₹1,150
        </text>
        <text x="180" y="162" textAnchor="middle" fill="#34D399" fontSize="12" fontWeight="700">
          = ₹2,300 SAVED IN YOUR GOVT EPF EVERY MONTH
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 180"
      className="w-full h-44 max-w-md mx-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="360" height="180" rx="16" fill="#0F172A" />
      <circle cx="110" cy="90" r="42" fill="#1E293B" stroke="#F59E0B" strokeWidth="3" />
      <path d="M92 90L105 103L130 76" stroke="#34D399" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="176" y="56" width="150" height="18" rx="6" fill="#334155" />
      <rect x="176" y="86" width="120" height="14" rx="6" fill="#1E293B" />
      <rect x="176" y="110" width="96" height="14" rx="6" fill="#F59E0B" />
    </svg>
  );
}
