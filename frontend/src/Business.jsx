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

                        <button
                            type="submit"
                            className="login-button"
                        >
                            Create Business
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default Business;