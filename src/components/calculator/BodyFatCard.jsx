import { PieChart } from 'lucide-react';
import { calculateBodyFatNavy } from '../../lib/bodyMetrics.js';
import { roundTo } from '../../lib/bmi.js';

export default function BodyFatCard({ gender, heightCm, neckCm, waistCm, hipCm }) {
  if (gender !== 'male' && gender !== 'female') {
    return (
      <p className="metric-placeholder">
        Select male or female above to estimate body fat % — the Navy method uses a sex-specific
        formula.
      </p>
    );
  }

  const bodyFat = calculateBodyFatNavy({ gender, heightCm, neckCm, waistCm, hipCm });

  if (bodyFat == null) {
    const needs = gender === 'female' ? 'neck, waist, and hip' : 'neck and waist';
    return (
      <p className="metric-placeholder">
        Add your {needs} measurements above to estimate body fat %.
      </p>
    );
  }

  return (
    <div className="stat-tile">
      <div className="stat-tile__label">
        <PieChart size={13} /> Body fat (Navy method)
      </div>
      <div className="stat-tile__value">
        {roundTo(bodyFat, 1)}
        <span className="bmi-result__unit">%</span>
      </div>
      <p className="stat-tile__hint">
        An estimate from body measurements, not a medical measurement — actual body fat can vary.
      </p>
    </div>
  );
}
