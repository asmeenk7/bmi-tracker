export const CM_PER_INCH = 2.54;
export const KG_PER_LB = 0.45359237;

export const GAUGE_MIN_BMI = 15;
export const GAUGE_MAX_BMI = 40;

export const BMI_CATEGORIES = {
  UNDERWEIGHT: 'underweight',
  NORMAL: 'normal',
  OVERWEIGHT: 'overweight',
  OBESE: 'obese',
};

export function toMeters(cm) {
  return cm / 100;
}

export function cmFromFeetInches(feet, inches) {
  return (feet * 12 + inches) * CM_PER_INCH;
}

export function feetInchesFromCm(cm) {
  const totalInches = cm / CM_PER_INCH;
  let feet = Math.floor(totalInches / 12);
  let inches = Math.round((totalInches - feet * 12) * 10) / 10;
  if (inches >= 12) {
    feet += 1;
    inches = 0;
  }
  return { feet, inches };
}

export function kgFromLb(lb) {
  return lb * KG_PER_LB;
}

export function lbFromKg(kg) {
  return kg / KG_PER_LB;
}

export function calculateBmi(weightKg, heightCm) {
  if (!(weightKg > 0) || !(heightCm > 0)) return null;
  const meters = toMeters(heightCm);
  return weightKg / (meters * meters);
}

export function classifyBmi(bmi) {
  if (bmi == null || Number.isNaN(bmi)) return null;
  if (bmi < 18.5) return BMI_CATEGORIES.UNDERWEIGHT;
  if (bmi < 25) return BMI_CATEGORIES.NORMAL;
  if (bmi < 30) return BMI_CATEGORIES.OVERWEIGHT;
  return BMI_CATEGORIES.OBESE;
}

export function categoryLabel(category) {
  switch (category) {
    case BMI_CATEGORIES.UNDERWEIGHT:
      return 'Underweight';
    case BMI_CATEGORIES.NORMAL:
      return 'Normal weight';
    case BMI_CATEGORIES.OVERWEIGHT:
      return 'Overweight';
    case BMI_CATEGORIES.OBESE:
      return 'Obese';
    default:
      return '—';
  }
}

export function interpretationText(bmi, category) {
  if (bmi == null || !category) return '';
  const rounded = Math.round(bmi * 10) / 10;
  switch (category) {
    case BMI_CATEGORIES.UNDERWEIGHT:
      return `A BMI of ${rounded} falls in the Underweight range. Consider speaking with a healthcare provider about healthy ways to reach a higher weight.`;
    case BMI_CATEGORIES.NORMAL:
      return `A BMI of ${rounded} falls in the Normal weight range, associated with the lowest average health risk for most adults.`;
    case BMI_CATEGORIES.OVERWEIGHT:
      return `A BMI of ${rounded} falls in the Overweight range. Small, sustainable changes to diet and activity can help move toward the Normal range.`;
    case BMI_CATEGORIES.OBESE:
      return `A BMI of ${rounded} falls in the Obese range. Consider consulting a healthcare provider for personalized guidance.`;
    default:
      return '';
  }
}

export function bmiToGaugePercent(bmi, min = GAUGE_MIN_BMI, max = GAUGE_MAX_BMI) {
  if (bmi == null || Number.isNaN(bmi)) return 0;
  const clamped = Math.min(Math.max(bmi, min), max);
  return ((clamped - min) / (max - min)) * 100;
}

export function roundTo(value, decimals = 1) {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}
