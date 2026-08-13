import { roundTo, categoryLabel } from './bmi.js';

const MS_PER_DAY = 1000 * 60 * 60 * 24;
const WEIGHT_WINDOW_DAYS = 28;
const CATEGORY_WINDOW_DAYS = 30;
const CONSISTENCY_WINDOW_DAYS = 30;
const MIN_SPAN_DAYS = 3; // matches the goal-projection floor — avoid noisy conclusions from close-together entries
const STEADY_KG_THRESHOLD = 0.3;

function phraseSpan(days) {
  if (days >= 10) {
    const weeks = Math.round(days / 7);
    return `${weeks} week${weeks === 1 ? '' : 's'}`;
  }
  return `${days} day${days === 1 ? '' : 's'}`;
}

function entriesWithinDays(history, days, now) {
  const cutoff = now - days * MS_PER_DAY;
  return history.filter((h) => new Date(h.date).getTime() >= cutoff);
}

// Simple rule-based observations from recent history — no AI, just comparing
// entries within fixed time windows. `now` is injectable for testing.
export function buildInsights(history, now = Date.now()) {
  const insights = [];
  if (!history || history.length < 2) return insights;

  const sorted = history;

  const weightWindow = entriesWithinDays(sorted, WEIGHT_WINDOW_DAYS, now);
  if (weightWindow.length >= 2) {
    const first = weightWindow[0];
    const last = weightWindow[weightWindow.length - 1];
    const spanDays = Math.round((new Date(last.date) - new Date(first.date)) / MS_PER_DAY);
    if (spanDays >= MIN_SPAN_DAYS) {
      const deltaKg = last.weightKg - first.weightKg;
      const spanText = phraseSpan(spanDays);
      if (Math.abs(deltaKg) < STEADY_KG_THRESHOLD) {
        insights.push(`Your weight has stayed steady over the last ${spanText}.`);
      } else {
        const verb = deltaKg < 0 ? 'lost' : 'gained';
        insights.push(`You've ${verb} ${roundTo(Math.abs(deltaKg), 1)}kg over the last ${spanText}.`);
      }
    }
  }

  const categoryWindow = entriesWithinDays(sorted, CATEGORY_WINDOW_DAYS, now);
  if (categoryWindow.length >= 2) {
    const first = categoryWindow[0];
    const last = categoryWindow[categoryWindow.length - 1];
    const spanDays = Math.round((new Date(last.date) - new Date(first.date)) / MS_PER_DAY);
    if (spanDays >= MIN_SPAN_DAYS && first.category && last.category) {
      if (first.category !== last.category) {
        insights.push(
          `You've moved from the ${categoryLabel(first.category)} range into ${categoryLabel(last.category)}.`
        );
      } else {
        insights.push(`Your BMI has stayed in the ${categoryLabel(last.category)} range this month.`);
      }
    }
  }

  const consistencyWindow = entriesWithinDays(sorted, CONSISTENCY_WINDOW_DAYS, now);
  if (consistencyWindow.length >= 3) {
    insights.push(`You've logged ${consistencyWindow.length} measurements in the last 30 days — nice consistency.`);
  }

  return insights;
}
