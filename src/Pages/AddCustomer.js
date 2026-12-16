
import React from "react";

function AddCustomer() {

    const handleSubmit = (e) => {
        e.preventDefault();

        const phone = e.target.phone.value;

        if (phone.length !== 10 || !/^[0-9]+$/.test(phone)) {
            alert("Please enter a valid 10-digit phone number!");
            return;
        }

        alert("Customer added successfully!");
        e.target.reset();
    };

    return (
        <div>
            <h1>Add Customer</h1>

            <form onSubmit={handleSubmit}>

                <label>Customer Name</label>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter customer name"
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    required
                />

                <label>Phone Number</label>
                <input
                    type="tel"
                    name="phone"
                    placeholder="Enter 10-digit phone number"
                    maxLength="10"
                    required
                />

                <button type="submit">Add Customer</button>

            </form>
        </div>
    );
}

export default AddCustomer;
