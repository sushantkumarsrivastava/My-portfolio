import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sushant Kumar Srivastava — Aspiring ML Engineer & Web Developer",
  description:
    "Portfolio of Sushant Kumar Srivastava — B.Tech CSE student at SRM IST Delhi NCR, web developer, and aspiring Machine Learning engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans bg-[#121212] text-zinc-100 antialiased selection:bg-[#e07a38]/30">
        {children}
      </body>
    </html>
  );
}
