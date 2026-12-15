import ProductCard from './ProductCard';

export default function ProductList({ products }) {
    if (!products || products.length === 0) {
        return (
            <p className="empty-message">
                По вашему запросу ничего не найдено.
            </p>
        );
    }

    return (
        <ul className="products-grid" aria-label="Список товаров">
            {products.map((product) => (
                <li key={product.article}>
                    <ProductCard product={product} />
                </li>
            ))}
        </ul>
    );
}