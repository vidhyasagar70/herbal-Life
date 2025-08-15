import React from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Navigation } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      primary: "+91 9789446443",
      secondary: "Call us anytime",
      action: "tel:9789446443"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      primary: "Healthhevens62@gmail.com",
      secondary: "Quick response guaranteed",
      action: "mailto:Healthhevens62@gmail.com"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Location",
      primary: "Maharaningar, near Madhakovil",
      secondary: "Vadipatti, Madurai – 625218",
      action: "https://maps.google.com/?q=Maharaningar,+near+Madhakovil,+Vadipatti,+Madurai"
    }
  ];

  const businessHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 8:00 PM", isOpen: true },
    { day: "Saturday", hours: "9:00 AM - 6:00 PM", isOpen: true },
    { day: "Sunday", hours: "10:00 AM - 4:00 PM", isOpen: true },
    { day: "Emergency", hours: "24/7 Available", isOpen: true, special: true }
  ];

  const getCurrentDay = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[new Date().getDay()];
  };

  const isCurrentlyOpen = () => {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();

    if (day >= 1 && day <= 5) { // Monday to Friday
      return hour >= 9 && hour < 20;
    } else if (day === 6) { // Saturday
      return hour >= 9 && hour < 18;
    } else { // Sunday
      return hour >= 10 && hour < 16;
    }
  };

  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-emerald-500/20 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500 rounded-full filter blur-3xl opacity-20"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="section-title text-3xl sm:text-4xl md:text-5xl font-black mb-4 sm:mb-6 text-white">
            Get In Touch
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to start your health journey? Contact us today and take the first step towards a healthier you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Contact Information</h3>
            
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500 transition-colors duration-300">
                    {info.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold mb-1 text-base sm:text-lg">{info.title}</h4>
                    {info.action ? (
                      <a 
                        href={info.action}
                        target={info.title === 'Location' ? '_blank' : undefined}
                        rel={info.title === 'Location' ? 'noopener noreferrer' : undefined}
                        className="text-emerald-400 hover:text-emerald-300 transition-colors duration-200 block"
                      >
                        <p className="font-medium text-sm sm:text-base">{info.primary}</p>
                        <p className="text-gray-400 text-sm">{info.secondary}</p>
                      </a>
                    ) : (
                      <>
                        <p className="text-emerald-400 font-medium text-sm sm:text-base">{info.primary}</p>
                        <p className="text-gray-400 text-sm">{info.secondary}</p>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <a
                href="https://wa.me/919789446443"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white px-4 py-3 sm:px-6 sm:py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
              
              <a
                href="tel:9789446443"
                className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 sm:px-6 sm:py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>

            {/* Map Button */}
            <a
              href="https://maps.google.com/?q=Maharaningar,+near+Madhakovil,+Vadipatti,+Madurai"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-3 border-2 border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white px-4 py-3 sm:px-6 sm:py-4 rounded-xl font-bold transition-all duration-300 text-sm sm:text-base"
            >
              <Navigation className="w-5 h-5" />
              Get Directions
            </a>
          </div>

          {/* Business Hours & Additional Info */}
          <div>
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/20 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-6 h-6 text-emerald-400" />
                <h3 className="text-xl sm:text-2xl font-bold">Business Hours</h3>
                <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                  isCurrentlyOpen() 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-500 text-white'
                }`}>
                  {isCurrentlyOpen() ? 'Open Now' : 'Closed'}
                </div>
              </div>
              
              <div className="space-y-3 sm:space-y-4">
                {businessHours.map((schedule, index) => (
                  <div 
                    key={index} 
                    className={`flex justify-between items-center py-2 sm:py-3 px-3 sm:px-4 rounded-xl transition-colors ${
                      schedule.special 
                        ? 'bg-emerald-500/20 border border-emerald-500/30' 
                        : schedule.day.includes(getCurrentDay()) 
                          ? 'bg-white/10' 
                          : 'hover:bg-white/5'
                    }`}
                  >
                    <span className={`font-medium text-sm sm:text-base ${
                      schedule.special ? 'text-emerald-300' : ''
                    }`}>
                      {schedule.day}
                    </span>
                    <span className={`text-emerald-400 font-semibold text-sm sm:text-base ${
                      schedule.special ? 'text-emerald-300' : ''
                    }`}>
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Special Offer Card */}
            <div className="bg-gradient-to-r from-emerald-600/30 to-teal-600/30 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-emerald-500/30">
              <h4 className="text-xl sm:text-2xl font-bold mb-4 text-emerald-300">Special Offer! 🎉</h4>
              <div className="space-y-3">
                <p className="text-white text-sm sm:text-base leading-relaxed">
                  <strong>Free First Consultation:</strong> Book your initial consultation this month absolutely free!
                </p>
                <p className="text-emerald-200 text-sm sm:text-base leading-relaxed">
                  <strong>20% Off Products:</strong> Get 20% discount on any product package with your consultation.
                </p>
                <p className="text-gray-300 text-xs sm:text-sm">
                  *Valid until end of this month. Terms and conditions apply.
                </p>
              </div>
              
              <a 
                href="#booking" 
                className="inline-flex items-center justify-center w-full mt-4 bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-3 sm:px-6 sm:py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
              >
                Claim Your Free Consultation
              </a>
            </div>

            {/* Additional Services */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center">
                <h5 className="font-bold text-white mb-2 text-sm sm:text-base">Home Consultations</h5>
                <p className="text-gray-300 text-xs sm:text-sm">Available within 10km radius</p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center">
                <h5 className="font-bold text-white mb-2 text-sm sm:text-base">Online Sessions</h5>
                <p className="text-gray-300 text-xs sm:text-sm">Video consultations available</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 sm:mt-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">Frequently Asked Questions</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {[
              {
                question: "How long does a consultation take?",
                answer: "Initial consultations typically last 45-60 minutes, while follow-up sessions are 30 minutes."
              },
              {
                question: "Do you provide home delivery?",
                answer: "Yes, we provide free home delivery within Madurai city limits for orders above ₹2,000."
              },
              {
                question: "Are the products safe and certified?",
                answer: "All our products are certified, tested, and meet international quality standards for safety."
              },
              {
                question: "Can I get a customized nutrition plan?",
                answer: "Absolutely! We create personalized nutrition plans based on your goals, lifestyle, and preferences."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept cash, UPI, bank transfers, and all major debit/credit cards for your convenience."
              },
              {
                question: "Do you offer follow-up support?",
                answer: "Yes, we provide ongoing support and regular follow-ups to ensure you achieve your health goals."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/20">
                <h4 className="font-bold text-emerald-300 mb-3 text-sm sm:text-base">{faq.question}</h4>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 md:p-12 border border-white/20 max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Still Have Questions?
            </h3>
            <p className="text-gray-300 mb-6 sm:mb-8 text-base sm:text-lg">
              Our nutrition experts are here to help. Don't hesitate to reach out for any queries or concerns.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="tel:9789446443" 
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-base sm:text-lg"
              >
                Call Us Now
              </a>
              <a 
                href="mailto:Healthhevens62@gmail.com" 
                className="w-full sm:w-auto border-2 border-white text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-bold hover:bg-white hover:text-gray-900 transition-all duration-300 text-base sm:text-lg"
              >
                Send Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;