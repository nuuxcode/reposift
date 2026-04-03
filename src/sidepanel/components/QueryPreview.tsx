import { useState, useMemo } from 'react';

interface QueryPreviewProps {
  query: string;
}

interface QueryPart {
  type: 'qualifier' | 'value' | 'text';
  text: string;
}

function parseQueryParts(query: string): QueryPart[] {
  const parts: QueryPart[] = [];
  const regex = /(\w[\w-]*:)((?:"[^"]*"|[^\s])+)|(\S+)/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(query)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', text: query.slice(lastIndex, match.index) });
    }
    if (match[1] && match[2]) {
      parts.push({ type: 'qualifier', text: match[1] });
      parts.push({ type: 'value', text: match[2] });
    } else if (match[3]) {
      parts.push({ type: 'text', text: match[3] });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < query.length) {
    parts.push({ type: 'text', text: query.slice(lastIndex) });
  }

  return parts;
}

export function QueryPreview({ query }: QueryPreviewProps) {
  const [copied, setCopied] = useState(false);
  const parts = useMemo(() => parseQueryParts(query), [query]);

  const handleCopy = () => {
    navigator.clipboard.writeText(query);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  if (!query) return null;

  return (
    <div className="bg-gh-surface border border-gh-border rounded-lg p-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-gh-text-muted text-xs uppercase tracking-wide font-medium">Query Preview</span>
        <button
          onClick={handleCopy}
          className="text-xs text-gh-accent hover:text-gh-accent-hover transition-colors"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <code className="text-xs break-all leading-relaxed block">
        {parts.map((part, i) => {
          if (part.type === 'qualifier') {
            return <span key={i} className="text-gh-accent">{part.text}</span>;
          }
          if (part.type === 'value') {
            return <span key={i} className="text-white">{part.text}</span>;
          }
          return <span key={i} className="text-gh-text-muted">{part.text}</span>;
        })}
      </code>
    </div>
  );
}
