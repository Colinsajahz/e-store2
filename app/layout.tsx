import type { Metadata } from "next";
import "./globals.css";

import Header from "../components/header/Header";
import Footer from "../components/layout/Footer";

export const metadata: Metadata = {
  title: "SWOO Tech Mart",
  description:
    "Shop smartphones, laptops, electronics, accessories and more at SWOO Tech Mart.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-300 text-gray-900 antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}