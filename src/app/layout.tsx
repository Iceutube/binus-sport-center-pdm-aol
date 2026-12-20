import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BINUS Sport Center @Malang — Facility Reservation",
  description:
    "Real-time reservation prototype for BINUS University @Malang five signature sports arenas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-[#0055A6] text-[#0A2540] min-h-screen">
        {children}
      </body>
    </html>
  );
}
