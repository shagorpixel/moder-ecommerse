import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getBaseUrl } from "../../../utlis/baseUrl";

const reviewApi = createApi({
    reducerPath:"reviewApi",
    baseQuery:fetchBaseQuery({
        baseUrl:`${getBaseUrl()}/api/review`,
        credentials:"include"
    }),
    tagTypes:["review"],
    endpoints:(builder)=>({
        getReviewById:builder.query({
            query:(userId)=>`/${userId}`,
            providesTags:["review"]
        }),
        createReview:builder.mutation({
            query:(newReview)=>({
                url:'/create',
                method:"POST",
                body:newReview
            }),
            invalidatesTags:(result,error,postId)=>[{type:"review",id:postId}]
        })
    })
})
export const {useGetReviewByIdQuery,useCreateReviewMutation} =  reviewApi;
export default reviewApi;