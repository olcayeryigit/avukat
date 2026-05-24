// components/ui/Logo.js
import Link from "next/link";
import { CONTACT_INFO } from "@/data/constants";

export default function Logo({ className = "" }) {
  return (
    <Link href="/" className={`flex flex-col group ${className}`}>
      {/* Ana Başlık / İsim */}
      <span className="font-serif text-xl md:text-2xl font-semibold tracking-wide text-[#c5a880] group-hover:text-[#b0936b] transition-colors duration-200">
        {CONTACT_INFO.logoTitle}
      </span>
    </Link>
  );
}
