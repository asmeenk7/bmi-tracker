import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import ConfirmDialog from '../common/ConfirmDialog.jsx';
import IconButton from '../common/IconButton.jsx';

export default function ClearDataButton({ onClear, disabled }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <IconButton
        icon={<Trash2 size={14} />}
        label="Clear Data"
        onClick={() => setOpen(true)}
        disabled={disabled}
      />
      <ConfirmDialog
        open={open}
        title="Clear all data?"
        body="Are you sure you want to clear all your data? This cannot be undone."
        confirmLabel="Confirm"
        cancelLabel="Cancel"
        onConfirm={() => {
          onClear();
          setOpen(false);
        }}
        onCancel={() => setOpen(false)}
      />
    </>
  );
}
