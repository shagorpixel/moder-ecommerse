import { createSlice } from "@reduxjs/toolkit";
const loadTokenFromLocalStorage = ()=>{
    try{
        const existUser = localStorage.getItem("user");
        if(!existUser){
            return null;
        }else{
            return JSON.parse(existUser);
        }
    }catch(error){
        return null;
    }
}
const initialState = {
    user:loadTokenFromLocalStorage()
}
const authSlice = createSlice({
    name:"authSlice",
    initialState,
    reducers:{
        setUser:(state,action)=>{
            state.user = action.payload.user;
            localStorage.setItem("user",JSON.stringify(action.payload.user));
        },
        logOutUser:(state)=>{
            state.user = null;
            localStorage.removeItem("user");
        }
    }
})

export const {setUser,logOutUser} = authSlice.actions;
export default authSlice.reducer;