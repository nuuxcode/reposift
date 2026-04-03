import { daysAgo } from '../utils/queryBuilder';

interface DateFilterProps {
  label: string;
  mode: 'off' | 'after' | 'exact' | 'range';
  afterValue: string;
  exactValue: string;
  fromValue: string;
  toValue: string;
  onModeChange: (mode: 'off' | 'after' | 'exact' | 'range') => void;
  onAfterChange: (value: string) => void;
  onExactChange: (value: string) => void;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
}

const quickSelects = [
  { label: 'Today', days: 0 },
  { label: '1 day', days: 1 },
  { label: '7 days', days: 7 },
  { label: '14 days', days: 14 },
  { label: '30 days', days: 30 },
  { label: '90 days', days: 90 },
];

export function DateFilter({
  label, mode, afterValue, exactValue, fromValue, toValue,
  onModeChange, onAfterChange, onExactChange, onFromChange, onToChange,
}: DateFilterProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-gh-text-muted text-xs uppercase tracking-wide font-medium">{label}</span>
        <div className="flex gap-1">
          {(['off', 'after', 'exact', 'range'] as const).map((m) => (
            <button
              key={m}
              onClick={() => onModeChange(m)}
              className={`px-2 py-0.5 text-xs rounded-md transition-colors ${
                mode === m
                  ? 'bg-gh-accent text-white'
                  : 'bg-gh-btn text-gh-text-muted hover:bg-gh-btn-hover'
              }`}
            >
              {m === 'off' ? 'Off' : m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {mode === 'after' && (
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-1">
            {quickSelects.map((qs) => (
              <button
                key={qs.days}
                onClick={() => onAfterChange(daysAgo(qs.days))}
                className={`px-2 py-1 text-xs rounded-md transition-colors ${
                  afterValue === daysAgo(qs.days)
                    ? 'bg-gh-accent/20 text-gh-accent border border-gh-accent/40'
                    : 'bg-gh-btn text-gh-text-muted hover:bg-gh-btn-hover border border-transparent'
                }`}
              >
                {qs.label}
              </button>
            ))}
          </div>
          <input type="date" value={afterValue} onChange={(e) => onAfterChange(e.target.value)} />
        </div>
      )}

      {mode === 'exact' && (
        <input type="date" value={exactValue} onChange={(e) => onExactChange(e.target.value)} />
      )}

      {mode === 'range' && (
        <div className="flex gap-2 items-center">
          <input type="date" value={fromValue} onChange={(e) => onFromChange(e.target.value)} />
          <span className="text-gh-text-muted text-xs">..</span>
          <input type="date" value={toValue} onChange={(e) => onToChange(e.target.value)} />
        </div>
      )}
    </div>
  );
}
