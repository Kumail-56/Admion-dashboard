import { cn, initials as getInitials } from '../../lib/utils';

interface AvatarProps {
  src?: string | null;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
  ring?: boolean;
}

const sizeMap = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
};

export function Avatar({ src, name, size = 'md', className, ring }: AvatarProps) {
  return (
    <span
      className={cn(
        'relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 font-semibold',
        sizeMap[size],
        ring && 'ring-2 ring-surface-raised',
        className,
      )}
    >
      {src ? (
        <img src={src} alt={name} className="w-full h-full object-cover" loading="lazy" />
      ) : (
        <span className="bg-gradient-to-br from-brand-500 to-accent-500 text-white w-full h-full flex items-center justify-center">
          {getInitials(name)}
        </span>
      )}
    </span>
  );
}
