
function Header() {
    return (

        <header>
            <div className="header-container">
                <a href="/">LearnLingo</a>

                <nav>
                    <a href="/">Home</a>
                    <a href="/teachers">Teachers</a>
                </nav>

                <div className="header-actions">
                    <button>Log in</button>
                    <button>Registration</button>
                </div>
            </div>
        </header>

    );
}

export default Header;
