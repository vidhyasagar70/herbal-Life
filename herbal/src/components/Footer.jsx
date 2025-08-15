import React from "react";
import { Leaf, Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Products", href: "#products" },
    { name: "About Us", href: "#about" },
    { name: "Book Session", href: "#booking" },
    { name: "Contact", href: "#contact" }
  ];

  const services = [
    "Nutrition Consultation",
    "Weight Management",
    "Fitness Planning",
    "Product Guidance",
    "Follow-up Support",
    "Home Delivery"
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: <Facebook className="w-5 h-5" />,
      href: "#",
      color: "hover:text-blue-500"
    },
    {
      name: "Instagram", 
      icon: <Instagram className="w-5 h-5" />,
      href: "#",
      color: "hover:text-pink-500"
    },
    {
      name: "Twitter",
      icon: <Twitter className="w-5 h-5" />,
      href: "#",
      color: "hover:text-blue-400"
    },
    {
      name: "Youtube",
      icon: <Youtube className="w-5 h-5" />,
      href: "#",
      color: "hover:text-red-500"
    }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container-custom pt-12 sm:pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                  <Leaf className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Vetri Healthy Heaven</h3>
                  <p className="text-emerald-400 text-sm">Nutrition Center</p>
                </div>
              </div>
              
              <p className="text-gray-400 mb-6 leading-relaxed text-sm sm:text-base max-w-md">
                Your trusted partner in health and wellness. We provide premium nutrition products 
                and personalized guidance to help you achieve your health goals and transform your life.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm sm:text-base">
                  <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <a href="tel:9789446443" className="text-gray-300 hover:text-emerald-400 transition-colors">
                    +91 9789446443
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base">
                  <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <a href="mailto:Healthhevens62@gmail.com" className="text-gray-300 hover:text-emerald-400 transition-colors">
                    Healthhevens62@gmail.com
                  </a>
                </div>
                <div className="flex items-start gap-3 text-sm sm:text-base">
                  <MapPin className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">
                    Maharaningar, near Madhakovil<br />
                    Vadipatti, Madurai – 625218<br />
                    Tamil Nadu, India
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-lg font-bold mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      className={`w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-all duration-300 ${social.color} transform hover:scale-110`}
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href} 
                      className="text-gray-400 hover:text-emerald-400 transition-colors duration-200 text-sm sm:text-base"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              
              {/* Emergency Contact */}
              <div className="mt-8 p-4 bg-red-900/20 border border-red-500/30 rounded-xl">
                <h5 className="font-bold text-red-400 mb-2 text-sm">Emergency Contact</h5>
                <p className="text-red-300 text-sm">24/7 Support Available</p>
                <a 
                  href="tel:9789446443" 
                  className="text-red-400 hover:text-red-300 font-semibold text-sm"
                >
                  Call: +91 9789446443
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-bold mb-6">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-400 text-sm sm:text-base">{service}</span>
                  </li>
                ))}
              </ul>

              {/* Business Hours */}
              <div className="mt-8 p-4 bg-emerald-900/20 border border-emerald-500/30 rounded-xl">
                <h5 className="font-bold text-emerald-400 mb-2 text-sm">Business Hours</h5>
                <div className="text-xs text-emerald-300 space-y-1">
                  <div>Mon-Fri: 9:00 AM - 8:00 PM</div>
                  <div>Sat: 9:00 AM - 6:00 PM</div>
                  <div>Sun: 10:00 AM - 4:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-800">
          <div className="container-custom py-8">
            <div className="bg-gradient-to-r from-emerald-900/30 to-teal-900/30 rounded-2xl p-6 sm:p-8 border border-emerald-500/20">
              <div className="text-center max-w-2xl mx-auto">
                <h4 className="text-xl sm:text-2xl font-bold mb-4">Stay Updated with Health Tips!</h4>
                <p className="text-gray-300 mb-6 text-sm sm:text-base">
                  Get the latest nutrition tips, product updates, and exclusive offers delivered to your inbox.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors text-sm sm:text-base"
                  />
                  <button className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-sm sm:text-base">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="container-custom py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-center md:text-left">
                <p className="text-gray-400 text-sm">
                  © {currentYear} Vetri Healthy Heaven Nutrition Center. All rights reserved.
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Designed with ❤️ for your health and wellness
                </p>
              </div>
              
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                <a href="#" className="text-gray-400 hover:text-emerald-400 text-xs sm:text-sm transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-emerald-400 text-xs sm:text-sm transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-emerald-400 text-xs sm:text-sm transition-colors">
                  Cookie Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-emerald-400 text-xs sm:text-sm transition-colors">
                  Refund Policy
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp Float Button */}
        <a
          href="https://wa.me/919789446443"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-110"
          aria-label="WhatsApp"
        >
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
          </svg>
        </a>
      </div>
    </footer>
  );
};

export default Footer;