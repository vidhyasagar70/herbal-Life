import React from "react";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      image: "https://images.unsplash.com/photo-1494790108755-2616c999619c?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      text: "Amazing results! Lost 15kg in 4 months with their personalized nutrition plan. The team is incredibly supportive and the products are of excellent quality.",
      location: "Madurai",
      result: "Lost 15kg in 4 months",
      before: "78kg",
      after: "63kg"
    },
    {
      id: 2,
      name: "Raj Kumar",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      text: "Best nutrition center in Madurai! Their products are top quality and the consultation was very detailed. My energy levels have improved significantly.",
      location: "Vadipatti",
      result: "Improved energy & fitness",
      before: "Low energy",
      after: "High energy"
    },
    {
      id: 3,
      name: "Meera Devi",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      text: "Excellent guidance and premium products. My digestive health has improved dramatically and I feel more confident about my overall wellness.",
      location: "Dindigul",
      result: "Better digestive health",
      before: "Digestive issues",
      after: "Perfect health"
    },
    {
      id: 4,
      name: "Arjun Krishnan",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      text: "Professional service and genuine care for clients. The personalized approach really works. I've achieved my fitness goals faster than I expected.",
      location: "Theni",
      result: "Achieved fitness goals",
      before: "Out of shape",
      after: "Fit & healthy"
    },
    {
      id: 5,
      name: "Lakshmi Raman",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      text: "The Formula 1 shake is delicious and so convenient. Perfect for my busy lifestyle. The consultation helped me understand my nutritional needs better.",
      location: "Madurai",
      result: "Convenient nutrition",
      before: "Poor eating habits",
      after: "Balanced nutrition"
    },
    {
      id: 6,
      name: "Suresh Babu",
      image: "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      text: "Outstanding results with weight management program. The team's expertise and ongoing support made all the difference in my transformation journey.",
      location: "Sivagangai",
      result: "Lost 20kg safely",
      before: "85kg",
      after: "65kg"
    }
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="container-custom">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="section-title text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 sm:mb-6">
            What Our Clients Say
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Real stories from real people who transformed their lives with our guidance
          </p>
        </div>

        {/* Main Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {testimonials.slice(0, 6).map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-4">
                <Quote className="w-8 h-8 text-emerald-500 opacity-50" />
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 italic leading-relaxed mb-6 text-sm sm:text-base">
                "{testimonial.text}"
              </p>

              {/* Results Card */}
              <div className="bg-emerald-50 rounded-2xl p-4 mb-6">
                <h4 className="font-bold text-emerald-800 mb-2 text-sm">Amazing Results:</h4>
                <p className="text-emerald-700 font-semibold text-sm">{testimonial.result}</p>
                {testimonial.before && testimonial.after && (
                  <div className="flex justify-between mt-2 text-xs text-emerald-600">
                    <span>Before: {testimonial.before}</span>
                    <span>After: {testimonial.after}</span>
                  </div>
                )}
              </div>

              {/* Client Info */}
              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover mr-4 border-2 border-emerald-100"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-bold text-gray-900 text-base sm:text-lg">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                  <div className="flex mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-xl border border-gray-100 mb-12">
          <div className="text-center mb-8 sm:mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Our Success Numbers
            </h3>
            <p className="text-gray-600 text-base sm:text-lg">
              These numbers represent real transformations and satisfied clients
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl sm:text-3xl font-black text-white">500+</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Happy Clients</h4>
              <p className="text-gray-600 text-xs sm:text-sm">Satisfied customers across Tamil Nadu</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl sm:text-3xl font-black text-white">98%</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Success Rate</h4>
              <p className="text-gray-600 text-xs sm:text-sm">Clients achieving their health goals</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl sm:text-3xl font-black text-white">5+</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Years Experience</h4>
              <p className="text-gray-600 text-xs sm:text-sm">Proven track record in nutrition</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl sm:text-3xl font-black text-white">24/7</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Support</h4>
              <p className="text-gray-600 text-xs sm:text-sm">Always here when you need us</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-3xl p-6 sm:p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-gray-300 mb-6 sm:mb-8 text-base sm:text-lg max-w-2xl mx-auto">
              Don't just take our word for it. Experience the transformation yourself and become our next success story.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#booking" 
                className="w-full sm:w-auto btn-primary bg-gradient-to-r from-emerald-600 to-teal-600 text-base sm:text-lg px-6 py-3 sm:px-8 sm:py-4"
              >
                Start Your Transformation
              </a>
              <a 
                href="https://wa.me/919789446443" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto border-2 border-white text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-bold hover:bg-white hover:text-gray-900 transition-all duration-300 text-base sm:text-lg"
              >
                Chat with Our Experts
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;