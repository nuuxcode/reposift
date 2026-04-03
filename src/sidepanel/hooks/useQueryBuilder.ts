import { useState, useMemo, useCallback } from 'react';
import { type FilterState, defaultFilters, buildQuery, getActiveFilterCount } from '../utils/queryBuilder';

export function useQueryBuilder() {
  const [filters, setFilters] = useState<FilterState>({ ...defaultFilters });

  const query = useMemo(() => buildQuery(filters), [filters]);
  const activeFilterCounts = useMemo(() => getActiveFilterCount(filters), [filters]);

  const updateFilter = useCallback(<K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetAll = useCallback(() => {
    setFilters({ ...defaultFilters });
  }, []);

  const resetSection = useCallback((section: 'date' | 'popularity' | 'scope' | 'advanced') => {
    setFilters((prev) => {
      const next = { ...prev };
      if (section === 'date') {
        next.dateCreatedMode = 'off';
        next.dateCreatedAfter = '';
        next.dateCreatedExact = '';
        next.dateCreatedFrom = '';
        next.dateCreatedTo = '';
        next.datePushedMode = 'off';
        next.datePushedAfter = '';
        next.datePushedExact = '';
        next.datePushedFrom = '';
        next.datePushedTo = '';
      } else if (section === 'popularity') {
        next.starsMode = 'min';
        next.starsMin = '';
        next.starsMax = '';
        next.forksMin = '';
      } else if (section === 'scope') {
        next.language = '';
        next.license = '';
        next.owner = '';
        next.ownerType = 'user';
        next.topics = [];
      } else if (section === 'advanced') {
        next.sizeMin = '';
        next.sizeMax = '';
        next.forkFilter = 'exclude';
        next.archivedFilter = 'exclude';
        next.goodFirstIssues = '';
        next.helpWanted = '';
        next.searchIn = [];
        next.visibility = 'any';
      }
      return next;
    });
  }, []);

  const loadFilters = useCallback((newFilters: FilterState) => {
    setFilters({ ...newFilters });
  }, []);

  return {
    filters,
    query,
    activeFilterCounts,
    updateFilter,
    resetAll,
    resetSection,
    loadFilters,
  };
}
