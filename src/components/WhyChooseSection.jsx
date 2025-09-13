import React, { useState, useEffect } from "react";
import { Zap, Shield, BarChart2, Users, Globe, Lock } from "lucide-react";

const features = [
  {
    id: "transactions",
    title: "Instant Global Transactions",
    icon: <Zap className="w-6 h-6" />,
    description: "Lightning-fast transactions processed globally in seconds.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072",
  },
  {
    id: "privacy",
    title: "Privacy by Design",
    icon: <Shield className="w-6 h-6" />,
    description: "Zero-Knowledge Proofs ensure complete data privacy while maintaining full compliance.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=2034",
  },
  {
    id: "compliance",
    title: "Automated Compliance",
    icon: <BarChart2 className="w-6 h-6" />,
    description: "Automated systems ensure regulatory compliance across all operations.",
    image: "https://images.unsplash.com/photo-1516245834210-c4c142787335?auto=format&fit=crop&q=80&w=2069",
  },
  {
    id: "esop",
    title: "ESOP Management",
    icon: <Users className="w-6 h-6" />,
    description: "Comprehensive employee stock option plan management system.",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=2070",
  },
  {
    id: "coverage",
    title: "Global Coverage",
    icon: <Globe className="w-6 h-6" />,
    description: "Worldwide network coverage ensuring seamless operations globally.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072",
  },
  {
    id: "security",
    title: "Enterprise Security",
    icon: <Lock className="w-6 h-6" />,
    description: "Enterprise-grade security protocols protecting your assets.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070",
  },
];

function App() {
  const [activeFeature, setActiveFeature] = useState(features[0].id);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-select next feature every 5 seconds
  useEffect(() => {
    if (isHovered) return; // Pause when hovered

    const interval = setInterval(() => {
      setActiveFeature((prevId) => {
        const currentIndex = features.findIndex((f) => f.id === prevId);
        const nextIndex = (currentIndex + 1) % features.length;
        return features[nextIndex].id;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isHovered]);

  const activeFeatureData = features.find((f) => f.id === activeFeature);

  return (
    <div className="min-h-[600px] text-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mt-5">
        <h1 className="text-3xl md:text-5xl font-semibold">
          Why Choose <span className="text-blue font-black">PayZoll</span>?
        </h1>
        <p className="text-lg md:text-xl text-white/70 mt-2">
          Experience the future of payroll management with our cutting-edge features.
        </p>
      </div>

      <div className="container mx-auto px-4 py-10 sm:py-20">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left side - Image */}
          <div className="relative rounded-2xl overflow-hidden min-h-96">
            {features.map((feature) => (
              <div
                key={feature.id}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  activeFeature === feature.id ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover rounded-2xl"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex flex-col gap-0 backdrop-blur-sm bg-white/20 p-3 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg backdrop-blur-sm bg-blue">
                        {activeFeatureData?.icon}
                      </div>
                      <h2 className="text-lg sm:text-2xl font-bold">
                        {activeFeatureData?.title}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-base text-gray-300 mt-2">
                      {activeFeatureData?.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right side - Feature list */}
          <div className="flex flex-col gap-1">
            {features.map((feature) => (
              <div
                key={feature.id}
                className={`p-4 rounded-xl transition-all duration-300 cursor-pointer ${
                  activeFeature === feature.id ? "bg-white/10 backdrop-blur-sm scale-105" : "hover:bg-white/5"
                }`}
                onMouseEnter={() => {
                  setActiveFeature(feature.id);
                  setIsHovered(true);
                }}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-2 rounded-lg bg-white/10 ${
                      activeFeature === feature.id ? "text-blue" : ""
                    }`}
                  >
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-xl font-semibold">{feature.title}</h3>
                    <p className="text-xs sm:text-base text-gray-300 mt-1">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
