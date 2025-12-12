// src/store/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { saveToken, getToken, removeToken } from '../utils/storage';

// Async action to rehydrate token from storage when app starts
export const rehydrateAuth = createAsyncThunk('auth/rehydrate', async () => {
    const token = await getToken();
    return token;
});

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        token: null,
        loading: false,
        error: null,
    },
    reducers: {
        setToken: (state, action) => {
            state.token = action.payload;
            state.error = null;
        },
        clearToken: (state) => {
            state.token = null;
            state.error = null;
        },
        setError: (state, action) => {
            state.error = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(rehydrateAuth.pending, (state) => {
                state.loading = true;
            })
            .addCase(rehydrateAuth.fulfilled, (state, action) => {
                state.loading = false;
                state.token = action.payload;
            })
            .addCase(rehydrateAuth.rejected, (state) => {
                state.loading = false;
            });
    },
});

export const { setToken, clearToken, setError } = authSlice.actions;

// Thunks to handle login side effects
export const persistTokenAndSet = (token) => async (dispatch) => {
    await saveToken(token);
    dispatch(setToken(token));
};

export const logout = () => async (dispatch) => {
    await removeToken();
    dispatch(clearToken());
};

export default authSlice.reducer;
