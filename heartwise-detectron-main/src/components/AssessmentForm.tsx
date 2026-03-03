
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

type FormData = {
  age: string;
  sex: string;
  cp: string;
  trestbps: string;
  chol: string;
  fbs: string;
  restecg: string;
  thalach: string;
  exang: string;
  oldpeak: string;
  slope: string;
  ca: string;
  thal: string;
};

export default function AssessmentForm() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    age: "",
    sex: "",
    cp: "",
    trestbps: "",
    chol: "",
    fbs: "",
    restecg: "",
    thalach: "",
    exang: "",
    oldpeak: "",
    slope: "",
    ca: "",
    thal: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // In a real application, this would be an API call to your backend
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const result = await response.json();
        // Here we'd store the result and navigate to results page
        // For now we'll simulate by navigating with mock data
        navigate("/results", { state: { 
          prediction: Math.random() > 0.5 ? 1 : 0,
          probability: Math.random() * 100, 
          formData 
        }});
      } else {
        throw new Error("Failed to process assessment");
      }
    } catch (error) {
      console.error("Assessment error:", error);
      
      // For demo purposes, navigate to results with mock data
      toast({
        title: "Assessment Submitted",
        description: "Navigating to your results page...",
      });
      
      setTimeout(() => {
        navigate("/results", { 
          state: { 
            prediction: Math.random() > 0.7 ? 1 : 0,
            probability: Math.random() * 100, 
            formData,
            importanceScores: {
              age: Math.random() * 0.2,
              sex: Math.random() * 0.15,
              cp: Math.random() * 0.25,
              trestbps: Math.random() * 0.08,
              chol: Math.random() * 0.12,
              fbs: Math.random() * 0.05,
              restecg: Math.random() * 0.03,
              thalach: Math.random() * 0.1,
              exang: Math.random() * 0.18,
              oldpeak: Math.random() * 0.14,
              slope: Math.random() * 0.07,
              ca: Math.random() * 0.22,
              thal: Math.random() * 0.2,
            }
          } 
        });
      }, 1500);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl text-medical-800">Heart Disease Risk Assessment</CardTitle>
        <CardDescription>
          Fill in your health information below for a comprehensive heart disease risk evaluation.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Age */}
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                name="age"
                type="number"
                placeholder="Enter your age"
                value={formData.age}
                onChange={handleChange}
                required
              />
            </div>

            {/* Sex */}
            <div className="space-y-2">
              <Label htmlFor="sex">Sex</Label>
              <Select onValueChange={(value) => handleSelectChange("sex", value)} required>
                <SelectTrigger id="sex">
                  <SelectValue placeholder="Select sex" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Male</SelectItem>
                  <SelectItem value="0">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Chest Pain Type */}
            <div className="space-y-2">
              <Label htmlFor="cp">Chest Pain Type</Label>
              <Select onValueChange={(value) => handleSelectChange("cp", value)} required>
                <SelectTrigger id="cp">
                  <SelectValue placeholder="Select chest pain type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Typical Angina</SelectItem>
                  <SelectItem value="1">Atypical Angina</SelectItem>
                  <SelectItem value="2">Non-anginal Pain</SelectItem>
                  <SelectItem value="3">Asymptomatic</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Resting Blood Pressure */}
            <div className="space-y-2">
              <Label htmlFor="trestbps">Resting Blood Pressure (mm Hg)</Label>
              <Input
                id="trestbps"
                name="trestbps"
                type="number"
                placeholder="Enter resting BP"
                value={formData.trestbps}
                onChange={handleChange}
                required
              />
            </div>

            {/* Serum Cholesterol */}
            <div className="space-y-2">
              <Label htmlFor="chol">Serum Cholesterol (mg/dl)</Label>
              <Input
                id="chol"
                name="chol"
                type="number"
                placeholder="Enter cholesterol level"
                value={formData.chol}
                onChange={handleChange}
                required
              />
            </div>

            {/* Fasting Blood Sugar */}
            <div className="space-y-2">
              <Label htmlFor="fbs">Fasting Blood Sugar {'>'}120 mg/dl</Label>
              <Select onValueChange={(value) => handleSelectChange("fbs", value)} required>
                <SelectTrigger id="fbs">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Yes</SelectItem>
                  <SelectItem value="0">No</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Resting ECG Results */}
            <div className="space-y-2">
              <Label htmlFor="restecg">Resting ECG Results</Label>
              <Select onValueChange={(value) => handleSelectChange("restecg", value)} required>
                <SelectTrigger id="restecg">
                  <SelectValue placeholder="Select ECG results" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Normal</SelectItem>
                  <SelectItem value="1">ST-T Wave Abnormality</SelectItem>
                  <SelectItem value="2">Left Ventricular Hypertrophy</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Maximum Heart Rate */}
            <div className="space-y-2">
              <Label htmlFor="thalach">Maximum Heart Rate</Label>
              <Input
                id="thalach"
                name="thalach"
                type="number"
                placeholder="Enter max heart rate"
                value={formData.thalach}
                onChange={handleChange}
                required
              />
            </div>

            {/* Exercise Induced Angina */}
            <div className="space-y-2">
              <Label htmlFor="exang">Exercise Induced Angina</Label>
              <Select onValueChange={(value) => handleSelectChange("exang", value)} required>
                <SelectTrigger id="exang">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Yes</SelectItem>
                  <SelectItem value="0">No</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* ST Depression */}
            <div className="space-y-2">
              <Label htmlFor="oldpeak">ST Depression Induced by Exercise</Label>
              <Input
                id="oldpeak"
                name="oldpeak"
                type="number"
                step="0.1"
                placeholder="Enter ST depression"
                value={formData.oldpeak}
                onChange={handleChange}
                required
              />
            </div>

            {/* Slope of Peak Exercise ST Segment */}
            <div className="space-y-2">
              <Label htmlFor="slope">Slope of Peak Exercise ST Segment</Label>
              <Select onValueChange={(value) => handleSelectChange("slope", value)} required>
                <SelectTrigger id="slope">
                  <SelectValue placeholder="Select slope" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Upsloping</SelectItem>
                  <SelectItem value="1">Flat</SelectItem>
                  <SelectItem value="2">Downsloping</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Number of Major Vessels */}
            <div className="space-y-2">
              <Label htmlFor="ca">Number of Major Vessels Colored by Fluoroscopy</Label>
              <Select onValueChange={(value) => handleSelectChange("ca", value)} required>
                <SelectTrigger id="ca">
                  <SelectValue placeholder="Select number" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">0</SelectItem>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Thalassemia */}
            <div className="space-y-2">
              <Label htmlFor="thal">Thalassemia</Label>
              <Select onValueChange={(value) => handleSelectChange("thal", value)} required>
                <SelectTrigger id="thal">
                  <SelectValue placeholder="Select thalassemia type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Normal</SelectItem>
                  <SelectItem value="2">Fixed Defect</SelectItem>
                  <SelectItem value="3">Reversible Defect</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={() => navigate("/")}>Cancel</Button>
          <Button 
            type="submit" 
            className="bg-medical-600 hover:bg-medical-700 text-white"
            disabled={isLoading}
          >
            {isLoading ? "Processing..." : "Submit Assessment"}
            {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
