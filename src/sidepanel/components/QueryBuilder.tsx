import { type ReactNode, useState } from 'react';
import type { FilterState } from '../utils/queryBuilder';
import { DateFilter } from './DateFilter';
import { NumberFilter } from './NumberFilter';
import { LanguageSelect } from './LanguageSelect';
import { LicenseSelect } from './LicenseSelect';
import { TagInput } from './TagInput';
import { ToggleGroup } from './ToggleGroup';
import { SortSelect } from './SortSelect';

interface QueryBuilderProps {
  filters: FilterState;
  activeFilterCounts: Record<string, number>;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetSection: (section: 'date' | 'popularity' | 'scope' | 'advanced') => void;
}

interface SectionProps {
  title: string;
  count: number;
  onReset: () => void;
  children: ReactNode;
}

function CollapsibleSection({ title, count, onReset, children }: SectionProps) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border border-gh-border rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 bg-gh-surface">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <span className="text-xs text-gh-text-muted">{open ? '\u25BC' : '\u25B6'}</span>
          <span className="text-sm text-gh-text font-medium">{title}</span>
          {count > 0 && (
            <span className="px-1.5 py-0.5 bg-gh-accent/20 text-gh-accent text-xs rounded-full min-w-[18px] text-center">
              {count}
            </span>
          )}
        </button>
        {count > 0 && (
          <button
            onClick={onReset}
            className="text-xs text-gh-text-muted hover:text-gh-red transition-colors"
          >
            Reset
          </button>
        )}
      </div>
      {open && <div className="px-3 py-3 space-y-3 border-t border-gh-border">{children}</div>}
    </div>
  );
}

export function QueryBuilder({ filters, activeFilterCounts, updateFilter, resetSection }: QueryBuilderProps) {
  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <label className="text-gh-text-muted text-xs uppercase tracking-wide font-medium">Keywords</label>
        <input
          type="text"
          value={filters.keywords}
          onChange={(e) => updateFilter('keywords', e.target.value)}
          placeholder="Search terms..."
        />
      </div>

      <CollapsibleSection
        title="Date"
        count={activeFilterCounts.date}
        onReset={() => resetSection('date')}
      >
        <DateFilter
          label="Created"
          mode={filters.dateCreatedMode}
          afterValue={filters.dateCreatedAfter}
          exactValue={filters.dateCreatedExact}
          fromValue={filters.dateCreatedFrom}
          toValue={filters.dateCreatedTo}
          onModeChange={(m) => updateFilter('dateCreatedMode', m)}
          onAfterChange={(v) => updateFilter('dateCreatedAfter', v)}
          onExactChange={(v) => updateFilter('dateCreatedExact', v)}
          onFromChange={(v) => updateFilter('dateCreatedFrom', v)}
          onToChange={(v) => updateFilter('dateCreatedTo', v)}
        />
        <DateFilter
          label="Last Pushed"
          mode={filters.datePushedMode}
          afterValue={filters.datePushedAfter}
          exactValue={filters.datePushedExact}
          fromValue={filters.datePushedFrom}
          toValue={filters.datePushedTo}
          onModeChange={(m) => updateFilter('datePushedMode', m)}
          onAfterChange={(v) => updateFilter('datePushedAfter', v)}
          onExactChange={(v) => updateFilter('datePushedExact', v)}
          onFromChange={(v) => updateFilter('datePushedFrom', v)}
          onToChange={(v) => updateFilter('datePushedTo', v)}
        />
      </CollapsibleSection>

      <CollapsibleSection
        title="Popularity"
        count={activeFilterCounts.popularity}
        onReset={() => resetSection('popularity')}
      >
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <NumberFilter
              label="Stars"
              value={filters.starsMin}
              onChange={(v) => updateFilter('starsMin', v)}
              quickValues={[10, 50, 100, 500, 1000]}
              placeholder="Min"
            />
          </div>
          <div className="flex items-center gap-1 pb-1">
            <button
              onClick={() => updateFilter('starsMode', filters.starsMode === 'min' ? 'range' : 'min')}
              className={`px-1.5 py-0.5 text-xs rounded transition-colors ${
                filters.starsMode === 'range'
                  ? 'bg-gh-accent/20 text-gh-accent'
                  : 'bg-gh-btn text-gh-text-muted hover:bg-gh-btn-hover'
              }`}
            >
              Range
            </button>
          </div>
        </div>
        {filters.starsMode === 'range' && (
          <NumberFilter
            label="Stars Max"
            value={filters.starsMax}
            onChange={(v) => updateFilter('starsMax', v)}
            placeholder="Max"
          />
        )}
        <NumberFilter
          label="Forks (min)"
          value={filters.forksMin}
          onChange={(v) => updateFilter('forksMin', v)}
          placeholder="Min"
        />
      </CollapsibleSection>

      <CollapsibleSection
        title="Scope"
        count={activeFilterCounts.scope}
        onReset={() => resetSection('scope')}
      >
        <LanguageSelect value={filters.language} onChange={(v) => updateFilter('language', v)} />
        <LicenseSelect value={filters.license} onChange={(v) => updateFilter('license', v)} />
        <div className="space-y-1.5">
          <label className="text-gh-text-muted text-xs uppercase tracking-wide font-medium">Owner / Org</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={filters.owner}
              onChange={(e) => updateFilter('owner', e.target.value)}
              placeholder="username or org..."
              className="flex-1"
            />
            <ToggleGroup
              label=""
              value={filters.ownerType}
              options={[
                { value: 'user', label: 'User' },
                { value: 'org', label: 'Org' },
              ]}
              onChange={(v) => updateFilter('ownerType', v as 'user' | 'org')}
            />
          </div>
        </div>
        <TagInput label="Topics" tags={filters.topics} onChange={(v) => updateFilter('topics', v)} placeholder="Type topic, press Enter" />
      </CollapsibleSection>

      <CollapsibleSection
        title="Advanced"
        count={activeFilterCounts.advanced}
        onReset={() => resetSection('advanced')}
      >
        <ToggleGroup
          label="Include Forks"
          value={filters.forkFilter}
          options={[
            { value: 'exclude', label: 'No' },
            { value: 'include', label: 'Yes' },
            { value: 'only', label: 'Only' },
          ]}
          onChange={(v) => updateFilter('forkFilter', v as FilterState['forkFilter'])}
        />
        <ToggleGroup
          label="Archived"
          value={filters.archivedFilter}
          options={[
            { value: 'exclude', label: 'Exclude' },
            { value: 'only', label: 'Only' },
          ]}
          onChange={(v) => updateFilter('archivedFilter', v as FilterState['archivedFilter'])}
        />
        <ToggleGroup
          label="Visibility"
          value={filters.visibility}
          options={[
            { value: 'any', label: 'Any' },
            { value: 'public', label: 'Public' },
            { value: 'private', label: 'Private' },
          ]}
          onChange={(v) => updateFilter('visibility', v as FilterState['visibility'])}
        />
        <div className="space-y-1.5">
          <label className="text-gh-text-muted text-xs uppercase tracking-wide font-medium">Search In</label>
          <div className="flex flex-wrap gap-1.5">
            {['name', 'description', 'readme', 'topics'].map((field) => (
              <button
                key={field}
                onClick={() => {
                  const current = filters.searchIn;
                  const next = current.includes(field)
                    ? current.filter((f) => f !== field)
                    : [...current, field];
                  updateFilter('searchIn', next);
                }}
                className={`px-2 py-1 text-xs rounded-md transition-colors ${
                  filters.searchIn.includes(field)
                    ? 'bg-gh-accent/20 text-gh-accent border border-gh-accent/40'
                    : 'bg-gh-btn text-gh-text-muted hover:bg-gh-btn-hover border border-transparent'
                }`}
              >
                {field}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <NumberFilter label="Size (KB) min" value={filters.sizeMin} onChange={(v) => updateFilter('sizeMin', v)} />
          <NumberFilter label="Size (KB) max" value={filters.sizeMax} onChange={(v) => updateFilter('sizeMax', v)} />
        </div>
        <NumberFilter label="Good First Issues (min)" value={filters.goodFirstIssues} onChange={(v) => updateFilter('goodFirstIssues', v)} />
        <NumberFilter label="Help Wanted Issues (min)" value={filters.helpWanted} onChange={(v) => updateFilter('helpWanted', v)} />
      </CollapsibleSection>

      <SortSelect
        sort={filters.sort}
        order={filters.sortOrder}
        onSortChange={(v) => updateFilter('sort', v)}
        onOrderChange={(v) => updateFilter('sortOrder', v)}
      />
    </div>
  );
}
