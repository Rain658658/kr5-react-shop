export default function FormField({
    label,
    htmlFor,
    error,
    hint,
    children,
}) {
    return (
        <div className="form-field">
            <label htmlFor={htmlFor}>{label}</label>
            {children}
            {hint && <small>{hint}</small>}
            {error && <span className="error-message">{error}</span>}
        </div>
    );
}