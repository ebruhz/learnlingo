import { useEffect, useState } from "react";
import { registerUser, loginUser } from "../services/authService";
import "./AuthModal.css";

function AuthModal({ onClose, initialMode = "login" }) {
    const [isRegister, setIsRegister] = useState(initialMode === "register");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        function handleKeyDown(event) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (isRegister) {
                await registerUser(name, email, password);
            } else {
                await loginUser(email, password);
            }

            onClose();
        } catch (error) {
            const messages = {
                "auth/email-already-in-use": "This email is already registered.",
                "auth/invalid-email": "Please enter a valid email.",
                "auth/invalid-credential": "Incorrect email or password.",
                "auth/weak-password": "Password must contain at least 6 characters.",
                "auth/user-not-found": "No account found with this email.",
                "auth/wrong-password": "Incorrect password.",
            };

            setError(messages[error.code] || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-backdrop" onClick={onClose}>
            <div
                className="auth-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    className="auth-close"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    &times;
                </button>

                <h2>{isRegister ? "Registration" : "Log In"}</h2>

                <p>
                    {isRegister
                        ? "Thank you for your interest in our platform! Please provide your information."
                        : "Welcome back! Please enter your credentials to access your account."}
                </p>

                <form onSubmit={handleSubmit}>
                    {isRegister && (
                        <>
                            <label htmlFor="auth-name">Name</label>
                            <input
                                id="auth-name"
                                type="text"
                                placeholder="Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </>
                    )}

                    <label htmlFor="auth-email">Email</label>
                    <input
                        id="auth-email"
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label htmlFor="auth-password">Password</label>
                    <input
                        id="auth-password"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={6}
                    />

                    {error && <p className="auth-error">{error}</p>}

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Please wait..."
                            : isRegister
                                ? "Sign Up"
                                : "Log In"}
                    </button>
                </form>

                <button
                    type="button"
                    className="auth-switch"
                    onClick={() => {
                        setIsRegister((prev) => !prev);
                        setError("");
                    }}
                >
                    {isRegister
                        ? "Already have an account? Log In"
                        : "Don't have an account? Sign Up"}
                </button>
            </div>
        </div>
    );
}

export default AuthModal;