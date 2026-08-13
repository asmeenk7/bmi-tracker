export default function Footer() {
  return (
    <footer className="site-footer">
      <p>Your data stays on this device — measurements are stored locally in your browser.</p>
      <nav className="site-footer__links" aria-label="Learn more">
        <a href="/articles/what-is-bmi.html">What is BMI?</a>
        <a href="/articles/bmi-athletes.html">BMI for athletes</a>
        <a href="/articles/bmi-vs-body-fat.html">BMI vs body fat %</a>
      </nav>
    </footer>
  );
}
