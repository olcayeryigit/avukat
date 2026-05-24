// components/common/Footer.js
import Link from "next/link";
import Logo from "@/components/common/Logo";
import { NAV_LINKS, CONTACT_INFO } from "@/data/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-950 border-t border-slate-850 text-white pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* 1. Sütun: Kurumsal Tanıtım */}
        <div className="flex flex-col space-y-4">
          <Logo />
          <p className="font-sans text-sm text-gray-400 leading-relaxed max-w-sm">
            Gelişmiş mühendislik çözümleri, teknik süreç yönetimi ve yapı
            denetim mevzuatlarına uygun profesyonel danışmanlık hizmetleri.
          </p>
        </div>

        {/* 2. Sütun: Hızlı Linkler */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-serif text-lg text-gray-200 tracking-wide">
            Hızlı Menü
          </h4>
          <ul className="space-y-2 font-sans text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  className="text-gray-400 hover:text-[#c5a880] transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Sütun: İletişim Bilgileri */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-serif text-lg text-gray-200 tracking-wide">
            İletişim
          </h4>
          <div className="space-y-2 font-sans text-sm text-gray-400">
            <p className="leading-relaxed">
              <strong className="text-gray-300">Adres:</strong>{" "}
              {CONTACT_INFO.address}
            </p>
            <p>
              <strong className="text-gray-300">Telefon:</strong>{" "}
              {CONTACT_INFO.phone}
            </p>
            <p>
              <strong className="text-gray-300">E-posta:</strong>{" "}
              {CONTACT_INFO.email}
            </p>
            <p className="text-xs text-gray-500 pt-1">
              {CONTACT_INFO.workingHours.days} /{" "}
              {CONTACT_INFO.workingHours.hours}
            </p>
          </div>
        </div>
      </div>

      {/* Telif Hakkı (Alt Çizgi Bölümü) */}
      <div className="max-w-7xl mx-auto border-t border-slate-850/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 font-sans text-xs text-gray-550">
        <p>
          © {currentYear} {CONTACT_INFO.fullName}. Tüm Hakları Saklıdır.
        </p>
        <p>Yasal Uyarı: Sitede yer alan bilgiler bilgilendirme amaçlıdır.</p>
      </div>
    </footer>
  );
}
