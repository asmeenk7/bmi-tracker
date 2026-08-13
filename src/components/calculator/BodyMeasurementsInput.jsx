import { useState } from 'react';
import { Ruler } from 'lucide-react';
import ExpandableSection from '../common/ExpandableSection.jsx';
import ErrorText from '../common/ErrorText.jsx';
import { validateNeckCm, validateWaistCm, validateHipCm } from '../../lib/validation.js';

function MeasurementField({ label, placeholder, value, onChange, validate }) {
  const [text, setText] = useState(value != null ? String(value) : '');
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (v) => {
    setText(v);
    setTouched(true);
    const result = validate(v);
    setError(result.valid ? null : result.error);
    onChange(result.valid && v !== '' ? Number(v) : null);
  };

  return (
    <div className="field" style={{ flex: 1 }}>
      <span className="field__label">{label}</span>
      <input
        type="number"
        inputMode="decimal"
        className={`input input--compact${touched && error ? ' input--error' : ''}`}
        placeholder={placeholder}
        value={text}
        onChange={(e) => handleChange(e.target.value)}
      />
      <ErrorText message={touched ? error : null} />
    </div>
  );
}

export default function BodyMeasurementsInput({
  neckCm,
  onNeckChange,
  waistCm,
  onWaistChange,
  hipCm,
  onHipChange,
}) {
  return (
    <ExpandableSection title="Body measurements (optional)" icon={<Ruler size={15} />}>
      <p className="metric-note" style={{ marginBottom: 12 }}>
        Add these in cm to estimate body fat % and waist ratios below.
      </p>
      <div className="field__inputs field__inputs--age-gender">
        <MeasurementField
          label="Neck"
          placeholder="e.g. 38"
          value={neckCm}
          onChange={onNeckChange}
          validate={validateNeckCm}
        />
        <MeasurementField
          label="Waist"
          placeholder="e.g. 82"
          value={waistCm}
          onChange={onWaistChange}
          validate={validateWaistCm}
        />
        <MeasurementField
          label="Hip"
          placeholder="e.g. 96"
          value={hipCm}
          onChange={onHipChange}
          validate={validateHipCm}
        />
      </div>
    </ExpandableSection>
  );
}
