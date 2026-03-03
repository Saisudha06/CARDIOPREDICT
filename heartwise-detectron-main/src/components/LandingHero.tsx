
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingHero() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-medical-50 to-white">
      <div className="container px-4 mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2 space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-medical-900 leading-tight">
              Early Detection for <span className="text-medical-600">Heart Disease</span> Prevention
            </h1>
            <p className="text-lg text-gray-600 max-w-lg">
              Our advanced AI-powered platform uses machine learning to assess your heart health and identify potential risks before they become serious.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                className="bg-medical-600 hover:bg-medical-700 text-white"
                size="lg"
                onClick={() => window.location.href = "/assessment"}
              >
                Start Assessment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-medical-600 text-medical-600 hover:bg-medical-50"
                onClick={() => window.location.href = "/about"}
              >
                Learn More
              </Button>
            </div>
          </div>
          <div className="w-full lg:w-1/2 relative">
            <div className="relative z-10 bg-white p-6 rounded-2xl shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                alt="Doctor with patient" 
                className="w-full h-auto rounded-lg object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-48 h-48 bg-medical-100 rounded-full -z-10"></div>
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-medical-200 rounded-full -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
