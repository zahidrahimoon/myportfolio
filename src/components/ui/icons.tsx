import {
  ArrowRight,
  CheckCircle,
  Star,
  Users,
  Zap,
  Shield,
  Globe,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Menu,
  X
} from 'lucide-react';

export const icons = {
  arrowRight: ArrowRight,
  checkCircle: CheckCircle,
  star: Star,
  users: Users,
  zap: Zap,
  shield: Shield,
  globe: Globe,
  mail: Mail,
  phone: Phone,
  mapPin: MapPin,
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
  github: Github,
  menu: Menu,
  x: X
};

export type IconName = keyof typeof icons;

interface IconProps {
  name: IconName;
  className?: string;
  size?: number;
}

export function Icon({ name, className = "h-6 w-6", size }: IconProps) {
  const IconComponent = icons[name];
  return <IconComponent className={className} size={size} />;
}
