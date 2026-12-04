import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Subhangi Burnwal | Associate Full Stack Developer",
    template: "%s | Subhangi Burnwal",
  },
  description:
    "Portfolio of Subhangi Burnwal, Associate Full Stack Developer specializing in React.js, Next.js, Node.js, Express.js, and MongoDB.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} flex min-h-screen flex-col bg-gray-50 text-gray-900 antialiased transition-colors duration-200 selection:bg-indigo-500/30 selection:text-indigo-700 dark:bg-[#0B0F19] dark:text-white dark:selection:text-indigo-200`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
