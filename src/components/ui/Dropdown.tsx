import { useEffect, useRef, useState } from 'react';

interface DropdownProps {
  trigger: React.ReactNode;
  children: ({ close }: { close: () => void }) => React.ReactNode;
  align?: 'left' | 'right';
  className?: string;
}

export function Dropdown({ trigger, children, align = 'right', className = '' }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('mousedown', handler);
    return () => window.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div className={`relative ${className}`} ref={ref}>
      <button onClick={() => setOpen((o) => !o)} className="focus-ring rounded-md">{trigger}</button>
      {open && (
        <div className={`absolute top-full mt-1 z-30 min-w-44 rounded-lg border border-sage-200 bg-white shadow-lift py-1 animate-fade-in ${align === 'right' ? 'right-0' : 'left-0'}`}>
          {children({ close: () => setOpen(false) })}
        </div>
      )}
    </div>
  );
}

interface DropdownItemProps {
  onClick?: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
  destructive?: boolean;
  disabled?: boolean;
}

export function DropdownItem({ onClick, children, icon, destructive, disabled }: DropdownItemProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition-colors hover:bg-sage-50 disabled:opacity-50 disabled:cursor-not-allowed ${
        destructive ? 'text-red-600 hover:bg-red-50' : 'text-ink-700'
      }`}
    >
      {icon}
      {children}
    </button>
  );
}
