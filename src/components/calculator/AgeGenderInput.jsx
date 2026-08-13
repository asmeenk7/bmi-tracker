import { useState } from 'react';
import { CalendarDays, Users } from 'lucide-react';
import { validateAge } from '../../lib/validation.js';
import ErrorText from '../common/ErrorText.jsx';

export default function AgeGenderInput({ age, onAgeChange, gender, onGenderChange }) {
  const [ageText, setAgeText] = useState(age != null ? String(age) : '');
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState(null);

  const handleAgeChange = (value) => {
    setAgeText(value);
    setTouched(true);
    const result = validateAge(value);
    setError(result.valid ? null : result.error);
    onAgeChange(result.valid && value !== '' ? Number(value) : null);
  };

  return (
    <div className="field__inputs field__inputs--age-gender">
      <div className="field" style={{ flex: 1 }}>
        <span className="field__label">
          <CalendarDays size={15} /> Age <span style={{ opacity: 0.6 }}>(optional)</span>
        </span>
        <input
          type="number"
          inputMode="numeric"
          className={`input${touched && error ? ' input--error' : ''}`}
          placeholder="e.g. 30"
          value={ageText}
          onChange={(e) => handleAgeChange(e.target.value)}
        />
        <ErrorText message={touched ? error : null} />
      </div>
      <div className="field" style={{ flex: 1 }}>
        <span className="field__label">
          <Users size={15} /> Gender <span style={{ opacity: 0.6 }}>(optional)</span>
        </span>
        <select className="input" value={gender} onChange={(e) => onGenderChange(e.target.value)}>
          <option value="">Prefer not to say</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
          <option value="other">Other</option>
        </select>
      </div>
    </div>
  );
}
