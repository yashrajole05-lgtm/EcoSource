interface Tab {
  key: string;
  label: string;
  count?: number;
}

interface TabsProps {
  tabs: Tab[];
  active: string;
  onChange: (key: string) => void;
  className?: string;
}

export function Tabs({ tabs, active, onChange, className = '' }: TabsProps) {
  return (
    <div className={`flex items-center gap-1 overflow-x-auto scrollbar-thin border-b border-sage-200 ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={`relative whitespace-nowrap px-3 py-2.5 text-sm font-medium transition-colors -mb-px border-b-2 ${
            active === tab.key
              ? 'border-forest-600 text-forest-700'
              : 'border-transparent text-ink-500 hover:text-ink-700'
          }`}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={`ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-2xs font-semibold ${
              active === tab.key ? 'bg-forest-100 text-forest-700' : 'bg-sage-100 text-ink-500'
            }`}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
