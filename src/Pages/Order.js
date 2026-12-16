
import React, { useState } from "react";

function Orders() {

    const [orders, setOrders] = useState([
        { customer: "Arun", product: "Laptop", quantity: 1, total: 55000 },
        { customer: "Priya", product: "Mobile", quantity: 2, total: 40000 },
        { customer: "Kumar", product: "Headphones", quantity: 3, total: 4500 }
    ]);

    const [search, setSearch] = useState("");

    const deleteOrder = (index) => {
        setOrders(orders.filter((_, i) => i !== index));
    };

    const editOrder = (index) => {
        const order = orders[index];

        const customer = prompt("Enter Customer Name", order.customer);
        if (customer === null || customer.trim() === "") return;

        const product = prompt("Enter Product Name", order.product);
        if (product === null || product.trim() === "") return;

        const quantity = prompt("Enter Quantity", order.quantity);
        if (quantity === null || quantity.trim() === "") return;

        const total = prompt("Enter Total Amount", order.total);
        if (total === null || total.trim() === "") return;

        const updatedOrders = [...orders];

        updatedOrders[index] = {
            customer,
            product,
            quantity: Number(quantity),
            total: Number(total)
        };

        setOrders(updatedOrders);
    };

    const filteredOrders = orders.filter((order) =>
        order.customer.toLowerCase().includes(search.toLowerCase()) ||
        order.product.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <h1>Orders</h1>

            <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {filteredOrders.map((order) => {
                const index = orders.indexOf(order);

                return (
                    <div key={index} className="product-card">
                        <h3>Customer: {order.customer}</h3>
                        <p>Product: {order.product}</p>
                        <p>Quantity: {order.quantity}</p>
                        <p>Total: ₹{order.total}</p>

                        <button onClick={() => editOrder(index)}>
                            Edit
                        </button>

                        <button onClick={() => deleteOrder(index)}>
                            Delete
                        </button>
                    </div>
                );
            })}

            {filteredOrders.length === 0 && <p>No orders found.</p>}
        </div>
    );
}

export default Orders;
