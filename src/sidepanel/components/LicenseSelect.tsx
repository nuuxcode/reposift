import { licenses } from '../utils/licenses';

interface LicenseSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export function LicenseSelect({ value, onChange }: LicenseSelectProps) {
  return (
    <div className="space-y-1.5">
      <label className="text-gh-text-muted text-xs uppercase tracking-wide font-medium">License</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Any license</option>
        {licenses.map((l) => (
          <option key={l.value} value={l.value}>{l.label}</option>
        ))}
      </select>
    </div>
  );
}
