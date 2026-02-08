interface AvatarPlaceholderProps {
  initials: string;
  className?: string;
}

export default function AvatarPlaceholder({
  initials,
  className = '',
}: AvatarPlaceholderProps) {
  return (
    <div
      className={`w-14 h-14 rounded-full bg-zinc-800 border border-zinc-700/50 flex items-center justify-center ${className}`}
    >
      <span className="text-sm font-bold text-accent">{initials}</span>
    </div>
  );
}
