import { Dumbbell, BarChart3, Shield } from 'lucide-react';

interface ProgramIconProps {
  variant: 'hypertrophy' | 'transformation' | 'longevity';
  className?: string;
}

const icons = {
  hypertrophy: Dumbbell,
  transformation: BarChart3,
  longevity: Shield,
};

export default function ProgramIcon({
  variant,
  className = '',
}: ProgramIconProps) {
  const Icon = icons[variant];

  return (
    <div
      className={`w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 ${className}`}
    >
      <Icon className="w-6 h-6 text-accent" />
    </div>
  );
}
