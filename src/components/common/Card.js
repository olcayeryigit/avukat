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
    <div className={` ${className}`} {...props}>
      <div>
        {/* Kart Başlığı */}
        <h3 className="">{title}</h3>
        {/* Kart Açıklaması (Maksimum 3 satırda keser) */}
        <p className="">{description}</p>
      </div>

      {/* Detay Linki */}
      {href && (
        <Link href={href} className="">
          DETAYLI İNCELE <span className="">→</span>
        </Link>
      )}
    </div>
  );
}
