import React from "react";
import { Globe, Shield, Cpu } from "lucide-react";

const CTASection = () => {
  return (
    <div className="container mx-auto px-6 py-16 max-w-7xl bg-primary text-white min-h-full mb-20 relative">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* Left Side - Animated Icons */}
        <div className="relative w-full md:w-1/2 flex justify-center">
          <div className="w-48 md:w-64 h-48 md:h-64 relative animate-rotate">
            <div className="absolute inset-0 border-2 border-dashed border-blue/50 rounded-full" />

            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 transform">
              <div className="bg-white/20 p-3 md:p-4 rounded-full">
                <Globe className="w-5 md:w-6 h-5 md:h-6 text-white" />
              </div>
            </div>
            {/* <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 transform">
              <div className="bg-white/20 p-3 md:p-4 rounded-full">
                <Shield className="w-5 md:w-6 h-5 md:h-6 text-white" />
              </div>
            </div> */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 transform">
              <div className="bg-white/20 p-3 md:p-4 rounded-full">
                <Cpu className="w-5 md:w-6 h-5 md:h-6 text-white" />
              </div>
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform">
              <div className="bg-blue p-5 md:p-6 rounded-full">
                <Cpu className="w-6 md:w-8 h-6 md:h-8 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Text & Buttons */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Experience <span className="text-blue/80">Payroll</span>,{" "}
              <span className="text-blue/80">Redefined</span>?
            </h2>
            <p className="text-gray-400 text-base md:text-lg mb-8">
              Join thousands of forward-thinking businesses that have already
              transformed their payroll with PayZoll.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="bg-blue/80 hover:bg-blue text-white px-5 md:px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-transform transform hover:scale-105">
                Sign Up Today →
              </button>
              <button className="bg-gray-700 hover:bg-gray-600 text-white px-5 md:px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-transform transform hover:scale-105">
                Talk to Our Team 💬
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-blue/30 rounded-full blur-3xl"></div>
      <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue/30 rounded-full blur-3xl"></div>
    </div>
  );
};

export default CTASection;
