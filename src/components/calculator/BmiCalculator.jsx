import { useMemo, useState } from 'react';
import { Activity, Flame, PieChart, Plus, RotateCcw } from 'lucide-react';
import Card from '../common/Card.jsx';
import IconButton from '../common/IconButton.jsx';
import HeightInput from './HeightInput.jsx';
import WeightInput from './WeightInput.jsx';
import AgeGenderInput from './AgeGenderInput.jsx';
import BmiResultCard from './BmiResultCard.jsx';
import BmiGauge from './BmiGauge.jsx';
import InterpretationText from './InterpretationText.jsx';
import ActivityLevelSelect from './ActivityLevelSelect.jsx';
import BmrTdeeCard from './BmrTdeeCard.jsx';
import BodyMeasurementsInput from './BodyMeasurementsInput.jsx';
import BodyFatCard from './BodyFatCard.jsx';
import RatiosSection from './RatiosSection.jsx';
import { calculateBmi, classifyBmi } from '../../lib/bmi.js';
import { useBmiHistoryContext } from '../../context/BmiHistoryContext.jsx';

const INITIAL = {
  heightUnit: 'cm',
  heightCm: null,
  weightUnit: 'kg',
  weightKg: null,
  age: null,
  gender: '',
  activityLevel: 'sedentary',
  neckCm: null,
  waistCm: null,
  hipCm: null,
};

export default function BmiCalculator() {
  const { addMeasurement } = useBmiHistoryContext();
  const [state, setState] = useState(INITIAL);
  const [resetKey, setResetKey] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const bmi = useMemo(
    () => calculateBmi(state.weightKg, state.heightCm),
    [state.weightKg, state.heightCm]
  );
  const category = useMemo(() => classifyBmi(bmi), [bmi]);
  const isValid = bmi != null;

  const handleAdd = () => {
    if (!isValid) return;
    addMeasurement({
      bmi,
      category,
      heightCm: state.heightCm,
      weightKg: state.weightKg,
      age: state.age,
      gender: state.gender || null,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const handleReset = () => {
    setState(INITIAL);
    setResetKey((k) => k + 1);
  };

  return (
    <Card
      title="BMI Calculator"
      icon={<Activity size={20} />}
      glow
      className="bmi-calculator"
      actions={<IconButton icon={<RotateCcw size={14} />} label="Reset" onClick={handleReset} />}
    >
      <div key={`inputs-${resetKey}`}>
        <HeightInput
          unit={state.heightUnit}
          onUnitChange={(heightUnit) => setState((s) => ({ ...s, heightUnit }))}
          heightCm={state.heightCm}
          onChange={(heightCm) => setState((s) => ({ ...s, heightCm }))}
        />
        <WeightInput
          unit={state.weightUnit}
          onUnitChange={(weightUnit) => setState((s) => ({ ...s, weightUnit }))}
          weightKg={state.weightKg}
          onChange={(weightKg) => setState((s) => ({ ...s, weightKg }))}
        />
        <AgeGenderInput
          age={state.age}
          onAgeChange={(age) => setState((s) => ({ ...s, age }))}
          gender={state.gender}
          onGenderChange={(gender) => setState((s) => ({ ...s, gender }))}
        />
      </div>

      <div className="calculator-divider" />

      <BmiResultCard bmi={bmi} category={category} />
      <BmiGauge bmi={bmi} category={category} />
      <InterpretationText bmi={bmi} category={category} />

      <button
        type="button"
        className="btn btn--primary btn--full"
        style={{ marginTop: 22 }}
        disabled={!isValid}
        onClick={handleAdd}
      >
        <Plus size={18} />
        {justAdded ? 'Added!' : 'Add Measurement'}
      </button>

      <div className="calculator-divider" />

      <h3 className="section-heading">
        <Flame size={16} /> Calorie Needs
      </h3>
      <div key={`activity-${resetKey}`}>
        <ActivityLevelSelect
          value={state.activityLevel}
          onChange={(activityLevel) => setState((s) => ({ ...s, activityLevel }))}
        />
      </div>
      <BmrTdeeCard
        weightKg={state.weightKg}
        heightCm={state.heightCm}
        age={state.age}
        gender={state.gender}
        activityLevel={state.activityLevel}
      />

      <div className="calculator-divider" />

      <h3 className="section-heading">
        <PieChart size={16} /> Body Composition
      </h3>
      <div key={`measurements-${resetKey}`}>
        <BodyMeasurementsInput
          neckCm={state.neckCm}
          onNeckChange={(neckCm) => setState((s) => ({ ...s, neckCm }))}
          waistCm={state.waistCm}
          onWaistChange={(waistCm) => setState((s) => ({ ...s, waistCm }))}
          hipCm={state.hipCm}
          onHipChange={(hipCm) => setState((s) => ({ ...s, hipCm }))}
        />
      </div>
      <BodyFatCard
        gender={state.gender}
        heightCm={state.heightCm}
        neckCm={state.neckCm}
        waistCm={state.waistCm}
        hipCm={state.hipCm}
      />

      <div className="calculator-divider" />

      <RatiosSection
        gender={state.gender}
        heightCm={state.heightCm}
        waistCm={state.waistCm}
        hipCm={state.hipCm}
      />
    </Card>
  );
}
