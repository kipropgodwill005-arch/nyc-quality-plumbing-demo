import type { Metadata } from "next";
import "./globals.css";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const canonicalSiteUrl = vercelHost
  ? `https://${vercelHost}`
  : "https://nyc-quality-plumbing.kipropgodwill005.chatgpt.site";

export const metadata: Metadata = {
  metadataBase: new URL(canonicalSiteUrl),
  title: "NYC Quality Plumbing | 24/7 Plumber in New York, NY",
  description:
    "Reliable 24/7 plumbing help in New York, NY. Call NYC Quality Plumbing for leak detection, drain clearing, pipe repair, water heaters, and fixture service.",
  openGraph: {
    title: "NYC Quality Plumbing",
    description: "Plumbing handled with quiet precision. Reliable 24/7 plumbing help in New York, NY.",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "NYC Quality Plumbing — Plumbing handled with quiet precision.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NYC Quality Plumbing",
    description: "Plumbing handled with quiet precision. Reliable 24/7 plumbing help in New York, NY.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
