
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <h2>E-Commerce Application</h2>

            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/products">Products</Link></li>
                <li><Link to="/add-product">Add Product</Link></li>
                <li><Link to="/customers">Customers</Link></li>
                <li><Link to="/add-customer">Add Customer</Link></li>
                <li><Link to="/orders">Orders</Link></li>
                <li><Link to="/add-order">Add Order</Link></li>
            </ul>
        </nav>
    );
}

export default Navbar;
