interface ToggleGroupProps {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}

export function ToggleGroup({ label, value, options, onChange }: ToggleGroupProps) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-gh-text-muted text-xs uppercase tracking-wide font-medium">{label}</label>}
      <div className="flex gap-1">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`flex-1 px-2 py-1 text-xs rounded-md transition-colors ${
              value === opt.value
                ? 'bg-gh-accent text-white'
                : 'bg-gh-btn text-gh-text-muted hover:bg-gh-btn-hover'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
