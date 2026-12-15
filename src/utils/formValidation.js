export function validateOrderForm(values) {
    const errors = {};

    if (!values.name || values.name.trim().length < 2) {
        errors.name = 'Имя должно содержать минимум 2 символа';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email || !emailRegex.test(values.email.trim())) {
        errors.email = 'Введите корректный e-mail, например test@mail.ru';
    }

    const phoneRegex = /^\+?[0-9\s\-()]{10,18}$/;
    if (!values.phone || !phoneRegex.test(values.phone.trim())) {
        errors.phone = 'Введите корректный номер телефона';
    }

    if (!values.topic) {
        errors.topic = 'Выберите тему заявки';
    }

    if (!values.agreement) {
        errors.agreement = 'Нужно согласие на обработку данных';
    }

    return errors;
}