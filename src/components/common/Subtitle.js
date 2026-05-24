// components/ui/Subtitle.js
export default function Subtitle({ children, className = "", ...props }) {
  return (
    <span
      className={`block font-sans text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-[#c5a880] mb-3 ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
