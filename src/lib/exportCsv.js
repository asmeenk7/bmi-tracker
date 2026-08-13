import { roundTo, categoryLabel } from './bmi.js';

const COLUMNS = ['Date', 'Height (cm)', 'Weight (kg)', 'BMI', 'Category', 'Age', 'Gender'];

function csvEscape(value) {
  const str = value == null ? '' : String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildCsv(history) {
  const rows = history.map((h) => [
    h.date,
    roundTo(h.heightCm, 1),
    roundTo(h.weightKg, 1),
    roundTo(h.bmi, 1),
    categoryLabel(h.category),
    h.age ?? '',
    h.gender ?? '',
  ]);
  return [COLUMNS, ...rows].map((row) => row.map(csvEscape).join(',')).join('\r\n');
}

export function downloadCsv(history, filename = 'bmi-history.csv') {
  const csv = buildCsv(history);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
