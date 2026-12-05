
import { useState } from "react";
import Register from "./Register.jsx";
import Dashboard from "./Dashboard.jsx";

function App() {

    const [showRegister, setShowRegister] = useState(false);
    const [user, setUser] = useState(
    JSON.parse(sessionStorage.getItem("user") || "null")
);

const [isLoggedIn, setIsLoggedIn] = useState(
    !!sessionStorage.getItem("token")
);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    async function handleLogin(e) {

        e.preventDefault();

        setError("");
        setSuccess("");

        const email = e.target.email.value.trim();
        const password = e.target.password.value;

        if (!email || !password) {
            setError("Please enter email and password.");
            return;
        }

        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Login failed.");
                return;
            }

            // Save JWT Token
            sessionStorage.setItem("token", data.token);

            // Save User Information
            sessionStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );
            setUser(data.user);
setIsLoggedIn(true);

            setSuccess("Login successful!");

            console.log("Login Response:", data);

        } catch (error) {

            setError("Unable to connect to server. Please try again.");

        }
    }
// Dashboard Page
if (isLoggedIn) {
    return (
        <Dashboard
            user={user}
            onLogout={() => {
                sessionStorage.removeItem("token");
                sessionStorage.removeItem("user");

                setUser(null);
                setIsLoggedIn(false);
            }}
        />
    );
}
    // Registration Page
    if (showRegister) {
        return (
            <Register
                onLoginClick={() => setShowRegister(false)}
            />
        );
    }

    // Login Page
    return (

        <div className="login-container">

            <div className="login-left">

                <div className="brand">
                    <h2>BizFlow</h2>
                    <span>Business Management Platform</span>
                </div>

                <div className="welcome-text">
                    <h1>Manage your business smarter.</h1>

                    <p>
                        Everything you need to manage sales,
                        inventory and customers in one place.
                    </p>
                </div>

                <div className="login-footer">
                    © 2026 BizFlow. All rights reserved.
                </div>

            </div>

            <div className="login-right">

                <div className="login-form">

                    <h1>Welcome back</h1>

                    <p className="subtitle">
                        Sign in to your account to continue.
                    </p>

                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p className="success-message">
                            {success}
                        </p>
                    )}

                    <form onSubmit={handleLogin} noValidate>

                        <div className="form-group">

                            <label>Email Address</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                required
                            />

                        </div>

                        <div className="form-group">

                            <label>Password</label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                required
                            />

                        </div>

                        <div className="form-options">

                            <label className="remember">
                                <input type="checkbox" />
                                Remember me
                            </label>

                            <a href="#">Forgot password?</a>

                        </div>

                        <button
                            type="submit"
                            className="login-button"
                        >
                            Sign In
                        </button>

                    </form>

                    <p className="signup-text">
                        Don't have an account?

                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                setShowRegister(true);
                            }}
                        >
                            {" "}Create account
                        </a>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default App;
