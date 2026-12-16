
import React, { useState } from "react";

function AddProduct() {

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [stock, setStock] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (Number(price) < 0 || Number(stock) < 0) {
            alert("Price and Stock cannot be negative!");
            return;
        }

        alert("Product added successfully!");

        setName("");
        setPrice("");
        setCategory("");
        setStock("");
    };

    return (
        <div>
            <h1>Add Product</h1>

            <form onSubmit={handleSubmit}>

                <label>Product Name</label>
                <input
                    type="text"
                    placeholder="Enter product name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <label>Price</label>
                <input
                    type="number"
                    min="0"
                    placeholder="Enter price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                />

                <label>Category</label>
                <input
                    type="text"
                    placeholder="Enter category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />

                <label>Stock</label>
                <input
                    type="number"
                    min="0"
                    placeholder="Enter stock"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    required
                />

                <button type="submit">Add Product</button>

            </form>
        </div>
    );
}

export default AddProduct;
