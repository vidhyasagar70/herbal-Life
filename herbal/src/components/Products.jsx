import React from "react";
import { Leaf, Star, ArrowRight } from "lucide-react";

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Formula 1 Nutritional Shake Mix",
      image: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=400&h=300&fit=crop&crop=center",
      flavors: ["Dutch Chocolate", "Vanilla", "Banana Caramel", "Strawberry"],
      description: "Complete balanced nutrition in a delicious shake",
      benefits: ["High Protein", "Balanced Nutrition", "Weight Management"],
      rating: 4.8,
      price: "₹2,500"
    },
    {
      id: 2,
      name: "Afresh Energy Drink",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=center",
      flavors: ["Elachi Flavored", "Ginger", "Lemon"],
      description: "Natural energy boost with antioxidants",
      benefits: ["Natural Energy", "Antioxidants", "Refreshing"],
      rating: 4.7,
      price: "₹1,800"
    },
    {
      id: 3,
      name: "Active Fiber Complex",
      image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=400&h=300&fit=crop&crop=center",
      flavors: ["Unflavored"],
      description: "Digestive health support supplement",
      benefits: ["Digestive Health", "Fiber Rich", "Easy to Mix"],
      rating: 4.6,
      price: "₹2,200"
    },
    {
      id: 4,
      name: "Personalized Protein Powder",
      image: "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=400&h=300&fit=crop&crop=center",
      flavors: ["Custom Formulated"],
      description: "Tailored protein blend for your specific needs",
      benefits: ["Customized", "High Quality", "Goal Specific"],
      rating: 4.9,
      price: "₹3,000"
    }
  ];

  return (
    <section id="products" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="section-title text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 sm:mb-6">
            Our Premium Products
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our scientifically formulated nutrition products designed to support your wellness goals
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="group card border border-gray-100 transform hover:-translate-y-2 transition-all duration-500"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 sm:h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Rating Badge */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                  <span className="text-xs font-bold text-gray-900">{product.rating}</span>
                </div>
                
                {/* Price Badge */}
                <div className="absolute top-3 left-3 bg-emerald-600 text-white px-2 py-1 rounded-full text-xs font-bold">
                  {product.price}
                </div>
              </div>
              
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors line-clamp-2">
                  {product.name}
                </h3>
                
                <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-2">
                  {product.description}
                </p>
                
                {/* Flavors */}
                {product.flavors.length > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Leaf className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className="text-xs sm:text-sm font-semibold text-gray-700">
                        Available Flavors:
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {product.flavors.slice(0, 2).map((flavor) => (
                        <span 
                          key={flavor} 
                          className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full"
                        >
                          {flavor}
                        </span>
                      ))}
                      {product.flavors.length > 2 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          +{product.flavors.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>
                )}
                
                {/* Benefits */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {product.benefits.map((benefit) => (
                      <span 
                        key={benefit} 
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                      >
                        ✓ {benefit}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* CTA Button */}
                <a 
                  href="#booking" 
                  className="group/btn w-full btn-primary text-sm sm:text-base py-2 sm:py-3 px-4 flex items-center justify-center gap-2"
                >
                  Order Now
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl p-6 sm:p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Not Sure Which Product is Right for You?
            </h3>
            <p className="text-gray-600 mb-6 text-base sm:text-lg">
              Get personalized product recommendations based on your health goals and lifestyle.
            </p>
            <a 
              href="#booking" 
              className="inline-flex items-center gap-2 btn-primary text-base sm:text-lg px-6 py-3 sm:px-8 sm:py-4"
            >
              Get Free Consultation
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;