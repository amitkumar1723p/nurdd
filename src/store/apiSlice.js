// src/store/apiSlice.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getToken } from '../utils/storage'; // fallback token getter

// We use two bases: one for posts (jsonplaceholder) and login (reqres) via absolute URLs.
// For simplicity we'll use full URLs in endpoints.

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        // default base; we will use absolute URLs in endpoints
        baseUrl: '/',
        prepareHeaders: async (headers, { getState }) => {
            // try to read token from Redux store first
            const state = getState();
            const token = state.auth?.token ?? (await getToken());
            if (token) {
                headers.set('authorization', `Bearer ${token}`);
            }
            return headers;
        },
    }),
    tagTypes: ['Posts'],
    endpoints: (builder) => ({
        // login against reqres (demo), returns { token }
        login: builder.mutation({
            query: (credentials) => ({
                url: 'https://reqres.in/api/login',
                method: 'POST',
                body: credentials,
                // reqres ignores auth header; token returned in response
            }),
        }),

        // GET posts (from jsonplaceholder)
        fetchPosts: builder.query({
            query: ({ page = 1, limit = 20 } = {}) =>
                `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`,
            providesTags: (result) =>
                result
                    ? [...result.map(({ id }) => ({ type: 'Posts', id })), { type: 'Posts', id: 'LIST' }]
                    : [{ type: 'Posts', id: 'LIST' }],
        }),

        // GET single post
        fetchPostById: builder.query({
            query: (id) => `https://jsonplaceholder.typicode.com/posts/${id}`,
        }),

        // create post (jsonplaceholder will return a created object)
        createPost: builder.mutation({
            query: (payload) => ({
                url: 'https://jsonplaceholder.typicode.com/posts',
                method: 'POST',
                body: payload,
            }),
            invalidatesTags: [{ type: 'Posts', id: 'LIST' }],
        }),

        // edit post
        updatePost: builder.mutation({
            query: ({ id, ...patch }) => ({
                url: `https://jsonplaceholder.typicode.com/posts/${id}`,
                method: 'PATCH',
                body: patch,
            }),
            invalidatesTags: (result, error, { id }) => [{ type: 'Posts', id }],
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
