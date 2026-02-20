import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getBaseUrl } from "../../../utlis/baseUrl";

const categoryApi = createApi({
    reducerPath:'categoryApi',
    baseQuery:fetchBaseQuery({
        baseUrl:`${getBaseUrl()}/api/category`,
        credentials:"include"
    }),
    endpoints: (builder) => ({
        getAllCategory: builder.query({
            query: () => '/'
        })
    })
})

export const { useGetAllCategoryQuery } = categoryApi;
export default categoryApi;

