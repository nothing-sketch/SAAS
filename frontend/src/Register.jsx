
import { useState } from "react";

function Register({ onLoginClick }) {

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    async function handleRegister(e) {

        e.preventDefault();

        setError("");
        setSuccess("");

        const name = e.target.name.value.trim();
        const email = e.target.email.value.trim();
        const password = e.target.password.value;
        const confirmPassword = e.target.confirmPassword.value;

        if (!name || !email || !password || !confirmPassword) {
            setError("Please fill in all fields.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Registration failed.");
                return;
            }

            setSuccess("Account created successfully!");

            console.log("Registration Response:", data);

        } catch (error) {

            setError("Unable to connect to server. Please try again.");

        }
    }

    return (

        <div className="login-container">

            <div className="login-left">

                <div className="brand">
                    <h2>BizFlow</h2>
                    <span>Business Management Platform</span>
                </div>

                <div className="welcome-text">
                    <h1>Start growing your business today.</h1>

                    <p>
                        Create your account and manage your business
                        operations from one place.
                    </p>
                </div>

                <div className="login-footer">
                    © 2026 BizFlow. All rights reserved.
                </div>

            </div>

            <div className="login-right">

                <div className="login-form">

                    <h1>Create an account</h1>

                    <p className="subtitle">
                        Get started with your free account.
                    </p>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    {success && (
                        <p className="success-message">{success}</p>
                    )}

                    <form onSubmit={handleRegister} noValidate>

                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                required
                            />
                        </div>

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

                            <div className="password-box">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Create a password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="show-password"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Confirm Password</label>

                            <div className="password-box">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="show-password"
                                    onClick={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                >
                                    {showConfirmPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="login-button"
                        >
                            Create Account
                        </button>

                    </form>

                    <p className="signup-text">
                        Already have an account?

                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                onLoginClick();
                            }}
                        >
                            {" "}Sign in
                        </a>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Register;
