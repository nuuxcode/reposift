import { type FilterState, defaultFilters, daysAgo } from './queryBuilder';

export interface Preset {
  name: string;
  description: string;
  icon: string;
  filters: Partial<FilterState>;
}

export const builtInPresets: Preset[] = [
  {
    name: 'Trending Today',
    description: 'Repos created today with 10+ stars',
    icon: '\uD83D\uDD25',
    filters: {
      dateCreatedMode: 'after',
      dateCreatedAfter: daysAgo(1),
      starsMin: '10',
      sort: 'stars',
      sortOrder: 'desc',
    },
  },
  {
    name: 'Trending This Week',
    description: 'Repos created this week with 50+ stars',
    icon: '\uD83D\uDCC8',
    filters: {
      dateCreatedMode: 'after',
      dateCreatedAfter: daysAgo(7),
      starsMin: '50',
      sort: 'stars',
      sortOrder: 'desc',
    },
  },
  {
    name: 'New & Popular',
    description: 'Last 30 days, 100+ stars',
    icon: '\u2B50',
    filters: {
      dateCreatedMode: 'after',
      dateCreatedAfter: daysAgo(30),
      starsMin: '100',
      sort: 'stars',
      sortOrder: 'desc',
    },
  },
  {
    name: 'Hidden Gems',
    description: '10-100 stars, active recently',
    icon: '\uD83D\uDC8E',
    filters: {
      starsMode: 'range',
      starsMin: '10',
      starsMax: '100',
      datePushedMode: 'after',
      datePushedAfter: daysAgo(30),
      sort: 'stars',
      sortOrder: 'desc',
    },
  },
  {
    name: 'Active OSS',
    description: '500+ stars, pushed this week',
    icon: '\uD83D\uDE80',
    filters: {
      starsMin: '500',
      datePushedMode: 'after',
      datePushedAfter: daysAgo(7),
      sort: 'updated',
      sortOrder: 'desc',
    },
  },
];

export function applyPreset(preset: Preset): FilterState {
  return { ...defaultFilters, ...preset.filters };
}
