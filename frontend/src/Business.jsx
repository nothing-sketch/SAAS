
function Business({ onCreate }) {

    return (
        <div className="login-container">
            <div className="login-right">
                <div className="login-form">

                    <h1>Create Your Business</h1>

                    <p className="subtitle">
                        Enter your business information.
                    </p>

                    <form onSubmit={onCreate}>

                        <div className="form-group">
                            <label>Business Name</label>
                            <input
                                type="text"
                                name="businessName"
                                placeholder="Enter business name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Business Type</label>
                            <select name="businessType" required>
                                <option value="">Select business type</option>
                                <option value="Clothing">Clothing</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Cosmetics">Cosmetics</option>
                                <option value="Food">Food</option>
                                <option value="Grocery">Grocery</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Business Platform</label>
                            <select name="platform" required>
                                <option value="">Select platform</option>
                                <option value="Facebook">Facebook</option>
                                <option value="Instagram">Instagram</option>
                                <option value="Website">Website</option>
                                <option value="Multiple">Multiple Platforms</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Business Address</label>
                            <input
                                type="text"
                                name="address"
                                placeholder="Enter business address"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Contact Number</label>
                            <input
                                type="tel"
                                name="contactNumber"
                                placeholder="Enter contact number"
                                required
                            />
                        </div>

                        <button type="submit" className="login-button">
                            Create Business
                        </button>

                    </form>

                </div>
            </div>
        </div>
    );
}

export default Business;
