// components/ui/Subtitle.js
export default function Subtitle({ children, className = "", ...props }) {
  return (
    <span className={` ${className}`} {...props}>
      {children}
    </span>
  );
}
