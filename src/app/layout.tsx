import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { SchemaMarkup } from "@/components/layout/SchemaMarkup";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kirthi Senthil Mahal | Premium Wedding Hall & Event Venue in Udumalpet",
  description: "Celebrate life's most precious moments at Kirthi Senthil Mahal. A premium, luxurious wedding hall, marriage hall, and event auditorium located on Dhali Road, Udumalaipettai, Tamil Nadu.",
  keywords: "Wedding Hall in Udumalpet, Marriage Hall in Udumalpet, Best Marriage Hall in Udumalpet, Wedding Venue near Pollachi, Reception Hall Udumalpet, Auditorium in Udumalpet, Marriage Hall near Pollachi, Wedding Auditorium Tamil Nadu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-ivory text-brown-900 font-sans selection:bg-gold/30 selection:text-brown-900">
        <LanguageProvider>
          <SchemaMarkup />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
