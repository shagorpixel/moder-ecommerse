import React from "react";
import { HiOutlineShoppingBag, HiOutlineClock } from "react-icons/hi";
import { Link } from "react-router-dom";

const DealsSection = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Left Side - Content */}
            <div className="p-8 lg:p-12 bg-gradient-to-br from-gray-50 to-white">
              <div className="inline-block bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full text-sm font-bold mb-6">
                ⚡ Get Up To 20% Discount
              </div>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Deals Of <span className="text-primary">This Month</span>
              </h2>
              
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our Women's Fashion Deals of the Month are here to make your style dreams 
                a reality without breaking the bank. Discover a curated collection of 
                exquisite clothing, accessories, and footwear.
              </p>
              
              <Link to="/shop" className="inline-flex items-center space-x-3 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30">
                <HiOutlineShoppingBag className="h-5 w-5" />
                <span>Shop The Deals</span>
              </Link>
            </div>

            {/* Right Side - Timer */}
            <div className="p-8 lg:p-12 bg-gradient-to-br from-primary/5 to-secondary/5">
              <div className="flex items-center space-x-3 mb-8">
                <HiOutlineClock className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold text-gray-900">Hurry Up!</h3>
              </div>

              <div className="grid grid-cols-4 gap-3 mb-8">
                <div className="text-center bg-white rounded-xl p-4 shadow-md">
                  <div className="text-3xl lg:text-4xl font-bold text-primary">14</div>
                  <div className="text-xs text-gray-500 mt-1">Days</div>
                </div>
                <div className="text-center bg-white rounded-xl p-4 shadow-md">
                  <div className="text-3xl lg:text-4xl font-bold text-secondary">20</div>
                  <div className="text-xs text-gray-500 mt-1">Hours</div>
                </div>
                <div className="text-center bg-white rounded-xl p-4 shadow-md">
                  <div className="text-3xl lg:text-4xl font-bold text-primary">15</div>
                  <div className="text-xs text-gray-500 mt-1">Mins</div>
                </div>
                <div className="text-center bg-white rounded-xl p-4 shadow-md">
                  <div className="text-3xl lg:text-4xl font-bold text-secondary">05</div>
                  <div className="text-xs text-gray-500 mt-1">Secs</div>
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur rounded-xl p-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">Limited Stock</span>
                  <span className="font-bold text-primary">78% Sold</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" style={{ width: '78%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DealsSection;