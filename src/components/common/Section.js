// components/common/Section.js
export default function Section({
  children,
  className = "",
  bg = "",
  ...props
}) {
  return (
    <section className={` ${backgrounds[bg]} ${className}`} {...props}>
      <div className="">{children}</div>
    </section>
  );
}
