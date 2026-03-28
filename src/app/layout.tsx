import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexo Pricing Engine — 3D Print Pricing Calculator",
  description:
    "Smart pricing calculator for 3D printed products. Calculate costs, profits, and generate quotes for keychains, lamps, and custom parts.",
  keywords: ["3D printing", "pricing calculator", "quote generator", "manufacturing cost"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
