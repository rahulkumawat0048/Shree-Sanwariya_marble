import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shree Sanwariya Marble & Granite | Pasoon, Rajasthan",
  description:
    "See marble and granite options at Shree Sanwariya Marble & Granite, Pasoon, Rajasthan. Call or WhatsApp us for details.",
  keywords: [
    "Shree Sanwariya Marble",
    "Marble Pasoon",
    "Granite Pasoon",
    "Marble Rajasthan",
    "Granite Rajasthan",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${dmSans.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
