// components/common/Header.js
import Link from "next/link";
import Logo from "@/components/common/Logo";
import { NAV_LINKS } from "@/data/constants";

export default function Header() {
  return (
    <header className="w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 md:px-8 py-4">
        {/* Sol Taraf: Logo ve Unvan Bileşeni */}
        <Logo />

        {/* Sağ Taraf: Navigasyon Menüsü */}
        <nav>
          <ul className="flex space-x-1 md:space-x-6 font-sans text-xs md:text-sm tracking-wider font-medium">
            {NAV_LINKS.map((link) => (
              <li key={link.id} className="relative list-none group py-2">
                <Link
                  href={link.href}
                  className="px-3 py-2 text-gray-300 hover:text-[#c5a880] transition-colors duration-200"
                >
                  {link.label}
                </Link>

                {/* Eğer alt menü (Dropdown) varsa tetiklenir */}
                {link.dropdown && (
                  <ul className="absolute left-0 top-full hidden group-hover:block min-w-[240px] bg-slate-850 p-2 rounded-lg shadow-xl border border-slate-750 space-y-0.5 mt-2 z-50 animate-in fade-in slide-in-from-top-1 duration-200">
                    {link.dropdown.map((subLink) => (
                      <li key={subLink.id} className="list-none">
                        <Link
                          href={subLink.href}
                          className="block px-4 py-2.5 text-xs text-gray-400 hover:bg-slate-800 hover:text-[#c5a880] rounded transition-colors whitespace-nowrap"
                        >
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
