
import { Heart } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Heart className="h-6 w-6 text-medical-600" />
          <h1 className="text-xl font-bold text-medical-700">HeartWise Detectron</h1>
        </div>
        <nav className="hidden md:flex items-center space-x-6">
          <a href="/" className="text-sm font-medium text-medical-800 hover:text-medical-600 transition-colors">
            Home
          </a>
          <a href="/about" className="text-sm font-medium text-medical-800 hover:text-medical-600 transition-colors">
            About
          </a>
          <a href="/contact" className="text-sm font-medium text-medical-800 hover:text-medical-600 transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
