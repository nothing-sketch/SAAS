
import { useState, useEffect } from "react";
import Register from "./Register.jsx";
import Dashboard from "./Dashboard.jsx";
import Business from "./Business.jsx";

function App() {

    const [showRegister, setShowRegister] = useState(false);

    const [user, setUser] = useState(
        JSON.parse(sessionStorage.getItem("user") || "null")
    );

    const [isLoggedIn, setIsLoggedIn] = useState(
        !!sessionStorage.getItem("token")
    );

    const [businessName, setBusinessName] = useState(
        sessionStorage.getItem("businessName") || ""
    );

    const [isCheckingBusiness, setIsCheckingBusiness] = useState(
        !!sessionStorage.getItem("token")
    );

    const [businessCheckError, setBusinessCheckError] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Check Existing Business
    useEffect(() => {

        async function checkBusiness() {

            if (!isLoggedIn) {
                return;
            }

            setIsCheckingBusiness(true);
            setBusinessCheckError("");

            try {

                const response = await fetch(
                    "http://localhost:5000/api/business/my-business",
                    {
                        headers: {
                            "Authorization": "Bearer " + sessionStorage.getItem("token")
                        }
                    }
                );

                const data = await response.json();

                if (response.ok) {

                    sessionStorage.setItem(
                        "businessName",
                        data.business.name
                    );

                    setBusinessName(data.business.name);

                    console.log("Business found:", data.business.name);

                } else if (response.status === 404) {

                    sessionStorage.removeItem("businessName");
                    setBusinessName("");

                } else {

                    setBusinessCheckError(
                        data.message || "Unable to check business."
                    );

                }

            } catch (error) {

                setBusinessCheckError(
                    "Unable to connect to server."
                );

            } finally {

                setIsCheckingBusiness(false);

            }
        }

        checkBusiness();

    }, [isLoggedIn]);

    // Login Function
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

            sessionStorage.setItem("token", data.token);

            sessionStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            sessionStorage.removeItem("businessName");

            setUser(data.user);
            setBusinessName("");
            setIsCheckingBusiness(true);
            setIsLoggedIn(true);

            setSuccess("Login successful!");

        } catch (error) {

            setError("Unable to connect to server. Please try again.");

        }
    }

    // Business Creation Function
    async function handleBusinessCreate(e) {

        e.preventDefault();

        const name = e.target.businessName.value.trim();
        const businessType = e.target.businessType.value;
        const platform = e.target.platform.value;
        const address = e.target.address.value.trim();
        const contactNumber = e.target.contactNumber.value.trim();

        if (!name || !businessType || !platform || !address || !contactNumber) {

            alert("Please fill in all fields.");
            return;

        }

        try {

            const response = await fetch(
                "http://localhost:5000/api/business",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + sessionStorage.getItem("token")
                    },

                    body: JSON.stringify({
                        name,
                        businessType,
                        platform,
                        address,
                        contactNumber
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {

                alert(data.message || "Business creation failed.");
                return;

            }

            sessionStorage.setItem(
                "businessName",
                data.business.name
            );

            setBusinessName(data.business.name);

            alert("Business created successfully!");

        } catch (error) {

            alert("Unable to connect to server.");

        }
    }

    // Logout Function
    function handleLogout() {

        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
        sessionStorage.removeItem("businessName");

        setUser(null);
        setBusinessName("");
        setIsLoggedIn(false);
        setIsCheckingBusiness(false);
        setBusinessCheckError("");

    }

    // Checking Business
    if (isLoggedIn && isCheckingBusiness) {

        return <h2>Checking your business...</h2>;

    }

    // Business Check Error
    if (isLoggedIn && businessCheckError) {

        return <h2>{businessCheckError}</h2>;

    }

    // Business Creation Page
    if (isLoggedIn && businessName === "") {

        return (
            <Business onCreate={handleBusinessCreate} />
        );

    }

    // Dashboard Page
    if (isLoggedIn && businessName !== "") {

        return (
            <Dashboard
                user={user}
                onLogout={handleLogout}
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
