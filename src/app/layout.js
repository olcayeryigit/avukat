import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

export default function RootLayout({ children }) {
  return (
    // Değişkenleri HTML sınıfına ekliyoruz
    <html lang="tr" className={`${inter.variable} ${cormorant.variable}`}>
      <Header />
      <body>{children}</body>
      <Footer />
    </html>
  );
}
