import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { personalInfo } from "@/config/personal";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: {
    default: `${personalInfo.name} | Engineer`,
    template: `%s | ${personalInfo.name}`,
  },
  description: personalInfo.intro.join(' '),
  icons: {
    icon: "/favicon-portfolio.png",
    apple: "/favicon-portfolio.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}
