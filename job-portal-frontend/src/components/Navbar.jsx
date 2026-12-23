import React from "react";
import '../styles/Navbar.css';
import { Link } from "react-router-dom";
function Navbar({ isLoggedIn, setIsLoggedIn }) {

    function handleLogout() {
        localStorage.removeItem("token");
        setIsLoggedIn(false);
    }
    return (
        <nav className="navbar">
            <div className="logo">JobRadar</div>

            <div className="nav-buttons">
                {
                    !isLoggedIn ? (
                        <>
                            <Link to="/login">
                                <button className="login-btn">Login</button>
                            </Link>
                            <Link to="/register">
                                <button className="signup-btn">SignUp</button>
                            </Link>
                        </>) : (
                        <>
                            <Link to="/dashboard">
                                <button className="login-btn">Home</button>
                            </Link>
                            <Link to="/profile">
                                <button className="login-btn">Profile</button>
                            </Link>
                            <Link to="/saved-jobs">
                                <button className="login-btn">Saved Jobs</button>
                            </Link>
                            <Link to="/login">
                                <button className="signup-btn" onClick={handleLogout}>Logout</button>
                            </Link>
                        </>)
                }
            </div>
        </nav>
    );
}

export default Navbar;

/*
1. Why do we use export default Navbar?
2. Why do we use className instead of class in JSX?
3. What is the purpose of import "./Navbar.css"?
4. What does justify-content: space-between do in Flexbox?
*/