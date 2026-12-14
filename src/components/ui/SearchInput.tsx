import { Search } from 'lucide-react';

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchInput({ onSearch, placeholder = 'Search...', className = '', ...props }: SearchInputProps) {
  return (
    <div className={`relative ${className}`}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400 pointer-events-none" />
      <input
        {...props}
        placeholder={placeholder}
        onChange={(e) => onSearch?.(e.target.value)}
        className="w-full h-10 rounded-lg border border-sage-200 bg-white pl-9 pr-3 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus-ring"
      />
    </div>
  );
}
