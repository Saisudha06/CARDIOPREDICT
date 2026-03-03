
import Header from "@/components/Header";
import ResultsDisplay from "@/components/ResultsDisplay";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // If no state is present, redirect to assessment page
  useEffect(() => {
    if (!location.state) {
      navigate("/assessment");
    }
  }, [location.state, navigate]);

  if (!location.state) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow py-12 px-4 bg-medical-50">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold text-center text-medical-800 mb-8">Your Heart Health Results</h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Below is your personalized heart disease risk assessment based on the information you provided.
          </p>
          <ResultsDisplay />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Results;
