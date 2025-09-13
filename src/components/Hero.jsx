import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { WalletMinimal } from "lucide-react";
import React from "react";

const Hero = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  // Stats configuration
  const stats = [
    { value: 100000000, label: "Total Volume", prefix: "$" },
    { value: 50000, label: "Transactions", prefix: "" },
    { value: 10000, label: "Users", prefix: "" }
  ];

  return (
    <div className="relative pt-32 pb-16 sm:pt-28 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            {/* Badge */}
            <motion.div
              {...fadeIn}
              className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-900/30 mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-blue animate-pulse"></div>
              <span className="ml-3 text-sm text-indigo-300">Web3 Payroll Solution</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl"
            >
              <span className="block text-blue xl:inline">Decentralized</span>{" "}
              <span className="block xl:inline">Payroll Protocol</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-3 text-base text-gray-400 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl"
            >
              Experience the future of payroll with blockchain-powered instant global payments,
              zero-knowledge privacy, and complete automation.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 sm:mt-12 w-full grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <div className="rounded-md shadow sm:mx-auto lg:mx-0 w-full">
                <a
                  href="#"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue/80 hover:bg-blue md:py-4 md:text-lg md:px-10 transition-all duration-200 ease-in-out transform hover:scale-105"
                >
                  Get Started
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="ml-2"
                  >
                    →
                  </motion.span>
                </a>
              </div>
              <div>
                <a
                  href="#"
                  className="w-full flex items-center justify-center px-8 py-3 border border-gray-700 text-base font-medium rounded-lg text-gray-300 hover:bg-gray-800 md:py-4 md:text-lg md:px-10 transition-all duration-200"
                >
                  Read Docs
                </a>
              </div>
            </motion.div>

            {/* Stats with Number Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-12 grid grid-cols-3 gap-5 sm:gap-8"
            >
              {stats.map((stat, index) => (
                <StatCounter key={index} value={stat.value} label={stat.label} prefix={stat.prefix} />
              ))}
            </motion.div>
          </div>

          {/* Hero Image/Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center"
          >
            <div className="relative mx-auto w-full rounded-lg lg:max-w-md">
              <div className="relative block w-full h-full">
                <motion.div
                  animate={{
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="w-full h-full"
                >
                  <WalletMinimal className="w-full h-full text-blue" size={400} />
                </motion.div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue/30 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-blue/30 rounded-full blur-3xl"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// Component to animate numbers from 0 to the target value
const StatCounter = ({ value, label, prefix }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // Animation duration in ms
    const interval = 30; // Update interval in ms
    const step = value / (duration / interval);

    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, interval);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1 }}
      className="text-center"
    >
      <div className="text-2xl font-bold text-white">
        {prefix}
        {count >= 1000000 ? (count / 1000000).toFixed(0) + "M" : count.toLocaleString()}+
      </div>
      <div className="text-sm text-gray-400 mt-1">{label}</div>
    </motion.div>
  );
};

export default Hero;
