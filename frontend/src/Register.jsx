
import { useState } from "react";

function Register({ onLoginClick }) {

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div className="login-container">

            {/* Left Side */}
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


            {/* Right Side */}
            <div className="login-right">

                <div className="login-form">

                    <h1>Create an account</h1>

                    <p className="subtitle">
                        Get started with your free account.
                    </p>

                    <form>

                        <div className="form-group">
                            <label>Full Name</label>

                            <input
                                type="text"
                                placeholder="Enter your full name"
                                required
                            />
                        </div>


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

                            <div className="password-box">

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="show-password"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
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


                        <button type="submit" className="login-button">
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
    Sign in
</a>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Register;
