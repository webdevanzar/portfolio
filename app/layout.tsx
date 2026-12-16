import type { Metadata } from "next";
import { fullName } from "./_data/profile";
import localFont from "next/font/local";
import "./globals.css";

const orbitron = localFont({
  src: "./fonts/orbitron.woff2",
  weight: "400 900",
  variable: "--orbitron",
});
const lekton = localFont({ src: "./fonts/lekton.woff2", variable: "--lekton" });

export const metadata: Metadata = {
  title: `${fullName} — Backend-Focused Full Stack Developer`,
  description: `${fullName}’s portfolio of SaaS platforms, backend systems and integrations built with Node.js, TypeScript and PostgreSQL.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${orbitron.variable} ${lekton.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
