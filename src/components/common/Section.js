// components/common/Section.js
export default function Section({
  children,
  className = "",
  bg = "dark",
  ...props
}) {
  // Tailwind v4 temasına uygun arka plan varyasyonları
  const backgrounds = {
    dark: "bg-slate-900 text-white",
    light: "bg-slate-800 text-gray-100",
    gray: "bg-slate-950 text-white",
  };

  return (
    <section
      className={`py-16 md:py-24 px-4 md:px-8 w-full ${backgrounds[bg]} ${className}`}
      {...props}
    >
      <div className="max-w-7xl mx-auto w-full">{children}</div>
    </section>
  );
}
