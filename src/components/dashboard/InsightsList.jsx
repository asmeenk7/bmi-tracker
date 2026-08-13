import { Lightbulb } from 'lucide-react';
import { buildInsights } from '../../lib/insights.js';

export default function InsightsList({ history }) {
  const insights = buildInsights(history);

  if (insights.length === 0) {
    return (
      <p className="metric-placeholder" style={{ marginBottom: 20 }}>
        Log a few more measurements over several days to unlock insights here.
      </p>
    );
  }

  return (
    <ul className="insights-list">
      {insights.map((text) => (
        <li key={text} className="insights-list__item">
          <Lightbulb size={15} />
          {text}
        </li>
      ))}
    </ul>
  );
}
