
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Customers from "./Pages/Customers";
import Orders from "./Pages/Orders";

import AddProduct from "./Pages/AddProduct";
import AddCustomer from "./Pages/AddCustomer";
import AddOrder from "./Pages/AddOrder";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/customers" element={<Customers />} />
                <Route path="/orders" element={<Orders />} />

                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/add-customer" element={<AddCustomer />} />
                <Route path="/add-order" element={<AddOrder />} />
            </Routes>

            <Footer />
        </BrowserRouter>
    );
}

export default App;
