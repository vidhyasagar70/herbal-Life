import React from "react";
import { Users, Award, Clock, CheckCircle, Target, Heart, Shield } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Expert Guidance",
      description: "Certified nutrition experts with years of experience in wellness coaching"
    },
    {
      icon: <Award className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Premium Quality",
      description: "Only the highest quality, scientifically backed products from trusted sources"
    },
    {
      icon: <Clock className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Personalized Plans",
      description: "Customized nutrition plans tailored to your specific goals and lifestyle"
    }
  ];

  const values = [
    {
      icon: <Heart className="w-5 h-5" />,
      title: "Compassionate Care",
      description: "We genuinely care about your health journey and well-being"
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Quality Assurance",
      description: "Every product meets the highest standards of quality and safety"
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: "Result-Oriented",
      description: "Focused on delivering measurable results and lasting transformation"
    }
  ];

  const achievements = [
    "Personalized Nutrition Plans",
    "Expert Consultations",
    "Premium Quality Products", 
    "Ongoing Support & Monitoring",
    "Flexible Scheduling Options",
    "Proven Track Record"
  ];

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="section-title text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 sm:mb-6">
            Why Choose Us?
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to transforming lives through premium nutrition and personalized wellness solutions
          </p>
        </div>

        {/* Main Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 text-white group-hover:scale-110 transition-transform duration-300 shadow-lg">
                {feature.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mission Section */}
        <div className="card bg-white p-6 sm:p-8 md:p-12 shadow-xl mb-12 sm:mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                Our Mission
              </h3>
              <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                At Vetri Healthy Heaven, we believe that everyone deserves access to premium nutrition guidance and quality products. Our mission is to empower individuals on their wellness journey through personalized nutrition plans, expert guidance, and scientifically-backed products.
              </p>
              
              {/* Achievements List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 sm:mb-8">
                {achievements.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium text-sm sm:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Values */}
              <div className="space-y-4">
                <h4 className="text-lg sm:text-xl font-bold text-gray-900">Our Core Values</h4>
                <div className="grid grid-cols-1 gap-4">
                  {values.map((value, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-emerald-50 rounded-xl">
                      <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                        {value.icon}
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">
                          {value.title}
                        </h5>
                        <p className="text-gray-600 text-sm">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="relative order-1 lg:order-2">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&h=400&fit=crop&crop=center" 
                alt="Nutrition consultation" 
                className="rounded-2xl shadow-lg w-full h-64 sm:h-80 lg:h-96 object-cover"
                loading="lazy"
              />
              
              {/* Floating Stats Card */}
              <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-4 sm:p-6 rounded-2xl shadow-lg">
                <div className="text-2xl sm:text-3xl font-black">500+</div>
                <div className="text-xs sm:text-sm opacity-90">Happy Clients</div>
              </div>
              
              {/* Floating Success Rate */}
              <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-white p-3 sm:p-4 rounded-2xl shadow-lg border border-gray-100">
                <div className="text-xl sm:text-2xl font-black text-emerald-600">98%</div>
                <div className="text-xs text-gray-600">Success Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-3xl p-6 sm:p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Ready to Transform Your Health?
            </h3>
            <p className="text-gray-300 mb-6 sm:mb-8 text-base sm:text-lg max-w-2xl mx-auto">
              Join hundreds of satisfied clients who have achieved their health goals with our expert guidance and premium products.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#booking" 
                className="w-full sm:w-auto btn-primary bg-gradient-to-r from-emerald-600 to-teal-600 text-base sm:text-lg px-6 py-3 sm:px-8 sm:py-4"
              >
                Start Your Journey Today
              </a>
              <a 
                href="#contact" 
                className="w-full sm:w-auto border-2 border-white text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-bold hover:bg-white hover:text-gray-900 transition-all duration-300 text-base sm:text-lg"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;