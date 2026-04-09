import type { Metadata, Viewport } from "next";
import { DM_Sans, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: 'swap',
});

const bebasNeue = Bebas_Neue({ 
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: "#E8401C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

// Configure SEO and structured data leveraging Context7 guide
export const metadata: Metadata = {
  title: {
    default: "Aldi'S Burger | Burger Lokal Cempaka Putih",
    template: "%s | Aldi'S Burger"
  },
  description: "Aldi's Burger Cempaka Putih rotinya lembut dagingnya Juicy Lucy Mahalini Rizky Febian bisa pesan online.",
  keywords: ["Burger Lokal", "Aldi Taher Burger", "Burger Cempaka Putih", "GoFood", "Burger Mahalini"],
  openGraph: {
    title: "Aldi'S Burger | Burger Lokal Cempaka Putih",
    description: "Aldi's Burger Cempaka Putih rotinya lembut dagingnya Juicy Lucy Mahalini Rizky Febian bisa pesan online.",
    url: "https://aldisburger.com",
    siteName: "Aldi'S Burger",
    images: [
      {
        url: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Aldi'S Burger",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${dmSans.variable} ${bebasNeue.variable} scroll-smooth`} data-scroll-behavior="smooth">
      <body className={`${dmSans.className} bg-cream text-charcoal min-h-screen flex flex-col pt-16 md:pt-0`}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
