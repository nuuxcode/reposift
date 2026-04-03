import { builtInPresets, applyPreset } from '../utils/presets';
import type { FilterState } from '../utils/queryBuilder';

interface PresetListProps {
  onApply: (filters: FilterState) => void;
}

export function PresetList({ onApply }: PresetListProps) {
  return (
    <div className="space-y-1.5">
      {builtInPresets.map((preset) => (
        <button
          key={preset.name}
          onClick={() => onApply(applyPreset(preset))}
          className="w-full flex items-center gap-2.5 px-3 py-2 bg-gh-surface border border-gh-border rounded-lg hover:border-gh-accent/40 transition-colors text-left"
        >
          <span className="text-base">{preset.icon}</span>
          <div className="min-w-0 flex-1">
            <div className="text-sm text-gh-text font-medium truncate">{preset.name}</div>
            <div className="text-xs text-gh-text-muted truncate">{preset.description}</div>
          </div>
        </button>
      ))}
    </div>
  );
}
