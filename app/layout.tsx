import type { Metadata } from "next";
import { Cinzel, Cinzel_Decorative, Montserrat, Great_Vibes } from "next/font/google";
import "./globals.css";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import NewsletterPopup from "./components/NewsletterPopup";
import ChatWidget from "./components/ChatWidget";
import CursorTrail from "./components/CursorTrail";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
});

const cinzelDecorative = Cinzel_Decorative({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-royal",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vibes",
});

export const metadata: Metadata = {
  title: "CLEOPATRA | Luxury Egyptian Silver Jewelry Australia",
  description: "Shop premium Pharaonic handcrafted silver jewelry inspired by the heritage, beauty, and symbols of Ancient Egypt, made for Australia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cinzel.variable} ${cinzelDecorative.variable} ${montserrat.variable} ${greatVibes.variable} antialiased`}
      >
        <CartProvider>
          <Navbar />
          <main className="main-content">
            {children}
          </main>
          <Footer />
          <NewsletterPopup />
          <ChatWidget />
          <CursorTrail />
        </CartProvider>
      </body>
    </html>
  );
}
