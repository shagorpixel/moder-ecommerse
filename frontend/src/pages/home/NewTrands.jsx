import React from "react";
import { HiOutlineArrowRight, HiOutlineSparkles, HiOutlineHeart, HiOutlineShoppingBag } from "react-icons/hi";

const NewTrands = () => {
  const trends = [
    {
      id: 1,
      year: "2023",
      title: "Women's Shirt",
      description: "Elegant & Sophisticated",
      action: "Discover Collection",
      image: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: <HiOutlineSparkles className="h-5 w-5" />,
      color: "primary",
      items: "24 items"
    },
    {
      id: 2,
      year: "2023",
      title: "Women's Dresses",
      description: "Floral & Romantic",
      action: "Discover Collection",
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: <HiOutlineHeart className="h-5 w-5" />,
      color: "secondary",
      items: "36 items"
    },
    {
      id: 3,
      year: "2023",
      title: "Women's Casuals",
      description: "Comfort & Style",
      action: "Discover Collection",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: <HiOutlineShoppingBag className="h-5 w-5" />,
      color: "primary",
      items: "18 items"
    }
  ];

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/10 to-secondary/10 px-4 py-2 rounded-full mb-6">
            <HiOutlineSparkles className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-gray-700">Trending Now</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Shop The{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              2023 Collection
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the season's most coveted styles, curated just for you
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {trends.map((trend, index) => (
            <div
              key={trend.id}
              className="group relative bg-white rounded-3xl shadow-xl overflow-hidden transform hover:-translate-y-2 transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative h-80 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10`}></div>
                <img
                  src={trend.image}
                  alt={trend.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Year Badge */}
                <div className="absolute top-6 left-6 z-20">
                  <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold text-gray-900 shadow-lg">
                    {trend.year} Trend
                  </span>
                </div>

                {/* Icon Badge */}
                <div className={`absolute top-6 right-6 z-20 w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg
                  ${trend.color === 'primary' ? 'bg-primary' : 'bg-secondary'} text-white`}>
                  {trend.icon}
                </div>

                {/* Items Count */}
                <div className="absolute bottom-6 left-6 z-20">
                  <span className="text-white/90 text-sm font-medium">
                    {trend.items}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {trend.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {trend.description}
                </p>

                {/* Features */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${trend.color === 'primary' ? 'bg-primary' : 'bg-secondary'}`}></div>
                    <span className="text-sm text-gray-500">New Arrivals</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${trend.color === 'primary' ? 'bg-primary' : 'bg-secondary'}`}></div>
                    <span className="text-sm text-gray-500">Limited Stock</span>
                  </div>
                </div>

                {/* Action Button */}
                <button className={`w-full py-4 px-6 rounded-xl font-semibold flex items-center justify-center space-x-3 
                  transition-all duration-300 group/btn
                  ${trend.color === 'primary' 
                    ? 'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/30' 
                    : 'bg-secondary text-white hover:bg-secondary/90 shadow-lg shadow-secondary/30'}`}
                >
                  <span>{trend.action}</span>
                  <HiOutlineArrowRight className="h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>

                {/* Decorative Line */}
                <div className={`absolute bottom-0 left-0 w-full h-1 ${trend.color === 'primary' ? 'bg-primary' : 'bg-secondary'} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
              </div>

              {/* Hover Overlay Effect */}
              <div className={`absolute inset-0 border-2 border-transparent group-hover:border-${trend.color === 'primary' ? 'primary' : 'secondary'} rounded-3xl transition-all duration-300 pointer-events-none`}></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="inline-flex items-center space-x-3 bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors shadow-xl group">
            <span>Explore All Collections</span>
            <HiOutlineArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-sm text-gray-500 mt-4">
            Free shipping on all orders over $50
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewTrands;