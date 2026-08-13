import BmiCalculator from '../components/calculator/BmiCalculator.jsx';
import Dashboard from '../components/dashboard/Dashboard.jsx';

export default function HomePage() {
  return (
    <div className="main-grid">
      <BmiCalculator />
      <Dashboard />
    </div>
  );
}
