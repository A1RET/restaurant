import './index.css';

const FormField = ({ children, label, id, hasError, errorMessage }) => {
  return (
    <label className="form-field" htmlFor={id}>
      <span className="form-field__label">{label}</span>
      <span className="form-field__input">{children}</span>
      {hasError && errorMessage ?
        <p data-testid="form-field__error">{errorMessage}</p> : null}
    </label>
  );
};

export default FormField;
