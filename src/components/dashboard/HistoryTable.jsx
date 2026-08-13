import { ClipboardList } from 'lucide-react';
import { roundTo } from '../../lib/bmi.js';
import { CATEGORY_META } from '../../lib/categoryMeta.jsx';
import { formatDate } from '../../utils/formatDate.js';

export default function HistoryTable({ history }) {
  if (history.length === 0) {
    return (
      <div className="empty-state">
        <ClipboardList size={28} />
        <p>No measurements yet. Add one from the calculator to start tracking.</p>
      </div>
    );
  }

  const reversed = [...history].reverse();

  return (
    <div className="history-table-wrap">
      <table className="history-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Weight</th>
            <th>BMI</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          {reversed.map((entry) => {
            const meta = CATEGORY_META[entry.category];
            const Icon = meta.icon;
            return (
              <tr key={entry.id}>
                <td>{formatDate(entry.date)}</td>
                <td>{roundTo(entry.weightKg, 1)} kg</td>
                <td>{roundTo(entry.bmi, 1)}</td>
                <td>
                  <span className={`history-table__category category-chip--${meta.modifier}`}>
                    <Icon size={13} />
                    {meta.label}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
