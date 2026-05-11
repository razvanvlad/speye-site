import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpEyePhone — A Cinematic Visual Marketplace",
  description: "Experience the premium, live-streaming, live video, and bidding/market mechanics platform designed to redefine cinematic content.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
