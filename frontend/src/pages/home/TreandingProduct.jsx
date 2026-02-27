import React, { useState } from "react";
import productsData from "../../data/data";
import { HiOutlineSparkles, HiOutlineArrowRight } from "react-icons/hi";
import ProductsCards from "../shop/ProductsCards";
import { useFetchAllProductsQuery } from "../../redux/Feater/Product/productApi";

const TreandingProduct = () => {

  const [visibleProducts,setVisibleProducts] = useState(4);

  const {
    data:response,
    isLoading,
    error,
  } = useFetchAllProductsQuery({limit:visibleProducts});
  const products = response?.data.products;

  // Get top trending products (highest rated and in stock)
  
  const loadMoreHandeler = ()=>{
    setVisibleProducts(prev=>prev+4);
  }

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/10 to-secondary/10 px-4 py-2 rounded-full mb-4">
            <HiOutlineSparkles className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-gray-700">
              Trending Now
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Trending{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Products
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the most popular and highly-rated products loved by our customers
          </p>
        </div>

        <ProductsCards products={products} />

        {/* Bottom CTA */}
        <div className="text-center">
          {visibleProducts<productsData.length &&
          <button className="inline-flex items-center space-x-3 bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors shadow-xl group cursor-pointer" onClick={loadMoreHandeler}>
            <span>Load More</span>
            <HiOutlineArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button> }
        
          <p className="text-sm text-gray-500 mt-4">
            Free shipping on all orders over $50
          </p>
        </div>
      </div>
    </section>
  );
};

export default TreandingProduct;
