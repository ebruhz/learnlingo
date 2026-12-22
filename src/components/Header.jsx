
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/authService";
import AuthModal from "./AuthModal";

import "./Header.css";
import ukraineIcon from "../assets/ukraine.png";
import loginIcon from "../assets/login.png";

function Header() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [authMode, setAuthMode] = useState("login");

    const { user } = useAuth();

    function openModal(mode) {
        setAuthMode(mode);
        setIsModalOpen(true);
    }

    async function handleLogout() {
        try {
            await logoutUser();
        } catch (error) {
            console.error("Logout failed:", error);
        }
    }

    const userName = user?.displayName || user?.email || "User";
    const userInitial = userName.charAt(0).toUpperCase();

    return (
        <>
            <header className="site-header">
                <div className="header-container">
                    <Link to="/" className="logo">
                        <img src={ukraineIcon} alt="" />
                        <span>LearnLingo</span>
                    </Link>

                    <nav className="main-nav">
                        <Link to="/">Home</Link>
                        <Link to="/teachers">Teachers</Link>
                        {user && <Link to="/favorites">Favorites</Link>}
                    </nav>

                    <div className="header-actions">
                        {user ? (
                            <div className="user-actions">
                                <div className="user-avatar">
                                    {userInitial}
                                </div>

                                <span className="user-name" title={userName}>
                                    {userName}
                                </span>

                                <button
                                    type="button"
                                    className="logout-button"
                                    onClick={handleLogout}
                                >
                                    <span className="logout-icon">↗</span>
                                    Log out
                                </button>
                            </div>
                        ) : (
                            <>
                                <button
                                    type="button"
                                    className="login-button"
                                    onClick={() => openModal("login")}
                                >
                                    <img src={loginIcon} alt="" />
                                    Log in
                                </button>

                                <button
                                    type="button"
                                    className="registration-button"
                                    onClick={() => openModal("register")}
                                >
                                    Registration
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {isModalOpen && (
                <AuthModal
                    onClose={() => setIsModalOpen(false)}
                    initialMode={authMode}
                />
            )}
        </>
    );
}

export default Header;
