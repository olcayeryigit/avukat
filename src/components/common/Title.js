// Title.js
export default function Title({
  children,
  as: Component = "h2",
  className = "",
  ...props
}) {
  return (
    <Component
      className={`font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-gray-100 tracking-wide leading-tight ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
