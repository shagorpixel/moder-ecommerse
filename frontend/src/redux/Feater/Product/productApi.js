import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getBaseUrl } from "../../../utlis/baseUrl";

const productApi = createApi({
    reducerPath:"productApi",
    baseQuery: fetchBaseQuery({
        baseUrl:`${getBaseUrl()}/api/product`,
        credentials:"include"
    }),
    tagTypes:["product"],
    endpoints:(builder)=>({
       fetchAllProducts:builder.query({
        query:({category,color,minPrice,maxPrice,page=1,limit=10})=>{
            const queryParams = new URLSearchParams({
                category:category || "",
                color:color || "",
                minPrice: minPrice || "",
                maxPrice: maxPrice || "",
                page:page.toString(),
                limit:limit.toString()
            })
            return `/?${queryParams}`
        },
        providesTags:["product"]
       }),
       fetchProductById:builder.query({
        query:(id)=>`/${id}`,
        providesTags:(result,error,id)=>[{type:"product",id}]
       }),
       addProduct:builder.mutation({
        query:(newProduct)=>({
            url:"/create",
            method:"POST",
            body:newProduct
        }),
        invalidatesTags:["product"]
       }),
       updateProduct:builder.mutation({
        query:({id,data})=>({
            url:`/updates/${id}`,
            method:"PUT",
            body:data
        }),
        invalidatesTags:["product"]
       }),
       deleteProduct:builder.mutation({
        query:(id)=>({
            method:"DELETE",
            urld:`/delete/${id}`
        }),
        invalidatesTags:(result,error,id)=>[{type:"product",id}]
       })  
    })
})
export const {useFetchAllProductsQuery,useFetchProductByIdQuery,useAddProductMutation,useUpdateProductMutation,useDeleteProductMutation} = productApi;
export default productApi