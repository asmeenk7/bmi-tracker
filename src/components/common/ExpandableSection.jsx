import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function ExpandableSection({ title, icon, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="expandable">
      <button
        type="button"
        className="expandable__trigger"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="expandable__trigger-label">
          {icon}
          {title}
        </span>
        <ChevronDown
          size={16}
          className={`expandable__chevron${open ? ' expandable__chevron--open' : ''}`}
        />
      </button>
      {open && <div className="expandable__panel">{children}</div>}
    </div>
  );
}
