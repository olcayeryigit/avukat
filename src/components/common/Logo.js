// components/ui/Logo.js
import Link from "next/link";
import { CONTACT_INFO } from "@/data/constants";

export default function Logo({ className = "" }) {
  return (
    <Link href="/" className={`${className}`}>
      {/* Ana Başlık / İsim */}
      <span className="">{CONTACT_INFO.logoTitle}</span>
    </Link>
  );
}
