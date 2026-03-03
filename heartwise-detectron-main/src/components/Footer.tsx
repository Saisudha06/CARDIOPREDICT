
import { Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-medical-50 border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 lg:mb-0">
            <Heart className="h-5 w-5 text-medical-600" />
            <h3 className="text-lg font-semibold text-medical-800">HeartWise Detectron</h3>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 mb-4 lg:mb-0">
            <a href="/" className="text-sm text-medical-700 hover:text-medical-500 transition-colors">
              Home
            </a>
            <a href="/assessment" className="text-sm text-medical-700 hover:text-medical-500 transition-colors">
              Assessment
            </a>
            <a href="/about" className="text-sm text-medical-700 hover:text-medical-500 transition-colors">
              About
            </a>
            <a href="/contact" className="text-sm text-medical-700 hover:text-medical-500 transition-colors">
              Contact
            </a>
          </div>
          
          <div className="text-sm text-medical-600">
            &copy; {currentYear} HeartWise Detectron. All rights reserved.
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-medical-200 text-center text-xs text-medical-500">
          <p>Disclaimer: HeartWise Detectron is an educational tool and not a substitute for professional medical advice.</p>
        </div>
      </div>
    </footer>
  );
}
