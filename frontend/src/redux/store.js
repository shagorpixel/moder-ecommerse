import { configureStore } from "@reduxjs/toolkit";
import authApi from "./Feater/auth/authApi";
import authSlice from "./Feater/auth/authSlice";
import productApi from "./Feater/Product/productApi";
import reviewApi from "./Feater/reviews/reviewApi";
const store = configureStore({
    reducer:{
        [authApi.reducerPath]:authApi.reducer,
        [productApi.reducerPath]:productApi.reducer,
        [reviewApi.reducerPath]:reviewApi.reducer,
        auth: authSlice
    },
    middleware:(getDefaultMiddleware)=>getDefaultMiddleware().concat(authApi.middleware,productApi.middleware,reviewApi.middleware)
});
export default store;