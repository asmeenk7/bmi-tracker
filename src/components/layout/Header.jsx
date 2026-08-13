import { Activity, Sparkles } from 'lucide-react';
import ProfileSwitcher from '../profile/ProfileSwitcher.jsx';

const NAV_ITEMS = [
  { key: 'home', label: 'Home' },
  { key: 'goals', label: 'Goals' },
];

export default function Header({ page, onPageChange }) {
  return (
    <>
      <header className="site-header">
        <div className="site-header__bar">
          <div className="brand">
            <Activity className="brand__icon" size={24} />
            BMI Pulse
          </div>
          <nav className="site-nav" aria-label="Main">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`site-nav__link${page === item.key ? ' site-nav__link--active' : ''}`}
                onClick={() => onPageChange(item.key)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <ProfileSwitcher />
        </div>
      </header>

      <div className="hero">
        <span className="hero__eyebrow">
          <Sparkles size={13} />
          Metric &amp; imperial supported
        </span>
        <h1 className="hero__title">{page === 'goals' ? 'Your Goal' : 'Track Your BMI'}</h1>
        <p className="hero__subtitle">
          {page === 'goals'
            ? 'Set a target weight and see your projected timeline based on your history.'
            : "Your data never leaves this device. Every measurement is stored locally in your browser — nothing is ever uploaded or sent to a server. Calculate your BMI instantly and track your progress, completely privately."}
        </p>
        {page !== 'goals' && (
          <p className="hero__disclaimer">
            BMI is a general screening tool, not a medical diagnosis — it doesn't account for
            muscle mass or body composition.
          </p>
        )}
      </div>
    </>
  );
}
