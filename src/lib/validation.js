import { cmFromFeetInches } from './bmi.js';

const HEIGHT_CM_RANGE = [50, 250];
const WEIGHT_KG_RANGE = [20, 300];
const WEIGHT_LB_RANGE = [44, 660];
const AGE_RANGE = [1, 120];
const NECK_CM_RANGE = [20, 60];
const WAIST_CM_RANGE = [40, 200];
const HIP_CM_RANGE = [40, 200];

function isNumeric(value) {
  return value !== '' && value !== null && value !== undefined && !Number.isNaN(Number(value));
}

export function validateHeightCm(value) {
  if (value === '' || value === null || value === undefined) {
    return { valid: false, error: 'Height is required.' };
  }
  if (!isNumeric(value)) {
    return { valid: false, error: 'Please enter a valid number.' };
  }
  const num = Number(value);
  if (num <= 0) {
    return { valid: false, error: 'Height must be greater than zero.' };
  }
  const [min, max] = HEIGHT_CM_RANGE;
  if (num < min || num > max) {
    return { valid: false, error: `Height should be between ${min}–${max} cm.` };
  }
  return { valid: true, error: null };
}

export function validateHeightFeetInches(feet, inches) {
  if (feet === '' || feet === null || feet === undefined) {
    return { valid: false, error: 'Height is required.' };
  }
  if (!isNumeric(feet) || (inches !== '' && inches != null && !isNumeric(inches))) {
    return { valid: false, error: 'Please enter a valid number.' };
  }
  const feetNum = Number(feet);
  const inchesNum = inches === '' || inches == null ? 0 : Number(inches);
  if (feetNum < 0 || inchesNum < 0) {
    return { valid: false, error: 'Height must be greater than zero.' };
  }
  if (inchesNum >= 12) {
    return { valid: false, error: 'Inches should be between 0–11.9.' };
  }
  // Convert to cm and check against the same real-world range as validateHeightCm,
  // so a height isn't accepted in one unit mode and rejected in the other.
  const cm = cmFromFeetInches(feetNum, inchesNum);
  if (cm <= 0) {
    return { valid: false, error: 'Height must be greater than zero.' };
  }
  const [min, max] = HEIGHT_CM_RANGE;
  if (cm < min || cm > max) {
    return { valid: false, error: 'Please enter a realistic height.' };
  }
  return { valid: true, error: null };
}

export function validateWeightKg(value) {
  if (value === '' || value === null || value === undefined) {
    return { valid: false, error: 'Weight is required.' };
  }
  if (!isNumeric(value)) {
    return { valid: false, error: 'Please enter a valid number.' };
  }
  const num = Number(value);
  if (num <= 0) {
    return { valid: false, error: 'Weight must be greater than zero.' };
  }
  const [min, max] = WEIGHT_KG_RANGE;
  if (num < min || num > max) {
    return { valid: false, error: `Weight should be between ${min}–${max} kg.` };
  }
  return { valid: true, error: null };
}

export function validateWeightLb(value) {
  if (value === '' || value === null || value === undefined) {
    return { valid: false, error: 'Weight is required.' };
  }
  if (!isNumeric(value)) {
    return { valid: false, error: 'Please enter a valid number.' };
  }
  const num = Number(value);
  if (num <= 0) {
    return { valid: false, error: 'Weight must be greater than zero.' };
  }
  const [min, max] = WEIGHT_LB_RANGE;
  if (num < min || num > max) {
    return { valid: false, error: `Weight should be between ${min}–${max} lb.` };
  }
  return { valid: true, error: null };
}

export function validateAge(value) {
  if (value === '' || value === null || value === undefined) {
    return { valid: true, error: null };
  }
  if (!isNumeric(value) || !Number.isInteger(Number(value))) {
    return { valid: false, error: 'Please enter a whole number.' };
  }
  const num = Number(value);
  const [min, max] = AGE_RANGE;
  if (num < min || num > max) {
    return { valid: false, error: `Age should be between ${min}–${max}.` };
  }
  return { valid: true, error: null };
}

function validateOptionalCircumference(value, [min, max]) {
  if (value === '' || value === null || value === undefined) {
    return { valid: true, error: null };
  }
  if (!isNumeric(value)) {
    return { valid: false, error: 'Please enter a valid number.' };
  }
  const num = Number(value);
  if (num <= 0) {
    return { valid: false, error: 'Must be greater than zero.' };
  }
  if (num < min || num > max) {
    return { valid: false, error: `Should be between ${min}–${max} cm.` };
  }
  return { valid: true, error: null };
}

export function validateNeckCm(value) {
  return validateOptionalCircumference(value, NECK_CM_RANGE);
}

export function validateWaistCm(value) {
  return validateOptionalCircumference(value, WAIST_CM_RANGE);
}

export function validateHipCm(value) {
  return validateOptionalCircumference(value, HIP_CM_RANGE);
}
