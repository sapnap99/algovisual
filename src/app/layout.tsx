import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";

export const metadata: Metadata = {
  title: "AlgoVisual - Interactive Algorithm Visualization",
  description:
    "Interactive Data Structure & Algorithm Visualization Platform. Learn algorithms visually through beautiful, step-by-step animations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#050508] text-white">
        <Header />
        {children}
      </body>
    </html>
  );
}
