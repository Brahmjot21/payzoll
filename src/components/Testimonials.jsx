import { ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useState } from 'react'

const testimonials = [
    {
      id: 1,
      quote: "PayZoll has made payroll seamless and secure for our global team. It's the future of workforce management!",
      author: "Sarah Chen",
      title: "CEO",
      company: "TechForward",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      id: 2,
      quote: "The blockchain integration has revolutionized how we handle international payments. Incredible efficiency!",
      author: "Michael Rodriguez",
      title: "Head of Operations",
      company: "GlobalTech Solutions",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      id: 3,
      quote: "Security and compliance were our top concerns. PayZoll exceeded all our expectations.",
      author: "Lisa Thompson",
      title: "CFO",
      company: "InnovateX",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200"
    }
  ];

const Testimonials = () => {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    const nextTestimonial = () => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      };
    
      const previousTestimonial = () => {
        setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      };
  return (
    <div className='bg-primary max-w-7xl mx-auto text-white min-h-[600px]'>
         <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Trusted by <span className='bg-gradient-to-r from-blue to-purple bg-clip-text text-transparent'>Forward-Thinking</span> Businesses
          </h2>
          <p className="text-lg md:text-xl text-gray-400">
            Join the companies revolutionizing their payroll management
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <button 
            onClick={previousTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 p-2 rounded-full bg-gray-800/50 hover:bg-gray-800 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 p-2 rounded-full bg-gray-800/50 hover:bg-gray-800 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="relative overflow-hidden rounded-2xl backdrop-blur-sm p-12 min-h-96 md:min-h-80 flex items-center justify-center bg-white/5">
          {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`transition-opacity duration-500 absolute inset-0 flex flex-col items-center justify-center p-12 ${
                  index === currentTestimonial ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-20 h-20 rounded-full mb-6 object-cover border-2 border-blue"
                />
                <blockquote className="italic text-center mb-6 text-gray-200 text-md md:text-2xl">
                  "{testimonial.quote}"
                </blockquote>
                <div className="text-center text-xs md:text-base">
                  <h4 className="text-lg md:text-xl font-semibold">{testimonial.author}</h4>
                  <p className="text-blue">
                    {testimonial.title}, <span className="text-gray-400">{testimonial.company}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentTestimonial 
                    ? 'bg-blue w-8' 
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
        </div>
    </div>
  )
}

export default Testimonials
