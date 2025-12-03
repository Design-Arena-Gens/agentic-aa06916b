import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Varen Creatives — Brand & Digital Studio",
  description:
    "Varen Creatives crafts bold brand identities, immersive websites, and digital campaigns that move people and markets.",
  metadataBase: new URL("https://agentic-aa06916b.vercel.app"),
  openGraph: {
    title: "Varen Creatives — Brand & Digital Studio",
    description:
      "Brand building, digital storytelling, and experience-led design for ambitious teams.",
    url: "https://agentic-aa06916b.vercel.app",
    siteName: "Varen Creatives",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Varen Creatives — Bold ideas, beautifully executed.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Varen Creatives — Brand & Digital Studio",
    description:
      "We help founders and marketing teams translate vision into momentum.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-100`}
      >
        {children}
      </body>
    </html>
  );
}
