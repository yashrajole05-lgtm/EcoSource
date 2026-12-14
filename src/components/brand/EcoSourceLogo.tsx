interface EcoSourceLogoProps {
  variant?: 'horizontal' | 'vertical' | 'mark';
  theme?: 'light' | 'dark';
  showTagline?: boolean;
  subtitle?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function EcoSourceEmblem({ className = 'h-9 w-9', theme = 'light' }: { className?: string; theme?: 'light' | 'dark' }) {
  const leafColor = theme === 'dark' ? '#2ECC71' : '#1E8449';
  const ringColor = theme === 'dark' ? '#A7E3C6' : '#0D3B2E';
  const veinColor = theme === 'dark' ? '#0B2A20' : '#0D3B2E';

  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Leaf body */}
      <path d="M60 12C60 12 87 38 87 62C87 77.5 74.8 89 60 89C45.2 89 33 77.5 33 62C33 38 60 12 60 12Z" fill={leafColor} />
      {/* Midrib vein */}
      <path d="M36 74C41 56 54 43 68 33C56 46 47 60 44 79C41 78 38.5 76.5 36 74Z" fill={veinColor} />
      {/* Golden energy flame */}
      <path d="M67 51C67 51 80 61.5 80 73C80 80.5 74.2 86.5 67 86.5C59.8 86.5 54 80.5 54 73C54 67.5 57.5 62 60.5 59C60.5 63.5 63.2 66 63.2 66C63.2 66 64 57 67 51Z" fill="#FFFFFF" />
      <path d="M67 54.5C67 54.5 77.5 63.5 77.5 73C77.5 79.2 72.8 84 67 84C61.2 84 56.5 79.2 56.5 73C56.5 68.5 59.3 64 61.5 61.5C61.5 65.5 63.8 67.8 63.8 67.8C63.8 67.8 64.5 59.5 67 54.5Z" fill="#F5A623" />
      <path d="M67.2 67.5C67.2 67.5 72.5 72 72.5 76.8C72.5 80 70.1 82.4 67.2 82.4C64.3 82.4 61.9 80 61.9 76.8C61.9 73.5 64.6 70.2 67.2 67.5Z" fill="#FFF7E6" />
      {/* Bottom-left circular exchange arrow pointing up */}
      <path d="M23 59L14 71H20.5C23.5 92 40.5 106 61.5 106C78.5 106 93 96 99.5 81.5C101.8 76.3 102.8 70.6 102.5 65H93.2C93.5 70 92.5 74.8 90.4 79.2C85 90.4 74 97.2 61.5 97.2C45.3 97.2 31.8 85.8 29.3 71H36L23 59Z" fill={ringColor} />
      {/* Top-right circular exchange arrow pointing down */}
      <path d="M97 61L106 49H99.5C96.8 34.5 87.5 22.8 75 17.5L71.5 25.6C81.2 29.9 88.5 38.7 90.8 49H84L97 61Z" fill={ringColor} />
    </svg>
  );
}

export function EcoSourceLogo({
  variant = 'horizontal',
  theme = 'light',
  showTagline = false,
  subtitle,
  size = 'md',
  className = '',
}: EcoSourceLogoProps) {
  const ecoColor = theme === 'dark' ? 'text-[#3DDC84]' : 'text-[#1E8449]';
  const sourceColor = theme === 'dark' ? 'text-white' : 'text-[#0D3B2E]';
  const taglineColor = theme === 'dark' ? 'text-forest-100/80' : 'text-ink-500';
  const caption = subtitle ?? (showTagline ? 'Green Energy Exchange Platform' : undefined);

  if (variant === 'mark') {
    const dim = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-12 w-12' : 'h-9 w-9';
    return <EcoSourceEmblem className={`${dim} ${className}`} theme={theme} />;
  }

  if (variant === 'vertical') {
    const dim = size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-16 w-16' : 'h-14 w-14';
    const textClass = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
    return (
      <div className={`inline-flex flex-col items-center text-center ${className}`}>
        <EcoSourceEmblem className={dim} theme={theme} />
        <span className={`mt-1.5 font-sans font-extrabold tracking-tight leading-none ${textClass}`}>
          <span className={ecoColor}>Eco</span>
          <span className={sourceColor}>Source</span>
        </span>
        {caption && (
          <span className={`mt-1 text-[11px] font-medium tracking-wide ${taglineColor}`}>
            {caption}
          </span>
        )}
      </div>
    );
  }

  const dim = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const textClass = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <EcoSourceEmblem className={`${dim} shrink-0`} theme={theme} />
      <div className="flex flex-col text-left">
        <span className={`font-sans font-extrabold tracking-tight leading-none ${textClass}`}>
          <span className={ecoColor}>Eco</span>
          <span className={sourceColor}>Source</span>
        </span>
        {caption && (
          <span className={`mt-0.5 text-[10.5px] font-medium leading-tight tracking-wide ${taglineColor}`}>
            {caption}
          </span>
        )}
      </div>
    </div>
  );
}
