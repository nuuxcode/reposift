import { useState, useMemo } from 'react';
import { languages } from '../utils/languages';

interface LanguageSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export function LanguageSelect({ value, onChange }: LanguageSelectProps) {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filtered = useMemo(
    () => languages.filter((l) => l.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  return (
    <div className="space-y-1.5">
      <label className="text-gh-text-muted text-xs uppercase tracking-wide font-medium">Language</label>
      <div className="relative">
        <input
          type="text"
          value={isOpen ? search : value || ''}
          onChange={(e) => {
            setSearch(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => {
            setIsOpen(true);
            setSearch('');
          }}
          onBlur={() => setTimeout(() => setIsOpen(false), 150)}
          placeholder="Any language..."
          className="w-full"
        />
        {value && !isOpen && (
          <button
            onClick={() => { onChange(''); setSearch(''); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gh-text-muted hover:text-gh-text text-xs"
          >
            x
          </button>
        )}
        {isOpen && (
          <div className="absolute z-10 mt-1 w-full max-h-48 overflow-y-auto bg-gh-surface border border-gh-border rounded-md shadow-lg">
            {filtered.map((lang) => (
              <button
                key={lang}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onChange(lang);
                  setSearch('');
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-3 py-1.5 text-sm transition-colors ${
                  value === lang
                    ? 'bg-gh-accent/20 text-gh-accent'
                    : 'text-gh-text hover:bg-gh-btn-hover'
                }`}
              >
                {lang}
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="px-3 py-2 text-gh-text-muted text-xs">No match</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
