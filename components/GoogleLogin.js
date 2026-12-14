"use client";

import { signIn } from "next-auth/react";

export default function GoogleLogin() {
    return (
        <button
            type="button"
            onClick={() =>
                signIn("google", {
                    redirectTo: "/welcome",
                })
            }
            className="google-button"
        >
            <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                width="20"
                height="20"
            />

            Continue with Google
        </button>
    );
}