import { useEffect, useState } from 'react';
import { Scale } from 'lucide-react';
import { kgFromLb, lbFromKg, roundTo } from '../../lib/bmi.js';
import { validateWeightKg, validateWeightLb } from '../../lib/validation.js';
import UnitToggle from './UnitToggle.jsx';
import ErrorText from '../common/ErrorText.jsx';

const UNIT_OPTIONS = [
  { value: 'kg', label: 'kg' },
  { value: 'lb', label: 'lb' },
];

export default function WeightInput({ unit, onUnitChange, weightKg, onChange }) {
  const [text, setText] = useState(weightKg != null ? String(roundTo(weightKg, 1)) : '');
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (weightKg == null) return;
    if (unit === 'kg') {
      setText(String(roundTo(weightKg, 1)));
    } else {
      setText(String(roundTo(lbFromKg(weightKg), 1)));
    }
    // Only reformat when the unit changes, not on every canonical value update.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit]);

  const handleChange = (value) => {
    setText(value);
    setTouched(true);
    const validator = unit === 'kg' ? validateWeightKg : validateWeightLb;
    const result = validator(value);
    setError(result.valid ? null : result.error);
    if (!result.valid) {
      onChange(null);
      return;
    }
    const num = Number(value);
    onChange(unit === 'kg' ? num : kgFromLb(num));
  };

  return (
    <div className="field">
      <UnitToggle
        label={
          <>
            <Scale size={15} /> Weight
          </>
        }
        options={UNIT_OPTIONS}
        value={unit}
        onChange={onUnitChange}
      />
      <input
        type="number"
        inputMode="decimal"
        className={`input${touched && error ? ' input--error' : ''}`}
        placeholder={unit === 'kg' ? 'e.g. 70' : 'e.g. 154'}
        value={text}
        onChange={(e) => handleChange(e.target.value)}
      />
      <ErrorText message={touched ? error : null} />
    </div>
  );
}
