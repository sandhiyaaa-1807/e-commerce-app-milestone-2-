
import React, { useState } from "react";

function Customers() {

    const [customers, setCustomers] = useState([
        { name: "Arun", email: "arun@gmail.com", phone: "9876543210" },
        { name: "Priya", email: "priya@gmail.com", phone: "9876543211" },
        { name: "Kumar", email: "kumar@gmail.com", phone: "9876543212" }
    ]);

    const [search, setSearch] = useState("");

    const deleteCustomer = (index) => {
        setCustomers(customers.filter((_, i) => i !== index));
    };

    const editCustomer = (index) => {
        const customer = customers[index];

        const name = prompt("Enter Customer Name", customer.name);
        if (name === null || name.trim() === "") return;

        const email = prompt("Enter Email", customer.email);
        if (email === null || email.trim() === "") return;

        const phone = prompt("Enter Phone Number", customer.phone);
        if (phone === null || phone.trim() === "") return;

        const updatedCustomers = [...customers];
        updatedCustomers[index] = { name, email, phone };

        setCustomers(updatedCustomers);
    };

    const filteredCustomers = customers.filter((customer) =>
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <h1>Customers</h1>

            <input
                type="text"
                placeholder="Search customers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {filteredCustomers.map((customer) => {
                const index = customers.indexOf(customer);

                return (
                    <div key={index} className="product-card">
                        <h3>{customer.name}</h3>
                        <p>Email: {customer.email}</p>
                        <p>Phone: {customer.phone}</p>

                        <button onClick={() => editCustomer(index)}>
                            Edit
                        </button>

                        <button onClick={() => deleteCustomer(index)}>
                            Delete
                        </button>
                    </div>
                );
            })}

            {filteredCustomers.length === 0 && <p>No customers found.</p>}
        </div>
    );
}

export default Customers;
