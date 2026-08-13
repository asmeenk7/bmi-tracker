import GoalSettingCard from '../components/goals/GoalSettingCard.jsx';
import GoalsChartCard from '../components/goals/GoalsChartCard.jsx';

export default function GoalsPage() {
  return (
    <div className="main-grid">
      <GoalSettingCard />
      <GoalsChartCard />
    </div>
  );
}
