import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/effects/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pi Brains — Digital Solutions Built for Healthcare",
    template: "%s | Pi Brains",
  },
  description:
    "Pi Brains builds modern websites, custom software, and the PiHMS hospital management system for healthcare providers. Trusted by hospitals, clinics, and labs.",
  keywords: [
    "hospital website development",
    "healthcare software",
    "hospital management system",
    "PiHMS",
    "telemedicine platform",
    "custom medical software",
  ],
  authors: [{ name: "Pi Brains" }],
  openGraph: {
    type: "website",
    title: "Pi Brains — Digital Solutions Built for Healthcare",
    description:
      "Websites, software, and the PiHMS platform — purpose-built for healthcare.",
    siteName: "Pi Brains",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <SmoothScroll />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
