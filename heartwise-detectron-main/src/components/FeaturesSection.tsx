
import { Heart, Activity, BarChart, Info } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: <Heart className="h-10 w-10 text-medical-500" />,
      title: "Early Detection",
      description: "Identify potential heart disease risks earlier when interventions can be most effective."
    },
    {
      icon: <Activity className="h-10 w-10 text-medical-500" />,
      title: "Random Forest Algorithm",
      description: "Leveraging advanced machine learning for more accurate risk assessment."
    },
    {
      icon: <BarChart className="h-10 w-10 text-medical-500" />,
      title: "Personalized Analysis",
      description: "Get personalized risk factors based on your specific health parameters."
    },
    {
      icon: <Info className="h-10 w-10 text-medical-500" />,
      title: "Actionable Insights",
      description: "Receive clear recommendations to improve your heart health and reduce risks."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold text-medical-900 mb-4">Advanced Heart Health Analysis</h2>
          <p className="text-lg text-gray-600">Our AI-powered system uses sophisticated algorithms to provide accurate and personalized heart disease risk assessment.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 border border-gray-100 rounded-xl hover:shadow-md transition-all duration-300 bg-white">
              <div className="mb-4 inline-block p-3 bg-medical-50 rounded-xl">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-medical-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
