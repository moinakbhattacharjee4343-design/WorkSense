import {
  AlertTriangle,
  ArrowUpCircle,
  Award,
  BadgeIndianRupee,
  BellRing,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Coffee,
  DoorOpen,
  Droplets,
  EyeOff,
  Flame,
  FlaskConical,
  Glasses,
  Hand,
  HardHat,
  HeartPulse,
  IndianRupee,
  Lock,
  PhoneCall,
  PiggyBank,
  Play,
  PowerOff,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Utensils,
  Wind,
  Wrench,
  XCircle,
  Zap,
} from "lucide-react";

interface IconHelperProps {
  name: string;
  className?: string;
}

export function IconHelper({ name, className = "w-6 h-6" }: IconHelperProps) {
  switch (name) {
    case "PowerOff":
      return <PowerOff className={className} />;
    case "Hand":
      return <Hand className={className} />;
    case "Lock":
      return <Lock className={className} />;
    case "Wrench":
      return <Wrench className={className} />;
    case "Play":
      return <Play className={className} />;
    case "Flame":
      return <Flame className={className} />;
    case "DoorOpen":
      return <DoorOpen className={className} />;
    case "Wind":
      return <Wind className={className} />;
    case "HardHat":
      return <HardHat className={className} />;
    case "EyeOff":
      return <EyeOff className={className} />;
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    case "FlaskConical":
      return <FlaskConical className={className} />;
    case "AlertTriangle":
      return <AlertTriangle className={className} />;
    case "Droplets":
      return <Droplets className={className} />;
    case "IndianRupee":
      return <IndianRupee className={className} />;
    case "PiggyBank":
      return <PiggyBank className={className} />;
    case "XCircle":
      return <XCircle className={className} />;
    case "CalendarCheck":
      return <CalendarCheck className={className} />;
    case "CheckCircle2":
      return <CheckCircle2 className={className} />;
    case "Glasses":
      return <Glasses className={className} />;
    case "Shield":
      return <Shield className={className} />;
    case "Clock":
      return <Clock className={className} />;
    case "BellRing":
      return <BellRing className={className} />;
    case "PhoneCall":
      return <PhoneCall className={className} />;
    case "Zap":
      return <Zap className={className} />;
    case "ShieldAlert":
      return <ShieldAlert className={className} />;
    case "HeartPulse":
      return <HeartPulse className={className} />;
    case "Bandage":
      return <HeartPulse className={className} />;
    case "ArrowUpCircle":
      return <ArrowUpCircle className={className} />;
    case "Award":
      return <Award className={className} />;
    case "BadgeIndianRupee":
      return <BadgeIndianRupee className={className} />;
    case "Coffee":
      return <Coffee className={className} />;
    case "Utensils":
      return <Utensils className={className} />;
    default:
      return <ShieldCheck className={className} />;
  }
}
