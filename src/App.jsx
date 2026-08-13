import { useState } from 'react';
import { ProfileProvider, useProfileContext } from './context/ProfileContext.jsx';
import { BmiHistoryProvider } from './context/BmiHistoryContext.jsx';
import { GoalProvider } from './context/GoalContext.jsx';
import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import GoalsPage from './pages/GoalsPage.jsx';

function AppShell() {
  const [page, setPage] = useState('home');
  const { activeProfileId } = useProfileContext();

  return (
    <BmiHistoryProvider key={`history-${activeProfileId}`} profileId={activeProfileId}>
      <GoalProvider key={`goal-${activeProfileId}`} profileId={activeProfileId}>
        <Header page={page} onPageChange={setPage} />
        <div className="page">{page === 'goals' ? <GoalsPage /> : <HomePage />}</div>
        <Footer />
      </GoalProvider>
    </BmiHistoryProvider>
  );
}

export default function App() {
  return (
    <ProfileProvider>
      <AppShell />
    </ProfileProvider>
  );
}
