export default function Card({ title, icon, glow, interactive, actions, children, className = '', ...rest }) {
  const classes = ['card', glow && 'card--glow', interactive && 'card--interactive', className]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={classes} {...rest}>
      {(title || actions) && (
        <div className="card__header">
          {title && (
            <h2 className="card__title">
              {icon}
              {title}
            </h2>
          )}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}
