import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import LogoutButton from "../../../components/LogoutButton";

export default function WelcomePage() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <WelcomeContent />
        </Suspense>
    );
}

async function WelcomeContent() {
    const session = await auth();

    if (!session) {
        redirect("/login");
    }

    if (
        session.backendAuthError ||
        !session.user?.id
    ) {
        redirect("/login?error=backend");
    }

    return (
        <main className="welcome-container">
            <div className="welcome-card">
                <h1>Welcome, {session.user.name}! 👋</h1>

                <p>Google login successful.</p>

                <p>Email: {session.user.email}</p>

                <p>Backend User ID: {session.user.id}</p>

                <LogoutButton />
            </div>
        </main>
    );
}
