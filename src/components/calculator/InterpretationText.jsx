import { interpretationText } from '../../lib/bmi.js';

export default function InterpretationText({ bmi, category }) {
  if (bmi == null || !category) return null;
  return <p className="interpretation">{interpretationText(bmi, category)}</p>;
}
