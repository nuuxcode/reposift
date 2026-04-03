interface NumberFilterProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  quickValues?: number[];
  placeholder?: string;
}

export function NumberFilter({ label, value, onChange, quickValues, placeholder }: NumberFilterProps) {
  return (
    <div className="space-y-1.5">
      <label className="text-gh-text-muted text-xs uppercase tracking-wide font-medium">{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          value={value}
          onChange={(e) => {
            const v = e.target.value.replace(/[^0-9]/g, '');
            onChange(v);
          }}
          placeholder={placeholder || 'Min'}
          className="flex-1"
        />
        {quickValues && (
          <div className="flex gap-1">
            {quickValues.map((v) => (
              <button
                key={v}
                onClick={() => onChange(String(v))}
                className={`px-1.5 py-0.5 text-xs rounded transition-colors ${
                  value === String(v)
                    ? 'bg-gh-accent/20 text-gh-accent'
                    : 'bg-gh-btn text-gh-text-muted hover:bg-gh-btn-hover'
                }`}
              >
                {v >= 1000 ? `${v / 1000}k` : v}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
