import { useState } from 'react';
import { Target, X } from 'lucide-react';
import Card from '../common/Card.jsx';
import ErrorText from '../common/ErrorText.jsx';
import IconButton from '../common/IconButton.jsx';
import UnitToggle from '../calculator/UnitToggle.jsx';
import { validateWeightKg, validateWeightLb } from '../../lib/validation.js';
import { kgFromLb, lbFromKg, roundTo } from '../../lib/bmi.js';
import { projectGoalDate } from '../../lib/goals.js';
import { formatDate } from '../../utils/formatDate.js';
import { useBmiHistoryContext } from '../../context/BmiHistoryContext.jsx';
import { useGoalContext } from '../../context/GoalContext.jsx';

const UNIT_OPTIONS = [
  { value: 'kg', label: 'kg' },
  { value: 'lb', label: 'lb' },
];

function textFor(goal, unit) {
  if (!goal) return '';
  const value = unit === 'kg' ? goal.targetWeightKg : lbFromKg(goal.targetWeightKg);
  return String(roundTo(value, 1));
}

export default function GoalSettingCard() {
  const { history, latest } = useBmiHistoryContext();
  const { goal, setGoal, clearGoal } = useGoalContext();

  const [unit, setUnit] = useState('kg');
  const [text, setText] = useState(() => textFor(goal, 'kg'));
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (value) => {
    setText(value);
    setTouched(true);
    const validator = unit === 'kg' ? validateWeightKg : validateWeightLb;
    const result = validator(value);
    setError(result.valid ? null : result.error);
    if (!result.valid) return;
    const num = Number(value);
    setGoal(unit === 'kg' ? num : kgFromLb(num));
  };

  const handleUnitChange = (nextUnit) => {
    setUnit(nextUnit);
    setText(textFor(goal, nextUnit));
  };

  const handleClear = () => {
    clearGoal();
    setText('');
    setTouched(false);
    setError(null);
  };

  return (
    <Card title="Goal Weight" icon={<Target size={20} />} glow>
      <div className="field">
        <UnitToggle
          label="Target weight"
          options={UNIT_OPTIONS}
          value={unit}
          onChange={handleUnitChange}
        />
        <div className="field__inputs">
          <input
            type="number"
            inputMode="decimal"
            className={`input${touched && error ? ' input--error' : ''}`}
            placeholder={unit === 'kg' ? 'e.g. 68' : 'e.g. 150'}
            value={text}
            onChange={(e) => handleChange(e.target.value)}
          />
          {goal && <IconButton icon={<X size={14} />} label="Clear" onClick={handleClear} />}
        </div>
        <ErrorText message={touched ? error : null} />
      </div>

      {goal && <GoalProjection goal={goal} history={history} latest={latest} />}
    </Card>
  );
}

function GoalProjection({ goal, history }) {
  if (history.length < 2) {
    return (
      <p className="metric-placeholder">
        Log at least two measurements from the calculator to get a projected timeline.
      </p>
    );
  }

  const projection = projectGoalDate(history, goal.targetWeightKg);

  if (!projection || projection.status === 'insufficient-data') {
    return (
      <p className="metric-note" style={{ marginTop: 12 }}>
        Not enough data yet — log measurements spread across a few more days to get a reliable
        projection.
      </p>
    );
  }

  if (projection.status === 'reached') {
    return (
      <p className="metric-note" style={{ marginTop: 12 }}>
        You've already reached this goal weight.
      </p>
    );
  }

  if (projection.status === 'stalled') {
    return (
      <p className="metric-note" style={{ marginTop: 12 }}>
        Your recent trend ({projection.ratePerWeek > 0 ? '+' : ''}
        {roundTo(projection.ratePerWeek, 2)} kg/week) isn't moving toward your goal yet, so a
        projection isn't available.
      </p>
    );
  }

  return (
    <p className="goal-projection-text">
      At your average rate of {roundTo(Math.abs(projection.ratePerWeek), 2)} kg/week, you're projected
      to reach your goal around <strong>{formatDate(projection.projectedDate.toISOString())}</strong>.
    </p>
  );
}
