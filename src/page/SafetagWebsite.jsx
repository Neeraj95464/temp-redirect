import React, { useEffect, useState } from "react";
import { ArrowRight, CheckCircle, Home, Sparkles } from "lucide-react";

export default function RedirectPage() {
  const [countdown, setCountdown] = useState(10);
  const newDomain = "https://helpdesk.mahavirgroup.co";

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          window.location.href = newDomain;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleRedirect = () => {
    window.location.href = newDomain;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
        </div>

        {/* Main card */}
        <div className="relative bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-blue-500 to-indigo-600 p-4 rounded-full">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
            We've Moved to Our Official Domain!
          </h1>

          {/* Message */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-8 border border-blue-100">
            <p className="text-lg text-gray-700 text-center leading-relaxed">
              Dear Valued User, our Helpdesk & Ticketing Portal is now available
              at our official company domain for a better and more secure
              experience.
            </p>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-xl">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-gray-800 text-sm">
                  Same Features
                </p>
                <p className="text-xs text-gray-600">
                  All functionality intact
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-xl">
              <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-gray-800 text-sm">
                  Official Domain
                </p>
                <p className="text-xs text-gray-600">Enhanced security</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-purple-50 rounded-xl">
              <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-gray-800 text-sm">
                  Better Experience
                </p>
                <p className="text-xs text-gray-600">Improved performance</p>
              </div>
            </div>
          </div>

          {/* New domain display */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 mb-6 border-2 border-dashed border-gray-300">
            <div className="flex items-center justify-center space-x-2">
              <Home className="w-5 h-5 text-indigo-600" />
              <span className="text-sm text-gray-600">New Domain:</span>
              <span className="font-bold text-indigo-600 text-lg">
                helpdesk.mahavirgroup.co
              </span>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={handleRedirect}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2 group"
          >
            <span className="text-lg">Access Helpdesk Portal</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Auto redirect notice */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Auto-redirecting in{" "}
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 font-bold mx-1">
                {countdown}
              </span>
              seconds
            </p>
          </div>

          {/* Footer note */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Please update your bookmarks. The Netlify domain will be
              discontinued soon.
            </p>
          </div>
        </div>

        {/* Company branding */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Powered by{" "}
            <span className="font-semibold text-indigo-600">Mahavir Group</span>
          </p>
        </div>
      </div>
    </div>
  );
}
