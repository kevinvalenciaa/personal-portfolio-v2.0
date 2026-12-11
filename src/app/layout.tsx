import type { Metadata } from "next";
import { PageTransitionProvider } from "@/components/page-transition/page-transition-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kevin Valencia | Engineer",
  description: "Full stack developer who loves building clean, modern websites and apps.",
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
    <html lang="en">
      <body className="antialiased">
        <PageTransitionProvider>{children}</PageTransitionProvider>
      </body>
    </html>
  );
}
