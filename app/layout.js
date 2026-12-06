import { Geist, Geist_Mono } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import {cn} from "@/lib/utils";
import {Toaster} from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "wako software solutions",
  description: "Developing innovative software solutions for a better tomorrow.",
};
const poppins = Inter({subsets: ["latin"], variable: "--font-poppins"});

export default async function RootLayout({ children }) {
  
  return (
    <html
      lang="en"
      className={cn(`${geistSans.variable} ${geistMono.variable} h-full antialiased`, poppins.className)}
    >
      
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster richColors position="top-center" />
        </body>
    </html>
  );
}
