import "./Badge.css";

export function Badge({ tone = "accent", children }) {
  return <span className={`ui-badge ui-badge--${tone}`}>{children}</span>;
}
