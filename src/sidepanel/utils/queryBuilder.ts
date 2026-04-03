export interface FilterState {
  keywords: string;
  dateCreatedMode: 'off' | 'after' | 'exact' | 'range';
  dateCreatedAfter: string;
  dateCreatedExact: string;
  dateCreatedFrom: string;
  dateCreatedTo: string;
  datePushedMode: 'off' | 'after' | 'exact' | 'range';
  datePushedAfter: string;
  datePushedExact: string;
  datePushedFrom: string;
  datePushedTo: string;
  starsMode: 'min' | 'range';
  starsMin: string;
  starsMax: string;
  forksMin: string;
  language: string;
  license: string;
  owner: string;
  ownerType: 'user' | 'org';
  topics: string[];
  sizeMin: string;
  sizeMax: string;
  forkFilter: 'exclude' | 'include' | 'only';
  archivedFilter: 'exclude' | 'only';
  goodFirstIssues: string;
  helpWanted: string;
  searchIn: string[];
  visibility: 'any' | 'public' | 'private';
  sort: string;
  sortOrder: 'desc' | 'asc';
}

export const defaultFilters: FilterState = {
  keywords: '',
  dateCreatedMode: 'off',
  dateCreatedAfter: '',
  dateCreatedExact: '',
  dateCreatedFrom: '',
  dateCreatedTo: '',
  datePushedMode: 'off',
  datePushedAfter: '',
  datePushedExact: '',
  datePushedFrom: '',
  datePushedTo: '',
  starsMode: 'min',
  starsMin: '',
  starsMax: '',
  forksMin: '',
  language: '',
  license: '',
  owner: '',
  ownerType: 'user',
  topics: [],
  sizeMin: '',
  sizeMax: '',
  forkFilter: 'exclude',
  archivedFilter: 'exclude',
  goodFirstIssues: '',
  helpWanted: '',
  searchIn: [],
  visibility: 'any',
  sort: '',
  sortOrder: 'desc',
};

export function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function quoteIfNeeded(value: string): string {
  return value.includes(' ') ? `"${value}"` : value;
}

export function buildQuery(f: FilterState): string {
  const parts: string[] = [];

  if (f.keywords.trim()) parts.push(f.keywords.trim());

  if (f.searchIn.length > 0) {
    parts.push(`in:${f.searchIn.join(',')}`);
  }

  // Date created
  if (f.dateCreatedMode === 'after' && f.dateCreatedAfter) {
    parts.push(`created:>=${f.dateCreatedAfter}`);
  } else if (f.dateCreatedMode === 'exact' && f.dateCreatedExact) {
    parts.push(`created:${f.dateCreatedExact}`);
  } else if (f.dateCreatedMode === 'range' && f.dateCreatedFrom && f.dateCreatedTo) {
    parts.push(`created:${f.dateCreatedFrom}..${f.dateCreatedTo}`);
  }

  // Date pushed
  if (f.datePushedMode === 'after' && f.datePushedAfter) {
    parts.push(`pushed:>=${f.datePushedAfter}`);
  } else if (f.datePushedMode === 'exact' && f.datePushedExact) {
    parts.push(`pushed:${f.datePushedExact}`);
  } else if (f.datePushedMode === 'range' && f.datePushedFrom && f.datePushedTo) {
    parts.push(`pushed:${f.datePushedFrom}..${f.datePushedTo}`);
  }

  // Stars
  if (f.starsMode === 'min' && f.starsMin) {
    parts.push(`stars:>=${f.starsMin}`);
  } else if (f.starsMode === 'range') {
    if (f.starsMin && f.starsMax) {
      parts.push(`stars:${f.starsMin}..${f.starsMax}`);
    } else if (f.starsMin) {
      parts.push(`stars:>=${f.starsMin}`);
    } else if (f.starsMax) {
      parts.push(`stars:<=${f.starsMax}`);
    }
  }

  if (f.forksMin) parts.push(`forks:>=${f.forksMin}`);

  if (f.language) parts.push(`language:${quoteIfNeeded(f.language)}`);

  if (f.license) parts.push(`license:${f.license}`);

  if (f.owner) parts.push(`${f.ownerType}:${f.owner}`);

  for (const t of f.topics) {
    if (t.trim()) parts.push(`topic:${t.trim()}`);
  }

  if (f.sizeMin && f.sizeMax) {
    parts.push(`size:${f.sizeMin}..${f.sizeMax}`);
  } else if (f.sizeMin) {
    parts.push(`size:>=${f.sizeMin}`);
  } else if (f.sizeMax) {
    parts.push(`size:<=${f.sizeMax}`);
  }

  if (f.forkFilter === 'include') parts.push('fork:true');
  else if (f.forkFilter === 'only') parts.push('fork:only');

  if (f.archivedFilter === 'only') parts.push('archived:true');

  if (f.goodFirstIssues) parts.push(`good-first-issues:>${f.goodFirstIssues}`);
  if (f.helpWanted) parts.push(`help-wanted-issues:>${f.helpWanted}`);

  if (f.visibility === 'public') parts.push('is:public');
  else if (f.visibility === 'private') parts.push('is:private');

  return parts.join(' ');
}

export function buildSearchUrl(f: FilterState): string {
  const query = buildQuery(f);
  let url = `https://github.com/search?q=${encodeURIComponent(query)}&type=repositories`;
  if (f.sort) url += `&s=${f.sort}&o=${f.sortOrder}`;
  return url;
}

export function getActiveFilterCount(f: FilterState): Record<string, number> {
  let date = 0;
  if (f.dateCreatedMode !== 'off') date++;
  if (f.datePushedMode !== 'off') date++;

  let popularity = 0;
  if (f.starsMin || f.starsMax) popularity++;
  if (f.forksMin) popularity++;

  let scope = 0;
  if (f.language) scope++;
  if (f.license) scope++;
  if (f.owner) scope++;
  if (f.topics.length > 0) scope++;

  let advanced = 0;
  if (f.sizeMin || f.sizeMax) advanced++;
  if (f.forkFilter !== 'exclude') advanced++;
  if (f.archivedFilter !== 'exclude') advanced++;
  if (f.goodFirstIssues) advanced++;
  if (f.helpWanted) advanced++;
  if (f.searchIn.length > 0) advanced++;
  if (f.visibility !== 'any') advanced++;

  return { date, popularity, scope, advanced };
}
