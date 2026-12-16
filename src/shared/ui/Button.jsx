import "./Button.css";

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  children,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`ui-btn ui-btn--${variant} ui-btn--${size}`}
      {...props}
    >
      {children}
    </button>
  );
}
