import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatbot from "@/components/AIChatbot";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Smart Waste | Collection & Recycling",
  description:
    "Smart Waste Collection and Recycling Platform. Request waste pickup and contribute to a cleaner environment.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
            <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>

        <AIChatbot />
      </body>
    </html>
  );
}