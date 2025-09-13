import React from "react";
import "./App.css";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import WhyChoose from "./components/WhyChooseSection";
import Flow from "./components/Flow";
import PayrollExcellence from "./components/PayrollExcellence";
import Testimonials from "./components/Testimonials";
import CTASection from "./components/CtaSection";
import PricingPlan from "./components/PricingPlan";
import Footer from "./components/Footer";
import FallingHearts from "./components/FallingParticle";
// import Swapy from "./components/Swapy";

function App() {
  return (
    <div className="bg-primary">
      <Navbar />
      <FallingHearts>
        <Hero />
      </FallingHearts>
      <WhyChoose />
      <Flow />
      <PayrollExcellence />
      {/* <Swapy/> */}
      <Testimonials />
      <CTASection />
      <PricingPlan />
      <Footer />
    </div>
  );
}

export default App;
