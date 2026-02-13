import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AOSProvider from "@/components/animations/AOSProvider";
import PublicLayout from "@/components/layout/PublicLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Ceylon Rides | Premium Vehicle Rentals in Sri Lanka",
    template: "%s | Ceylon Rides",
  },
  description:
    "Explore Sri Lanka with Ceylon Rides. Premium vehicle rentals with professional drivers and licensed tour guides. SUVs, Vans, 4x4s for tourists. Economy, sedans, wedding cars for locals.",
  keywords: [
    "Sri Lanka car rental",
    "vehicle rental Colombo",
    "tourist car hire Sri Lanka",
    "chauffeur service Sri Lanka",
    "tour guide Sri Lanka",
    "rent a car Sri Lanka",
    "Ceylon Rides",
  ],
  openGraph: {
    title: "Ceylon Rides | Explore Sri Lanka in Style",
    description:
      "Premium vehicle rentals with drivers & guides. Your Sri Lankan adventure starts here.",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: "Ceylon Rides",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AOSProvider>
          <PublicLayout>{children}</PublicLayout>
        </AOSProvider>
      </body>
    </html>
  );
}
