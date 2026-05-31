import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "WinterTech — Solusi Teknologi Modern untuk Bisnis Anda",
    template: "%s | WinterTech",
  },
  description:
    "WinterTech membantu bisnis dan organisasi mengembangkan website, aplikasi web, sistem manajemen, otomatisasi, dan solusi digital yang efisien, modern, dan terpercaya.",
  keywords: [
    "web development",
    "web application",
    "LMS",
    "management system",
    "automation",
    "IoT",
    "WinterTech",
    "solusi digital",
    "website profesional",
  ],
  authors: [{ name: "WinterTech" }],
  creator: "WinterTech",
  metadataBase: new URL("https://wintertech.id"),
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://wintertech.id",
    title: "WinterTech — Solusi Teknologi Modern untuk Bisnis Anda",
    description:
      "WinterTech membantu bisnis dan organisasi mengembangkan website, aplikasi web, sistem manajemen, otomatisasi, dan solusi digital yang efisien, modern, dan terpercaya.",
    siteName: "WinterTech",
  },
  twitter: {
    card: "summary_large_image",
    title: "WinterTech — Solusi Teknologi Modern untuk Bisnis Anda",
    description:
      "WinterTech membantu bisnis dan organisasi mengembangkan website, aplikasi web, sistem manajemen, otomatisasi, dan solusi digital yang efisien, modern, dan terpercaya.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'Inter', sans-serif" }}>{children}</body>
    </html>
  );
}
