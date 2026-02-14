import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getBaseUrl } from "../../../utlis/baseUrl";

const authApi = createApi({
    reducerPath: "authApi",
    baseQuery:fetchBaseQuery({
        baseUrl:`${getBaseUrl()}/api/auth`,
        credentials:"include"
    }),
    
    endpoints:(build)=>({
        registerUser:build.mutation({
            query:(newUser)=>({
                url:"/register",
                method:"POST",
                body:newUser,
            })
        }),
        loginUser:build.mutation({
            query:(credentials)=>({
                url:"/login",
                method:"POST",
                body:credentials
            })
        }),
        logOutUser:build.mutation({
            query:()=>{
                return{
                    url:"/logout",
                    method:"POST",
                }
            }
        })
    })
});
export const { useRegisterUserMutation, useLoginUserMutation, useLogOutUserMutation } = authApi;
export default authApi;