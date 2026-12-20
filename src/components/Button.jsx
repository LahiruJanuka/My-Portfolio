export const Button = ({
  variant = "solid",
  className = "",
  children,
  ...props
}) => {
  const classes = ["btn", variant === "ghost" ? "btn--ghost" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};
