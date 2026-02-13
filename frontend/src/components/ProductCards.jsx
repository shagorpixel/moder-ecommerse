import React from "react";
import { HiOutlineHeart, HiOutlineShoppingBag, HiOutlineStar } from "react-icons/hi";

const ProductCards = ({ product }) => {
  return (
    <div className="group relative bg-white rounded-2xl shadow-md overflow-hidden transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden bg-gray-100">
        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-4 left-4 z-20 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            -{product.discount}%
          </div>
        )}

        {/* Stock Status */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-15">
            <span className="text-white font-bold text-lg">Out of Stock</span>
          </div>
        )}

        {/* Wishlist Button */}
        <button className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-white transition-all group-hover:scale-110">
          <HiOutlineHeart className="h-5 w-5 text-gray-700 hover:text-red-500" />
        </button>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
          {product.category}
        </p>

        {/* Product Name */}
        <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-1 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <HiOutlineStar
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600">({product.rating})</span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2 mb-4">
          <span className="text-lg font-bold text-gray-900">${product.price}</span>
          {product.oldPrice && (
            <span className="text-sm text-gray-500 line-through">
              ${product.oldPrice}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          disabled={!product.inStock}
          className={`w-full py-2 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-300
            ${
              product.inStock
                ? "bg-primary text-white hover:bg-primary/90 shadow-md shadow-primary/30"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
        >
          <HiOutlineShoppingBag className="h-5 w-5" />
          <span>{product.inStock ? "Add to Cart" : "Out of Stock"}</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCards;
