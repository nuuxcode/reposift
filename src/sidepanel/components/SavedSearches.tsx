import { useStorage } from '../hooks/useStorage';
import type { FilterState } from '../utils/queryBuilder';
import { buildQuery } from '../utils/queryBuilder';
import { useState } from 'react';

export interface SavedSearch {
  name: string;
  filters: FilterState;
  createdAt: number;
}

interface SavedSearchesProps {
  currentFilters: FilterState;
  onLoad: (filters: FilterState) => void;
}

export function SavedSearches({ currentFilters, onLoad }: SavedSearchesProps) {
  const [saved, setSaved] = useStorage<SavedSearch[]>('savedSearches', []);
  const [showSave, setShowSave] = useState(false);
  const [name, setName] = useState('');

  const handleSave = () => {
    if (!name.trim()) return;
    const entry: SavedSearch = { name: name.trim(), filters: currentFilters, createdAt: Date.now() };
    setSaved([entry, ...saved]);
    setName('');
    setShowSave(false);
  };

  const handleDelete = (index: number) => {
    setSaved(saved.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-gh-text-muted text-xs uppercase tracking-wide font-medium">Saved Searches</span>
        <button
          onClick={() => setShowSave(!showSave)}
          className="text-xs text-gh-accent hover:text-gh-accent-hover transition-colors"
        >
          {showSave ? 'Cancel' : '+ Save Current'}
        </button>
      </div>

      {showSave && (
        <div className="flex gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            placeholder="Search name..."
            autoFocus
            className="flex-1"
          />
          <button
            onClick={handleSave}
            className="px-3 py-1 bg-gh-btn-primary hover:bg-gh-btn-primary-hover text-white text-xs rounded-md transition-colors"
          >
            Save
          </button>
        </div>
      )}

      {saved.length === 0 && !showSave && (
        <div className="text-xs text-gh-text-muted py-2">No saved searches yet</div>
      )}

      {saved.map((s, i) => (
        <div
          key={`${s.name}-${s.createdAt}`}
          className="flex items-center gap-2 px-3 py-2 bg-gh-surface border border-gh-border rounded-lg hover:border-gh-accent/40 transition-colors"
        >
          <button
            onClick={() => onLoad(s.filters)}
            className="flex-1 min-w-0 text-left"
          >
            <div className="text-sm text-gh-text font-medium truncate">{s.name}</div>
            <div className="text-xs text-gh-text-muted truncate">{buildQuery(s.filters)}</div>
          </button>
          <button
            onClick={() => handleDelete(i)}
            className="text-gh-text-muted hover:text-gh-red text-xs shrink-0 transition-colors"
          >
            x
          </button>
        </div>
      ))}
    </div>
  );
}
