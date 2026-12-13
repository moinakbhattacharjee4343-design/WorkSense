export type LanguageCode = "en" | "hi" | "bn" | "ta";

export type LocalizedText = Record<LanguageCode, string>;

export type ActiveView =
  | "home"
  | "salary"
  | "safety"
  | "library"
  | "progress"
  | "emergency"
  | "profile";

export interface WorkerProfile {
  name: string;
  workerId: string;
  department: string;
  plantName: string;
  language: LanguageCode;
  secondaryLanguage: LanguageCode;
  supervisorName: string;
  supervisorPhone: string;
  slowAudio: boolean;
  offlineMode: boolean;
  points: number;
  completedModuleIds: string[];
  comprehensionScores: Record<string, number>;
  weakModuleIds: string[];
  redeemedPerkIds: string[];
  onboardingComplete: boolean;
}

export interface SalaryLineItem {
  id: string;
  type: "earning" | "deduction";
  amount: number;
  label: LocalizedText;
  simpleExplanation: LocalizedText;
  hoursOrDays?: string;
}

export interface ShiftDay {
  id: string;
  dayShort: LocalizedText;
  dateNum: string;
  shiftName: LocalizedText;
  timeRange: string;
  status: "completed" | "upcoming" | "holiday" | "leave";
  overtimeHours?: number;
}

export interface ModuleStep {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  spokenText: LocalizedText;
  visualType: "image" | "diagram";
  imagePath?: string;
  iconName: string;
  highlightColor: "amber" | "blue" | "emerald" | "red";
}

export interface QuizOption {
  id: string;
  label: LocalizedText;
  iconName: string;
}

export interface ModuleQuiz {
  question: LocalizedText;
  options: QuizOption[];
  correctOptionId: string;
  adaptiveExplanation: LocalizedText;
  simplerCheckQuestion: LocalizedText;
  simplerCorrectYes: boolean;
}

export interface TeachBackChallenge {
  prompt: LocalizedText;
  hint: LocalizedText;
  expectedKeywords: string[];
  sampleGoodAnswer: LocalizedText;
}

export interface LearningModule {
  id: string;
  category: "safety" | "hr";
  title: LocalizedText;
  subtitle: LocalizedText;
  durationLabel: string;
  pointsReward: number;
  imagePath?: string;
  iconName: string;
  hasExplainerVideo: boolean;
  videoFrames?: {
    caption: LocalizedText;
    visualTag: string;
  }[];
  steps: ModuleStep[];
  quiz: ModuleQuiz;
  teachBack: TeachBackChallenge;
}

export interface VisualLibraryItem {
  id: string;
  category: "PPE" | "Machine" | "Fire" | "Chemical" | "HR & Pay";
  title: LocalizedText;
  shortRule: LocalizedText;
  audioScript: LocalizedText;
  imagePath?: string;
  iconName: string;
  hasVideo: boolean;
  videoSteps?: LocalizedText[];
  linkedModuleId: string;
}

export interface EmergencyProtocol {
  id: "fire" | "electric" | "bleeding";
  title: LocalizedText;
  alertBanner: LocalizedText;
  iconName: string;
  steps: {
    stepNumber: number;
    instruction: LocalizedText;
    iconName: string;
  }[];
}

export interface BadgeItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  requirementText: LocalizedText;
  iconName: string;
  pointsNeeded: number;
  requiredModules: string[];
}

export interface PerkItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  pointsCost: number;
  canteenCode: string;
  iconName: string;
}

export interface VoiceQaResponse {
  answer: string;
  spokenSummary: string;
  topicCategory: string;
  suggestedModuleId: string;
  teachBackPrompt: string;
  expectedConcepts: string[];
  source: "gemini" | "offline-cache";
}
