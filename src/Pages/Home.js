
import React from "react";

function Home() {
    return (
        <div>
            <h1>Welcome to E-Commerce Application</h1>
            <p>Manage your products, customers and orders easily.</p>

            <div className="dashboard">

                <div className="dashboard-card">
                    <h2>3</h2>
                    <p>Total Products</p>
                </div>

                <div className="dashboard-card">
                    <h2>3</h2>
                    <p>Total Customers</p>
                </div>

                <div className="dashboard-card">
                    <h2>3</h2>
                    <p>Total Orders</p>
                </div>

            </div>
        </div>
    );
}

export default Home;
