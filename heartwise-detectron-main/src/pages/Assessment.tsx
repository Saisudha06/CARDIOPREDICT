
import Header from "@/components/Header";
import AssessmentForm from "@/components/AssessmentForm";
import Footer from "@/components/Footer";

const Assessment = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow py-12 px-4 bg-medical-50">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold text-center text-medical-800 mb-8">Heart Disease Risk Assessment</h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Fill out the form below with your health information to receive a personalized heart disease risk assessment.
          </p>
          <AssessmentForm />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Assessment;
