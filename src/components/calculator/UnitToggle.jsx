import SegmentedControl from '../common/SegmentedControl.jsx';

export default function UnitToggle({ label, options, value, onChange }) {
  return (
    <div className="field__row">
      <span className="field__label">{label}</span>
      <SegmentedControl options={options} value={value} onChange={onChange} ariaLabel={label} />
    </div>
  );
}
