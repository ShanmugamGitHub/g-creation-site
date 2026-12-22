import type { Metadata } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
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
      className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-ivory font-sans text-base text-graphite antialiased selection:bg-brand/15 selection:text-ink">
        {children}
      </body>
    </html>
  );
}
