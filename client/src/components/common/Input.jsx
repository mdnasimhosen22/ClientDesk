import { forwardRef, useId } from 'react';

// Label + input + error একসাথে। `as` দিয়ে select/textarea বানানো যায়।
export function Field({ label, error, hint, className = '', children }) {
  return (
    <div className={`field ${error ? 'invalid' : ''} ${className}`}>
      {label && <label>{label}</label>}
      {children}
      {error ? <span className="error">{error}</span> : hint ? <span className="hint">{hint}</span> : null}
    </div>
  );
}

const Input = forwardRef(function Input({ label, error, hint, className = '', ...props }, ref) {
  const id = useId();
  return (
    <div className={`field ${error ? 'invalid' : ''} ${className}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <input id={id} ref={ref} className="input" aria-invalid={!!error} {...props} />
      {error ? <span className="error">{error}</span> : hint ? <span className="hint">{hint}</span> : null}
    </div>
  );
});
export default Input;

export function Select({ label, error, hint, className = '', options = [], placeholder, children, ...props }) {
  const id = useId();
  return (
    <div className={`field ${error ? 'invalid' : ''} ${className}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <select id={id} className="select" aria-invalid={!!error} {...props}>
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((o) => {
          const v = typeof o === 'string' ? o : o.value;
          const l = typeof o === 'string' ? o : o.label;
          return (
            <option key={v} value={v}>
              {l}
            </option>
          );
        })}
        {children}
      </select>
      {error ? <span className="error">{error}</span> : hint ? <span className="hint">{hint}</span> : null}
    </div>
  );
}

export function Textarea({ label, error, hint, className = '', ...props }) {
  const id = useId();
  return (
    <div className={`field ${error ? 'invalid' : ''} ${className}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <textarea id={id} className="textarea" aria-invalid={!!error} {...props} />
      {error ? <span className="error">{error}</span> : hint ? <span className="hint">{hint}</span> : null}
    </div>
  );
}
