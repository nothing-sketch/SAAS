
function Dashboard({ user, onLogout }) {

    return (

        <div className="dashboard-container">

            {/* Sidebar */}
            <aside className="dashboard-sidebar">

                <div className="dashboard-brand">
                    <h2>BizFlow</h2>
                    <span>Business Management</span>
                </div>

                <nav className="dashboard-nav">

                    <a className="active" href="#">
                        Dashboard
                    </a>

                    <a href="#">Sales & Orders</a>
                    <a href="#">Inventory</a>
                    <a href="#">Customers</a>
                    <a href="#">Finance</a>
                    <a href="#">Marketing</a>
                    <a href="#">Courier</a>
                    <a href="#">Reports</a>

                </nav>

                <button
                    className="logout-button"
                    onClick={onLogout}
                >
                    Logout
                </button>

            </aside>

            {/* Main Content */}
            <main className="dashboard-main">

                <header className="dashboard-header">

                    <div>
                        <h1>Dashboard</h1>
                        <p>Here's what's happening with your business.</p>
                    </div>

                    <div className="dashboard-user">
                        <div className="user-avatar">
                            {user?.name?.charAt(0).toUpperCase() || "U"}
                        </div>

                        <span>{user?.name || "User"}</span>
                    </div>

                </header>

                {/* Welcome */}
                <section className="dashboard-welcome">

                    <h2>
                        Welcome back, {user?.name || "User"}!
                    </h2>

                    <p>
                        Here's an overview of your business today.
                    </p>

                </section>

                {/* Statistics */}
                <section className="dashboard-stats">

                    <div className="stat-card">
                        <p>Total Sales</p>
                        <h2>৳ 0.00</h2>
                        <span>Revenue overview</span>
                    </div>

                    <div className="stat-card">
                        <p>Total Orders</p>
                        <h2>0</h2>
                        <span>All orders</span>
                    </div>

                    <div className="stat-card">
                        <p>Total Products</p>
                        <h2>0</h2>
                        <span>Available products</span>
                    </div>

                    <div className="stat-card">
                        <p>Pending Orders</p>
                        <h2>0</h2>
                        <span>Orders to process</span>
                    </div>

                </section>

                {/* Recent Activity */}
                <section className="dashboard-activity">

                    <h2>Recent Activity</h2>

                    <div className="activity-empty">

                        <h3>No recent activity</h3>

                        <p>
                            Your business activities will appear here.
                        </p>

                    </div>

                </section>

            </main>

        </div>

    );
}

export default Dashboard;
