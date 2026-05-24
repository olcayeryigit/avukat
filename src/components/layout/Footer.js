// components/common/Footer.js
import Link from "next/link";
import Logo from "@/components/common/Logo";
import { NAV_LINKS, CONTACT_INFO } from "@/data/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="">
      <div className="">
        {/* 1. Sütun: Kurumsal Tanıtım */}
        <div className="">
          <Logo />
          <p className="">
            Gelişmiş mühendislik çözümleri, teknik süreç yönetimi ve yapı
            denetim mevzuatlarına uygun profesyonel danışmanlık hizmetleri.
          </p>
        </div>

        {/* 2. Sütun: Hızlı Linkler */}
        <div className="">
          <h4 className="">Hızlı Menü</h4>
          <ul className="">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <Link href={link.href} className="">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Sütun: İletişim Bilgileri */}
        <div className="">
          <h4 className="">İletişim</h4>
          <div className="">
            <p className="">
              <strong className="">Adres:</strong> {CONTACT_INFO.address}
            </p>
            <p>
              <strong className="">Telefon:</strong> {CONTACT_INFO.phone}
            </p>
            <p>
              <strong className="">E-posta:</strong> {CONTACT_INFO.email}
            </p>
            <p className="">
              {CONTACT_INFO.workingHours.days} /{" "}
              {CONTACT_INFO.workingHours.hours}
            </p>
          </div>
        </div>
      </div>

      {/* Telif Hakkı (Alt Çizgi Bölümü) */}
      <div className="">
        <p>
          © {currentYear} {CONTACT_INFO.fullName}. Tüm Hakları Saklıdır.
        </p>
        <p>Yasal Uyarı: Sitede yer alan bilgiler bilgilendirme amaçlıdır.</p>
      </div>
    </footer>
  );
}
