
import React, { useState } from "react";

function Products() {

    const [products, setProducts] = useState([
        { name: "Laptop", price: 55000, category: "Electronics", stock: 10 },
        { name: "Mobile", price: 20000, category: "Electronics", stock: 15 },
        { name: "Headphones", price: 1500, category: "Accessories", stock: 25 }
    ]);

    const [search, setSearch] = useState("");

    const deleteProduct = (index) => {
        setProducts(products.filter((_, i) => i !== index));
    };

    const editProduct = (index) => {
        const product = products[index];

        const name = prompt("Enter Product Name", product.name);
        if (name === null || name.trim() === "") return;

        const price = prompt("Enter Price", product.price);
        if (price === null || price.trim() === "") return;

        const category = prompt("Enter Category", product.category);
        if (category === null || category.trim() === "") return;

        const stock = prompt("Enter Stock", product.stock);
        if (stock === null || stock.trim() === "") return;

        const updatedProducts = [...products];

        updatedProducts[index] = {
            name,
            price: Number(price),
            category,
            stock: Number(stock)
        };

        setProducts(updatedProducts);
    };

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <h1>Products</h1>

            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {filteredProducts.map((product) => {
                const index = products.indexOf(product);

                return (
                    <div key={index} className="product-card">
                        <h3>{product.name}</h3>
                        <p>Price: ₹{product.price}</p>
                        <p>Category: {product.category}</p>
                        <p>Stock: {product.stock}</p>

                        <button onClick={() => editProduct(index)}>
                            Edit
                        </button>

                        <button onClick={() => deleteProduct(index)}>
                            Delete
                        </button>
                    </div>
                );
            })}

            {filteredProducts.length === 0 && <p>No products found.</p>}
        </div>
    );
}

export default Products;
