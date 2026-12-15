import { useEffect, useMemo, useState } from 'react';
import { getProducts } from '../api/productsApi';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { filterAndSortProducts } from '../utils/productUtils';

export default function CatalogPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState('default');

    const loadProducts = () => {
        setLoading(true);
        setError('');

        getProducts()
            .then((data) => setProducts(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadProducts();
    }, []);

    const filteredProducts = useMemo(
        () => filterAndSortProducts(products, { search, category, sort }),
        [products, search, category, sort]
    );

    return (
        <section className="section">
            <h1>Каталог товаров</h1>

            {loading && <p>Загрузка каталога...</p>}

            {error && (
                <div className="error-box">
                    <p>{error}</p>
                    <button className="button button--primary" type="button" onClick={loadProducts}>
                        Повторить загрузку
                    </button>
                </div>
            )}

            {!loading && !error && (
                <>
                    <p className="found-count">
                        Найдено товаров: {filteredProducts.length}
                    </p>

                    <div className="catalog-layout">
                        <aside className="catalog-filters">
                            <h2>Фильтры</h2>
                            <CatalogControls
                                search={search}
                                category={category}
                                sort={sort}
                                onSearchChange={setSearch}
                                onCategoryChange={setCategory}
                                onSortChange={setSort}
                            />
                        </aside>

                        <div className="catalog-products">
                            <h2>Список товаров</h2>
                            <ProductList products={filteredProducts} />
                        </div>
                    </div>
                </>
            )}
        </section>
    );
}