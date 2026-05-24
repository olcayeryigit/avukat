// components/common/Card.js
import Link from "next/link";

export default function Card({
  title,
  description,
  href,
  className = "",
  ...props
}) {
  return (
    <div
      className={`bg-slate-850/40 border border-slate-700/50 p-6 md:p-8 rounded-lg hover:border-[#c5a880]/40 transition-all duration-300 group flex flex-col justify-between h-full ${className}`}
      {...props}
    >
      <div>
        {/* Kart Başlığı */}
        <h3 className="font-serif text-xl md:text-2xl text-gray-200 group-hover:text-[#c5a880] transition-colors duration-200 mb-3.5">
          {title}
        </h3>
        {/* Kart Açıklaması (Maksimum 3 satırda keser) */}
        <p className="font-sans text-sm text-gray-400 leading-relaxed line-clamp-3 mb-6">
          {description}
        </p>
      </div>

      {/* Detay Linki */}
      {href && (
        <Link
          href={href}
          className="font-sans text-xs font-semibold text-[#c5a880] hover:text-[#b0936b] tracking-wider inline-flex items-center group-hover:translate-x-1 transition-transform duration-200"
        >
          DETAYLI İNCELE <span className="ml-1.5">→</span>
        </Link>
      )}
    </div>
  );
}
