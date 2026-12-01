
import { useState } from "react";
import Register from "./Register.jsx";

function App() {

    const [showRegister, setShowRegister] = useState(false);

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

                    <form>

                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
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

                        <button type="submit" className="login-button">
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
