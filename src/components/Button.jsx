function Button({
  children,
  href,
  variant = "primary",
  className = "",
  ...props
}) {
  const variants = {
    primary: "bg-violet-gradient text-white hover:opacity-90",
    secondary: "border border-gray-300 bg-white text-black hover:bg-gray-100",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  const classes = `
    flex flex-col sm:flex-row items-center justify-center gap-2
    rounded-full px-4 py-2.5 sm:px-6 sm:py-3
    text-center text-xs sm:text-sm font-medium
    transition-colors
    ${variants[variant]}
    ${className}
  `;

  return href ? (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  ) : (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
