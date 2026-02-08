interface BadgeProps {
  children: React.ReactNode;
  variant?: 'accent' | 'muted';
}

export default function Badge({ children, variant = 'accent' }: BadgeProps) {
  const styles = {
    accent: 'bg-accent/15 text-accent border border-accent/25',
    muted: 'bg-zinc-800 text-zinc-400 border border-zinc-700/50',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
