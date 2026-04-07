import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wallet App",
  description: "A mobile-first wallet dashboard with transaction details.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
