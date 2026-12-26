import type { LucideIcon } from 'lucide-react';
import {
  Award,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  Clapperboard,
  FileText,
  Flame,
  Gem,
  Globe,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Landmark,
  Layers,
  Lightbulb,
  Megaphone,
  Mic,
  Orbit,
  PackageCheck,
  PenTool,
  Play,
  Radio,
  Rocket,
  Search,
  SearchCheck,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';

export type IconToken =
  | 'award'
  | 'bar-chart'
  | 'briefcase'
  | 'building'
  | 'check-circle'
  | 'clapperboard'
  | 'file-text'
  | 'flame'
  | 'gem'
  | 'globe'
  | 'graduation-cap'
  | 'handshake'
  | 'heart'
  | 'landmark'
  | 'layers'
  | 'lightbulb'
  | 'megaphone'
  | 'mic'
  | 'orbit'
  | 'package-check'
  | 'pen-tool'
  | 'play'
  | 'radio'
  | 'rocket'
  | 'search'
  | 'search-check'
  | 'sparkles'
  | 'star'
  | 'trophy';

const ICON_MAP: Record<IconToken, LucideIcon> = {
  award: Award,
  'bar-chart': BarChart3,
  briefcase: Briefcase,
  building: Building2,
  'check-circle': CheckCircle2,
  clapperboard: Clapperboard,
  'file-text': FileText,
  flame: Flame,
  gem: Gem,
  globe: Globe,
  'graduation-cap': GraduationCap,
  handshake: Handshake,
  heart: HeartHandshake,
  landmark: Landmark,
  layers: Layers,
  lightbulb: Lightbulb,
  megaphone: Megaphone,
  mic: Mic,
  orbit: Orbit,
  'package-check': PackageCheck,
  'pen-tool': PenTool,
  play: Play,
  radio: Radio,
  rocket: Rocket,
  search: Search,
  'search-check': SearchCheck,
  sparkles: Sparkles,
  star: Star,
  trophy: Trophy,
};

interface VectorIconProps {
  name: IconToken;
  className?: string;
}

export function VectorIcon({ name, className = 'w-4 h-4' }: VectorIconProps) {
  const IconComponent = ICON_MAP[name];
  return <IconComponent className={className} aria-hidden={true} />;
}

export function IndiaTricolorMark({ className = 'w-4 h-3' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} rounded-[2px] ring-1 ring-black/15 dark:ring-white/20 shrink-0`}
    >
      <rect width="24" height="5.33" fill="#FF9933" />
      <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
      <rect y="10.67" width="24" height="5.33" fill="#138808" />
      <circle cx="12" cy="8" r="2.05" stroke="#000080" strokeWidth="0.65" />
      <circle cx="12" cy="8" r="0.45" fill="#000080" />
    </svg>
  );
}

export function CompetitionStatusBadge({
  status,
  isHot,
}: {
  status: string;
  isHot?: boolean;
}) {
  const icon: IconToken = isHot
    ? 'flame'
    : status.toLowerCase().includes('live')
      ? 'radio'
      : 'sparkles';

  return (
    <span className="inline-flex items-center gap-1.5">
      <VectorIcon name={icon} className="w-3.5 h-3.5 shrink-0" />
      <span>{status}</span>
    </span>
  );
}
