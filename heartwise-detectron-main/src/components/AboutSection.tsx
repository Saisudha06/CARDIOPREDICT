
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutSection() {
  return (
    <div className="container max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-medical-800 mb-4">About HeartWise Detectron</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Learn more about our mission, technology, and how we're helping people assess their heart health.
        </p>
      </div>

      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-medical-700">Our Mission</CardTitle>
            <CardDescription>Working toward better heart health for everyone</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              At HeartWise Detectron, our mission is to leverage advanced technology to make heart health assessments accessible to everyone. Heart disease remains one of the leading causes of death globally, but early detection can significantly improve outcomes. We believe that by combining medical expertise with cutting-edge machine learning, we can help individuals identify potential risks earlier and take proactive steps toward better heart health.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-medical-700">Our Technology</CardTitle>
            <CardDescription>Random Forest algorithm for accurate predictions</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              HeartWise Detectron uses the Random Forest algorithm, a powerful ensemble machine learning method that combines multiple decision trees to provide robust and accurate predictions. Our model has been trained on extensive, validated health datasets to identify patterns and correlations between various health parameters and heart disease risk.
            </p>
            <p className="text-gray-600">
              Key advantages of our Random Forest implementation include:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2 text-gray-600">
              <li>High accuracy in predicting heart disease risk</li>
              <li>Resistance to overfitting, ensuring reliable predictions</li>
              <li>Ability to handle both numerical and categorical health data</li>
              <li>Transparent feature importance, helping you understand which health factors contribute most to your risk assessment</li>
            </ul>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-medical-700">How It Works</CardTitle>
            <CardDescription>Simple process, powerful insights</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 border rounded-lg">
                <div className="bg-medical-100 w-12 h-12 rounded-full flex items-center justify-center text-medical-700 font-bold mx-auto mb-3">1</div>
                <h3 className="font-medium text-medical-800 mb-2">Enter Your Health Data</h3>
                <p className="text-sm text-gray-600">Complete our comprehensive assessment form with your health parameters.</p>
              </div>
              
              <div className="text-center p-4 border rounded-lg">
                <div className="bg-medical-100 w-12 h-12 rounded-full flex items-center justify-center text-medical-700 font-bold mx-auto mb-3">2</div>
                <h3 className="font-medium text-medical-800 mb-2">AI Analysis</h3>
                <p className="text-sm text-gray-600">Our Random Forest algorithm processes your data to generate a personalized risk assessment.</p>
              </div>
              
              <div className="text-center p-4 border rounded-lg">
                <div className="bg-medical-100 w-12 h-12 rounded-full flex items-center justify-center text-medical-700 font-bold mx-auto mb-3">3</div>
                <h3 className="font-medium text-medical-800 mb-2">Get Your Results</h3>
                <p className="text-sm text-gray-600">Receive a detailed analysis with risk factors and personalized recommendations.</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-medical-700">Important Disclaimer</CardTitle>
            <CardDescription>Not a substitute for professional medical advice</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              HeartWise Detectron is designed to be an educational tool to help you understand potential heart disease risks based on general health parameters. It is not a diagnostic tool and should not replace professional medical advice, diagnosis, or treatment. Always consult with a qualified healthcare provider regarding any medical conditions or concerns.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
