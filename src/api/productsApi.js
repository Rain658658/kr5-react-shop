const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`;

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getProducts() {
    await delay(200);

    const response = await fetch(PRODUCTS_URL);

    if (!response.ok) {
        throw new Error('Не удалось загрузить список товаров');
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
}

export async function getProductById(productId) {
    const products = await getProducts();

    return (
        products.find(
            (product) => String(product.article) === String(productId)
        ) || null
    );
}