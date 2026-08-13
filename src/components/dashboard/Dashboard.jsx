import { LineChart as LineChartIcon } from 'lucide-react';
import Card from '../common/Card.jsx';
import TrendIndicator from './TrendIndicator.jsx';
import HistoryChart from './HistoryChart.jsx';
import HistoryTable from './HistoryTable.jsx';
import ClearDataButton from './ClearDataButton.jsx';
import ExportCsvButton from './ExportCsvButton.jsx';
import ExportPdfButton from './ExportPdfButton.jsx';
import InsightsList from './InsightsList.jsx';
import { useBmiHistoryContext } from '../../context/BmiHistoryContext.jsx';
import { useProfileContext } from '../../context/ProfileContext.jsx';
import { roundTo } from '../../lib/bmi.js';

const CHART_CAPTURE_ID = 'dashboard-chart-capture';

export default function Dashboard() {
  const { history, latest, previous, clearHistory } = useBmiHistoryContext();
  const { profiles, activeProfileId } = useProfileContext();
  const profileName = profiles.find((p) => p.id === activeProfileId)?.name ?? 'You';

  return (
    <Card
      title="Your Progress"
      icon={<LineChartIcon size={20} />}
      className="dashboard"
      actions={
        <div className="card-actions-group">
          <ExportCsvButton history={history} disabled={history.length === 0} />
          <ExportPdfButton
            profileName={profileName}
            latest={latest}
            history={history}
            chartElementId={CHART_CAPTURE_ID}
            disabled={history.length === 0}
          />
          <ClearDataButton onClear={clearHistory} disabled={history.length === 0} />
        </div>
      }
    >
      <div className="stat-row">
        <div className="stat-tile">
          <div className="stat-tile__label">Current BMI</div>
          <div className="stat-tile__value">
            {latest ? roundTo(latest.bmi, 1) : '—'}
            <TrendIndicator latest={latest} previous={previous} />
          </div>
        </div>
        <div className="stat-tile">
          <div className="stat-tile__label">Previous BMI</div>
          <div className="stat-tile__value">{previous ? roundTo(previous.bmi, 1) : '—'}</div>
        </div>
      </div>

      <InsightsList history={history} />

      <div id={CHART_CAPTURE_ID}>
        <HistoryChart history={history} />
      </div>
      <div className="calculator-divider" />
      <HistoryTable history={history} />
    </Card>
  );
}
