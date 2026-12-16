import type { Metadata } from "next";
import { fullName } from "./_data/profile";
import localFont from "next/font/local";
import { PortfolioFrame } from "./_components/PortfolioFrame";
import "./globals.css";

const orbitron = localFont({
  src: "./fonts/orbitron.woff2",
  weight: "400 900",
  variable: "--orbitron",
});
const lekton = localFont({ src: "./fonts/lekton.woff2", variable: "--lekton" });

export const metadata: Metadata = {
  title: `${fullName} — Full Stack Engineer`,
  description: `${fullName} is a Full Stack Engineer at Origa Networks in Malappuram, Kerala. Explore his work on business management systems, e-commerce platforms and WhatsApp Business integrations.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${orbitron.variable} ${lekton.variable}`}
    >
      <body>
        <PortfolioFrame>{children}</PortfolioFrame>
      </body>
    </html>
  );
}
