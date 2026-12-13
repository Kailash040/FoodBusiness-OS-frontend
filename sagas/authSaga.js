import { call, put, takeLatest } from "redux-saga/effects";

import {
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
} from "../redux/slices/authSlice";
import { registerAPI } from "../services/authApi";

import {
    loginAPI,
    getMeAPI,
    logoutAPI,
} from "../services/authApi";

function* loginWorker(action) {
    try {
        const response = yield call(loginAPI, action.payload);

        yield put(loginSuccess(response.user));
    } catch (error) {
        yield put(loginFailure(error.message));
    }
}

function* getMeWorker() {
    try {
        const response = yield call(getMeAPI);

        yield put(getMeSuccess(response.user));
    } catch (error) {
        yield put(getMeFailure());
    }
}

function* logoutWorker() {
    try {
        yield call(logoutAPI);
        yield put(logoutSuccess());
    } catch (error) {
        yield put(authFailure(error.message));
    }
}

function* registerWorker(action) {
    try {
        const response = yield call(
            registerAPI,
            action.payload
        );

        yield put(registerSuccess(response.user));
    } catch (error) {
        yield put(registerFailure(error.message));
    }
}

export default function* authSaga() {
    yield takeLatest(loginRequest.type, loginWorker);
    yield takeLatest(getMeRequest.type, getMeWorker);
    yield takeLatest(logoutRequest.type, logoutWorker);
    yield takeLatest(
        registerRequest.type,
        registerWorker
    )
}