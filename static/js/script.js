document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('product-container');

    // Fetch data from Flask API
    fetch('/api/products')
        .then(response => response.json())
        .then(products => {
            products.forEach(product => {
                const card = `
                    <div class="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
                        <img src="${product.image}" alt="${product.name}" class="w-full h-40 object-cover mb-4">
                        <h2 class="text-xl font-bold mb-2">${product.name}</h2>
                        <p class="text-gray-600 mb-4">$${product.price}</p>
                        <button class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
                            Add to Cart
                        </button>
                    </div>
                `;
                container.innerHTML += card;
            });
        })
        .catch(error => console.error('Error fetching products:', error));
});
