import type { Metadata, Viewport } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import { AuthProvider } from "@/context/auth";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  weight: ["400", "500", "600"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  weight: ["400"],
});

export const metadata: Metadata = {
  title: {
    default: "YourFit — Your Measurements. Every Brand. The Right Fit.",
    template: "%s | YourFit",
  },
  description: "Create your personal fit profile once and discover clothing that matches your measurements across brands and online shopping platforms.",
  keywords: ["clothing size", "fit recommendation", "body measurements", "online shopping", "fashion tech", "size chart"],
  authors: [{ name: "YourFit" }],
  creator: "YourFit",
  publisher: "YourFit",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://personalfit.in",
    siteName: "YourFit",
    title: "YourFit — Your Measurements. Every Brand. The Right Fit.",
    description: "Create your personal fit profile once and discover clothing that matches your measurements across brands and online shopping platforms.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Personal Fit - Universal Clothing Size Recommendations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "YourFit — Your Measurements. Every Brand. The Right Fit.",
    description: "Create your personal fit profile once and discover clothing that matches your measurements across brands and online shopping platforms.",
    images: ["/og-image.png"],
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

  return (
    <html lang="en" className={`${inter.variable} ${bebasNeue.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <AuthProvider isDemoMode={isDemoMode}>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}