export const ACTIVITY_LEVELS = [
  { value: 'sedentary', label: 'Sedentary', multiplier: 1.2, description: 'Little or no exercise' },
  { value: 'light', label: 'Lightly active', multiplier: 1.375, description: 'Light exercise 1–3 days/week' },
  { value: 'moderate', label: 'Moderately active', multiplier: 1.55, description: 'Moderate exercise 3–5 days/week' },
  { value: 'active', label: 'Active', multiplier: 1.725, description: 'Hard exercise 6–7 days/week' },
  { value: 'veryActive', label: 'Very active', multiplier: 1.9, description: 'Hard daily exercise & physical job' },
];

// Mifflin-St Jeor. When sex isn't male/female, use the midpoint of the two
// sex-specific offsets (+5 for men, -161 for women) as a neutral estimate.
export function calculateBmr(weightKg, heightCm, age, gender) {
  if (!(weightKg > 0) || !(heightCm > 0) || !(age > 0)) return null;
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  if (gender === 'male') return base + 5;
  if (gender === 'female') return base - 161;
  return base - 78;
}

export function calculateTdee(bmr, activityLevel) {
  if (!(bmr > 0)) return null;
  const level = ACTIVITY_LEVELS.find((l) => l.value === activityLevel);
  if (!level) return null;
  return bmr * level.multiplier;
}

// U.S. Navy body-fat method, metric (cm) form. Men need neck+waist; women
// additionally need hip, since the formulas differ by sex.
export function calculateBodyFatNavy({ gender, heightCm, neckCm, waistCm, hipCm }) {
  if (!(heightCm > 0) || !(neckCm > 0) || !(waistCm > 0)) return null;
  if (gender === 'male') {
    if (!(waistCm - neckCm > 0)) return null;
    return (
      495 /
        (1.0324 - 0.19077 * Math.log10(waistCm - neckCm) + 0.15456 * Math.log10(heightCm)) -
      450
    );
  }
  if (gender === 'female') {
    if (!(hipCm > 0) || !(waistCm + hipCm - neckCm > 0)) return null;
    return (
      495 /
        (1.29579 -
          0.35004 * Math.log10(waistCm + hipCm - neckCm) +
          0.221 * Math.log10(heightCm)) -
      450
    );
  }
  return null;
}

export function calculateWhr(waistCm, hipCm) {
  if (!(waistCm > 0) || !(hipCm > 0)) return null;
  return waistCm / hipCm;
}

// WHO-published waist-to-hip risk cutoffs (sex-specific).
export function classifyWhr(whr, gender) {
  if (whr == null) return null;
  if (gender === 'male') {
    if (whr < 0.9) return 'low';
    if (whr < 1.0) return 'moderate';
    return 'high';
  }
  if (gender === 'female') {
    if (whr < 0.8) return 'low';
    if (whr < 0.85) return 'moderate';
    return 'high';
  }
  return null;
}

export function calculateWhtr(waistCm, heightCm) {
  if (!(waistCm > 0) || !(heightCm > 0)) return null;
  return waistCm / heightCm;
}

// Widely-used "keep waist under half your height" guideline (sex-independent).
export function classifyWhtr(whtr) {
  if (whtr == null) return null;
  if (whtr < 0.5) return 'low';
  if (whtr <= 0.6) return 'moderate';
  return 'high';
}

export function riskLabel(risk) {
  switch (risk) {
    case 'low':
      return 'Low risk';
    case 'moderate':
      return 'Moderate risk';
    case 'high':
      return 'High risk';
    default:
      return '—';
  }
}

// low/moderate/high map onto the app's existing green/orange/red category tokens.
export function riskModifier(risk) {
  switch (risk) {
    case 'low':
      return 'normal';
    case 'moderate':
      return 'overweight';
    case 'high':
      return 'obese';
    default:
      return null;
  }
}
