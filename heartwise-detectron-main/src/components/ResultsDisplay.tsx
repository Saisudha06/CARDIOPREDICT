
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Activity, ArrowLeft, Heart, Info } from "lucide-react";

export default function ResultsDisplay() {
  const location = useLocation();
  const navigate = useNavigate();
  const results = location.state || {
    prediction: 0,
    probability: 0,
    formData: {},
    importanceScores: {}
  };

  const { prediction, probability, formData, importanceScores } = results;

  const factors = [
    { id: 'age', name: 'Age', value: formData.age || "N/A", importance: importanceScores?.age || 0 },
    { id: 'sex', name: 'Sex', value: formData.sex === "1" ? "Male" : "Female", importance: importanceScores?.sex || 0 },
    { id: 'cp', name: 'Chest Pain Type', value: getCPLabel(formData.cp), importance: importanceScores?.cp || 0 },
    { id: 'trestbps', name: 'Resting BP', value: formData.trestbps + " mmHg" || "N/A", importance: importanceScores?.trestbps || 0 },
    { id: 'chol', name: 'Cholesterol', value: formData.chol + " mg/dl" || "N/A", importance: importanceScores?.chol || 0 },
    { id: 'thalach', name: 'Max Heart Rate', value: formData.thalach || "N/A", importance: importanceScores?.thalach || 0 },
    { id: 'exang', name: 'Exercise Angina', value: formData.exang === "1" ? "Yes" : "No", importance: importanceScores?.exang || 0 },
    { id: 'oldpeak', name: 'ST Depression', value: formData.oldpeak || "N/A", importance: importanceScores?.oldpeak || 0 },
    { id: 'ca', name: 'Major Vessels', value: formData.ca || "N/A", importance: importanceScores?.ca || 0 },
    { id: 'thal', name: 'Thalassemia', value: getThalLabel(formData.thal), importance: importanceScores?.thal || 0 },
  ];

  // Sort factors by importance for chart
  const chartData = [...factors].sort((a, b) => b.importance - a.importance).slice(0, 5);

  function getCPLabel(cp: string) {
    switch(cp) {
      case "0": return "Typical Angina";
      case "1": return "Atypical Angina";
      case "2": return "Non-anginal Pain";
      case "3": return "Asymptomatic";
      default: return "Unknown";
    }
  }

  function getThalLabel(thal: string) {
    switch(thal) {
      case "1": return "Normal";
      case "2": return "Fixed Defect";
      case "3": return "Reversible Defect";
      default: return "Unknown";
    }
  }

  const riskLevel = prediction === 1 
    ? "High Risk" 
    : probability > 30 
      ? "Moderate Risk" 
      : "Low Risk";
      
  const riskColor = prediction === 1 
    ? "risk-high" 
    : probability > 30 
      ? "risk-medium" 
      : "risk-low";

  const recommendations = [
    { 
      title: "Regular Check-ups",
      description: "Schedule regular visits with your healthcare provider to monitor your heart health.",
      icon: <Heart className="h-5 w-5" />
    },
    { 
      title: "Physical Activity",
      description: "Aim for at least 150 minutes of moderate-intensity exercise per week.",
      icon: <Activity className="h-5 w-5" />
    },
    { 
      title: "Learn Warning Signs",
      description: "Be aware of heart attack warning signs like chest pain, shortness of breath, and fatigue.",
      icon: <Info className="h-5 w-5" />
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      {/* Risk Assessment Card */}
      <Card className="border-t-8" style={{ borderTopColor: `var(--${riskColor})` }}>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            Assessment Results
            {prediction === 1 ? (
              <span className="text-risk-high">• High Risk</span>
            ) : probability > 30 ? (
              <span className="text-risk-medium">• Moderate Risk</span>
            ) : (
              <span className="text-risk-low">• Low Risk</span>
            )}
          </CardTitle>
          <CardDescription>
            Based on the information provided, here's your heart disease risk assessment.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center py-6">
            <div className="relative inline-flex">
              <div className={`flex items-center justify-center w-36 h-36 rounded-full border-8 ${prediction === 1 ? 'border-risk-high bg-risk-high/10' : probability > 30 ? 'border-risk-medium bg-risk-medium/10' : 'border-risk-low bg-risk-low/10'}`}>
                <div className="text-center">
                  <p className="text-4xl font-bold">{Math.round(probability)}%</p>
                  <p className="text-sm">{riskLevel}</p>
                </div>
              </div>
              <div className={`absolute -inset-1 rounded-full ${prediction === 1 ? 'bg-risk-high/30' : probability > 30 ? 'bg-risk-medium/30' : 'bg-risk-low/30'} animate-pulse-ring`}></div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-medium">Key Factors Analysis</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[0, Math.max(...chartData.map(d => d.importance)) * 1.2]} />
                  <YAxis dataKey="name" type="category" width={100} />
                  <Tooltip formatter={(value) => [`Importance: ${(Number(value) * 100).toFixed(1)}%`, 'Factor Weight']} />
                  <Bar 
                    dataKey="importance" 
                    fill={prediction === 1 ? "#ef4444" : probability > 30 ? "#f59e0b" : "#10b981"} 
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Recommendations Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Recommendations</CardTitle>
          <CardDescription>
            Based on your assessment, here are some recommendations to improve your heart health.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2 text-medical-600">
                  {rec.icon}
                  <h3 className="font-medium">{rec.title}</h3>
                </div>
                <p className="text-gray-600 text-sm">{rec.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => navigate("/assessment")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Take Assessment Again
          </Button>
        </CardFooter>
      </Card>

      {/* All Factors Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">All Health Factors</CardTitle>
          <CardDescription>
            Complete breakdown of all factors used in the assessment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {factors.map((factor) => (
              <div key={factor.id} className="p-4 border rounded-lg space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">{factor.name}</h4>
                  <span className="text-sm bg-medical-100 px-2 py-1 rounded">{factor.value}</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>Factor Weight</span>
                    <span>{(factor.importance * 100).toFixed(1)}%</span>
                  </div>
                  <Progress value={factor.importance * 100} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
