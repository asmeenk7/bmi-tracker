import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import { roundTo } from '../../lib/bmi.js';

export default function TrendIndicator({ latest, previous }) {
  if (!latest || !previous) return null;

  const delta = roundTo(latest.bmi - previous.bmi, 1);

  if (delta === 0) {
    return (
      <span className="trend trend--flat">
        <Minus size={14} />
        No change
      </span>
    );
  }

  const isUp = delta > 0;
  return (
    <span className={`trend ${isUp ? 'trend--up' : 'trend--down'}`}>
      {isUp ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
      {isUp ? '+' : ''}
      {delta}
    </span>
  );
}
