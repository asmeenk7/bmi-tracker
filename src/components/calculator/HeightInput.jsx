import { useEffect, useState } from 'react';
import { Ruler } from 'lucide-react';
import { cmFromFeetInches, feetInchesFromCm, roundTo } from '../../lib/bmi.js';
import { validateHeightCm, validateHeightFeetInches } from '../../lib/validation.js';
import UnitToggle from './UnitToggle.jsx';
import ErrorText from '../common/ErrorText.jsx';

const UNIT_OPTIONS = [
  { value: 'cm', label: 'cm' },
  { value: 'ft', label: 'ft/in' },
];

export default function HeightInput({ unit, onUnitChange, heightCm, onChange }) {
  const [cmText, setCmText] = useState(heightCm != null ? String(roundTo(heightCm, 1)) : '');
  const [feetText, setFeetText] = useState('');
  const [inchesText, setInchesText] = useState('');
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (heightCm == null) return;
    if (unit === 'cm') {
      setCmText(String(roundTo(heightCm, 1)));
    } else {
      const { feet, inches } = feetInchesFromCm(heightCm);
      setFeetText(String(feet));
      setInchesText(String(inches));
    }
    // Only reformat when the unit changes, not on every canonical value update.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit]);

  const handleCmChange = (text) => {
    setCmText(text);
    setTouched(true);
    const result = validateHeightCm(text);
    setError(result.valid ? null : result.error);
    onChange(result.valid ? Number(text) : null);
  };

  const handleFeetChange = (feet) => {
    setFeetText(feet);
    setTouched(true);
    const result = validateHeightFeetInches(feet, inchesText);
    setError(result.valid ? null : result.error);
    onChange(result.valid ? cmFromFeetInches(Number(feet), inchesText === '' ? 0 : Number(inchesText)) : null);
  };

  const handleInchesChange = (inches) => {
    setInchesText(inches);
    setTouched(true);
    const result = validateHeightFeetInches(feetText, inches);
    setError(result.valid ? null : result.error);
    onChange(result.valid ? cmFromFeetInches(feetText === '' ? 0 : Number(feetText), Number(inches)) : null);
  };

  return (
    <div className="field">
      <UnitToggle
        label={
          <>
            <Ruler size={15} /> Height
          </>
        }
        options={UNIT_OPTIONS}
        value={unit}
        onChange={onUnitChange}
      />
      {unit === 'cm' ? (
        <input
          type="number"
          inputMode="decimal"
          className={`input${touched && error ? ' input--error' : ''}`}
          placeholder="e.g. 175"
          value={cmText}
          onChange={(e) => handleCmChange(e.target.value)}
        />
      ) : (
        <div className="field__inputs">
          <input
            type="number"
            inputMode="decimal"
            className={`input input--compact${touched && error ? ' input--error' : ''}`}
            placeholder="ft"
            value={feetText}
            onChange={(e) => handleFeetChange(e.target.value)}
          />
          <input
            type="number"
            inputMode="decimal"
            className={`input input--compact${touched && error ? ' input--error' : ''}`}
            placeholder="in"
            value={inchesText}
            onChange={(e) => handleInchesChange(e.target.value)}
          />
        </div>
      )}
      <ErrorText message={touched ? error : null} />
    </div>
  );
}
