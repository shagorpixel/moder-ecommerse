import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  products: [],
  selectedItems: 0,
  totalPrice: 0,
};
const getTotal = (products) => {
  const selectedItems = products.reduce(
    (total, product) => product.quantity + total,
    0,
  );
  const totalPrice = products.reduce(
    (price, product) => product.price*product.quantity + price,
    0,
  );
  return { selectedItems, totalPrice };
};
const cartSlice = createSlice({
  name: "cartSlice",
  initialState: initialState,
  reducers: {
    addToCart: (state, action) => {
      const existsProduct = state.products.find(
        (product) => product._id == action.payload._id,
      );
      if (!existsProduct) {
        state.products.push({ ...action.payload, quantity: 1 });
      } else {
        alert("Product is Already Added");
      }
      const { selectedItems, totalPrice } = getTotal(state.products);
      ((state.selectedItems = selectedItems), (state.totalPrice = totalPrice));
    },
    updateQuantity: (state, action) => {
      const product = state.products.find(
        (product) => (product._id == action.payload.id),
      );
     
      if (action.payload.type == "increment") {
        product.quantity +=1;
      }
      if (action.payload.type == "decrement") {
        product.quantity -=1;
        if(product.quantity<=1){
            product.quantity =1;
        }
      }
      const { selectedItems, totalPrice } = getTotal(state.products);
      ((state.selectedItems = selectedItems), (state.totalPrice = totalPrice));
    },
    removeProduct:(state,action)=>{
        state.products = state.products.filter(product=>product._id != action.payload)
    }
  },
});

export const { addToCart, updateQuantity,removeProduct } = cartSlice.actions;
export default cartSlice.reducer;
