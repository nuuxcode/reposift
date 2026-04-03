import type { FilterState } from './queryBuilder';

export interface HistoryEntry {
  query: string;
  filters: FilterState;
  timestamp: number;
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
