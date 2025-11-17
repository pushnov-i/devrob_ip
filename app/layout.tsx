import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000"
  ),
  title: "DevRob",
  description: "DevRob - Your product store",
  openGraph: {
    title: "DevRob",
    description: "DevRob - Your product store",
    images: [
      {
        url: "/api/og?title=DevRob&description=Your%20product%20store",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevRob",
    description: "DevRob - Your product store",
    images: ["/api/og?title=DevRob&description=Your%20product%20store"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <Header />
          {children}
          <footer className="border-t">
            <div className="max-w-7xl mx-auto px-6 py-6 text-center text-muted-foreground">
              <p>DevRob</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
