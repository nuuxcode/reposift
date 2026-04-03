interface SortSelectProps {
  sort: string;
  order: 'asc' | 'desc';
  onSortChange: (value: string) => void;
  onOrderChange: (value: 'asc' | 'desc') => void;
}

const sortOptions = [
  { value: '', label: 'Best match' },
  { value: 'stars', label: 'Stars' },
  { value: 'forks', label: 'Forks' },
  { value: 'updated', label: 'Recently updated' },
  { value: 'help-wanted-issues', label: 'Help wanted issues' },
];

export function SortSelect({ sort, order, onSortChange, onOrderChange }: SortSelectProps) {
  return (
    <div className="flex gap-2">
      <div className="flex-1 space-y-1.5">
        <label className="text-gh-text-muted text-xs uppercase tracking-wide font-medium">Sort by</label>
        <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
      {sort && (
        <div className="space-y-1.5">
          <label className="text-gh-text-muted text-xs uppercase tracking-wide font-medium">Order</label>
          <div className="flex gap-1">
            <button
              onClick={() => onOrderChange('desc')}
              className={`px-2 py-1 text-xs rounded-md transition-colors ${
                order === 'desc' ? 'bg-gh-accent text-white' : 'bg-gh-btn text-gh-text-muted hover:bg-gh-btn-hover'
              }`}
            >
              Desc
            </button>
            <button
              onClick={() => onOrderChange('asc')}
              className={`px-2 py-1 text-xs rounded-md transition-colors ${
                order === 'asc' ? 'bg-gh-accent text-white' : 'bg-gh-btn text-gh-text-muted hover:bg-gh-btn-hover'
              }`}
            >
              Asc
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
