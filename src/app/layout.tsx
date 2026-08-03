import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

import CustomCursor from "../components/CustomCursor";
import Navbar from "../components/Navbar";
import StaticAiBackground from "../components/StaticAiBackground";
import ScrollToTop from "../components/ScrollToTop";
import ScrollProgress from "../components/ScrollProgress";

export const metadata: Metadata = {
  title: "Gaurika Bhatt | AI & Data Science Portfolio",
  description: "Portfolio of Gaurika Bhatt, an AI & Data Science enthusiast building intelligent systems and solving real-world problems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ScrollProgress />
        <StaticAiBackground />
        <CustomCursor />
        <Navbar />
        <main className="relative min-h-screen">
          {children}
        </main>
        <ScrollToTop />
      </body>
    </html>
  );
}

