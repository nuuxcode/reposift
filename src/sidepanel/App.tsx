import { useState } from 'react';
import { useQueryBuilder } from './hooks/useQueryBuilder';
import { useGitHubSearch } from './hooks/useGitHubSearch';
import { QueryBuilder } from './components/QueryBuilder';
import { QueryPreview } from './components/QueryPreview';
import { PresetList } from './components/PresetList';
import { SavedSearches } from './components/SavedSearches';
import { SearchHistory } from './components/SearchHistory';
import { addToHistory } from './utils/history';

type Tab = 'builder' | 'presets' | 'saved' | 'history';

export function App() {
  const [activeTab, setActiveTab] = useState<Tab>('builder');
  const { filters, query, activeFilterCounts, updateFilter, resetAll, resetSection, loadFilters } = useQueryBuilder();
  const { search } = useGitHubSearch();

  const handleSearch = () => {
    if (!query.trim()) return;
    search(filters);
    addToHistory({
      query,
      filters: { ...filters },
      timestamp: Date.now(),
    });
  };

  const handleLoadFilters = (newFilters: typeof filters) => {
    loadFilters(newFilters);
    setActiveTab('builder');
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: 'builder', label: 'Builder' },
    { id: 'presets', label: 'Presets' },
    { id: 'saved', label: 'Saved' },
    { id: 'history', label: 'History' },
  ];

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="shrink-0 px-3 pt-3 pb-2 border-b border-gh-border bg-gh-surface">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-sm font-semibold text-gh-text">GitHub Search Builder</h1>
          <button
            onClick={resetAll}
            className="text-xs text-gh-text-muted hover:text-gh-red transition-colors"
          >
            Reset All
          </button>
        </div>
        <div className="flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-2 py-1.5 text-xs rounded-md transition-colors ${
                activeTab === tab.id
                  ? 'bg-gh-accent text-white'
                  : 'bg-gh-btn text-gh-text-muted hover:bg-gh-btn-hover'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-3 py-3">
        {activeTab === 'builder' && (
          <QueryBuilder
            filters={filters}
            activeFilterCounts={activeFilterCounts}
            updateFilter={updateFilter}
            resetSection={resetSection}
          />
        )}
        {activeTab === 'presets' && <PresetList onApply={handleLoadFilters} />}
        {activeTab === 'saved' && <SavedSearches currentFilters={filters} onLoad={handleLoadFilters} />}
        {activeTab === 'history' && <SearchHistory onLoad={handleLoadFilters} />}
      </div>

      {/* Footer — Query Preview + Search Button */}
      <div className="shrink-0 px-3 py-3 border-t border-gh-border bg-gh-surface space-y-2">
        <QueryPreview query={query} />
        <button
          onClick={handleSearch}
          disabled={!query.trim()}
          className="w-full py-2 bg-gh-btn-primary hover:bg-gh-btn-primary-hover disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors"
        >
          Search on GitHub
        </button>
      </div>
    </div>
  );
}
