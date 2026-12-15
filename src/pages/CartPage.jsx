import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice, resolveImageSrc } from '../utils/productUtils';

export default function CartPage() {
    const { cart, removeFromCart, clearCart, totalPrice } = useCart();

    if (cart.length === 0) {
        return (
            <section className="section">
                <h1>Ваша корзина</h1>
                <p>
                    Ваша корзина пуста.{' '}
                    <Link to="/catalog">Перейти в каталог</Link>.
                </p>
            </section>
        );
    }

    return (
        <section className="section">
            <h1>Ваша корзина</h1>

            <ul className="products-grid cart-list">
                {cart.map((item) => (
                    <li key={item.article} className="product-card">
                        <img
                            className="product-card-image"
                            src={resolveImageSrc(item.imageSrc)}
                            alt={item.name}
                            loading="lazy"
                        />

                        <h3 className="product-card__title">{item.name}</h3>

                        <p className="product-card__price">
                            {formatPrice(item.price)} × {item.quantity} шт.
                        </p>

                        <p>
                            Сумма: {formatPrice(item.price * item.quantity)}
                        </p>

                        <button
                            className="button button--danger"
                            type="button"
                            onClick={() => removeFromCart(item.article)}
                        >
                            Удалить
                        </button>
                    </li>
                ))}
            </ul>

            <div className="cart-summary">
                <h2>Итого: {formatPrice(totalPrice)}</h2>

                <div className="form-actions">
                    <Link className="button button--primary" to="/order">
                        Оформить заказ
                    </Link>

                    <button
                        className="button button--secondary"
                        type="button"
                        onClick={clearCart}
                    >
                        Очистить корзину
                    </button>
                </div>
            </div>
        </section>
    );
}