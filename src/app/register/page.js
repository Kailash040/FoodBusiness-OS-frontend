
"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
    registerRequest,
} from "../../../redux/slices/authSlice";

export default function RegisterPage() {
    const dispatch = useDispatch();
    const router = useRouter();

    const {
        user,
        isAuthenticated,
        loading,
        error,
    } = useSelector((state) => state.auth);

    const [form, setForm] = useState({
        name: "",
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

        dispatch(registerRequest(form));
    };

    return (
        <main className="auth-container">
            <div className="auth-card">

                <h1>Create Account</h1>

                <p>Register to access your dashboard.</p>

                <form onSubmit={handleSubmit}>

                    <label>Full Name</label>

                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                name: e.target.value,
                            })
                        }
                        required
                    />

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                email: e.target.value,
                            })
                        }
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Minimum 8 characters"
                        minLength={8}
                        value={form.password}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                password: e.target.value,
                            })
                        }
                        required
                    />

                    {error && (
                        <p className="error">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Creating Account..." : "Register"}
                    </button>

                </form>

                <p>
                    Already have an account?{" "}
                    <Link href="/login">Login</Link>
                </p>

            </div>
        </main>
    );
}
