import { TrendingDown, CircleCheck, TrendingUp, AlertTriangle } from 'lucide-react';
import { BMI_CATEGORIES, categoryLabel } from './bmi.js';

export const CATEGORY_META = {
  [BMI_CATEGORIES.UNDERWEIGHT]: {
    label: categoryLabel(BMI_CATEGORIES.UNDERWEIGHT),
    icon: TrendingDown,
    modifier: 'underweight',
  },
  [BMI_CATEGORIES.NORMAL]: {
    label: categoryLabel(BMI_CATEGORIES.NORMAL),
    icon: CircleCheck,
    modifier: 'normal',
  },
  [BMI_CATEGORIES.OVERWEIGHT]: {
    label: categoryLabel(BMI_CATEGORIES.OVERWEIGHT),
    icon: TrendingUp,
    modifier: 'overweight',
  },
  [BMI_CATEGORIES.OBESE]: {
    label: categoryLabel(BMI_CATEGORIES.OBESE),
    icon: AlertTriangle,
    modifier: 'obese',
  },
};
