import { Cpu, Shield, WalletMinimal } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const blockchainFeatures = [
  {
    id: "zkp",
    title: "Zero-Knowledge Proofs (ZKPs)",
    description: "Protect sensitive employee data while enabling seamless verification.",
    icon: <Shield className="w-6 h-6" />,
  },
  {
    id: "smart-contracts",
    title: "Smart Contracts",
    description: "Fully automated, error-free payment execution.",
    icon: <Cpu className="w-6 h-6" />,
  },
  {
    id: "offramp",
    title: "Binance Offramp Integration",
    description: "Convert crypto to fiat directly in the employee dashboard.",
    icon: <WalletMinimal className="w-6 h-6" />,
  },
];

const PayrollExcellence = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 } // Trigger when 30% of the section is visible
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="min-h-[600px] bg-primary text-white max-w-7xl mx-auto">
      <div className="container mx-auto px-4 relative">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 relative z-10"
        >
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Advanced Blockchain Innovation Meets{" "}
            <span className="bg-gradient-to-r from-blue to-purple bg-clip-text text-transparent">
              Payroll Excellence
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            Leveraging cutting-edge technology for seamless payroll management
          </p>
        </motion.div>

        {/* Floating Icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-70">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute top-10 md:top-20 right-0 md:right-20 animate-float-slow"
          >
            <div className="bg-gray-800/80 backdrop-blur-sm p-4 rounded-2xl">
              <WalletMinimal className="w-8 h-8 text-blue" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute bottom-40 right-40 animate-float-medium"
          >
            <div className="bg-gray-800/80 backdrop-blur-sm p-4 rounded-2xl">
              <Shield className="w-8 h-8 text-purple-400" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="absolute top-40 left-0 md:left-20 animate-float-fast"
          >
            <div className="bg-gray-800/80 backdrop-blur-sm p-4 rounded-2xl">
              <Cpu className="w-8 h-8 text-blue" />
            </div>
          </motion.div>
        </div>

        {/* Blockchain Features */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
            {blockchainFeatures.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, x: -30 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="flex items-start gap-4 mb-6 last:mb-0"
              >
                <div className="bg-blue p-3 rounded-xl">{feature.icon}</div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PayrollExcellence;
