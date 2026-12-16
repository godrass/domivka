import "./Card.css";

export function Card({ variant = "surface", children, footer }) {
  return (
    <article className={`ui-card ui-card--${variant}`}>
      <div className="ui-card__body">{children}</div>
      {footer ? <div className="ui-card__footer">{footer}</div> : null}
    </article>
  );
}
