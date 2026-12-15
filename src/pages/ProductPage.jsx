import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { useCart } from '../context/CartContext';
import { formatPrice, resolveImageSrc } from '../utils/productUtils';

export default function ProductPage() {
    const { productId } = useParams();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [added, setAdded] = useState(false);

    useEffect(() => {
        let cancelled = false;

        setLoading(true);
        setError('');
        setProduct(null);

        getProductById(productId)
            .then((data) => {
                if (!cancelled) setProduct(data);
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
    }, [productId]);

    if (loading) {
        return (
            <section className="section">
                <p>Загрузка товара...</p>
            </section>
        );
    }

    if (error) {
        return (
            <section className="section">
                <div className="error-box">
                    <p>{error}</p>
                    <Link className="button button--secondary" to="/catalog">
                        Вернуться в каталог
                    </Link>
                </div>
            </section>
        );
    }

    if (!product) {
        return (
            <section className="section">
                <h1>Товар не найден</h1>
                <p>Товар с таким идентификатором отсутствует в каталоге.</p>
                <Link className="button button--secondary" to="/catalog">
                    Вернуться в каталог
                </Link>
            </section>
        );
    }

    const handleAdd = () => {
        addToCart(product);
        setAdded(true);

        setTimeout(() => {
            setAdded(false);
        }, 1500);
    };

    return (
        <section className="section">
            <nav className="breadcrumbs" aria-label="Хлебные крошки">
                <Link className="breadcrumbs__link" to="/">
                    Главная
                </Link>
                <Link className="breadcrumbs__link" to="/catalog">
                    Каталог
                </Link>
                <span className="breadcrumbs__current">{product.name}</span>
            </nav>

            <div className="product-detail">
                <img
                    className="product-detail__image"
                    src={resolveImageSrc(product.imageSrc)}
                    alt={product.name}
                />

                <div className="product-detail__info">
                    <h1>{product.name}</h1>

                    <p className="product-detail__price">
                        {formatPrice(product.price)}
                    </p>

                    <p
                        className={
                            product.isAvailable
                                ? 'product-detail__status product-detail__status--available'
                                : 'product-detail__status product-detail__status--unavailable'
                        }
                    >
                        {product.isAvailable ? '✓ В наличии' : '✗ Нет в наличии'}
                    </p>

                    <p>{product.description}</p>

                    <p>
                        <strong>Категория:</strong>{' '}
                        {product.category || 'Без категории'}
                    </p>

                    <p>
                        <strong>Артикул:</strong> {product.article}
                    </p>

                    <button
                        className="button button--primary"
                        type="button"
                        disabled={!product.isAvailable}
                        onClick={handleAdd}
                    >
                        {!product.isAvailable
                            ? 'Нет в наличии'
                            : added
                                ? 'Добавлено в корзину!'
                                : 'Добавить в корзину'}
                    </button>

                    <Link className="button button--secondary" to="/order">
                        Оформить заявку
                    </Link>

                    <Link className="button button--secondary" to="/catalog">
                        Назад в каталог
                    </Link>
                </div>
            </div>

            <h2>Характеристики</h2>

            <div className="table-wrapper">
                <table className="product-table">
                    <caption>Технические характеристики</caption>
                    <thead>
                        <tr>
                            <th scope="col">Параметр</th>
                            <th scope="col">Значение</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td data-label="Параметр">Категория</td>
                            <td data-label="Значение">
                                {product.category || 'Без категории'}
                            </td>
                        </tr>
                        <tr>
                            <td data-label="Параметр">Артикул</td>
                            <td data-label="Значение">{product.article}</td>
                        </tr>
                        <tr>
                            <td data-label="Параметр">Наличие</td>
                            <td data-label="Значение">
                                {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
                            </td>
                        </tr>
                        <tr>
                            <td data-label="Параметр">Гарантия</td>
                            <td data-label="Значение">12 месяцев</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
}