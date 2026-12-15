import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';

const initialValues = {
    name: '',
    email: '',
    phone: '',
    date: '',
    topic: '',
    comment: '',
    agreement: false,
};

const DRAFT_KEY = 'kr5-order-draft';

export default function OrderPage() {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        try {
            const draft = localStorage.getItem(DRAFT_KEY);
            if (draft) {
                const parsed = JSON.parse(draft);
                setValues({ ...initialValues, ...parsed });
            }
        } catch {
            localStorage.removeItem(DRAFT_KEY);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
    }, [values]);

    const handleChange = (event) => {
        const { name, type, checked, value } = event.target;

        setValues((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: '',
        }));

        setSuccess(false);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const nextErrors = validateOrderForm(values);
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            return;
        }

        setSuccess(true);
        setValues(initialValues);
        localStorage.removeItem(DRAFT_KEY);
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
                <span className="breadcrumbs__current">Заявка</span>
            </nav>

            <h1>Оформление заявки</h1>

            {success && (
                <div className="success-message" role="status">
                    Заявка успешно подготовлена! Мы свяжемся с вами.
                </div>
            )}

            <form className="order-form" onSubmit={handleSubmit} noValidate>
                <FormField label="Имя" htmlFor="order-name" error={errors.name}>
                    <input
                        id="order-name"
                        name="name"
                        type="text"
                        placeholder="Введите ваше имя"
                        value={values.name}
                        onChange={handleChange}
                        autoComplete="given-name"
                    />
                </FormField>

                <FormField label="E-mail" htmlFor="order-email" error={errors.email}>
                    <input
                        id="order-email"
                        name="email"
                        type="email"
                        placeholder="example@mail.ru"
                        value={values.email}
                        onChange={handleChange}
                        autoComplete="email"
                    />
                </FormField>

                <FormField
                    label="Телефон"
                    htmlFor="order-phone"
                    error={errors.phone}
                    hint="Формат: +7 (900) 000-00-00"
                >
                    <input
                        id="order-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        placeholder="+7 (900) 000-00-00"
                        value={values.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                    />
                </FormField>

                <FormField label="Дата связи" htmlFor="order-date">
                    <input
                        id="order-date"
                        name="date"
                        type="date"
                        value={values.date}
                        onChange={handleChange}
                    />
                </FormField>

                <FormField label="Тема заявки" htmlFor="order-topic" error={errors.topic}>
                    <select
                        id="order-topic"
                        name="topic"
                        value={values.topic}
                        onChange={handleChange}
                    >
                        <option value="">Выберите тему</option>
                        <option value="product">Заказ товара</option>
                        <option value="consultation">Консультация</option>
                        <option value="delivery">Доставка</option>
                    </select>
                </FormField>

                <div className="form-field form-field--full">
                    <label htmlFor="order-comment">Комментарий</label>
                    <textarea
                        id="order-comment"
                        name="comment"
                        rows="4"
                        placeholder="Укажите дополнительную информацию"
                        value={values.comment}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-field form-field--checkbox">
                    <label>
                        <input
                            id="order-agreement"
                            name="agreement"
                            type="checkbox"
                            checked={values.agreement}
                            onChange={handleChange}
                        />
                        Я согласен на обработку данных
                    </label>
                    {errors.agreement && (
                        <span className="error-message">{errors.agreement}</span>
                    )}
                </div>

                <div className="form-actions">
                    <button className="button button--primary" type="submit">
                        Отправить заявку
                    </button>
                    <Link className="button button--secondary" to="/catalog">
                        Вернуться в каталог
                    </Link>
                </div>
            </form>
        </section>
    );
}