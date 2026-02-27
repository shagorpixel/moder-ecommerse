import React, { useState } from "react";

import {
  HiOutlineStar,
  HiOutlineHeart,
  HiOutlineShoppingCart,
  HiOutlineTruck,
  HiOutlineRefresh,
  HiOutlineShieldCheck,
} from "react-icons/hi";
import { useFetchProductByIdQuery } from "../../redux/Feater/Product/productApi";
import { useParams } from "react-router-dom";
import Rating from "../shop/Rating";
import ReviewsSection from "./ReviewsSection";
import PostReview from "./PostReview";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/Feater/Cart/cartSlice";

const SingleProductPage = () => {
  // product data for design
  const productId = useParams().id;
  const { data: response, isLoading } = useFetchProductByIdQuery(productId);
  const product = response?.data.product;
  const reviews = response?.data.reviews;

  // Related products data
  const relatedProducts = [
    {
      id: 1,
      name: "Floral Summer Dress",
      price: 59.99,
      oldPrice: 79.99,
      image:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      rating: 4.7,
    },
    {
      id: 2,
      name: "Elegant Evening Gown",
      price: 129.99,
      oldPrice: 159.99,
      image:
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      rating: 4.9,
    },
    {
      id: 3,
      name: "Casual Maxi Dress",
      price: 69.99,
      oldPrice: 89.99,
      image:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      rating: 4.5,
    },
    {
      id: 4,
      name: "Printed Summer Dress",
      price: 54.99,
      oldPrice: 69.99,
      image:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      rating: 4.6,
    },
  ];
  const [isReviewPopupOpen,setIsReviewPopUpOpen] = useState(false);
  const { refetch } = useFetchProductByIdQuery(productId, {
  skip: !productId
});
  const closereviewPopup = ()=>{
    setIsReviewPopUpOpen(false);
  }
//Add To Cart
const dispatch = useDispatch();
const handleAddToCart = (product)=>{
  dispatch(addToCart(product))
}
  return isLoading ? (
    <h2>Loading</h2>
  ) : (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-500">
          <span className="hover:text-primary cursor-pointer">Home</span> /{" "}
          <span className="hover:text-primary cursor-pointer">Shop</span> /{" "}
          <span className="hover:text-primary cursor-pointer">
            {product.category.name}
          </span>{" "}
          / <span className="text-gray-900 font-medium">{product.name}</span>
        </div>

        {/* Main Product Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-10">
            {/* Left Side - Product Images */}
            <div>
              {/* Main Image */}
              <div className="relative h-96 lg:h-[500px] rounded-xl overflow-hidden mb-4 bg-gray-100">
                <img
                  src={product.image}
                  className="w-full h-full object-cover"
                />
                {/* Sale Badge */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full text-sm font-bold">
                  Sale -20%
                </div>
              </div>

              {/* Thumbnail Images */}
              {/* <div className="grid grid-cols-4 gap-3">
                {product.images.map((image, index) => (
                  <div
                    key={index}
                    className="h-20 rounded-lg overflow-hidden cursor-pointer border-2 hover:border-primary transition"
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>  */}
            </div>

            {/* Right Side - Product Details */}
            <div>
              {/* Category */}
              <p className="text-primary font-medium text-sm mb-2">
                {product.category.name}
              </p>

              {/* Title */}
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <Rating rating={product.rating} />

              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl font-bold text-gray-900">
                  {product.price}$
                </span>
                <span className="text-lg text-gray-400 line-through ml-3">
                  {product.oldPrice ? product.oldPrice : "N/A"}
                </span>
              </div>

              {/* Short Description */}
              <p className="text-gray-600 leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Quantity and Add to Cart */}
              <div className="flex items-center space-x-4 mb-6">
                
                <button onClick={()=>handleAddToCart(product)} className="flex-1 cursor-pointer bg-gradient-to-r from-primary to-secondary text-white py-3 px-6 rounded-lg font-semibold hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center space-x-2">
                  <HiOutlineShoppingCart className="h-5 w-5" />
                  <span>Add to Cart</span>
                </button>
              </div>

              {/* Product Meta */}
              {/* <div className="border-t border-gray-200 pt-6 space-y-2">
                <p className="text-sm text-gray-600">
                  <span className="font-medium">SKU:</span> {product.sku}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Availability:</span>{" "}
                  <span
                    className={
                      product.inStock ? "text-green-600" : "text-red-600"
                    }
                  >
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </p>
              </div> */}

              {/* Service Guarantees */}
              <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-gray-200">
                <div className="text-center">
                  <HiOutlineTruck className="h-5 w-5 text-primary mx-auto mb-2" />
                  <p className="text-xs font-medium text-gray-700">
                    Free Shipping
                  </p>
                </div>
                <div className="text-center">
                  <HiOutlineRefresh className="h-5 w-5 text-secondary mx-auto mb-2" />
                  <p className="text-xs font-medium text-gray-700">
                    30 Day Returns
                  </p>
                </div>
                <div className="text-center">
                  <HiOutlineShieldCheck className="h-5 w-5 text-primary mx-auto mb-2" />
                  <p className="text-xs font-medium text-gray-700">
                    Secure Payment
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Product Description Section */}
          <div className="border-t border-gray-200 p-6 lg:p-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Product Description
            </h2>
            <div className="prose max-w-none">
              <p className="text-gray-600 leading-relaxed mb-4">
                {product.description}
              </p>
            </div>
          </div>
        </div>
         {/* Review Form */}
        {
          isReviewPopupOpen &&
        <PostReview closereviewPopup={closereviewPopup} product={product._id} refetch={refetch} />
        }
        <button
        onClick={()=>setIsReviewPopUpOpen(true)}
          type="button"
          className=" bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 ease-in-out transform hover:scale-[1.02] cursor-pointer"
        >
          Submit Review
        </button>
        {/* Reviews Section */}
        <ReviewsSection reviews={reviews} />

        {/* Related Products Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden p-6 lg:p-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200"
              >
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-primary to-secondary text-white px-2 py-0.5 rounded-full text-xs font-bold">
                    -20%
                  </div>
                  <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition">
                    <HiOutlineHeart className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
                <div className="p-4">
                  <p className="text-xs text-primary font-medium mb-1">
                    Women's Fashion
                  </p>
                  <h3 className="text-sm font-bold text-gray-900 mb-1 line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center space-x-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`h-3 w-3 ${star <= Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="text-xs text-gray-500 ml-1">
                      ({product.rating})
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-gray-900">
                      ${product.price}
                    </span>
                    <span className="text-xs text-gray-400 line-through">
                      ${product.oldPrice}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProductPage;
