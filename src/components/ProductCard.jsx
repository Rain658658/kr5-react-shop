import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice, resolveImageSrc } from '../utils/productUtils';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        addToCart(product);
        setAdded(true);

        setTimeout(() => {
            setAdded(false);
        }, 1200);
    };

    return (
        <article className="product-card">
            <img
                className="product-card-image"
                src={resolveImageSrc(product.imageSrc)}
                alt={product.name}
                loading="lazy"
            />

            <h3 className="product-card__title">{product.name}</h3>

            <span className="product-card__category">
                {product.category || 'Без категории'}
            </span>

            <p className="product-card__description">{product.description}</p>

            <p className="product-card__price">{formatPrice(product.price)}</p>

            <p
                className={
                    product.isAvailable
                        ? 'product-card__status product-card__status--available'
                        : 'product-card__status product-card__status--unavailable'
                }
            >
                {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            </p>

            <div className="product-card-button-container">
                <Link
                    className="button look-product__button"
                    to={`/catalog/${product.article}`}
                >
                    Подробнее
                </Link>

                <button
                    className="button product-card__button"
                    type="button"
                    disabled={!product.isAvailable}
                    onClick={handleAdd}
                >
                    {!product.isAvailable
                        ? 'Нет в наличии'
                        : added
                            ? 'Добавлено!'
                            : 'В корзину'}
                </button>
            </div>
        </article>
    );
}