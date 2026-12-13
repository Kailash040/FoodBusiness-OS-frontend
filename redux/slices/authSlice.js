import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    initialized: false,
    error: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        loginRequest: (state) => {
            state.loading = true;
            state.error = null;
        },

        loginSuccess: (state, action) => {
            state.loading = false;
            state.user = action.payload;
            state.isAuthenticated = true;
            state.initialized = true;
        },

        loginFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },

        getMeRequest: (state) => {
            state.loading = true;
            state.error = null;
        },

        getMeSuccess: (state, action) => {
            state.loading = false;
            state.user = action.payload;
            state.isAuthenticated = true;
            state.initialized = true;
        },

        getMeFailure: (state) => {
            state.loading = false;
            state.user = null;
            state.isAuthenticated = false;
            state.initialized = true;
        },

        logoutRequest: (state) => {
            state.loading = true;
        },

        logoutSuccess: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.loading = false;
            state.initialized = true;
            state.error = null;
        },
        registerRequest: (state) => {
            state.loading = true;
            state.error = null;
        },

        registerSuccess: (state, action) => {
            state.loading = false;
            state.user = action.payload;
            state.isAuthenticated = true;
            state.initialized = true;
        },

        registerFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },

        authFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const {
    loginRequest,
    loginSuccess,
    loginFailure,
    getMeRequest,
    getMeSuccess,
    getMeFailure,
    logoutRequest,
    logoutSuccess,
    registerRequest,
    registerSuccess,
    registerFailure,
    authFailure,
} = authSlice.actions;

export default authSlice.reducer;