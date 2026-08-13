import { Gauge } from 'lucide-react';
import ExpandableSection from '../common/ExpandableSection.jsx';
import {
  calculateWhr,
  classifyWhr,
  calculateWhtr,
  classifyWhtr,
  riskLabel,
  riskModifier,
} from '../../lib/bodyMetrics.js';
import { roundTo } from '../../lib/bmi.js';

function RatioRow({ label, value, risk, riskHint }) {
  return (
    <div className="ratio-row">
      <div>
        <span className="ratio-row__label">{label}</span>
        {riskHint && <p className="metric-note">{riskHint}</p>}
      </div>
      <div className="ratio-row__result">
        <span className="ratio-row__value">{value != null ? roundTo(value, 2) : '—'}</span>
        {risk && (
          <span className={`category-chip category-chip--${riskModifier(risk)}`}>
            {riskLabel(risk)}
          </span>
        )}
      </div>
    </div>
  );
}

export default function RatiosSection({ gender, heightCm, waistCm, hipCm }) {
  const whr = calculateWhr(waistCm, hipCm);
  const whrRisk = classifyWhr(whr, gender);
  const whtr = calculateWhtr(waistCm, heightCm);
  const whtrRisk = classifyWhtr(whtr);

  return (
    <ExpandableSection title="Waist ratios" icon={<Gauge size={15} />}>
      {waistCm == null ? (
        <p className="metric-placeholder">
          Add your waist measurement above to see these ratios.
        </p>
      ) : (
        <>
          <RatioRow
            label="Waist-to-hip ratio"
            value={whr}
            risk={whrRisk}
            riskHint={
              whr != null && !whrRisk
                ? 'Select male or female above to see a risk category.'
                : whr == null
                  ? 'Add your hip measurement above to calculate this.'
                  : null
            }
          />
          <RatioRow label="Waist-to-height ratio" value={whtr} risk={whtrRisk} />
        </>
      )}
    </ExpandableSection>
  );
}
