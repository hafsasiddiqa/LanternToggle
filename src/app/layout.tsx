import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Footnote from "@/components/Footnote";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Lantern Toggle - Illuminate Your Journey",
  description: "Experience the magic of lighting up your path with our interactive lantern toggle",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <div className="flex-grow">
          {children}
        </div>
        <Footnote />
      </body>
    </html>
  );
}
