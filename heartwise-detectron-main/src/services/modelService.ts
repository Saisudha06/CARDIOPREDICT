
// This is a simplified implementation of a Random Forest model for educational purposes
// In a real application, this would be a backend API endpoint

// Define the interfaces for our data
export interface HealthData {
  age: number;
  sex: number; // 1 = male, 0 = female
  cp: number; // chest pain type (0-3)
  trestbps: number; // resting blood pressure
  chol: number; // serum cholesterol
  fbs: number; // fasting blood sugar > 120 mg/dl (1 = true, 0 = false)
  restecg: number; // resting electrocardiographic results (0-2)
  thalach: number; // maximum heart rate achieved
  exang: number; // exercise induced angina (1 = yes, 0 = no)
  oldpeak: number; // ST depression induced by exercise relative to rest
  slope: number; // slope of the peak exercise ST segment (0-2)
  ca: number; // number of major vessels colored by fluoroscopy (0-4)
  thal: number; // thalassemia (1 = normal, 2 = fixed defect, 3 = reversible defect)
}

export interface PredictionResult {
  prediction: number; // 0 = no heart disease, 1 = heart disease
  probability: number; // probability of heart disease (0-100)
  importanceScores: Record<keyof HealthData, number>; // feature importance
}

// Simulated Random Forest model prediction function
export async function predictHeartDisease(data: HealthData): Promise<PredictionResult> {
  // This is where we would call our actual model API
  // For demo purposes, we'll simulate predictions
  
  // Convert data to normalize some values for our simulation
  const normalizedData = {
    age: data.age / 100,
    sex: data.sex,
    cp: data.cp / 3,
    trestbps: (data.trestbps - 100) / 100,
    chol: (data.chol - 150) / 150,
    fbs: data.fbs,
    restecg: data.restecg / 2,
    thalach: (data.thalach - 100) / 100,
    exang: data.exang,
    oldpeak: data.oldpeak / 5,
    slope: data.slope / 2,
    ca: data.ca / 4,
    thal: (data.thal - 1) / 2
  };
  
  // Simple logistic function for probability
  let probability = 0;
  
  // These weights simulate feature importance in our "model"
  // In a real RF model, these would come from the trained model
  const weights = {
    age: 0.15,
    sex: 0.1,
    cp: 0.18,
    trestbps: 0.08,
    chol: 0.1,
    fbs: 0.05,
    restecg: 0.04,
    thalach: 0.12,
    exang: 0.15,
    oldpeak: 0.12,
    slope: 0.08,
    ca: 0.2,
    thal: 0.15
  };
  
  // Calculate probability based on weighted features
  for (const key of Object.keys(normalizedData) as Array<keyof typeof normalizedData>) {
    // We add some randomness to make it more realistic
    probability += normalizedData[key] * weights[key] * (0.8 + Math.random() * 0.4);
  }
  
  // Add risk factors based on clinical knowledge
  // High cholesterol increases risk
  if (data.chol > 240) probability += 0.1;
  
  // Chest pain type 3 (asymptomatic) is a strong indicator
  if (data.cp === 3) probability += 0.15;
  
  // Exercise-induced angina is a risk factor
  if (data.exang === 1) probability += 0.1;
  
  // Multiple vessels affected greatly increases risk
  if (data.ca >= 2) probability += 0.2;
  
  // Normalize probability to 0-100 range
  probability = Math.min(Math.max(probability * 50, 0), 100);
  
  // Determine binary prediction (0 or 1)
  const prediction = probability > 50 ? 1 : 0;
  
  // Simulate feature importance scores
  // In a real RF model, these would be calculated from the trained model
  const importanceScores: Record<keyof HealthData, number> = {
    age: weights.age * (0.9 + Math.random() * 0.2),
    sex: weights.sex * (0.9 + Math.random() * 0.2),
    cp: weights.cp * (0.9 + Math.random() * 0.2),
    trestbps: weights.trestbps * (0.9 + Math.random() * 0.2),
    chol: weights.chol * (0.9 + Math.random() * 0.2),
    fbs: weights.fbs * (0.9 + Math.random() * 0.2),
    restecg: weights.restecg * (0.9 + Math.random() * 0.2),
    thalach: weights.thalach * (0.9 + Math.random() * 0.2),
    exang: weights.exang * (0.9 + Math.random() * 0.2),
    oldpeak: weights.oldpeak * (0.9 + Math.random() * 0.2),
    slope: weights.slope * (0.9 + Math.random() * 0.2),
    ca: weights.ca * (0.9 + Math.random() * 0.2),
    thal: weights.thal * (0.9 + Math.random() * 0.2)
  };
  
  // Normalize importance scores to sum to 1
  const totalImportance = Object.values(importanceScores).reduce((sum, val) => sum + val, 0);
  for (const key in importanceScores) {
    importanceScores[key as keyof HealthData] /= totalImportance;
  }
  
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));
  
  return {
    prediction,
    probability,
    importanceScores
  };
}
