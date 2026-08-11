import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://talasend.vercel.app"),
  title: {
    default: "Tala Send — Stellar payments, made clear",
    template: "%s — Tala Send",
  },
  description:
    "Send test XLM with a clear, wallet-signed payment flow built on Stellar.",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Tala Send",
  },
  openGraph: {
    title: "Tala Send — Stellar payments, made clear",
    description: "Send test XLM through a simple, wallet-signed payment flow.",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 909,
        alt: "Tala Send — A clearer way to send on Stellar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tala Send — Stellar payments, made clear",
    description: "Send test XLM through a simple, wallet-signed payment flow.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f7f3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
