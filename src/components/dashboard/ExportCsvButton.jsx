import { Download } from 'lucide-react';
import IconButton from '../common/IconButton.jsx';
import { downloadCsv } from '../../lib/exportCsv.js';

export default function ExportCsvButton({ history, disabled }) {
  const handleClick = () => {
    downloadCsv(history, `bmi-history-${new Date().toISOString().slice(0, 10)}.csv`);
  };

  return (
    <IconButton icon={<Download size={14} />} label="Export CSV" onClick={handleClick} disabled={disabled} />
  );
}
