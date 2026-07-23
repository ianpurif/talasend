import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://talasend.vercel.app"),
  title: "TalaSend — Stellar Testnet Payment dApp",
  description:
    "A refined, iOS-inspired decentralized application to send XLM payments on Stellar Testnet using Freighter wallet.",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "TalaSend",
  },
  openGraph: {
    title: "TalaSend — Stellar Payment dApp",
    description: "Send XLM payments on Stellar Testnet with Freighter wallet",
    type: "website",
    images: [{ url: "/icon.png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#f2f2f7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="bg-[#f2f2f7] text-[#1c1c1e] min-h-screen selection:bg-[#007aff]/20 selection:text-[#007aff]">
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
