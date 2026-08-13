import { GAUGE_MIN_BMI, GAUGE_MAX_BMI, bmiToGaugePercent, roundTo, BMI_CATEGORIES } from '../../lib/bmi.js';
import { CATEGORY_META } from '../../lib/categoryMeta.jsx';

const BOUNDARIES = [GAUGE_MIN_BMI, 18.5, 25, 30, GAUGE_MAX_BMI];
const SEGMENT_ORDER = [
  BMI_CATEGORIES.UNDERWEIGHT,
  BMI_CATEGORIES.NORMAL,
  BMI_CATEGORIES.OVERWEIGHT,
  BMI_CATEGORIES.OBESE,
];

export default function BmiGauge({ bmi, category }) {
  const markerPercent = bmi != null ? bmiToGaugePercent(bmi) : null;

  return (
    <div className="bmi-gauge" role="img" aria-label="BMI scale">
      <div className="bmi-gauge__track">
        {SEGMENT_ORDER.map((cat, i) => {
          const startPct = ((BOUNDARIES[i] - GAUGE_MIN_BMI) / (GAUGE_MAX_BMI - GAUGE_MIN_BMI)) * 100;
          const endPct = ((BOUNDARIES[i + 1] - GAUGE_MIN_BMI) / (GAUGE_MAX_BMI - GAUGE_MIN_BMI)) * 100;
          return (
            <div
              key={cat}
              className={`bmi-gauge__segment bmi-gauge__segment--${CATEGORY_META[cat].modifier}`}
              style={{ width: `${endPct - startPct}%` }}
            />
          );
        })}
        {markerPercent != null && (
          <div className="bmi-gauge__marker" style={{ left: `${markerPercent}%` }}>
            <span className="bmi-gauge__marker-label">{roundTo(bmi, 1)}</span>
            <span className="bmi-gauge__marker-dot" />
          </div>
        )}
      </div>
      <div className="bmi-gauge__labels">
        {SEGMENT_ORDER.map((cat) => {
          const meta = CATEGORY_META[cat];
          const Icon = meta.icon;
          const isActive = category === cat;
          return (
            <span
              key={cat}
              className={`bmi-gauge__label${isActive ? ' bmi-gauge__label--active' : ''}`}
              style={{ width: `${100 / SEGMENT_ORDER.length}%` }}
            >
              <Icon size={13} />
              {meta.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
