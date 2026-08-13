import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { roundTo, categoryLabel } from './bmi.js';
import { formatDate } from '../utils/formatDate.js';

const RECENT_ENTRIES_LIMIT = 8;

// Builds a simple one-page PDF: latest stats, the trend chart (captured from
// the live DOM as an image), and a short table of recent entries.
export async function generatePdfReport({ profileName, latest, history, chartElementId }) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;
  let y = margin;

  doc.setFontSize(20);
  doc.text('BMI Pulse — Progress Report', margin, y);
  y += 20;
  doc.setFontSize(10);
  doc.setTextColor(120);
  doc.text(`${profileName} · Generated ${formatDate(new Date().toISOString())}`, margin, y);
  doc.setTextColor(0);
  y += 26;

  if (latest) {
    doc.setFontSize(13);
    doc.text('Latest stats', margin, y);
    y += 16;
    doc.setFontSize(11);
    doc.text(`BMI: ${roundTo(latest.bmi, 1)} kg/m² (${categoryLabel(latest.category)})`, margin, y);
    y += 14;
    doc.text(`Weight: ${roundTo(latest.weightKg, 1)} kg    Height: ${roundTo(latest.heightCm, 1)} cm`, margin, y);
    y += 14;
    doc.text(`Measured: ${formatDate(latest.date)}`, margin, y);
    y += 22;
  }

  const chartEl = chartElementId ? document.getElementById(chartElementId) : null;
  if (chartEl) {
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#0a0c12';
    const canvas = await html2canvas(chartEl, { backgroundColor: bg, scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const imgWidth = pageWidth - margin * 2;
    const imgHeight = (canvas.height / canvas.width) * imgWidth;
    doc.addImage(imgData, 'PNG', margin, y, imgWidth, imgHeight);
    y += imgHeight + 24;
  }

  const recent = [...history].slice(-RECENT_ENTRIES_LIMIT).reverse();
  if (recent.length > 0) {
    doc.setFontSize(13);
    doc.text('Recent entries', margin, y);
    y += 16;

    const columns = ['Date', 'Weight', 'BMI', 'Category'];
    const colX = [margin, margin + 130, margin + 220, margin + 290];
    doc.setFontSize(10);
    doc.setTextColor(120);
    columns.forEach((label, i) => doc.text(label, colX[i], y));
    doc.setTextColor(0);
    y += 6;
    doc.setDrawColor(200);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;

    for (const entry of recent) {
      if (y > pageHeight - margin) break; // keep the report to one page
      doc.text(formatDate(entry.date), colX[0], y);
      doc.text(`${roundTo(entry.weightKg, 1)} kg`, colX[1], y);
      doc.text(String(roundTo(entry.bmi, 1)), colX[2], y);
      doc.text(categoryLabel(entry.category), colX[3], y);
      y += 16;
    }
  }

  doc.save(`bmi-report-${new Date().toISOString().slice(0, 10)}.pdf`);
}
