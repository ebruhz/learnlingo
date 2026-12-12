
import "./HomePage.css";
import { Link } from "react-router-dom";
import heroImage from "../assets/yellow.png";

function HomePage() {
    return (
        <main className="home-page">
            <section className="hero-section">
                <div className="hero-content">
                    <h1>
                        Unlock your potential with the best{" "}
                        <span>language</span> tutors
                    </h1>

                    <p>
                        Embark on an Exciting Language Journey with Expert Language
                        Tutors. Elevate your language proficiency to new heights by
                        connecting with highly qualified and experienced tutors.
                    </p>

                    <Link to="/teachers" className="hero-button">
                        Get started
                    </Link>
                </div>

                <div className="hero-image">
                    <img src={heroImage} alt="Language tutor" />
                </div>
            </section>

            <section className="stats-section">
                <svg
                    className="stats-border"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                >
                    <rect
                        x="0.75"
                        y="0.75"
                        width="calc(100% - 1.5px)"
                        height="calc(100% - 1.5px)"
                        rx="30"
                        fill="none"
                        stroke="#F4C550"
                        strokeWidth="1.5"
                        strokeDasharray="15 15"
                    />
                </svg>

                <div className="stat-item">
                    <strong>32,000 +</strong>
                    <span>Experienced tutors</span>
                </div>

                <div className="stat-item">
                    <strong>300,000 +</strong>
                    <span>5-star tutor reviews</span>
                </div>

                <div className="stat-item">
                    <strong>120 +</strong>
                    <span>Subjects taught</span>
                </div>

                <div className="stat-item">
                    <strong>200 +</strong>
                    <span>Tutor nationalities</span>
                </div>
            </section>
        </main>
    );
}

export default HomePage;
