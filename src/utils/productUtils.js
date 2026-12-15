export function formatPrice(price) {
    return `${Number(price).toLocaleString('ru-RU')} ₽`;
}

export function resolveImageSrc(src) {
    if (!src) return '';
    if (/^https?:\/\//i.test(src)) return src;

    return `${import.meta.env.BASE_URL}${src.replace(/^\/+/, '')}`;
}

export function filterAndSortProducts(products, { search, category, sort }) {
    let result = [...products];

    if (search && search.trim()) {
        const query = search.trim().toLowerCase();
        result = result.filter((product) =>
            product.name.toLowerCase().includes(query)
        );
    }

    if (category && category !== 'all') {
        if (category === 'none') {
            result = result.filter((product) => !product.category);
        } else {
            result = result.filter((product) => product.category === category);
        }
    }

    if (sort === 'price-asc') {
        result.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
        result.sort((a, b) => b.price - a.price);
    } else if (sort === 'title') {
        result.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    }

    return result;
}