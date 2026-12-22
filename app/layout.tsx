import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Manrope,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "G Creation — Digital Marketing Agency",
  description:
    "Full-service digital marketing that helps brands get found, get trusted and turn attention into customers. SEO, social media, personal branding, Google Business optimization and video production.",
  applicationName: "G Creation",
  authors: [{ name: "Gopi" }],
  creator: "Gopi",
  publisher: "G Creation",
  keywords: [
    "Digital Marketing Agency",
    "Search Engine Optimization",
    "Social Media Marketing",
    "Personal Branding",
    "Google Business Optimization",
    "Video Production",
  ],
  openGraph: {
    type: "website",
    title: "G Creation — Digital Marketing Agency",
    description:
      "Full-service digital marketing that helps brands get found, get trusted and turn attention into customers. SEO, social media, personal branding, Google Business optimization and video production.",
    siteName: "G Creation",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-paper font-sans text-base text-ink antialiased selection:bg-brand/15 selection:text-ink">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
