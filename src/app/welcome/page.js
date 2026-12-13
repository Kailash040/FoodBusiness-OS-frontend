"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import {
    getMeRequest,
    logoutRequest,
} from "../../../redux/slices/authSlice";

export default function WelcomePage() {
    const dispatch = useDispatch();
    const router = useRouter();

    const {
        user,
        isAuthenticated,
        initialized,
        loading,
        error,
    } = useSelector((state) => state.auth);

    useEffect(() => {
        if (!initialized) {
            dispatch(getMeRequest());
        }
    }, [initialized, dispatch]);

    useEffect(() => {
        if (initialized && !isAuthenticated) {
            router.replace("/login");
        }
    }, [initialized, isAuthenticated, router]);

    const handleLogout = () => {
        dispatch(logoutRequest());
    };

    if (!initialized || !isAuthenticated || !user) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <main className="welcome-container">
            <div className="welcome-card">
                <h1>Hello, {user.name}! 👋</h1>

                <p>You have successfully logged in.</p>

                <div className="user-details">
                    <p>
                        <strong>Name:</strong> {user.name}
                    </p>

                    <p>
                        <strong>Email:</strong> {user.email}
                    </p>

                    <p>
                        <strong>Status:</strong> Authenticated
                    </p>
                </div>

                {error && <p className="error">{error}</p>}

                <button onClick={handleLogout} disabled={loading}>
                    {loading ? "Logging out..." : "Logout"}
                </button>
            </div>
        </main>
    );
}
