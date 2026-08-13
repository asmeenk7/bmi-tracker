import { useState } from 'react';
import { FileDown } from 'lucide-react';
import IconButton from '../common/IconButton.jsx';

export default function ExportPdfButton({ profileName, latest, history, chartElementId, disabled }) {
  const [busy, setBusy] = useState(false);

  const handleClick = async () => {
    setBusy(true);
    try {
      const { generatePdfReport } = await import('../../lib/exportPdf.js');
      await generatePdfReport({ profileName, latest, history, chartElementId });
    } catch (err) {
      console.error('Failed to generate PDF report:', err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <IconButton
      icon={<FileDown size={14} />}
      label={busy ? 'Generating…' : 'PDF Report'}
      onClick={handleClick}
      disabled={disabled || busy}
    />
  );
}
