import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/animations/ScrollProgress";

export const metadata: Metadata = {
  title: {
    default: "Shamail Café & Grill — Sahiwal's Premium Café Experience",
    template: "%s | Shamail Café",
  },
  description:
    "Shamail Café & Grill is Sahiwal's most premium café and restaurant experience. Artisan coffee, gourmet food, BBQ, desserts, and a stunning ambiance.",
  keywords: ["Shamail Café", "Sahiwal café", "best café Sahiwal", "restaurant Sahiwal"],
  openGraph: {
    title: "Shamail Café & Grill",
    description: "Where every cup tells a story. Premium café experience in Sahiwal, Pakistan.",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-warm-white dark:bg-espresso antialiased">
        <ScrollProgress />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
