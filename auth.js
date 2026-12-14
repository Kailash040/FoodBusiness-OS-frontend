
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const {
    handlers,
    auth,
    signIn,
    signOut,
} = NextAuth({
    providers: [
        Google({
            clientId: process.env.AUTH_GOOGLE_ID,
            clientSecret: process.env.AUTH_GOOGLE_SECRET,
        }),
    ],

    session: {
        strategy: "jwt",
    },

    callbacks: {
        async signIn({ account, profile }) {
            if (account?.provider === "google") {
                return Boolean(
                    profile?.email &&
                    profile?.email_verified
                );
            }

            return true;
        },

        async jwt({ token, account }) {
            // First Google sign-in only
            if (
                account?.provider === "google" &&
                account.id_token
            ) {
                try {
                    const response = await fetch(
                        `${process.env.BACKEND_API_URL}/auth/google`,
                        {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify({
                                idToken: account.id_token,
                            }),
                        }
                    );

                    if (!response.ok) {
                        throw new Error("Backend Google login failed");
                    }

                    const data = await response.json();

                    token.backendUserId = data.user.id;
                } catch (error) {
                    console.error("Google backend sync failed");
                    token.backendAuthError = true;
                }
            }

            return token;
        },

        async session({ session, token }) {
            session.user.id = token.backendUserId || null;
            session.backendAuthError =
                Boolean(token.backendAuthError);

            return session;
        },
    },

    pages: {
        signIn: "/login",
    },
});
