import { CATEGORY_META } from '../../lib/categoryMeta.jsx';
import { roundTo } from '../../lib/bmi.js';

export default function BmiResultCard({ bmi, category }) {
  if (bmi == null || !category) {
    return (
      <div className="bmi-result">
        <p className="bmi-result__placeholder">Enter your height and weight to see your BMI.</p>
      </div>
    );
  }

  const meta = CATEGORY_META[category];
  const Icon = meta.icon;

  return (
    <div className="bmi-result">
      <div>
        <span className="bmi-result__value">{roundTo(bmi, 1)}</span>
        <span className="bmi-result__unit">kg/m²</span>
      </div>
      <div className={`category-chip category-chip--${meta.modifier}`}>
        <Icon size={16} />
        {meta.label}
      </div>
    </div>
  );
}
