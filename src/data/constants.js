export const CONTACT_INFO = {
  logoTitle: "Av.Olcay Eryiğit",
  fullName: "Olcay Eryiğit",
  title: "Avukat", // İsteğe bağlı olarak unvan ekledim, kaldırabilirsiniz.
  address: "Atatürk Caddesi, Yılmaz Apartmanı No:14/5, Merkez / Sivas",
  phone: "+90 532 123 45 67",
  whatsApp: "+90 532 123 45 67",
  email: "olcayeryigit@email.com",
  workingHours: "Pazartesi – Cuma 08:30 – 17:30",
};
export const PRACTICE_AREAS = [
  {
    id: "miras",
    label: "Miras Hukuku",
    href: "/faaliyet-alanlari/miras-hukuku",
  },
  { id: "aile", label: "Aile Hukuku", href: "/faaliyet-alanlari/aile-hukuku" },
  { id: "ceza", label: "Ceza Hukuku", href: "/faaliyet-alanlari/ceza-hukuku" },
  {
    id: "ticaret",
    label: "Ticaret Hukuku",
    href: "/faaliyet-alanlari/ticaret-hukuku",
  },
  { id: "is", label: "İş Hukuku", href: "/faaliyet-alanlari/is-hukuku" },
  {
    id: "gayrimenkul",
    label: "Gayrimenkul Hukuku",
    href: "/faaliyet-alanlari/gayrimenkul-hukuku",
  },
  { id: "icra", label: "İcra Hukuku", href: "/faaliyet-alanlari/icra-hukuku" },
  {
    id: "tuketici",
    label: "Tüketici Hukuku",
    href: "/faaliyet-alanlari/tuketici-hukuku",
  },
  {
    id: "kripto",
    label: "Kripto Varlıklar",
    href: "/faaliyet-alanlari/kripto-varliklar",
  },
];
export const NAV_LINKS = [
  { id: 1, label: "ANA SAYFA", href: "/" },
  { id: 2, label: "HAKKIMIZDA", href: "/hakkimizda" },
  {
    id: 3,
    label: "FAALİYET ALANLARI",
    href: "/faaliyet-alanlari",
    dropdown: PRACTICE_AREAS, // Alt menü linklerini buraya bağlıyoruz
  },
  { id: 4, label: "MAKALELER", href: "/blog" },
  { id: 5, label: "İLETİŞİM", href: "/iletisim" },
];
