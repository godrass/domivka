import "./Input.css";

export function Input({
  id,
  label,
  size = "md",
  disabled = false,
  ...props
}) {
  return (
    <div className="ui-input-group">
      {label ? (
        <label htmlFor={id} className="ui-input-label">
          {label}
        </label>
      ) : null}
      <input
        id={id}
        disabled={disabled}
        className={`ui-input ui-input--${size}`}
        {...props}
      />
    </div>
  );
}