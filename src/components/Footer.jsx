import React from "react";
import { Twitter, Linkedin, Github, WalletMinimal } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-10 px-6 font-semibold border-t border-t-white/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
        
        {/* Left Section */}
        <div className="md:w-1/3">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span className="text-blue-500 text-2xl"><WalletMinimal className="text-blue"/></span> PayZoll
          </h2>
          <p className="text-gray-400 mt-2">
            Next-generation crypto payroll platform for the modern workforce.
          </p>
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-blue transition">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-blue transition">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-blue transition">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Center Section */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-8 text-sm z-10">
          <div>
            <h3 className="font-semibold text-white/60 text-lg">Product</h3>
            <ul className="mt-2 space-y-2">
              <li><a href="#" className="hover:text-blue transition">Features</a></li>
              <li><a href="#" className="hover:text-blue transition">Pricing</a></li>
              <li><a href="#" className="hover:text-blue transition">Security</a></li>
              <li><a href="#" className="hover:text-blue transition">Enterprise</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white/60 text-lg">Company</h3>
            <ul className="mt-2 space-y-2">
              <li><a href="#" className="hover:text-blue transition">About</a></li>
              <li><a href="#" className="hover:text-blue transition">Blog</a></li>
              <li><a href="#" className="hover:text-blue transition">Careers</a></li>
              <li><a href="#" className="hover:text-blue transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white/60 text-lg">Legal</h3>
            <ul className="mt-2 space-y-2">
              <li><a href="#" className="hover:text-blue transition">Privacy</a></li>
              <li><a href="#" className="hover:text-blue transition">Terms</a></li>
              <li><a href="#" className="hover:text-blue transition">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-blue transition">Licenses</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
        © 2025 PayZoll. All rights reserved.
      </div>
      <div className="absolute right-0 -bottom-10 w-72 h-72 bg-blue/30 rounded-full blur-3xl z-0"></div>
    </footer>
  );
};

export default Footer;
