import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { resolveImageSrc } from '../utils/productUtils';

export default function Header() {
    const { totalCount } = useCart();

    const linkClass = ({ isActive }) =>
        `site-nav__link${isActive ? ' site-nav__link--active' : ''}`;

    return (
        <header className="site-header">
            <div className="site-header__inner">
                <div className="site-header__brand">
                    <img
                        className="site-header-logo-img"
                        src={resolveImageSrc('images/СимфонияРазрушения.png')}
                        alt=""
                        width="40"
                        height="40"
                    />
                    <Link className="site-header__logo" to="/">
                        Магазин «Симфония разрушения»
                    </Link>
                </div>

                <nav className="site-nav" aria-label="Основная навигация">
                    <ul className="site-nav__list">
                        <li>
                            <NavLink className={linkClass} to="/" end>
                                Главная
                            </NavLink>
                        </li>
                        <li>
                            <NavLink className={linkClass} to="/catalog">
                                Каталог
                            </NavLink>
                        </li>
                        <li>
                            <NavLink className={linkClass} to="/order">
                                Заявка
                            </NavLink>
                        </li>
                        <li>
                            <NavLink className={linkClass} to="/cart">
                                Корзина
                                <span className="cart-counter">{totalCount}</span>
                            </NavLink>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}