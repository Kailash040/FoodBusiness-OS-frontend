"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginRequest } from "../../../redux/slices/authSlice";

export default function LoginPage() {
    const dispatch = useDispatch();
    const router = useRouter();

    const { user, isAuthenticated, loading, error } =
        useSelector((state) => state.auth);

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    useEffect(() => {
        if (isAuthenticated && user) {
            router.replace("/welcome");
        }
    }, [isAuthenticated, user, router]);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginRequest(form));
    };

    return (
        <main className="auth-container">
            <div className="auth-card">
                <h1>Welcome Back</h1>
                <p>Login to access your dashboard.</p>

                <form onSubmit={handleSubmit}>
                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                        }
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={form.password}
                        onChange={(e) =>
                            setForm({ ...form, password: e.target.value })
                        }
                        required
                    />
                    <div>

                        <p>
                            Don't have an account?{" "}
                            <Link href="/register">Create Account</Link>
                        </p>
                    </div>
                    {error && <p className="error">{error}</p>}

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
            </div>
        </main>
    );
}
