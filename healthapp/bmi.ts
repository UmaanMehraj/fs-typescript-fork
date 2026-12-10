const calculateBmi = (height: number, weight: number): string => {
  const bmi = (10000 * weight) / Math.pow(height, 2)
  if (bmi <= 18.5) return `Underweight`
  else if (bmi > 18.5 && bmi <= 24.9) return `Normal weight`
  else if (bmi > 24.9 && bmi <= 29.9) return `overweight`
  else if (bmi > 29.9) return `obese`
}

console.log(calculateBmi(180, 74))
