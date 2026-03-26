import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import BubbleDock from "./components/BubbleDock";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Liquid Motion | Premium Car Wash & Detailing",
  description:
    "Experience the ultimate in automotive care. Premium car wash, ceramic coating, and detailing services that deliver a showroom shine every time.",
  keywords: "car wash, premium detailing, ceramic coating, auto care, car cleaning",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="font-body antialiased">
        <main>{children}</main>
        <BubbleDock />
      </body>
    </html>
  );
}
