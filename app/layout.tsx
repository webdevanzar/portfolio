import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/providers/SmoothScrollProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammed Anzar Shah | Full-Stack Developer",
  description:
    "Portfolio of Muhammed Anzar Shah — a Full-Stack MERN Developer building scalable, real-time web systems with modern technologies and clean architecture.",
  keywords: [
    "Muhammed Anzar Shah",
    "Full-Stack Developer",
    "MERN Stack",
    "React",
    "Node.js",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Muhammed Anzar Shah" }],
  openGraph: {
    title: "Muhammed Anzar Shah | Full-Stack Developer",
    description:
      "Building scalable, real-time web systems with modern technologies",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammed Anzar Shah | Full-Stack Developer",
    description:
      "Building scalable, real-time web systems with modern technologies",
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
      className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <body
        className="min-h-screen noise-bg"
        style={{
          backgroundColor: "#0A0A0A",
          fontFamily: "var(--font-inter), system-ui, sans-serif",
        }}
      >
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
