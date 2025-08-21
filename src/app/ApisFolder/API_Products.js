const api = `https://dummyjson.com/products`;

export const getProducts = async () => {
    try {
        const response = await fetch('https://dummyjson.com/products');
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        const products = data.products.map(product => ({
            id: product.id,
            name: product.title,
            category: product.category,
            image: product.thumbnail,
            price: product.price,
            rating: product.rating,
            reviews: product.reviews
        }));

        return products;
    } catch (error) {
        console.error("❌ Failed to fetch products:", error); // This is where your error is coming from
        return [];
    }
};




