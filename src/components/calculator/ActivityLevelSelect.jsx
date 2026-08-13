import { Flame } from 'lucide-react';
import { ACTIVITY_LEVELS } from '../../lib/bodyMetrics.js';

export default function ActivityLevelSelect({ value, onChange }) {
  return (
    <div className="field">
      <span className="field__label">
        <Flame size={15} /> Activity level
      </span>
      <select className="input" value={value} onChange={(e) => onChange(e.target.value)}>
        {ACTIVITY_LEVELS.map((level) => (
          <option key={level.value} value={level.value}>
            {level.label} — {level.description}
          </option>
        ))}
      </select>
    </div>
  );
}
