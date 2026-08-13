import { LineChart as LineChartIcon } from 'lucide-react';
import Card from '../common/Card.jsx';
import HistoryChart from '../dashboard/HistoryChart.jsx';
import { useBmiHistoryContext } from '../../context/BmiHistoryContext.jsx';
import { useGoalContext } from '../../context/GoalContext.jsx';
import { projectGoalDate } from '../../lib/goals.js';
import { calculateBmi } from '../../lib/bmi.js';

export default function GoalsChartCard() {
  const { history, latest } = useBmiHistoryContext();
  const { goal } = useGoalContext();

  let goalProjection = null;
  if (goal && latest && history.length >= 2) {
    const projection = projectGoalDate(history, goal.targetWeightKg);
    if (projection?.status === 'projecting') {
      const targetBmi = calculateBmi(goal.targetWeightKg, latest.heightCm);
      if (targetBmi != null) {
        goalProjection = {
          latest: { t: new Date(latest.date).getTime(), bmi: latest.bmi },
          projected: { t: projection.projectedDate.getTime(), bmi: targetBmi },
        };
      }
    }
  }

  return (
    <Card title="Projected Progress" icon={<LineChartIcon size={20} />} glow>
      <HistoryChart history={history} goalProjection={goalProjection} />
    </Card>
  );
}
