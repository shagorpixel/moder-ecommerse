import React from "react";
import { FiShoppingCart, FiTrash2, FiX, FiPlus, FiMinus } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { removeProduct, updateQuantity } from "../redux/Feater/Cart/cartSlice";

const CartSidebar = ({ setIsCartSideberOpen }) => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  //Handle Quentity
 const handleUpdateQuentity=(type,id)=>{
    dispatch(updateQuantity({type,id}))
  }
  //handle remove Product Form Cart Function
  const handleRemoveProduct = (id)=>{
    dispatch(removeProduct(id))
  }

  return (
    <div className="fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 flex flex-col">
      
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b">
        <div className="flex items-center gap-2">
          <FiShoppingCart className="w-5 h-5 text-gray-700" />
          <h2 className="text-lg font-semibold text-gray-800">Your Cart</h2>
        </div>
        <button
          onClick={() => setIsCartSideberOpen(false)}
          className="text-gray-400 hover:text-gray-600 cursor-pointer"
        >
          <FiX className="w-5 h-5" />
        </button>
      </div>

      {/* Cart Items (Scrollable Area) */}
      <div className="flex-1 p-5 overflow-y-auto">
        {cart.products.length === 0 ? (
          <p className="text-gray-700 font-semibold text-center">
            No Product Available
          </p>
        ) : (
          cart.products.map((product) => (
            <div
              key={product._id}
              className="flex items-start gap-4 pb-5 border-b"
            >
              {/* Product Image */}
              <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0">
                <img src={product.image} alt="" />
              </div>

              {/* Product Details */}
              <div className="flex-1">
                <h3 className="font-medium text-gray-800 mb-1">
                  {product.name}
                </h3>

                <p className="text-gray-600 font-semibold mb-3">
                  ${product.price}
                </p>

                {/* Quantity + Remove */}
                <div className="flex items-center justify-between">
                  
                  {/* Quantity Controls */}
                  <div  className="flex items-center border rounded-lg">
                    <button onClick={()=>handleUpdateQuentity("decrement",product._id)} className="p-1.5 hover:bg-gray-100 transition-colors rounded-l-lg cursor-pointer">
                      <FiMinus className="w-4 h-4 text-gray-600" />
                    </button>

                    <span className="w-8 text-center font-medium text-gray-700">
                      {product.quantity}
                    </span>

                    <button onClick={()=>handleUpdateQuentity("increment",product._id)} className="p-1.5 hover:bg-gray-100 transition-colors rounded-r-lg cursor-pointer">
                      <FiPlus className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>

                  {/* Remove */}
                  <button onClick={()=>handleRemoveProduct(product._id)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-500 transition-colors">
                    <FiTrash2 className="w-4 h-4" />
                    <span>Remove</span>
                  </button>

                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Order Summary */}
      <div className="border-t p-5">
        <h3 className="font-semibold text-gray-800 mb-4">Order Summary</h3>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 font-bold">Selected Items :</span>
            <span className="font-medium text-gray-800">
              {cart.selectedItems}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-gray-600 font-bold">Total Price :</span>
            <span className="font-medium text-gray-800">
              ${cart.totalPrice.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <button className="w-full bg-white border-2 border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2.5 px-4 rounded-lg transition-colors">
            Clear Cart
          </button>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors">
            Proceed Checkout
          </button>
        </div>
      </div>

    </div>
  );
};

export default CartSidebar;