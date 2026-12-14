"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

import Link from "next/link";
import { loginRequest } from "../../../redux/slices/authSlice";
import GoogleLogin from "../../../components/GoogleLogin";

export default function LoginPage() {
    const dispatch = useDispatch();
    const router = useRouter();
    const { data: session, status } = useSession();
    const { user, isAuthenticated, loading, error } =
        useSelector((state) => state.auth);

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    // useEffect(() => {
    //     if (isAuthenticated && user) {
    //         router.replace("/welcome");
    //     }
    // }, [isAuthenticated, user, router]);

    // 
    useEffect(() => {
        if (status === "authenticated") {
            router.replace("/welcome");
        }
    }, [status, router]);

    if (status === "loading") {
        return <p>Loading...</p>;
    }
    // 
    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginRequest(form));
    };

    return (
        <main className="auth-container">
            <div className="auth-card">
                <h1>Welcome Back</h1>

                <p>Login to your account</p>

                <GoogleLogin />

                <div className="divider">
                    OR
                </div>

                <Link href="/register">
                    Create an account
                </Link>
            </div>
        </main>
    );
}
