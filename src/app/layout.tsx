import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Insur. - Professional Insurance Solutions",
  description: "Protect what matters most with comprehensive insurance solutions tailored to your family's unique needs. Get peace of mind knowing you're covered for life's unexpected moments.",
  keywords: "insurance, life insurance, home insurance, auto insurance, health insurance, business insurance",
  authors: [{ name: "Insurance Company" }],
  openGraph: {
    title: "Insur. - Professional Insurance Solutions",
    description: "Protect what matters most with comprehensive insurance solutions tailored to your family's unique needs.",
    type: "website",
    locale: "en_US",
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
        {children}
      </body>
    </html>
  );
}
