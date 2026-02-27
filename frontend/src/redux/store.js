import { configureStore } from "@reduxjs/toolkit";
import authApi from "./Feater/auth/authApi";
import authSlice from "./Feater/auth/authSlice";
import cartSlice from "./Feater/Cart/cartSlice"
import productApi from "./Feater/Product/productApi";
import reviewApi from "./Feater/reviews/reviewApi";
import categoryApi from "./Feater/category/categoryApi";
const store = configureStore({
    reducer:{
        [authApi.reducerPath]:authApi.reducer,
        [productApi.reducerPath]:productApi.reducer,
        [reviewApi.reducerPath]:reviewApi.reducer,
        [categoryApi.reducerPath]:categoryApi.reducer,
        auth: authSlice,
        cart:cartSlice,
    },
    middleware:(getDefaultMiddleware)=>getDefaultMiddleware().concat(authApi.middleware,productApi.middleware,reviewApi.middleware,categoryApi.middleware)
});
export default store;