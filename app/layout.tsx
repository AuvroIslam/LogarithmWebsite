import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { GlobalGeometryBg } from "@/components/global-geometry-bg";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://logarithm.agency"),
  title: "Logarithm | Design-First Technology Agency",
  description:
    "Logarithm delivers strategic branding, web design, and UI/UX solutions for modern technology companies.",
  keywords: ["Logarithm", "branding", "web design", "UI UX", "technology"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        <GlobalGeometryBg />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
