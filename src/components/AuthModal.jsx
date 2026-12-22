
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { registerUser, loginUser } from "../services/authService";
import "./AuthModal.css";

function AuthModal({ onClose, initialMode = "login" }) {
    const navigate = useNavigate();

    const [isRegister, setIsRegister] = useState(
        initialMode === "register"
    );
    const [authError, setAuthError] = useState("");
    const [loading, setLoading] = useState(false);

    const schema = yup.object({
        name: isRegister
            ? yup.string().trim().required("Name is required.")
            : yup.string(),

        email: yup
            .string()
            .trim()
            .email("Please enter a valid email.")
            .required("Email is required."),

        password: yup
            .string()
            .required("Password is required.")
            .min(6, "Password must contain at least 6 characters."),
    });

    const {
        register,
        handleSubmit,
        clearErrors,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
        },
    });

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

    async function onSubmit(data) {
        setAuthError("");
        setLoading(true);

        try {
            if (isRegister) {
                await registerUser(
                    data.name.trim(),
                    data.email.trim(),
                    data.password
                );
            } else {
                await loginUser(
                    data.email.trim(),
                    data.password
                );
            }

            onClose();
            navigate("/");
        } catch (error) {
            const messages = {
                "auth/email-already-in-use":
                    "This email is already registered.",

                "auth/invalid-email":
                    "Please enter a valid email.",

                "auth/invalid-credential":
                    "Incorrect email or password.",

                "auth/weak-password":
                    "Password must contain at least 6 characters.",

                "auth/user-not-found":
                    "No account found with this email.",

                "auth/wrong-password":
                    "Incorrect password.",

                "auth/too-many-requests":
                    "Too many attempts. Please try again later.",
            };

            setAuthError(
                messages[error.code] ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    function handleModeChange() {
        setIsRegister((prev) => !prev);
        setAuthError("");
        clearErrors();
    }

    return (
        <div className="auth-backdrop" onClick={onClose}>
            <div
                className="auth-modal"
                onClick={(event) => event.stopPropagation()}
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

                <form onSubmit={handleSubmit(onSubmit)}>
                    {isRegister && (
                        <>
                            <label htmlFor="auth-name">Name</label>

                            <input
                                id="auth-name"
                                type="text"
                                placeholder="Name"
                                autoComplete="name"
                                {...register("name")}
                            />

                            {errors.name && (
                                <p className="auth-error">
                                    {errors.name.message}
                                </p>
                            )}
                        </>
                    )}

                    <label htmlFor="auth-email">Email</label>

                    <input
                        id="auth-email"
                        type="email"
                        placeholder="Email"
                        autoComplete="email"
                        {...register("email")}
                    />

                    {errors.email && (
                        <p className="auth-error">
                            {errors.email.message}
                        </p>
                    )}

                    <label htmlFor="auth-password">Password</label>

                    <input
                        id="auth-password"
                        type="password"
                        placeholder="Password"
                        autoComplete={
                            isRegister ? "new-password" : "current-password"
                        }
                        {...register("password")}
                    />

                    {errors.password && (
                        <p className="auth-error">
                            {errors.password.message}
                        </p>
                    )}

                    {authError && (
                        <p className="auth-error">{authError}</p>
                    )}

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
                    onClick={handleModeChange}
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
