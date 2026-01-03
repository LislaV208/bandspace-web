import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BandSpace",
  description: "System operacyjny dla Twojego zespołu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className={`${inter.variable} antialiased min-h-screen bg-[#020617]`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}