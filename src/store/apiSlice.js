import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getToken } from "../utils/storage";

// 🔥 Change this to YOUR local backend IP
const BASE_URL = "https://nurrd-backend.onrender.com/api";

export const apiSlice = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({
        baseUrl: BASE_URL,
        prepareHeaders: async (headers, { getState }) => {
            const state = getState();
            const token = state.auth?.token ?? (await getToken());

            if (token) {
                headers.set("authorization", `Bearer ${token}`);
            }

            return headers;
        },
    }),
    tagTypes: ["Posts"],
    endpoints: (builder) => ({
        // --------------------------
        // AUTH LOGIN
        // --------------------------
        login: builder.mutation({
            query: (credentials) => ({
                url: "/auth/login",
                method: "POST",
                body: credentials,
            }),
        }),

        // --------------------------
        // GET ALL POSTS
        // --------------------------
        fetchPosts: builder.query({
            query: () => "/posts",
            providesTags: (result) =>
                result
                    ? [
                        ...result.map(({ _id }) => ({ type: "Posts", id: _id })),
                        { type: "Posts", id: "LIST" },
                    ]
                    : [{ type: "Posts", id: "LIST" }],
        }),

        // --------------------------
        // GET SINGLE POST
        // --------------------------
        fetchPostById: builder.query({
            query: (id) => `/posts/${id}`,
            providesTags: (result, error, id) => [{ type: "Posts", id }],
        }),

        // --------------------------
        // CREATE POST
        // --------------------------
        createPost: builder.mutation({
            query: (post) => ({
                url: "/posts",
                method: "POST",
                body: post,
            }),
            invalidatesTags: [{ type: "Posts", id: "LIST" }],
        }),

        // --------------------------
        // UPDATE POST
        // --------------------------
        updatePost: builder.mutation({
            query: ({ id, ...patch }) => ({
                url: `/posts/${id}`,
                method: "PATCH",
                body: patch,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: "Posts", id },
                { type: "Posts", id: "LIST" },
            ],
        }),
    }),
});

export const {
    useLoginMutation,
    useFetchPostsQuery,
    useFetchPostByIdQuery,
    useCreatePostMutation,
    useUpdatePostMutation,
} = apiSlice;
