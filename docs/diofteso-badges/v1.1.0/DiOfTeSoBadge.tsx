type DiOfTeSoBadgeProps = {
  variant?: 'protected' | 'verified' | 'collab';
  href: string;
  src?: string;
  width?: number;
  className?: string;
};

const labels = {
  protected: 'Protected by DiOfTeSo',
  verified: 'Verified by DiOfTeSo',
  collab: 'Collab with DiOfTeSo',
};

export function DiOfTeSoBadge({
  variant = 'protected', href, src, width = 175, className,
}: DiOfTeSoBadgeProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}
      style={{ display: 'inline-flex', maxWidth: '100%', flexShrink: 0, borderRadius: 2 }}>
      <img src={src ?? `/badges/diofteso-${variant}.svg`} width={width} height={width * 72 / 280}
        alt={labels[variant]} loading="lazy" decoding="async"
        style={{ display: 'block', width, maxWidth: '100%', height: 'auto' }} />
    </a>
  );
}
