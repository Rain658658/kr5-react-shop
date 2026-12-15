import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import ProductList from '../components/ProductList';

export default function HomePage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let cancelled = false;

        getProducts()
            .then((data) => {
                if (!cancelled) setProducts(data);
            })
            .catch((err) => {
                if (!cancelled) setError(err.message);
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    const popularProducts = products
        .filter((product) => product.category === 'Хит')
        .slice(0, 3);

    return (
        <>
            <section className="hero">
                <h1>Учебный интернет-магазин «Симфония разрушения»</h1>
                <p>
                    SPA-версия учебного интернет-магазина музыкальных инструментов.
                    Каталог, поиск, фильтрация, сортировка, страница товара, заявка и
                    корзина.
                </p>
                <Link className="button button--primary" to="/catalog">
                    Перейти в каталог
                </Link>
            </section>

            <section className="section">
                <h2>Популярные товары</h2>

                {loading && <p>Загрузка товаров...</p>}

                {error && (
                    <div className="error-box">
                        <p>{error}</p>
                    </div>
                )}

                {!loading && !error && <ProductList products={popularProducts} />}
            </section>

            <aside className="aside-info">
                <h2>О проекте</h2>
                <p>
                    Проект продолжает предметную область контрольных работ №1–4 и
                    переводит интернет-магазин на компонентную архитектуру React.
                </p>
            </aside>
        </>
    );
}