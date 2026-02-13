import React from "react";
import { HiOutlineShoppingCart } from "react-icons/hi";

const Banner = () => {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          
          {/* Left Side - Content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Summer <span className="text-blue-600">Fashion</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-6 max-w-2xl lg:mx-0 mx-auto">
              Discover the latest trends in women's fashion. Exclusive collection with up to 50% off on selected items.
            </p>
            
            {/* Features */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              <div className="flex items-center space-x-2">
                <div className="h-6 w-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700">Free Shipping</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-6 w-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700">30 Days Return</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-6 w-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700">24/7 Support</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
                Shop Now
              </button>
              <button className="px-8 py-3 bg-white text-blue-600 font-medium rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors">
                View Collection
              </button>
            </div>

            {/* Trending Badge */}
            <div className="mt-8 flex items-center justify-center lg:justify-start space-x-4">
              <span className="text-sm text-gray-500">Trending now:</span>
              <div className="flex space-x-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">Dresses</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">Handbags</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">Shoes</span>
              </div>
            </div>
          </div>

          {/* Right Side - Girl Fashion Image */}
          <div className="flex-1 relative">
            <div className="relative">
              {/* Main Image */}
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                alt="Girl Fashion"
                className="w-full h-auto rounded-2xl shadow-2xl object-cover"
              />
              
              {/* Discount Badge */}
              <div className="absolute -top-4 -right-4 bg-red-500 text-white rounded-full w-24 h-24 flex flex-col items-center justify-center shadow-lg animate-pulse">
                <span className="text-2xl font-bold">50%</span>
                <span className="text-xs">OFF</span>
              </div>

              {/* Floating Card - New Collection */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-xl p-4 max-w-[180px] hidden sm:block">
                <div className="flex items-center space-x-3">
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <HiOutlineShoppingCart className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">New Arrival</p>
                    <p className="text-sm font-bold text-gray-800">Summer Collection</p>
                    <p className="text-xs text-blue-600">200+ items</p>
                  </div>
                </div>
              </div>

              {/* Floating Card - Free Shipping */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-xl p-4 max-w-[180px] hidden lg:block">
                <div className="flex items-center space-x-3">
                  <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Free Shipping</p>
                    <p className="text-sm font-bold text-gray-800">On orders $50+</p>
                    <p className="text-xs text-green-600">Limited time</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Proof - Customer Count */}
            <div className="mt-8 flex items-center justify-center lg:justify-start space-x-4">
              <div className="flex -space-x-2">
                <img className="h-8 w-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Customer" />
                <img className="h-8 w-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Customer" />
                <img className="h-8 w-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Customer" />
                <img className="h-8 w-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Customer" />
              </div>
              <span className="text-sm text-gray-600">
                <span className="font-bold text-gray-900">2.5k+</span> happy customers
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;