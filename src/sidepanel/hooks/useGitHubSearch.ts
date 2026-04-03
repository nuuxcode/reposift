import { useCallback } from 'react';
import { type FilterState, buildQuery } from '../utils/queryBuilder';

export function useGitHubSearch() {
  const search = useCallback((filters: FilterState) => {
    const query = buildQuery(filters);
    if (!query.trim()) return;

    chrome.runtime.sendMessage(
      {
        type: 'SEARCH_GITHUB',
        query,
        sort: filters.sort || undefined,
        order: filters.sortOrder,
      },
      (response) => {
        if (chrome.runtime.lastError) {
          console.error('Search failed:', chrome.runtime.lastError.message);
        } else if (!response?.success) {
          console.error('Search failed:', response?.error);
        }
      }
    );
  }, []);

  return { search };
}
