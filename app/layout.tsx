import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-serif",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Brewora is a neighbourhood coffee house in Lahore and Karachi: slow-brewed coffee, fresh bakes every morning, and boxes, brunches and catering to order.";

export const metadata: Metadata = {
  title: {
    default: "Brewora | Coffee House & Bakery",
    template: "%s | Brewora",
  },
  description,
  applicationName: "Brewora",
  keywords: [
    "Brewora",
    "coffee",
    "café",
    "coffee shop",
    "bakery",
    "espresso",
    "breakfast",
    "brunch",
    "catering",
    "Lahore",
    "Karachi",
  ],
  authors: [{ name: "Brewora Coffee House" }],
  creator: "Brewora Coffee House",
  category: "food & drink",
  openGraph: {
    type: "website",
    siteName: "Brewora",
    title: "Brewora | Coffee House & Bakery",
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brewora | Coffee House & Bakery",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#fbefda",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bodoni.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
