import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { baseUrl, description, keywords, siteName, siteUrl, title } from "@/lib/seo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title,
  description,
  keywords,
  applicationName: siteName,
  authors: [{ name: "Mohit Anand" }],
  creator: "Mohit Anand",
  category: "Photography and video production",
  // canonical URLs stay off until the live address is known
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: { title, description, type: "website", locale: "en_IN", siteName, url: "/" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const viewport: Viewport = { themeColor: "#0e0d0b" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${cormorant.variable} ${inter.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
