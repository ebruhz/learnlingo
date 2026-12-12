
import "./Header.css";
import { Link } from "react-router-dom";
import ukraineIcon from "../assets/ukraine.png";
import loginIcon from "../assets/login.png";

function Header() {
    return (
        <header className="site-header">
            <div className="header-container">
                <Link to="/" className="logo">
                    <img src={ukraineIcon} alt="Ukraine" />
                    <span>LearnLingo</span>
                </Link>

                <nav className="main-nav">
                    <Link to="/">Home</Link>
                    <Link to="/teachers">Teachers</Link>
                </nav>

                <div className="header-actions">
                    <button className="login-button">
                        <img src={loginIcon} alt="" />
                        Log in
                    </button>

                    <button className="registration-button">
                        Registration
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;
