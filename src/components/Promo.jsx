import React from "react";

const PromoSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-pink-50 via-white to-purple-50 py-20 px-6 md:px-12 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-pink-200 rounded-full filter blur-3xl opacity-30 -translate-x-20 -translate-y-20"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-200 rounded-full filter blur-3xl opacity-30 translate-x-20 translate-y-20"></div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center">
          {/* Badge/Offer Tag */}
          <div className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-semibold px-4 py-2 rounded-full mb-6 shadow-md">
            Limited Time Offer
          </div>
          
          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
            Unleash Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">Inner Glow</span>
          </h2>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-8 leading-relaxed">
            Discover our newest makeup collection designed to enhance your natural beauty. 
            From vibrant eyeshadow palettes to luxurious lipsticks, we have everything to make you shine!
          </p>
          
          {/* Features List */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 max-w-2xl mx-auto">
            <div className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
              <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 mb-2">
                ✨
              </div>
              <span className="font-medium text-gray-900">Premium Quality</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mb-2">
                🌿
              </div>
              <span className="font-medium text-gray-900">Cruelty Free</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
              <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 mb-2">
                💫
              </div>
              <span className="font-medium text-gray-900">Vibrant Colors</span>
            </div>
          </div>
          
          {/* CTA Button */}
          <button className="group relative bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold py-4 px-10 rounded-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5">
            <span className="relative z-10">Shop the Collection</span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          
          {/* Additional text */}
          <p className="text-sm text-gray-500 mt-6">
            Free shipping on orders over $50
          </p>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;