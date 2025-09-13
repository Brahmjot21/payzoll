import { Check } from "lucide-react";
import React from "react";
import Button from "./Button";

const PricingPlan = () => {
  return (
    <div>
      <section className="w-full text-white bg-primary px-4 lg:px-8 relative mb-20">
        <div className="mb-12 lg:mb-24 relative z-10">
          <h3 className="font-semibold text-4xl lg:text-5xl text-center mb-6">
            Simple, Transparent Pricing
          </h3>
          <p className="Trusted by text-center mx-auto max-w-lg mb-8 text-white/60">
            Choose the perfect plan for your business
          </p>
          <div className="hidden md:flex absolute right-10 top-0 lg:top-16 items-center justify-center gap-3 -rotate-45 translate-y-16">
            <div className="">
              <svg
                width="95"
                height="62"
                viewBox="0 0 95 62"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="scale-50 sm:scale-75"
              >
                <path
                  d="M14.7705 15.8619C33.2146 15.2843 72.0772 22.1597 79.9754 54.2825"
                  stroke="#7D7BE5"
                  strokeWidth="3"
                ></path>
                <path
                  d="M17.7987 7.81217C18.0393 11.5987 16.4421 15.8467 15.5055 19.282C15.2179 20.3369 14.9203 21.3791 14.5871 22.4078C14.4728 22.7608 14.074 22.8153 13.9187 23.136C13.5641 23.8683 12.0906 22.7958 11.7114 22.5416C8.63713 20.4812 5.49156 18.3863 2.58664 15.9321C1.05261 14.6361 2.32549 14.1125 3.42136 13.0646C4.37585 12.152 5.13317 11.3811 6.22467 10.7447C8.97946 9.13838 12.7454 8.32946 15.8379 8.01289"
                  stroke="#7D7BE5"
                  strokeWidth="3"
                  strokeLinecap="round"
                ></path>
              </svg>
              <span className="block text-xs w-fit bg-blue text-white shadow px-1.5 py-0.5 rounded -mt-1 ml-8 -rotate-2 font-light italic">
                Sale 50%
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-4 w-full max-w-6xl mx-auto relative z-10">
          <div className="w-full bg-gray-400/10 hover:bg-blue transition-all duration-300 ease-in p-6 rounded-xl group">
            <p className="text-2xl font-bold mb-2">Free Trial</p>
            <p className="text-lg mb-6">Everything to start</p>
            <p className="text-6xl font-bold mb-8">
              $0<span className="font-normal text-xl"> for 1 month</span>
            </p>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Up to 10 employees</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Basic payroll features</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Email support</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Basic analytics</span>
            </div>
            <button
              className="w-full py-4 mt-8 font-semibold bg-white text-primary rounded-full uppercase"
              tabIndex="0"
            >
              Get Started
            </button>
          </div>
          <div className="w-full bg-gray-400/10 hover:bg-blue transition-all duration-300 ease-in border-2 border-blue p-6 rounded-xl group">
            <p className="text-2xl font-bold mb-2">Standard</p>
            <p className="text-lg mb-6">Everything to launch</p>
            <div className="overflow-hidden mb-8">
              <p
                className="text-6xl font-bold text-blue group-hover:text-white transition-all duration-200 ease-in transition-all duration-300 ease-in"
                // style="opacity: 1; transform: none;"
              >
                <span>$49</span>
                <span className="font-normal text-xl">/month</span>
              </p>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Up to 50 employees</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Advanced payroll features</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Priority support</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Advanced analytics</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Custom payment schedules</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Multi-currency support</span>
            </div>
            <button
              className="w-full py-4 mt-8 font-semibold bg-blue text-white rounded-full uppercase group-hover:bg-white group-hover:text-blue transition-all duration-300 ease-in"
              tabIndex="0"
            >
              Get Started
            </button>
          </div>
          <div className="w-full bg-gray-400/10 hover:bg-blue transition-all duration-300 ease-in p-6 rounded-xl group">
            <p className="text-2xl font-bold mb-2">Enterprise</p>
            <p className="text-lg mb-6">Everything to go public</p>
            <div className="overflow-hidden mb-8">
              <p
                className="text-6xl font-bold"
                // style="opacity: 1; transform: none;"
              >
                <span>$Custom</span>
                <span className="font-normal text-xl"></span>
              </p>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Unlimited employees</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Full feature access</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Dedicated support</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Custom integration</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">Advanced security</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Check className="text-blue group-hover:text-white transition-all duration-200 ease-in"/>
              <span className="text-base">SLA guarantee</span>
            </div>
            <button
              className="w-full py-4 mt-8 font-semibold bg-white text-primary rounded-full uppercase"
              tabIndex="0"
            >
              Get Started
            </button>
          </div>
        </div>
        <div className="hidden md:block w-[450px] h-[450px] rounded-full border-2 border-slate-500 border-dotted absolute z-0 -left-[250px] -top-[200px]"></div>
        <div className="hidden md:block w-[250px] h-[250px] rounded-2xl border-2 border-slate-500 border-dotted absolute z-0 -right-[125px] -bottom-[100px] rotate-45"></div>
      </section>
    </div>
  );
};

export default PricingPlan;
