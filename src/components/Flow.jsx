import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { UserPlus, Wallet, Calendar, CreditCard } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Sign Up & Onboard",
    description: "Create your account and onboard your workforce in minutes",
    icon: <UserPlus className="w-8 h-8" />,
  },
  {
    id: 2,
    title: "Fund Your Wallet",
    description: "Add crypto to your company wallet securely",
    icon: <Wallet className="w-8 h-8" />,
  },
  {
    id: 3,
    title: "Set Schedule",
    description: "Configure automated payroll schedules",
    icon: <Calendar className="w-8 h-8" />,
  },
  {
    id: 4,
    title: "Instant Payouts",
    description:
      "Your team receives crypto instantly with fiat conversion options",
    icon: <CreditCard className="w-8 h-8" />,
  },
];

function Flow() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div className="min-h-[600px] max-w-7xl mx-auto text-white relative">
      <div ref={ref} className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <motion.h1
            className="text-3xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            A Smarter Way to Pay Your Team
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-gray-400"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1.2 }}
          >
            Get started with PayZoll in four simple steps
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.3 },
            },
          }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              className="z-10 relative border border-transparent hover:border-blue/50 rounded-2xl transition-all duration-200 ease-in hover:shadow-blue/20 hover:shadow-md hover:shadow-bottom"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <div className="bg-gray-800 rounded-2xl p-8 h-full">
                <motion.div
                  className="bg-blue w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                  {step.icon}
                </motion.div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <motion.div
                  className="hidden lg:block absolute top-1/2 -right-8 w-8 h-0.5 bg-blue/50"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
                />
              )}
            </motion.div>
          ))}
        </motion.div>

        <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue/30 rounded-full blur-3xl z-0"></div>
        <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-blue/30 rounded-full blur-3xl z-0"></div>
      </div>
    </div>
  );
}

export default Flow;
