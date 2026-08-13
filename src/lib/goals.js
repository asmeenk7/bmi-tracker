const MS_PER_DAY = 1000 * 60 * 60 * 24;
const MS_PER_WEEK = MS_PER_DAY * 7;
const NEGLIGIBLE_KG = 0.05;

// A rate is a slope extrapolated out to "per week" — entries logged only
// minutes or hours apart can produce a wildly unrealistic number once scaled
// up (e.g. 0.2kg apart in 5 minutes extrapolates to ~400kg/week). Require the
// entries to span at least this many days before trusting the slope.
const MIN_SPAN_DAYS = 3;
const MIN_SPAN_MS = MS_PER_DAY * MIN_SPAN_DAYS;

// Least-squares linear regression of weight over time, using the whole
// history (more robust to noisy single measurements than first-vs-last).
// Returns null if the entries don't span enough real time for a weekly rate
// to be meaningful (see MIN_SPAN_DAYS above).
export function calculateWeightRatePerWeek(history) {
  if (!history || history.length < 2) return null;
  const points = history.map((h) => ({ t: new Date(h.date).getTime(), w: h.weightKg }));

  const timestamps = points.map((p) => p.t);
  const spanMs = Math.max(...timestamps) - Math.min(...timestamps);
  if (spanMs < MIN_SPAN_MS) return null;

  const n = points.length;
  const meanT = points.reduce((sum, p) => sum + p.t, 0) / n;
  const meanW = points.reduce((sum, p) => sum + p.w, 0) / n;

  let numerator = 0;
  let denominator = 0;
  for (const p of points) {
    numerator += (p.t - meanT) * (p.w - meanW);
    denominator += (p.t - meanT) ** 2;
  }
  if (denominator === 0) return 0;

  const slopePerMs = numerator / denominator;
  return slopePerMs * MS_PER_WEEK;
}

// Projects a goal date from the average weekly rate of change. Returns:
// - null                             : not enough history to compute anything
// - { status: 'reached', ... }       : already at (or within rounding of) the goal
// - { status: 'insufficient-data' }  : entries don't span enough time for a reliable rate
// - { status: 'stalled', ... }       : trend isn't moving toward the goal
// - { status: 'projecting', ... }    : projectedDate is a real estimate
export function projectGoalDate(history, targetWeightKg) {
  if (!history || history.length < 2 || !(targetWeightKg > 0)) return null;

  const latest = history[history.length - 1];
  const remaining = targetWeightKg - latest.weightKg;

  if (Math.abs(remaining) < NEGLIGIBLE_KG) {
    return { status: 'reached', ratePerWeek: null, weeksRemaining: 0, projectedDate: new Date(latest.date) };
  }

  const ratePerWeek = calculateWeightRatePerWeek(history);
  if (ratePerWeek == null) {
    return { status: 'insufficient-data', ratePerWeek: null, weeksRemaining: null, projectedDate: null };
  }

  if (ratePerWeek === 0 || Math.sign(remaining) !== Math.sign(ratePerWeek)) {
    return { status: 'stalled', ratePerWeek, weeksRemaining: null, projectedDate: null };
  }

  const weeksRemaining = remaining / ratePerWeek;
  const projectedDate = new Date(new Date(latest.date).getTime() + weeksRemaining * MS_PER_WEEK);
  return { status: 'projecting', ratePerWeek, weeksRemaining, projectedDate };
}
