
import React, { useState } from "react";

function AddOrder() {

    const [customer, setCustomer] = useState("");
    const [product, setProduct] = useState("");
    const [quantity, setQuantity] = useState("");
    const [total, setTotal] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (Number(quantity) <= 0 || Number(total) < 0) {
            alert("Enter valid Quantity and Total Amount!");
            return;
        }

        alert("Order added successfully!");

        setCustomer("");
        setProduct("");
        setQuantity("");
        setTotal("");
    };

    return (
        <div>
            <h1>Add Order</h1>

            <form onSubmit={handleSubmit}>

                <label>Customer Name</label>
                <input
                    type="text"
                    placeholder="Enter customer name"
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                    required
                />

                <label>Product Name</label>
                <input
                    type="text"
                    placeholder="Enter product name"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    required
                />

                <label>Quantity</label>
                <input
                    type="number"
                    min="1"
                    placeholder="Enter quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                />

                <label>Total Amount</label>
                <input
                    type="number"
                    min="0"
                    placeholder="Enter total amount"
                    value={total}
                    onChange={(e) => setTotal(e.target.value)}
                    required
                />

                <button type="submit">Add Order</button>

            </form>
        </div>
    );
}

export default AddOrder;
