// Title.js
export default function Title({
  children,
  as: Component = "h2",
  className = "",
  ...props
}) {
  return (
    <Component className={` ${className}`} {...props}>
      {children}
    </Component>
  );
}
