// components/common/Header.js
import Link from "next/link";
import Logo from "@/components/common/Logo";
import { NAV_LINKS } from "@/data/constants";

export default function Header() {
  return (
    <header className="">
      <div className="">
        {/* Sol Taraf: Logo ve Unvan Bileşeni */}
        <Logo />

        {/* Sağ Taraf: Navigasyon Menüsü */}
        <nav>
          <ul className="">
            {NAV_LINKS.map((link) => (
              <li key={link.id} className="">
                <Link href={link.href} className="">
                  {link.label}
                </Link>

                {/* Eğer alt menü (Dropdown) varsa tetiklenir */}
                {link.dropdown && (
                  <ul className="">
                    {link.dropdown.map((subLink) => (
                      <li key={subLink.id} className="">
                        <Link href={subLink.href} className="">
                          {subLink.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
