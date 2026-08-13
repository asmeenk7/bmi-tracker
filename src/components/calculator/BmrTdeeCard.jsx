import { Flame, Zap } from 'lucide-react';
import { calculateBmr, calculateTdee } from '../../lib/bodyMetrics.js';
import { roundTo } from '../../lib/bmi.js';

export default function BmrTdeeCard({ weightKg, heightCm, age, gender, activityLevel }) {
  const bmr = calculateBmr(weightKg, heightCm, age, gender);
  const tdee = bmr != null ? calculateTdee(bmr, activityLevel) : null;

  if (bmr == null) {
    return (
      <p className="metric-placeholder">
        Enter your height, weight, and age above to estimate your calorie needs.
      </p>
    );
  }

  return (
    <>
      <div className="stat-row">
        <div className="stat-tile">
          <div className="stat-tile__label">
            <Flame size={13} /> BMR
          </div>
          <div className="stat-tile__value">
            {roundTo(bmr, 0)}
            <span className="bmi-result__unit">kcal/day</span>
          </div>
          <p className="stat-tile__hint">Calories your body burns at rest.</p>
        </div>
        <div className="stat-tile">
          <div className="stat-tile__label">
            <Zap size={13} /> TDEE
          </div>
          <div className="stat-tile__value">
            {roundTo(tdee, 0)}
            <span className="bmi-result__unit">kcal/day</span>
          </div>
          <p className="stat-tile__hint">Estimated calories burned per day at this activity level.</p>
        </div>
      </div>
      {gender !== 'male' && gender !== 'female' && (
        <p className="metric-note">Using an averaged formula since sex wasn't specified above.</p>
      )}
    </>
  );
}
