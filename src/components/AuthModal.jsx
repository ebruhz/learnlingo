import { useState } from "react";
import { registerUser, loginUser } from "../services/authService";
import "./AuthModal.css";

function AuthModal({ onClose }) {
    const [isRegister, setIsRegister] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (isRegister) {
                await registerUser(email, password);
            } else {
                await loginUser(email, password);
            }

            onClose();
        } catch (error) {
            setError(error.message);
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
                >
                    &times;
                </button>

                <h2>{isRegister ? "Registration" : "Log In"}</h2>

                <p>
                    {isRegister
                        ? "Create an account to start learning languages."
                        : "Welcome back! Please enter your details."}
                </p>

                <form onSubmit={handleSubmit}>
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