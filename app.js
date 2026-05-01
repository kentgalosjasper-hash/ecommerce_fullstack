const API_URL = "http://localhost:8080/api/products";

// FETCH PRODUCTS (GET)
async function fetchProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch: " + response.status);
        }

        const products = await response.json();
        displayProducts(products);

    } catch (error) {
        console.error("Error fetching products:", error);
    }
}

// DISPLAY PRODUCTS
function displayProducts(products) {
    const container = document.getElementById("products");
    container.innerHTML = "";

    if (products.length === 0) {
        container.innerHTML = "<p>No products available</p>";
        return;
    }

    products.forEach(p => {
        const div = document.createElement("div");
        div.innerHTML = `
            <h3>${p.name}</h3>
            <p>Price: ${p.price}</p>
        `;
        container.appendChild(div);
    });
}

// ADD PRODUCT (POST)
async function addProduct() {
    try {
        const product = {
            name: "Laptop",
            price: 50000
        };

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        if (!response.ok) {
            throw new Error("Failed to add product: " + response.status);
        }

        console.log("Product added successfully!");
        fetchProducts(); // refresh list

    } catch (error) {
        console.error("Error adding product:", error);
    }
}

// LOAD PRODUCTS ON PAGE START
fetchProducts();