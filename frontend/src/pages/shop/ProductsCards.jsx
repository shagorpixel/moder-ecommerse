import React from 'react'
import Rating from './Rating'
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/Feater/Cart/cartSlice';

const ProductsCards = ({ products }) => {
  const dispatch = useDispatch();
  const handleAddToCart = (product)=>{
    dispatch(addToCart(product))
  }
  
  if (!products || products.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <p className="text-center text-gray-500">No products found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product._id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
            {/* Product Image */}
            <Link to={`/product/${product._id}`} className="w-full h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
              <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
            </Link>

            {/* Product Info */}
            <div className="p-4">
              <Link to={`/product/${product._id}`}>
                <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>

              {/* Rating */}
              <Rating rating={product.rating} />

              {/* Price */}
              <div className="mt-3 flex items-center justify-between">
                <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                {product.oldPrice && <s className="text-gray-500 ml-2">${product.oldPrice}</s>}
              </div>
              </Link>

              {/* Add to Cart Button */}
              <button onClick={()=>handleAddToCart(product)} className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition-colors">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsCards
