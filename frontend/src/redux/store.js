import { configureStore } from "@reduxjs/toolkit";
import authApi from "./Feater/auth/authApi";
import authSlice from "./Feater/auth/authSlice";
const store = configureStore({
    reducer:{
        [authApi.reducerPath]:authApi.reducer,
        auth: authSlice
    },
    middleware:(getDefaultMiddleware)=>getDefaultMiddleware().concat(authApi.middleware)
});
export default store;