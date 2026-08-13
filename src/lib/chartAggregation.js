export const GRANULARITIES = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
];

function pad2(n) {
  return String(n).padStart(2, '0');
}

// Buckets by the viewer's local calendar day/week/month/year (matching how
// the rest of the app displays dates), not UTC — otherwise entries logged
// near midnight can land in the "wrong" bucket depending on the timezone.
function bucketKey(isoDate, granularity) {
  const d = new Date(isoDate);
  if (granularity === 'week') {
    const dayIndex = (d.getDay() + 6) % 7; // 0 = Monday
    const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - dayIndex);
    return `${monday.getFullYear()}-${pad2(monday.getMonth() + 1)}-${pad2(monday.getDate())}`;
  }
  if (granularity === 'month') return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`;
  if (granularity === 'year') return `${d.getFullYear()}`;
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

// Buckets history into day/week/month/year points, averaging BMI within
// each bucket. 'day' just passes raw entries through as {t, bmi} pairs.
export function aggregateHistory(history, granularity) {
  if (!history || history.length === 0) return [];
  if (granularity === 'day') {
    return history.map((h) => ({ t: new Date(h.date).getTime(), bmi: h.bmi }));
  }

  const buckets = new Map();
  for (const h of history) {
    const key = bucketKey(h.date, granularity);
    const t = new Date(h.date).getTime();
    if (!buckets.has(key)) {
      buckets.set(key, { sum: 0, count: 0, minT: t });
    }
    const bucket = buckets.get(key);
    bucket.sum += h.bmi;
    bucket.count += 1;
    bucket.minT = Math.min(bucket.minT, t);
  }

  return [...buckets.values()]
    .sort((a, b) => a.minT - b.minT)
    .map((bucket) => ({ t: bucket.minT, bmi: bucket.sum / bucket.count }));
}

// Trailing N-day moving average over raw (daily) history, to smooth noise
// without hiding the underlying data points.
export function movingAverage(history, windowDays = 7) {
  if (!history || history.length === 0) return [];
  const points = history.map((h) => ({ t: new Date(h.date).getTime(), bmi: h.bmi }));
  const windowMs = windowDays * 24 * 60 * 60 * 1000;

  return points.map((point) => {
    const windowPoints = points.filter((p) => p.t <= point.t && p.t > point.t - windowMs);
    const avg = windowPoints.reduce((sum, p) => sum + p.bmi, 0) / windowPoints.length;
    return { t: point.t, bmi: avg };
  });
}
