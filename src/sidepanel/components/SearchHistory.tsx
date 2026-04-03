import { useStorage } from '../hooks/useStorage';
import type { FilterState } from '../utils/queryBuilder';
import { buildQuery } from '../utils/queryBuilder';

export interface HistoryEntry {
  query: string;
  filters: FilterState;
  timestamp: number;
}

interface SearchHistoryProps {
  onLoad: (filters: FilterState) => void;
}

const MAX_HISTORY = 50;

export function addToHistory(entry: HistoryEntry) {
  chrome.storage.sync.get('searchHistory', (result) => {
    const history = (result.searchHistory as HistoryEntry[] | undefined) || [];
    const deduped = history.filter((h) => h.query !== entry.query);
    const updated = [entry, ...deduped].slice(0, MAX_HISTORY);
    chrome.storage.sync.set({ searchHistory: updated });
  });
}

export function SearchHistory({ onLoad }: SearchHistoryProps) {
  const [history, setHistory, loading] = useStorage<HistoryEntry[]>('searchHistory', []);

  if (loading) {
    return <div className="text-xs text-gh-text-muted py-2">Loading...</div>;
  }

  if (history.length === 0) {
    return <div className="text-xs text-gh-text-muted py-2">No search history yet</div>;
  }

  const formatTime = (ts: number) => {
    const diffMs = Date.now() - ts;
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDay = Math.floor(diffHr / 24);
    if (diffDay < 7) return `${diffDay}d ago`;
    return new Date(ts).toLocaleDateString();
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-gh-text-muted text-xs uppercase tracking-wide font-medium">Recent Searches</span>
        <button
          onClick={() => setHistory([])}
          className="text-xs text-gh-text-muted hover:text-gh-red transition-colors"
        >
          Clear
        </button>
      </div>
      {history.map((h) => (
        <button
          key={h.timestamp}
          onClick={() => onLoad(h.filters)}
          className="w-full flex items-center gap-2 px-3 py-2 bg-gh-surface border border-gh-border rounded-lg hover:border-gh-accent/40 transition-colors text-left"
        >
          <div className="min-w-0 flex-1">
            <div className="text-xs text-gh-text truncate">{h.query || buildQuery(h.filters)}</div>
          </div>
          <span className="text-xs text-gh-text-muted shrink-0">{formatTime(h.timestamp)}</span>
        </button>
      ))}
    </div>
  );
}
