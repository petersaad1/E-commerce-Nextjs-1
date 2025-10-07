import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import Navbar from "./_component/Navbar/Navbar";
import { Toaster } from "@/components/ui/sonner";
import Provider from "./../Providers/provider";
import ScrollToTopButton from "./_component/Scroll/ScrollToTopButton";
import Footer from "./_component/footer/Footer";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "FreshCart",
  description: "FreshCart App",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Provider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <Toaster richColors />

            <main className="flex-1">
              {children}
            </main>

            <Footer />
            <ScrollToTopButton />
          </div>
        </Provider>
      </body>
    </html>
  );
}
