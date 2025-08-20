import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from '@vercel/analytics/next';
import MusicPlayer from '@/components/MusicPlayer'


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ERRORS NOT FOUND",
  description: "blog made with errors",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>

        {/* Fixed background video */}
        <main className="relative w-full min-h-screen z-10 overflow-x-hidden">
        <video
          className="fixed top-0 left-0 w-full h-full object-cover"
          src="/crt-static.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        {/* Dark overlay */}
        <div className="fixed top-0 left-0 w-full h-full bg-black/50" />

        {/* Content wrapper */}
        <div className="relative z-10 w-full min-h-screen">
          {children}
          <Analytics />
          <MusicPlayer />
        </div>
        </main>

      </body>
    </html>
  );
}