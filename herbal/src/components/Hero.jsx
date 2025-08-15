import React from "react";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 pt-20"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-72 sm:h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-48 h-48 sm:w-72 sm:h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-32 h-32 sm:w-48 sm:h-48 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
      </div>
      
      <div className="relative z-10 container-custom text-center px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="mb-6 sm:mb-8">
          <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium mb-4 animate-fade-in">
            ✨ Premium Nutrition Guidance
          </span>
        </div>
        
        {/* Main Heading */}
        <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-4 sm:mb-6 leading-tight animate-slide-up">
          Transform Your
          <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Health Journey
          </span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-8 sm:mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up animation-delay-200">
          Experience premium nutrition guidance with personalized wellness solutions. 
          Join thousands who've transformed their lives with our expert care.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 sm:mb-16 animate-slide-up animation-delay-400">
          <a 
            href="#booking" 
            className="group w-full sm:w-auto btn-primary text-lg px-6 py-4 sm:px-8 inline-flex items-center justify-center"
          >
            Book Consultation
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
          <a 
            href="#products" 
            className="w-full sm:w-auto btn-secondary text-lg px-6 py-4 sm:px-8 inline-flex items-center justify-center"
          >
            View Products
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-2xl mx-auto animate-slide-up animation-delay-600">
          <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-2xl">
            <div className="text-2xl sm:text-3xl font-black text-emerald-600 mb-2">500+</div>
            <div className="text-sm sm:text-base text-gray-600 font-medium">Happy Clients</div>
          </div>
          <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-2xl">
            <div className="text-2xl sm:text-3xl font-black text-emerald-600 mb-2">98%</div>
            <div className="text-sm sm:text-base text-gray-600 font-medium">Success Rate</div>
          </div>
          <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-2xl">
            <div className="text-2xl sm:text-3xl font-black text-emerald-600 mb-2">5+</div>
            <div className="text-sm sm:text-base text-gray-600 font-medium">Years Experience</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;