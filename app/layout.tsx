import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const blinker = localFont({
  src: [
    { path: "./fonts/blinker-600.woff2", weight: "600" },
    { path: "./fonts/blinker-700.woff2", weight: "700" },
  ],
  variable: "--blinker",
});
const ubuntu = localFont({ src: "./fonts/ubuntu-sans.woff2", weight: "400" });
const lekton = localFont({ src: "./fonts/lekton.woff2", variable: "--lekton" });

export const metadata: Metadata = {
  title: "Muhammed Anzar Shah A — Backend-Focused Full Stack Developer",
  description:
    "Anzar Shah’s portfolio of SaaS platforms, backend systems and integrations built with Node.js, TypeScript and PostgreSQL.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${blinker.variable} ${lekton.variable}`}
    >
      <body className={ubuntu.className}>{children}</body>
    </html>
  );
}
